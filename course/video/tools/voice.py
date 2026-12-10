#!/usr/bin/env python3
"""Voice lectures with the CourseSmith Tej voice, straight from the command line.

    python3 course/video/tools/voice.py 06-01 06-03 ...   # submit, wait, download each lecture's take

Uses only CourseSmith's voice_take (no scenes, images or renders). Token and URL come from .env
(COURSESMITH_TOKEN, COURSESMITH_URL). Needs `prepare` to have written lectures/<id>/narration.json.
"""
import json, os, subprocess, sys, time, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
VIDEO = ROOT / "course" / "video"
VOICE = "fish-a929fe0d902d4146a828861a11faece5"  # TEJ-VOICE: the owner's voice used for the k6, REST Assured and System Design courses
ENV = dict(l.split("=", 1) for l in (ROOT / ".env").read_text().splitlines() if "=" in l and not l.startswith("#"))
URL, TOKEN = ENV["COURSESMITH_URL"].strip(), ENV["COURSESMITH_TOKEN"].strip()


class MCP:
    def __init__(self):
        self.session = None
        self.n = 0
        self.call("initialize", {"protocolVersion": "2025-06-18", "capabilities": {},
                                 "clientInfo": {"name": "course-voice", "version": "1"}})
        self.notify("notifications/initialized")

    def _post(self, payload):
        headers = {"Authorization": f"Bearer {TOKEN}", "Content-Type": "application/json",
                   "Accept": "application/json, text/event-stream"}
        if self.session:
            headers["Mcp-Session-Id"] = self.session
        req = urllib.request.Request(URL, data=json.dumps(payload).encode(), headers=headers)
        with urllib.request.urlopen(req, timeout=120) as r:
            self.session = r.headers.get("Mcp-Session-Id") or self.session
            body = r.read().decode()
        if not body.strip():
            return None
        if body.lstrip().startswith("{"):
            return json.loads(body)
        # Server-sent events: take the last data line that is a JSON-RPC response.
        msgs = [json.loads(l[5:]) for l in body.splitlines() if l.startswith("data:") and l[5:].strip()]
        return next((m for m in reversed(msgs) if "id" in m), msgs[-1] if msgs else None)

    def notify(self, method):
        self._post({"jsonrpc": "2.0", "method": method})

    def call(self, method, params):
        self.n += 1
        r = self._post({"jsonrpc": "2.0", "id": self.n, "method": method, "params": params})
        if r and "error" in r:
            raise RuntimeError(r["error"])
        return r["result"] if r else None

    def tool(self, name, args):
        res = self.call("tools/call", {"name": name, "arguments": args})
        text = "".join(c.get("text", "") for c in res.get("content", []))
        if res.get("isError"):
            raise RuntimeError(text)
        try:
            data = json.loads(text)
            return data.get("result", data) if isinstance(data, dict) else data
        except json.JSONDecodeError:
            return text


def main(ids):
    """Submits lectures one by one (CourseSmith limits how many voice jobs run at once: when it says
    "Another job is still running" we wait for one to finish and try again), fetches each take as it
    finishes, and never re-submits a lecture that already has a job (lectures/<id>/take_job.txt)."""
    mcp = MCP()
    queue, pending = [], {}
    for lid in ids:
        d = VIDEO / "lectures" / lid
        if (d / "take.json").exists():
            print(f"{lid}: already voiced", flush=True)
        elif (d / "take_job.txt").exists():
            pending[lid] = (d / "take_job.txt").read_text().strip()
        else:
            queue.append(lid)

    def check_pending():
        for lid, job in list(pending.items()):
            st = mcp.tool("get_job", {"job_id": job})
            st = json.loads(st) if isinstance(st, str) else st
            if st.get("status") == "succeeded":
                r = subprocess.run([sys.executable, str(Path(__file__).with_name("lecture.py")), "fetch", lid, job],
                                   cwd=ROOT, capture_output=True, text=True)
                if r.returncode != 0:  # the download can fail once on a slow connection: try again
                    r = subprocess.run([sys.executable, str(Path(__file__).with_name("lecture.py")), "fetch", lid, job],
                                       cwd=ROOT, capture_output=True, text=True)
                print(f"{lid}: {'ready' if r.returncode == 0 else 'FETCH FAILED: ' + r.stderr[-300:]}", flush=True)
                del pending[lid]
            elif st.get("status") in ("failed", "error"):
                print(f"{lid}: voice job failed: {st}", flush=True)
                del pending[lid]

    while queue or pending:
        if queue:
            lid = queue[0]
            narr = json.loads((VIDEO / "lectures" / lid / "narration.json").read_text())
            try:
                job = mcp.tool("voice_take", {"narrations": narr, "voice_id": VOICE})
            except RuntimeError as e:
                if "Another job" not in str(e):
                    raise
                time.sleep(25)
                check_pending()
                continue
            job = json.loads(job) if isinstance(job, str) else job
            (VIDEO / "lectures" / lid / "take_job.txt").write_text(job["job_id"])
            pending[lid] = job["job_id"]
            queue.pop(0)
            print(f"{lid}: submitted {job['job_id']} ({len(narr)} clips)", flush=True)
            continue
        time.sleep(25)
        check_pending()


if __name__ == "__main__":
    main(sys.argv[1:])
