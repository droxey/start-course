# Core Data Structures and Algorithms

## Coding challenge scoring rubrics

> Filled example of the [project rubric template](./project_rubric_template.md).
> Shared hard rules and defaults live in the [rubric index](./README.md).
> Copy `rubrics/README.md`, the index, with this rubric.

### Word Jumble project submission (13 points to pass)

Target knowledge: pick a data structure for anagram lookup and defend the cost.

Visible evidence for the target: a short design note in the README.
The note names the structure, the lookup key, and the time and space cost.
The note also points to the code that builds the structure.

AI boundary: disclosed AI may support building and repair.
Write the disclosure in the README.
Name what the AI touched and what you checked yourself.
The demo, the delayed question, and any retry stay unaided.

Process floor: five commits per person that show the work in steps.

Retry window: 7 days after the score comes back.

Opt-outs for this project: no peer-uptake row.
This example is solo work, so no peer idea exists to test.
A team version adds the peer-uptake row from the template.
That version needs 16 points to pass.

Four rows at 3 points each make 12 points.
The process floor adds 1 point.
So this solo version needs 13 points to pass.

| | 0<br>Did not meet expectations | 1<br>Met some expectations | 2<br>Met most expectations | 3<br>Met all expectations | 4<br>Exceeded expectations |
| - | :-: | :-: | :-: | :-: | :-: |
| **Functional solution**<br><br>● Solves the first 4 words of the jumble<br>● Runs in 20 seconds or less on the course test input | The code does not run, or it solves none of the first 4 words, or it takes more than 20 seconds on the course test input | The code solves 1 or 2 of the first 4 words in 20 seconds or less | The code solves 3 of the first 4 words in 20 seconds or less | The code solves the first 4 words in 20 seconds or less | The code solves the first 4 words and the final jumble phrase in 10 seconds or less |
| **Code and tests**<br><br>● Runs from a clean clone<br>● Tests cover the named edge cases | The README steps do not run the code, and no test runs | The code runs with help from the author, or one easy test runs | The code runs from a clean clone. Tests cover a typical jumble, with a named edge case still missing | The code runs from a clean clone. Tests cover a typical jumble, a word with repeated letters, and a jumble with no match | Tests also cover two real words that share the same letters, and a failing test names the broken behavior |
| **Named target knowledge: anagram lookup**<br><br>● A course algorithm or data structure does the lookup<br>● The README design note defends the choice | The design note is missing, or the code checks every dictionary word for each jumble with no course structure | The note names a structure, with no lookup key and no cost yet | The note names the structure and the key, such as sorted letters or letter counts. One cost or tradeoff is still missing | The note names the structure, the key, and the time and space cost. It says why the key groups anagrams together. It points to the code that builds the structure | The note also runs one real alternative on the same dictionary. It says when each approach wins, with the input size stated |
| **Individual demo**<br><br>● 5 to 7 minutes, unaided, live by default<br>● One small current change<br>● One short delayed question | You cannot start the change, or you need AI or a teammate | You find the lookup code and state a plan, with the change not working yet | You make the change work, with the delayed question answered in part | You make the small change, show a check, and answer the delayed question | You also predict the result before the check and name the next case to test |

## What the demo looks like

The instructor picks one small change at demo time.
Examples sit below.
The real change can differ from these examples.

1. Make the solver treat `Listen` and `silent` as the same jumble.
2. Add one new word to the dictionary and solve its jumble.
3. Return every match when two words share the same letters.

You show a test or a run that proves it works.
One delayed example asks when a list beats a hash table.
Another example asks what a hash collision costs you.

Runtime sits in the functional row only.
The course test input and setup stay the same for each student.
A fast run alone never earns the target row.
The design note and the demo show what you know.

Lines of code earn no points here.
A short solver with a clear key can earn full points.
A long solver with no design note cannot earn the target row.

Scores 3 and 4 mean demonstrated.
Score 2 means partial.
Scores 0 and 1 mean not yet.

## Process floor

| Check | Not yet, 0 points | Met, 1 point |
| ----- | ----------------- | ------------ |
| Five commits per person that show the work in steps | Fewer than five commits, or one dump at the end | Five commits or more, with messages that name each step |

The floor only shows that the work arrived in steps.

## Repair, retry, and access

Say the target row is partial.
The repair is the missing cost in the design note.
Then you get one changed retry within 7 days.
See the index for repair, retry, access, and makeup rules.
You may type, talk, or write your demo answers.
Grade the lookup choice and the check.
