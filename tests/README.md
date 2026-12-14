# Script pack tests

Node test harness for the bundled scripts added on `feature/script-pack`.
It loads each script the way Boop does (top-level code + `main(state)`)
with a mock `ScriptExecution`, asserts the sample input → output cases in
`cases-*.json`, and validates metadata headers, icon names, and script-name
uniqueness against the existing bundled scripts.

Run:

```
node tests/script-pack.test.js
```

Case format: `{"file": "Slugify.js", "input": "...", "expected": "..."}`,
or `{"file": "...", "input": "...", "error": true}` for inputs that must
call `state.postError(...)` and leave the text unchanged.
