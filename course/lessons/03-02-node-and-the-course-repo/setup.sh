# 1. Node.js 22.12 or newer (Homebrew: https://brew.sh)
brew install node@22
brew link --force node@22
node -v
npm -v

# 2. The course project
git clone <your copy of this repository>
cd mobilewright-course
npm ci

# 3. Mobilewright, the copy inside this project
npx mobilewright --version
