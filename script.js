/* ===== The Star Water Oracle — waitlist page ============================
   Nothing here needs editing except THE CARDS list, immediately below.
========================================================================= */

/* ===== THE CARDS ========================================================
   To swap a card: put the new image file in the assets folder and change
   the file name and the description here. The description is read aloud by
   screen readers, so describe what the card shows.
   Three cards fit the doorway. Keep it to three.
========================================================================= */
const CARDS = [
  {
    file: 'assets/card-bowl.webp',
    alt: 'A stone bowl floating in a starfield, pouring a thin stream of pale blue light down into dark rippling water.'
  },
  {
    file: 'assets/card-pearl.webp',
    alt: 'An open teal shell holding a glowing iridescent pearl, resting on a bed of galaxy.'
  },
  {
    file: 'assets/card-sage-smoke.webp',
    alt: 'A hand filled with stars holding a burning bundle of sage, its smoke rising and turning into glowing gold script.'
  }
];

/* ===== below here: the working parts =================================== */

const hero = document.getElementById('hero');
const cardList = document.getElementById('cards');
const stillness = window.matchMedia('(prefers-reduced-motion: reduce)');

/* build the three cards. They are pictures, not buttons: nothing to click. */
CARDS.slice(0, 3).forEach(function (card) {
  const li = document.createElement('li');
  const frame = document.createElement('div');
  const img = document.createElement('img');
  frame.className = 'card';
  img.src = card.file;
  img.alt = card.alt;
  img.decoding = 'async';
  frame.appendChild(img);
  li.appendChild(frame);
  cardList.appendChild(li);
});

/* ===== the scene answers the pointer and the scroll ====================
   Each layer of the doorway moves a different amount, so the sky sits far
   back and the cards sit close. Switched off entirely for anyone who has
   asked their device for less movement.
========================================================================= */

let pointerX = 0;
let pointerY = 0;
let scrolled = 0;
let waiting = false;

function paint() {
  waiting = false;
  hero.style.setProperty('--mx', pointerX.toFixed(3));
  hero.style.setProperty('--my', pointerY.toFixed(3));
  hero.style.setProperty('--scroll', scrolled.toFixed(3));
}

function schedule() {
  if (waiting) return;
  waiting = true;
  requestAnimationFrame(paint);
}

function onPointer(event) {
  const box = hero.getBoundingClientRect();
  pointerX = clamp((event.clientX - box.left) / box.width - 0.5);
  pointerY = clamp((event.clientY - box.top) / box.height - 0.5);
  schedule();
}

function onScroll() {
  const box = hero.getBoundingClientRect();
  scrolled = Math.min(Math.max(-box.top / box.height, 0), 1);
  schedule();
}

function clamp(n) {
  return Math.min(Math.max(n, -0.5), 0.5);
}

function rest() {
  pointerX = 0;
  pointerY = 0;
  schedule();
}

function startMoving() {
  window.addEventListener('pointermove', onPointer, { passive: true });
  window.addEventListener('pointerleave', rest, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function stopMoving() {
  window.removeEventListener('pointermove', onPointer);
  window.removeEventListener('pointerleave', rest);
  window.removeEventListener('scroll', onScroll);
  pointerX = 0;
  pointerY = 0;
  scrolled = 0;
  paint();
}

if (!stillness.matches) startMoving();
stillness.addEventListener('change', function (event) {
  if (event.matches) stopMoving();
  else startMoving();
});

/* ===== the email form ================================================== */

const form = document.getElementById('signup');
const emailField = document.getElementById('email');
const submitButton = document.getElementById('submit');
const message = document.getElementById('message');

const SUCCESS = "You're on the list. I'll email you when the deck is available.";
const FAILURE = "That didn't go through. Check your email address and try again.";

form.addEventListener('submit', function (event) {
  event.preventDefault();

  /* a robot filled the hidden field: say nothing, send nothing */
  if (form.elements.ck_honeypot.value !== '') {
    show(SUCCESS, 'ok');
    form.reset();
    return;
  }

  if (!form.reportValidity()) return;

  if (form.action.indexOf('REPLACE_WITH_YOUR_KIT_FORM_ID') !== -1) {
    show(FAILURE, 'error');
    console.warn('The Kit form address has not been added yet. See index.html, CHANGE-FORM-ADDRESS.');
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = 'Sending…';

  fetch(form.action, {
    method: 'POST',
    body: new FormData(form),
    headers: { Accept: 'application/json' }
  })
    .then(function (response) {
      if (!response.ok) throw new Error('Kit said no');
      done(SUCCESS, 'ok');
    })
    .catch(function () {
      submitButton.disabled = false;
      submitButton.textContent = 'Join the list';
      show(FAILURE, 'error');
      emailField.focus();
    });
});

function show(text, state) {
  message.textContent = text;
  message.dataset.state = state;
}

/* on success the fields step aside and the message stays */
function done(text, state) {
  form.querySelectorAll('label, input[type="email"], button, .note')
    .forEach(function (el) { el.hidden = true; });
  show(text, state);
}
