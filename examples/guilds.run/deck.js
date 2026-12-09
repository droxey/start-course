const notesDialog = document.querySelector('#read-notes');
const notesButton = document.querySelector('.notes-toggle');
const portrait = window.matchMedia('(max-aspect-ratio: 3/4)');

function slideSize() {
  return portrait.matches ? { width: 720, height: 980 } : { width: 1280, height: 720 };
}

function showNotes() {
  const slide = Reveal.getCurrentSlide();
  const notes = slide.querySelector('aside.notes');
  const content = notesDialog.querySelector('.notes-content');
  const heading = slide.querySelector('h1, h2');
  const title = heading?.innerText.replace(/\s+/g, ' ').trim() || 'Speaker notes';
  document.querySelector('#notes-title').textContent = title;
  if (notes) {
    content.replaceChildren(...Array.from(notes.childNodes, (node) => node.cloneNode(true)));
  } else {
    content.textContent = 'Add a speaker notes section in slides.md to show it here.';
  }
  notesDialog.scrollTop = 0;
}

function setUpPractice() {
  const practice = document.querySelector('[data-practice]');
  if (!practice) {
    return;
  }
  const draftTitle = practice.querySelector('#practice-label');
  const draftOutput = practice.querySelector('[data-draft-output]');
  const result = practice.querySelector('[data-result]');
  const resultPanel = practice.querySelector('.practice-result');
  const checklist = practice.querySelector('[data-checklist]');
  const buttons = Array.from(practice.querySelectorAll('[data-review]'));
  const tasks = [
    { key: 'branch', pattern: /\bdocs\/support-hours\b/, pass: 'Names docs/support-hours', fail: 'Missing the branch name' },
    { key: 'sha', pattern: /\bfull commit SHA\b/i, pass: 'Asks for the full commit SHA', fail: 'Missing the full commit SHA' }
  ];

  function showDraft(button) {
    const draft = practice.querySelector('template[data-draft="' + button.dataset.review + '"]');
    const draftText = draft.content.textContent.trim();
    draftTitle.textContent = draft.dataset.label;
    draftOutput.textContent = draftText;
    buttons.forEach((choice) => choice.setAttribute('aria-pressed', String(choice === button)));
    return draftText;
  }

  function checkDraft(button) {
    const draftText = showDraft(button);
    const passed = tasks.map((task) => {
      const present = task.pattern.test(draftText);
      practice.querySelector('[data-check="' + task.key + '"]').textContent = present ? task.pass : task.fail;
      return present;
    });
    const ready = passed.every(Boolean);
    result.textContent = ready ? 'Ready' : 'Needs revision';
    resultPanel.dataset.verdict = ready ? 'ready' : 'revise';
    checklist.hidden = false;
  }

  showDraft(buttons[0]);
  buttons.forEach((button) => button.addEventListener('click', () => checkDraft(button)));
}

Reveal.initialize({
  ...slideSize(),
  margin: 0.04,
  center: false,
  hash: true,
  scrollActivationWidth: null,
  controlsTutorial: false,
  slideNumber: 'c/t',
  transition: 'none',
  backgroundTransition: 'none',
  keyboardCondition: (event) => !notesDialog.open &&
    !(event.key === ' ' && event.target?.closest?.('button')),
  plugins: [RevealMarkdown, RevealNotes]
}).then(() => {
  setUpPractice();
  portrait.addEventListener('change', () => Reveal.configure(slideSize()));
  notesButton.hidden = false;
  notesButton.addEventListener('click', () => {
    showNotes();
    notesDialog.showModal();
  });
  Reveal.on('slidechanged', () => {
    if (notesDialog.open) {
      showNotes();
    }
  });
});
