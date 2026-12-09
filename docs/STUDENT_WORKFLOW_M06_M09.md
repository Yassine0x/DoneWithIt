# Student branch transitions: M06 through M09

Use your own fork for origin. The public course repository is upstream. Before switching, run git status and commit your current lab work on its current branch. Never discard changes to make a switch succeed.

Inspect remotes:

~~~powershell
git remote -v
~~~

If upstream does not already exist, add it once:

~~~powershell
git remote add upstream https://github.com/ZakyB/DoneWithIt.git
~~~

Fetch the instructor branches, including branches created after your fork:

~~~powershell
git fetch upstream
git branch --all
~~~

If the local module branch exists, use git switch m07 (replace the module as needed). Otherwise create it directly from the matching upstream starter, without merging previous lab work:

| Module | Command when local branch is absent |
|---|---|
| M06 | git switch -c m06 --track upstream/m06 |
| M07 | git switch -c m07 --track upstream/m07 |
| M08 | git switch -c m08 --track upstream/m08 |
| M09 | git switch -c m09 --track upstream/m09 |

Then set tracking to your own fork and install that branch's dependencies, for example:

~~~powershell
git push -u origin m07
npm ci
npx expo start --clear
~~~

Repeat with m08 or m09. If the branch is not yet published by the instructor, use the matching supplied ZIP folder and wait for its upstream branch before the fetch-based workflow. Never push to upstream. Do not reset, clean, force push or merge unrelated module implementations.

All exercises mount independently. Read-only prerequisites are part of the starter; completing earlier labs is not required. Stage only the exact editable files listed in the exercise.

After changing branches and reinstalling dependencies, --clear rebuilds Metro assets. During verification an inherited font-loading fallback after a branch change disappeared after this restart; no font package or SDK change was necessary.
