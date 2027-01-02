const $ = s => document.querySelector(s);

/* 1. The decision. It says what a yes does, and what it does not do. */
const ask = { title: $('#ask'), text: $('#ask-text'), rev: $('#rev'), yes: $('#yes'), no: $('#no'), again: $('#again') };
const first = { title: ask.title.textContent, text: ask.text.textContent };
function answer(title, text, rev) {
  ask.title.textContent = title; ask.text.textContent = text; ask.rev.textContent = rev;
  ask.yes.hidden = ask.no.hidden = true; ask.again.hidden = false; ask.again.focus({ preventScroll: true });
}
ask.yes.onclick = () => answer('Accepted. Not published.', 'The post is in the library. To publish it, Mira asks you again, with the account, the time and the cost.', '6, accepted');
ask.no.onclick = () => answer('Sent back to Ira.', 'Revision 6 stays as it is. She makes a new one and asks you again.', '6, sent back');
ask.again.onclick = () => {
  ask.title.textContent = first.title; ask.text.textContent = first.text; ask.rev.textContent = '6';
  ask.yes.hidden = ask.no.hidden = false; ask.again.hidden = true; ask.yes.focus({ preventScroll: true });
};

/* 2. The plan. It runs until it reaches the job that only you can finish, and stops there. */
const state = $('#plan-state'), start = $('#start'), steps = [['facts', 'time'], ['story', 'caption'], ['check']];
const job = id => $(`[data-job="${id}"]`), still = matchMedia('(prefers-reduced-motion: reduce)');
const wait = () => new Promise(r => setTimeout(r, still.matches ? 0 : 1300));
const names = new Map([...document.querySelectorAll('[data-job]')].map(li => [li, li.querySelector('small').textContent]));
start.onclick = async () => {
  if (start.getAttribute('aria-disabled') === 'true') return;
  start.setAttribute('aria-disabled', 'true'); start.textContent = 'Running';
  document.querySelectorAll('.graph .on').forEach(p => p.classList.remove('on'));
  names.forEach((name, li) => { li.className = ''; li.querySelector('small').textContent = name; });
  let done = 0;
  for (const ids of steps) {
    for (const id of ids) { job(id).className = 'run'; document.querySelectorAll(`[data-to="${id}"]`).forEach(p => p.classList.add('on')); }
    state.textContent = `${done} of 7 jobs done.`;
    await wait();
    for (const id of ids) { job(id).className = 'done'; done++; }
  }
  document.querySelectorAll('[data-to="accept"]').forEach(p => p.classList.add('on'));
  job('accept').className = 'you'; job('accept').querySelector('small').textContent = 'Needs you';
  state.textContent = `${done} of 7 jobs done. Mira stops here, because this decision is yours.`;
  start.removeAttribute('aria-disabled'); start.textContent = 'Play it again';
};

/* 3. The screens. */
const shots = {
  build: ['Read the code in plain words, edit it, and see the real page change beside it.', 'The Build screen: files on the left, code with notes in plain words in the middle, and a phone preview on the right.'],
  studio: ['Cut a video, set the captions, and see which facts it states.', 'The Studio screen: a tall video preview with a red star, pictures to choose from, and a timeline with scenes and captions.'],
  promote: ['Plan an ad with a spending cap. It cannot start without your yes.', 'The Promote screen: the audience on the left, two ads side by side, and a spending cap below them.'],
  home: ['Open your day on the one thing that needs you.', 'The Home screen: a box to tell Mira what you want, three running tasks, and the launch post that waits for a yes.'],
};
const tabs = [...document.querySelectorAll('[role=tab]')];
function open(tab, focus) {
  const id = tab.dataset.shot, [text, alt] = shots[id];
  tabs.forEach(t => { t.setAttribute('aria-selected', t === tab); t.tabIndex = t === tab ? 0 : -1; });
  $('#shot').setAttribute('aria-labelledby', tab.id);
  $('#shot-text').textContent = text; $('#shot-img').src = $('#shot-link').href = `assets/screen-${id}.webp`; $('#shot-img').alt = alt;
  if (focus) tab.focus();
}
tabs.forEach((t, i) => {
  t.onclick = () => open(t);
  t.onkeydown = e => { const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (to !== undefined) { e.preventDefault(); open(tabs[(to + tabs.length) % tabs.length], true); } };
});
