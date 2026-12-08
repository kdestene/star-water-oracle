/* ===== Star Water Oracle — waitlist page ================================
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

const cardList = document.getElementById('cards');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');
let lastFocused = null;

/* build the three cards */
CARDS.slice(0, 3).forEach(function (card) {
  const li = document.createElement('li');
  const button = document.createElement('button');
  const img = document.createElement('img');

  button.type = 'button';
  button.className = 'card';
  button.setAttribute('aria-label', 'Look closer: ' + card.alt);
  img.src = card.file;
  img.alt = card.alt;
  img.loading = 'eager';
  img.decoding = 'async';

  button.appendChild(img);
  li.appendChild(button);
  cardList.appendChild(li);

  button.addEventListener('click', function () {
    openCard(card);
  });
});

/* ===== lightbox ======================================================== */

function openCard(card) {
  lastFocused = document.activeElement;
  lightboxImg.src = card.file;
  lightboxImg.alt = card.alt;
  lightbox.hidden = false;
  document.body.classList.add('is-locked');
  lightboxClose.focus();
}

function closeCard() {
  lightbox.hidden = true;
  lightboxImg.src = '';
  document.body.classList.remove('is-locked');
  if (lastFocused) lastFocused.focus();
}

lightboxClose.addEventListener('click', closeCard);

lightbox.addEventListener('click', function (event) {
  if (event.target === lightbox) closeCard();
});

document.addEventListener('keydown', function (event) {
  if (lightbox.hidden) return;
  if (event.key === 'Escape') closeCard();
  /* keep the keyboard inside the open card */
  if (event.key === 'Tab') {
    event.preventDefault();
    lightboxClose.focus();
  }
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
  emailField.closest('.signup').querySelectorAll('label, input[type="email"], button, .note')
    .forEach(function (el) { el.hidden = true; });
  show(text, state);
}
