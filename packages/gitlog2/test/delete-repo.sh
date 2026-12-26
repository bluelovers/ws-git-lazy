#!/bin/bash
REPO="test-repo.git"
rm -rf test-repo-clone
git clone $REPO test-repo-clone
cd test-repo-clone
git config --local user.email "you@example.com"
git config --local user.name "Your Name"
git checkout new-branch
git checkout master