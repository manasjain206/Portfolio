#!/usr/bin/env bash
# Publish the portfolio to GitHub Pages.
set -e
cd "$(dirname "$0")"

echo
echo "  Portfolio deploy"
echo "  ----------------"

command -v git >/dev/null || { echo "  git is not installed."; exit 1; }

[ -d .git ] || { echo "  Setting up the repository for the first time..."; git init -q; git branch -M main; }

if ! remote=$(git remote get-url origin 2>/dev/null); then
  default="https://github.com/manasjain206/Portfolio.git"
  echo
  echo "  Linking the GitHub repository."
  read -r -p "  Repository URL (Enter for $default): " url
  url=${url:-$default}
  git remote add origin "$url"
  remote="$url"
fi

read -r -p "  What changed? (Enter for 'Update portfolio'): " msg
msg=${msg:-Update portfolio}

git add -A
if git diff --cached --quiet; then
  echo "  Nothing has changed since the last deploy."
else
  git commit -q -m "$msg"
  echo "  Committed: $msg"
fi

echo "  Pushing to $remote ..."
git push -u origin main

echo
echo "  Done. The live site updates in about a minute."
echo "  https://manasjain206.github.io/Portfolio/"
echo "  First time only: GitHub -> Settings -> Pages -> Source: Deploy from a branch, Branch: main, Folder: / (root)."
