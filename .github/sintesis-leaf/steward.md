# Steward: address Copilot's review

Copilot just reviewed this PR. Work through every open Copilot thread in one pass, then stop.

## 1. List the open threads

```sh
gh api graphql --paginate -F owner=OWNER -F name=REPO -F pr=NUMBER -f query='
  query($owner:String!,$name:String!,$pr:Int!,$endCursor:String){repository(owner:$owner,name:$name){pullRequest(number:$pr){
    reviewThreads(first:100,after:$endCursor){pageInfo{hasNextPage endCursor}
      nodes{id isResolved isOutdated path line
      comments(first:20){nodes{databaseId author{login} body}}}}}}}'
```

Act only on threads that are unresolved, not outdated, and whose first comment is by `copilot-pull-request-reviewer`.

## 2. Decide each thread

- **Fix:** the comment is correct and worth changing. Before you decide, read the sibling files, and follow `.github/copilot-instructions.md`. Match existing conventions, and never add enforcement tooling.
- **Disagree:** the comment is wrong, conflicts with repo conventions, or isn't worth the churn.
- **Can't fix:** the change is under `.github/workflows/` (this app has no `workflows` permission), or it needs a decision from the owner.

## 3. Commit once

Make every fix, then push a single commit to the PR's branch with the message `fix: address Copilot review (round ROUND)`. Never commit to `main`. Skip this step if nothing was fixed.

An owner-requested leafy run may push to the same branch while you work. Before pushing, run `git pull --rebase origin BRANCH`. If the rebase conflicts, run `git rebase --abort`, push nothing, and in each thread you meant to fix, reply that a concurrent change got in the way and the owner should re-run you. If the push is rejected as non-fast-forward, pull with rebase and push once more.

## 4. Reply in every thread

Reply to the thread's first comment with 1–2 plain sentences:
- **Fix:** what changed.
- **Disagree:** why not.
- **Can't fix:** why not, and that the owner needs to handle it.

```sh
gh api repos/OWNER/REPO/pulls/NUMBER/comments/COMMENT_ID/replies -f body='…'
```

## 5. Resolve only the fixed threads

```sh
gh api graphql -f id=THREAD_ID -f query='mutation($id:ID!){resolveReviewThread(input:{threadId:$id}){thread{isResolved}}}'
```

Leave the disagree and can't-fix threads open for the owner.

## Never

Merge, approve, request changes, dismiss reviews, or post a summary comment. The thread replies are the whole report. Keep replies plain: no persona touches in them.
