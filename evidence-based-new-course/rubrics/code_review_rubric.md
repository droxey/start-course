# Code review rubric

Use this rubric for a peer review or an instructor review.
Shared hard rules and defaults live in the [rubric index](./README.md).
Copy `rubrics/README.md`, the index, with this rubric.

Project: ___________________________________

Review date: ___________________________________

Target knowledge for this assignment: `<Name one target in plain words>`

Visible evidence for the target: `<Name the file, note, test, or demo action>`

AI boundary: `<State allowed AI use, the disclosure step, and unaided work>`

See the index for the default boundary and the AI log.

Check each `☐` you can see in the work.
Change it to `☑` in the private filled copy.
Comment count earns no points.
One clear finding with a check beats ten vague comments.

## Product quality

This table grades the code under review.
It does not prove what the author learned.
The evidence table below does that work.

| Aspect of code quality | Not yet | Partial | Demonstrated |
| ---------------------- | ------- | ------- | ------------ |
| Readability and formatting. Names, casing, line complexity, formatting, and comments. | ☐ Names hide what values hold<br>☐ Casing changes without a reason<br>☐ Long lines hide more than one step<br>☐ Formatting fights the reader<br>☐ Hard code has no note on why it works this way | ☐ Most names say what values hold<br>☐ Casing follows the course style<br>☐ Most lines hold one clear step<br>☐ A formatter or a stated style keeps the layout readable<br>☐ Some hard code has a useful note | ☐ Names say what values hold and what functions return<br>☐ Casing follows the language convention<br>☐ Each line holds one clear step<br>☐ Formatting stays consistent across the change<br>☐ Comments explain why, where the code cannot show it |
| Organization and modularity. Coupling, abstraction, and side effects. | ☐ One function or class holds jobs that change for different reasons<br>☐ Repeated code must change in many places<br>☐ Functions reach into global state without saying so | ☐ Code splits into functions or classes<br>☐ Some shared work sits in one place<br>☐ Most side effects are easy to find | ☐ Each function or class has one clear job<br>☐ A change in one place does not ripple through the rest<br>☐ Abstraction removes real repeated work<br>☐ Inputs, outputs, and side effects are clear at the call site |
| Effectiveness of solution. Does it solve the problem? | ☐ Solves some typical input cases<br>☐ Misses the edge cases the assignment names | ☐ Solves most typical input cases<br>☐ Solves some named edge cases | ☐ Solves the typical cases the assignment names<br>☐ Solves the named edge cases<br>☐ Fails in a clear way on input the assignment rules out |
| Standard library and conventions. Existing functions and language conventions. | ☐ Rebuilds standard library work with no course reason<br>☐ Breaks language conventions the course taught | ☐ Uses the standard library in some fitting places<br>☐ A few rebuilt parts could use a library call | ☐ Uses the standard library where it makes the code clearer<br>☐ Says why when the assignment asks for a hand built version<br>☐ Follows the language conventions the course taught |
| Testing and error handling. Robustness, errors, and exceptions. | ☐ Little or no automated testing<br>☐ Tests use one easy input<br>☐ Errors crash the program or vanish | ☐ Tests cover typical input cases<br>☐ Test inputs vary in a useful way<br>☐ The code handles some named errors | ☐ Tests cover the typical cases the assignment names<br>☐ Tests cover the named edge cases<br>☐ A failing test names the broken behavior<br>☐ The code handles the named errors and keeps the message useful |
| Algorithmic complexity. Resource use and large inputs. | ☐ Repeats work inside a loop with no reason<br>☐ The approach will not hold up on the course test input | ☐ Some repeated work remains, with small cost<br>☐ The approach holds up on the course test input | ☐ Avoids repeated work where the cost is real<br>☐ The data structure fits the lookup or update pattern<br>☐ A short note states the time and space cost |

Grade complexity only when the course taught it.
Grade a hand built structure on the course goal.
Do not mark it down for skipping a library call.
The assignment may ask for the hand built version on purpose.

Passing tests support the effectiveness and testing rows.

## Evidence of learning

| Evidence row | Not yet | Partial | Demonstrated |
| ------------ | ------- | ------- | ------------ |
| Named target knowledge: `<Target>` | ☐ The named evidence is missing<br>☐ Or the work shows a different skill | ☐ The evidence is present in part<br>☐ One key choice has no reason yet | ☐ `<Visible evidence>` is present<br>☐ The author names the choice and the tradeoff<br>☐ The evidence matches the code that runs |
| Reviewer evidence | ☐ Comments name no file or line<br>☐ Comments give taste with no risk or check | ☐ Findings name a file and line<br>☐ Some findings name the risk | ☐ Each finding names a file and line<br>☐ Each finding names the risk or the broken case<br>☐ Each finding gives a test, input, or check<br>☐ The review names one thing that works and why |
| Author uptake | ☐ No reply to the review<br>☐ Or replies with no test and no reason | ☐ Names a reviewer idea<br>☐ Says what changed, with no check yet | ☐ Names one reviewer idea<br>☐ Says what the author tested<br>☐ Shows what changed, or why the author rejected the idea<br>☐ Links the commit or test that proves it |
| Individual demo, for a graded project. 5 to 7 minutes, unaided, live by default | ☐ Cannot make the small change yet<br>☐ Or needs AI or a teammate to do it | ☐ Makes part of the change<br>☐ Or answers the delayed question in part | ☐ Makes one small current change without help<br>☐ Answers one short delayed question<br>☐ Shows a check that the change works |

Keep the demo row when this review sits inside a graded project.
A review with no graded project can drop the demo row.
Write that reason in the assignment.
Author uptake is the peer-uptake artifact for a team project.
The author still replies to the instructor review.

## Process floor and points

The assignment sets the points for each row before work starts.
State the passing score in the assignment.
Keep the demo as its own row in that total.

Process floor: `<Sample. Five commits per person, a review by the due date, or none>`
The course may set the floor.

## Repair, retry, and access

Retry window for this course: `<Window>`
See the index for repair, retry, access, and makeup rules.
A review can arrive as text, audio with a transcript, or a live walkthrough.
Grade the finding and the check.
