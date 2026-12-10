#!/usr/bin/env python3
"""Render IDE segments on EC2 machines that switch themselves off when they're done.

    python3 course/video/tools/farm.py sync                       # push the video project + assets to S3
    python3 course/video/tools/farm.py launch 10-01 10-02 ... --machines 10
    python3 course/video/tools/farm.py status                     # machines still running, lectures finished
    python3 course/video/tools/farm.py collect                    # pull finished renders into out/

Each machine (Ubuntu 24.04, c7i.4xlarge) installs Node 22 and the Chrome libraries, pulls the project from S3,
renders its share of lectures, uploads each MP4 as soon as it is done, uploads its log, then shuts down. It was
launched with "terminate on shutdown", so nothing is left running or billing. Fonts are bundled in the project
(@fontsource), so a render here looks the same as one on the Mac.
"""
import json, subprocess, sys, time
from pathlib import Path

VIDEO = Path(__file__).resolve().parents[1]
BUCKET = "s3://coursesmith-recordings-830749667050/mobilewright/farm"
REGION = "us-east-1"
AMI = "ami-0f3cf53976cd62294"  # Ubuntu 24.04 LTS amd64 (2026-12-05)
TYPE = "c7i.4xlarge"
PROFILE = "ec2-access-s3"
TAG = "mobilewright-render"


def aws(*args, capture=True):
    r = subprocess.run(["aws", "--region", REGION, *args], capture_output=capture, text=True)
    if r.returncode != 0:
        sys.exit(r.stderr)
    return r.stdout


def sync():
    excludes = ["out/*", "coursesmith/*", "node_modules/*", "*-raw.mp4", "*-raw.webm", "*.jsonl", "*.DS_Store"]
    args = ["s3", "sync", str(VIDEO), f"{BUCKET}/video", "--delete", "--only-show-errors"]
    for e in excludes:
        args += ["--exclude", e]
    aws(*args, capture=False)
    print("synced", VIDEO, "->", f"{BUCKET}/video")


USER_DATA = r"""#!/bin/bash
exec > /var/log/farm.log 2>&1
set -x
export HOME=/root DEBIAN_FRONTEND=noninteractive
NAME="{name}"; B="{bucket}"
apt-get update -y
apt-get install -y ca-certificates curl unzip libnss3 libatk1.0-0t64 libatk-bridge2.0-0t64 libcups2t64 libdrm2 \
  libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 libxrandr2 libgbm1 libasound2t64 libpango-1.0-0 libcairo2
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt-get install -y nodejs
snap install aws-cli --classic
export PATH=$PATH:/snap/bin
aws s3 sync "$B/video" /work/video --only-show-errors
cd /work/video && npm ci --no-audit --no-fund
mkdir -p out
for ID in {ids}; do
  if npx remotion render src/index.ts "Code$ID" "out/$ID-code.mp4" --concurrency=100% --log=error; then
    aws s3 cp "out/$ID-code.mp4" "$B/renders/$ID-code.mp4" --only-show-errors && echo "$ID ok" >> /var/log/farm-done
  else
    echo "$ID FAILED" >> /var/log/farm-done
  fi
  aws s3 cp /var/log/farm-done "$B/status/$NAME.txt" --only-show-errors
done
aws s3 cp /var/log/farm.log "$B/status/$NAME.log" --only-show-errors
shutdown -h now
"""


def launch(ids, machines):
    machines = max(1, min(machines, len(ids), 20))
    shares = [ids[i::machines] for i in range(machines)]
    subnet = aws("ec2", "describe-subnets", "--filters", "Name=default-for-az,Values=true",
                 "--query", "Subnets[0].SubnetId", "--output", "text").strip()
    stamp = time.strftime("%m%d-%H%M")
    for n, share in enumerate(shares, 1):
        name = f"{TAG}-{stamp}-{n:02d}"
        ud = USER_DATA.format(name=name, bucket=BUCKET, ids=" ".join(share))
        out = aws("ec2", "run-instances", "--image-id", AMI, "--instance-type", TYPE, "--count", "1",
                  "--subnet-id", subnet, "--iam-instance-profile", f"Name={PROFILE}",
                  "--instance-initiated-shutdown-behavior", "terminate",
                  "--block-device-mappings", '[{"DeviceName":"/dev/sda1","Ebs":{"VolumeSize":60,"VolumeType":"gp3","DeleteOnTermination":true}}]',
                  "--tag-specifications", f"ResourceType=instance,Tags=[{{Key=Name,Value={name}}},{{Key=Project,Value=mobilewright-course}},{{Key=Role,Value={TAG}}}]",
                  "--user-data", ud, "--query", "Instances[0].InstanceId", "--output", "text")
        print(f"{name} {out.strip()}: {' '.join(share)}")


def status():
    out = aws("ec2", "describe-instances", "--filters", f"Name=tag:Role,Values={TAG}",
              "Name=instance-state-name,Values=pending,running,stopping,shutting-down",
              "--query", "Reservations[].Instances[].[Tags[?Key=='Name']|[0].Value,State.Name,InstanceId]", "--output", "text")
    print("machines still up:\n" + (out.strip() or "  none"))
    done = subprocess.run(["aws", "s3", "ls", f"{BUCKET}/renders/"], capture_output=True, text=True).stdout
    print(f"renders in S3: {len([l for l in done.splitlines() if l.endswith('.mp4')])}")
    for f in subprocess.run(["aws", "s3", "ls", f"{BUCKET}/status/"], capture_output=True, text=True).stdout.split():
        if f.endswith(".txt"):
            txt = subprocess.run(["aws", "s3", "cp", f"{BUCKET}/status/{f}", "-"], capture_output=True, text=True).stdout
            bad = [l for l in txt.splitlines() if "FAILED" in l]
            if bad:
                print(f"  {f}: {', '.join(bad)}")


def collect():
    aws("s3", "sync", f"{BUCKET}/renders", str(VIDEO / "out"), "--only-show-errors", capture=False)
    print("collected into", VIDEO / "out")


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "sync":
        sync()
    elif cmd == "launch":
        args = sys.argv[2:]
        m = 10
        if "--machines" in args:
            i = args.index("--machines")
            m = int(args[i + 1])
            args = args[:i] + args[i + 2:]
        launch(args, m)
    elif cmd == "status":
        status()
    elif cmd == "collect":
        collect()
