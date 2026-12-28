const entries = Array.from(document.querySelectorAll('.entry'));
const filters = document.querySelector('.filters');
const results = document.getElementById('results');
const pair = document.querySelector('.pair');
const movies = Array.from(document.querySelectorAll('.movies video'));
const clipStatus = document.getElementById('clip-status');
const dialog = document.getElementById('viewer');

function pauseInside(entry) {
  for (const video of entry.querySelectorAll('video')) video.pause();
}

function selectCategory(kind) {
  for (const btn of filters.querySelectorAll('button')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.filter === kind));
  }
  let count = 0;
  for (const entry of entries) {
    entry.hidden = kind !== 'all' && entry.dataset.kind !== kind;
    if (entry.hidden) {
      pauseInside(entry);
      entry.open = false;
    } else count++;
  }
  results.textContent = count + ' projects shown';
}

filters.hidden = false;
filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  selectCategory(button.dataset.filter);
  if (entries.some(entry => entry.hidden && '#' + entry.id === location.hash)) {
    history.replaceState(null, '', '#projects');
  }
});

function setUpMedia(entry) {
  for (const source of entry.querySelectorAll('source[data-src]')) {
    const video = source.parentElement;
    video.preload = 'metadata';
    source.src = source.dataset.src;
    delete source.dataset.src;
    video.load();
  }
}

for (const entry of entries) {
  entry.addEventListener('toggle', () => {
    if (entry.open) setUpMedia(entry);
    else pauseInside(entry);
  });
  entry.querySelector('summary').addEventListener('click', () => {
    const hash = '#' + entry.id;
    if (!entry.open) {
      history.replaceState(null, '', hash);
      requestAnimationFrame(() => {
        if (!entry.open) return;
        const header = entry.querySelector('summary').getBoundingClientRect();
        const spaceBelow = window.innerHeight - header.bottom;
        if (spaceBelow < Math.min(235, window.innerHeight * .45)) {
          entry.scrollIntoView({block: 'start'});
        }
      });
    } else if (location.hash === hash) history.replaceState(null, '', '#projects');
  });
}

function showEntry(id, focus) {
  // Bookmarks from the previous homepage still open the original studies.
  if (id === 'concepts' || id === 'cognate-modes') {
    location.replace('/notebook/#' + id);
    return;
  }
  const entry = entries.find(item => item.id === id);
  if (!entry) return;
  if (entry.hidden) selectCategory('all');
  for (const item of entries) if (item !== entry) item.open = false;
  entry.open = true;
  if (focus) entry.querySelector('summary').focus({preventScroll:true});
  entry.scrollIntoView({block:'start'});
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const hash = link.hash;
  if (!entries.some(item => hash === '#' + item.id)) return;
  event.preventDefault();
  if (hash !== location.hash) history.pushState(null, '', hash);
  showEntry(hash.slice(1),true);
});
window.addEventListener('hashchange', () => showEntry(location.hash.slice(1),true));
if (location.hash) showEntry(location.hash.slice(1),false);

for (const demo of document.querySelectorAll('.interactive')) {
  const controls = demo.querySelectorAll('[data-inspect]');
  const notes = demo.querySelectorAll('[data-note]');
  for (const button of controls) {
    button.addEventListener('click', () => {
      for (const other of controls) other.setAttribute('aria-pressed',String(button === other));
      for (const note of notes) note.hidden = note.dataset.note !== button.dataset.inspect;
    });
  }
}

if (typeof dialog.showModal === 'function') {
  for (const link of document.querySelectorAll('[data-image]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const img = dialog.querySelector('img');
      img.src = link.href;
      img.alt = link.querySelector('img').alt;
      dialog.querySelector('#image-label').textContent = link.parentElement.querySelector('figcaption').textContent;
      dialog.showModal();
    });
  }
  dialog.querySelector('button').addEventListener('click',() => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    }
  });
}

// Both clips include setup screens. Their media fragments point to gameplay.
const comparisonStart = movies.map(clip => {
  const source = clip.querySelector('source');
  return Number((source.dataset.src || source.src).split('#t=')[1]);
});
let comparisonStarted = false;
pair.hidden = false;
function updatePlayLabel() {
  if (movies.some(clip => !clip.paused)) pair.textContent = 'Pause both';
  else if (movies.some(clip => clip.ended)) pair.textContent = 'Replay comparison';
  else pair.textContent = comparisonStarted ? 'Resume both' : 'Compare gameplay';
}
function showPlaybackLink() {
  clipStatus.textContent = 'If a clip won’t load here, use the original recordings link.';
}
for (const clip of movies) {
  for (const action of ['play','pause','ended']) clip.addEventListener(action, updatePlayLabel);
  clip.querySelector('source').addEventListener('error',showPlaybackLink);
}
pair.addEventListener('click', async () => {
  clipStatus.textContent = '';
  if (movies.some(clip => !clip.paused)) {
    movies.forEach(clip => clip.pause());
    return;
  }
  try {
    const restart = !comparisonStarted || movies.some(clip => clip.ended);
    comparisonStarted = true;
    await Promise.all(movies.map((clip, index) => {
      if (restart) clip.currentTime = comparisonStart[index];
      return clip.play();
    }));
  } catch (error) {
    if (error.name !== 'AbortError') showPlaybackLink();
  }
});
