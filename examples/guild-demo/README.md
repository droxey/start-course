# Build your first guild

This is an eight-slide Reveal.js lesson for the open-source [guild-demo](https://github.com/example-org/guild-demo) project. It walks through two agents turning a sample GitHub issue into a Git lab that can be graded. **Slides 1 to 7 form the core walkthrough. Slide 8 is an optional reuse discussion.**

## Present or edit

1. Extract this folder and open it in a terminal. Start the local server.

   ~~~sh
   python3 -m http.server 8000 --bind 127.0.0.1
   ~~~

1. Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) in your browser. Move between slides with the arrow keys or on-screen controls. Leave the server terminal running. Open a second Bash-compatible terminal in this folder for the Git lab commands.
1. Edit **slides.md** and refresh the browser. Separate slides with `---` on its own line and a blank line on each side. Each slide ends with a **Notes:** section containing the spoken script, demonstration cues, and sources. The diagrams are editable HTML within the Markdown. Use **theme.css** for appearance and **deck.js** for the practice replay.
1. Press **S** in the browser for Reveal’s separate speaker view, or click **Read notes** for the script in the main window. Allow the speaker popup if your browser prompts you.

This bundle includes the pinned Reveal.js **6.0.2** runtime and its Markdown and Notes plugins. The deck runs offline. The presenter view uses the local server. To rebuild a standalone HTML copy, run the following command.

~~~sh
python3 build_standalone.py
~~~

## Run the example

Slide 7 replays the review of two fixed practice drafts with a simple rubric. The Git demo creates and verifies an actual local commit. The live Guild-demo walkthrough uses the same ticket and prompts on a running instance with a connected model. Slide 8 discusses reusing the approved work and role configuration after the core exercise.

~~~sh
python3 practice/git_lab.py demo
~~~

See [practice/guide.md](practice/guide.md) for the issue, copy-ready prompts, learner commands, submission requirements, beginner and stretch routes, and recovery guidance. Both routes submit the same branch name and full commit SHA, checked against the same Git requirements. The optional reuse discussion does not add a required deliverable. Speaker notes are written for a later recording pass. The deck does not include generated narration.

## Rehearse the delivery

The guide proposes a **30-minute core rehearsal budget**: 2 minutes for the ticket, 5 for role setup, 8 for draft/review/inspection/revision and the completed Git demonstration, 10 for the Git learner exercise, 3 for debrief, and 2 for buffer. The instructor demonstration is included in the eight-minute block. The following ten minutes belong to learner work. This estimate is provisional and has not been measured with learners. It assumes guild-demo, its connected model, a selectable machine, Python 3, Git 2.28 or later, and a Bash-compatible terminal already work. Installation, machine connection, and account setup are outside the budget.

Narration and live demonstration occur within those blocks. The live sequence needs four sequential model replies, so record their times along with role setup, inspection, the Git demonstration, and learner work. The optional eighth slide adds an unmeasured **3 to 5 minutes after the core**, outside the 30-minute total. Update the guide and speaker notes together if rehearsal changes the budget. Use at most the shared two-minute buffer for delays. Then use the fixed samples, record which live work remains unfinished, and preserve the learner-work block.

After editing, rebuild the standalone HTML with `python3 build_standalone.py`. Review the core slide order, the optional-slide label, the practice replay, and the speaker notes before presenting or recording. Keep the Markdown source and guide with the standalone copy so learners can use the commands and instructors can revise the lesson.

## References

- [Reveal.js 6.0.2 release](https://github.com/hakimel/reveal.js/releases/tag/6.0.2)
- [Reveal Markdown](https://revealjs.com/markdown/) and [Speaker View](https://revealjs.com/speaker-view/)
- [Your first guild](https://docs.guild-demo/getting-started/first-guild)
