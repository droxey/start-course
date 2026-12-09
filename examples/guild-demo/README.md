# Build your first guild

This is an eight-slide Reveal.js lesson for the open-source [guild-demo](https://github.com/example-org/guild-demo) project. It walks through two agents turning a sample GitHub issue into a Git lab that can be graded.

## Present or edit

1. Extract this folder and open it in a terminal. Start the local server.

   ~~~sh
   python3 -m http.server 8000 --bind 127.0.0.1
   ~~~

2. Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) in your browser. Move between slides with the arrow keys or on-screen controls.
3. Edit **slides.md** and refresh the browser. Separate slides with `---` on its own line and a blank line on each side. Each slide ends with a **Notes:** section containing the spoken script, demonstration cues, and sources. The diagrams are editable HTML within the Markdown. Use **theme.css** for appearance and **deck.js** for the practice replay.
4. Press **S** in the browser for Reveal’s separate speaker view, or click **Read notes** for the script in the main window. Allow the speaker popup if your browser prompts you.

This bundle includes the pinned Reveal.js **6.0.2** runtime and its Markdown and Notes plugins. The deck runs offline. The presenter view uses the local server. To rebuild a standalone HTML copy, run the following command.

~~~sh
python3 build_standalone.py
~~~

## Run the example

Allow 30 minutes for slides 1–6 and the slide 8 assignment, or 33 minutes including slide 7. The [walkthrough timing and assignment](practice/guide.md) cover setup checks, model replies, learner work, and retries.

The last slide replays the review of two practice drafts with a simple rubric. The Git demo creates and verifies an actual local commit. The live Guild-demo walkthrough uses the same ticket and prompts on a running instance with a connected model.

~~~sh
python3 practice/git_lab.py demo
~~~

See [practice/guide.md](practice/guide.md) for the issue, copy-ready prompts, and learner commands. Speaker notes are written for a later recording pass.

## References

- [Reveal.js 6.0.2 release](https://github.com/hakimel/reveal.js/releases/tag/6.0.2)
- [Reveal Markdown](https://revealjs.com/markdown/) and [Speaker View](https://revealjs.com/speaker-view/)
- [Your first guild](https://docs.guild-demo/getting-started/first-guild)
