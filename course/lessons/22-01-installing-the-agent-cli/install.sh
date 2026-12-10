# 1. Install the Agent CLI once, for every project
npm install -g @mobilewright/cli@latest

# 2. Is it there, and can it see the phones?
mobilewright-cli --help
mobilewright-cli devices

# 3. Optional: add the CLI's skill to this project
mobilewright-cli install
