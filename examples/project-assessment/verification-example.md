# Instructor example of O4 evidence

This is a model of the evidence format, not a student submission.

Original input in `dinner.json`:

```json
[{"name":"potatoes","needed":4,"have":1},{"name":"lemons","needed":2,"have":1}]
```

Change only potatoes' `have` value from 1 to 4.

Prediction: the changed output will be one line, `lemons: 1`. Potatoes now have a shortage of 4 - 4 = 0, so the positive-only condition excludes them. Lemons still have a shortage of 2 - 1 = 1.

Changed input:

```json
[{"name":"potatoes","needed":4,"have":4},{"name":"lemons","needed":2,"have":1}]
```

Command: `python3 shopping.py dinner.json`

Expected and replayed output:

```text
lemons: 1
```

Reviewer near misses: no prediction or changed input means missing evidence; a prediction that includes `potatoes: 0` without acknowledging and correcting the mismatch means revise; a replay that differs from the claimed result means revise. A matching replay plus a correct explanation demonstrates O4 on this case, not independent authorship.
