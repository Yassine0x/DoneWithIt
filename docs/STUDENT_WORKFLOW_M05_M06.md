# Student forks and safe module transitions

origin must be your personal fork. The public course repository is upstream; the private solution repository is never a student remote. No pull request or merging previous modules is required.

## Preserve unfinished work

```sh
git status
git remote -v
```

Commit intentional exercise changes on your own work branch using the file-specific commands in the brief, or explicitly preserve unfinished work with git stash push -u. Keep the stash until you have resumed and checked it on the original work branch. Do not discard work to switch modules.

## If your fork already contains the module branch

```sh
git fetch origin
git switch m05
# For the next module, after saving work:
git switch m06
npm ci
npx expo start --clear
```

If no local branch exists but origin/m05 or origin/m06 exists, git switch --track origin/m05 (or origin/m06) creates it. A branch switch with uncommitted changes may be refused: preserve those changes first.

## If the public course added a branch after you forked

Fetching origin only fetches your fork, not newly added course branches. Verify remotes first. Add upstream only if it does not exist:

```sh
git remote add upstream https://github.com/ZakyB/DoneWithIt.git
git fetch upstream
# Create only the branch you do not already have:
git switch --no-track -c m05 upstream/m05
git push -u origin m05
# Independently, later:
git switch --no-track -c m06 upstream/m06
git push -u origin m06
```

Check that origin is your own fork before pushing. If upstream already exists, inspect its URL instead of adding it again. Course branches must first be published by the instructor; a missing upstream branch is not fixed by merging your previous module.

Optionally start an exercise work branch with git switch -c work/m05 (or work/m06). Each brief supplies an explicit git add list, diff review and meaningful commit. Push only to origin, your personal fork. The examples below use git push -u origin HEAD, which publishes your current named work branch.
