# Peer uptake

Default: one peer uptake artifact per team project. Name a peer idea, what you tested, and what changed. A clear reason to reject the idea also counts.

## Example that changed the work

Peer idea: run the agent on one file at a time for the refactor. Our first run touched nine files.

What we tested: we reset the branch. We ran the same refactor on the auth module only. We kept the old tests.

What changed: the diff fell from nine files to two. One test failed and pointed at a real session bug. We kept the small diff and fixed the bug.

Evidence: link the two branch diffs and the failed test run in the project note.

## Example that rejected the idea

Peer idea: add a vector database for the help search.

What we tested: we searched the 40 help pages with plain text search first. All ten test queries found the right page.

Why we rejected it: the corpus is small. A new service adds cost and a new failure point. We will revisit it if the corpus grows or search starts to miss.

## What earns no credit

"Great feedback, we used it" names no idea and no test. Praise is not uptake. The artifact must let a reviewer see the idea, the test, and the result.
