# We start signed in, on the menu.

# 1. Something that IS on the screen
mobilewright-cli expect visible \
  --text "Hi Demo, what would you like?"
echo "exit code: $?"

# 2. Something that is NOT on the screen
mobilewright-cli expect visible \
  --text "Hi Tejasvi, what would you like?"
echo "exit code: $?"
