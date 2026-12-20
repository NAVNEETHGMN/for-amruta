const enterBtn = document.getElementById('enter-btn');
const heartWrapper = document.getElementById('heart-wrapper');
const introSection = document.getElementById('intro-section');
const roastSection = document.getElementById('roast-section');
const cuteSection = document.getElementById('cute-section');
const ghostSection = document.getElementById('ghost-section');
const letterSection = document.getElementById('letter-section');
const cakeSection = document.getElementById('cake-section');

const runawayBtn = document.getElementById('runaway-btn');
const wipeCircle = document.getElementById('wipe-circle');
const toGhostBtn = document.getElementById('to-ghost-btn');
const toEnvelopeBtn = document.getElementById('to-envelope-btn');
const toCakeBtn = document.getElementById('to-cake-btn');

const envelopeWrapper = document.getElementById('envelope-wrapper');
const tapHint = document.getElementById('tap-hint');

const cakeBox = document.getElementById('cake-box');
const cakePrompt = document.getElementById('cake-prompt');
const endingMessage = document.getElementById('ending-message');
const confettiLayer = document.getElementById('confetti-layer');

// --- SECTION 1 -> SECTION 2: Heart Zoom ---
enterBtn.addEventListener('click', () => {
  heartWrapper.classList.add('zooming');

  setTimeout(() => {
    introSection.classList.remove('active');
    introSection.classList.add('hidden');

    roastSection.classList.remove('hidden');
    roastSection.classList.add('active');
  }, 850);
});

// --- SECTION 2: Runaway Button (Dodges 5 times) ---
let dodgeCount = 0;
const maxDodges = 5;

const teaseLabels = [
  "too slow, grandma! 🏃‍♂️",
  "bad knees acting up?",
  "gotta be quicker than that!",
  "almost had it... nope 😜",
  "one last try, old lady!"
];

function dodgeButton(e) {
  if (dodgeCount >= maxDodges) return;
  if (e) e.preventDefault();

  runawayBtn.classList.add('escaping');
  runawayBtn.textContent = teaseLabels[dodgeCount];
  dodgeCount++;

  const padding = 16;
  const btnWidth = runawayBtn.offsetWidth;
  const btnHeight = runawayBtn.offsetHeight;

  const maxX = Math.max(padding, window.innerWidth - btnWidth - padding);
  const maxY = Math.max(padding, window.innerHeight - btnHeight - padding);

  const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
  const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

  runawayBtn.style.left = `${randomX}px`;
  runawayBtn.style.top = `${randomY}px`;

  if (dodgeCount === maxDodges) {
    setTimeout(() => {
      runawayBtn.textContent = "okay fine, tap me ♥";
      const finalMaxX = Math.max(padding, window.innerWidth - runawayBtn.offsetWidth - padding);
      if (parseInt(runawayBtn.style.left, 10) > finalMaxX) {
        runawayBtn.style.left = `${finalMaxX}px`;
      }
    }, 320);
  }
}

runawayBtn.addEventListener('mouseenter', () => {
  if (dodgeCount < maxDodges) dodgeButton();
});

runawayBtn.addEventListener('click', (e) => {
  if (dodgeCount < maxDodges) {
    dodgeButton(e);
  } else {
    triggerSectionThree();
  }
});

// --- SECTION 2 -> SECTION 3: Coral-Red Ripple Wipe ---
function triggerSectionThree() {
  const rect = runawayBtn.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  wipeCircle.style.left = `${centerX}px`;
  wipeCircle.style.top = `${centerY}px`;
  wipeCircle.style.opacity = '1';
  wipeCircle.classList.add('expanding');

  setTimeout(() => {
    roastSection.classList.remove('active');
    roastSection.classList.add('hidden');
    runawayBtn.style.display = 'none';

    cuteSection.classList.remove('hidden');
    cuteSection.classList.add('active');

    wipeCircle.style.opacity = '0';
  }, 750);

  setTimeout(() => {
    wipeCircle.classList.remove('expanding');
  }, 1250);
}

// --- SECTION 3 -> SECTION 4: Sudden Dark Jumpscare Cut ---
toGhostBtn.addEventListener('click', () => {
  cuteSection.classList.remove('active');
  cuteSection.classList.add('hidden');

  ghostSection.classList.remove('hidden');
  ghostSection.classList.add('active');
});

// --- SECTION 4 -> SECTION 5: Fade to Envelope ---
toEnvelopeBtn.addEventListener('click', () => {
  ghostSection.classList.remove('active');
  ghostSection.classList.add('hidden');

  letterSection.classList.remove('hidden');
  letterSection.classList.add('active');
});

// --- SECTION 5: Open Envelope & Slide Long Letter Out ---
let envelopeOpened = false;

envelopeWrapper.addEventListener('click', () => {
  if (envelopeOpened) return;
  envelopeOpened = true;

  envelopeWrapper.classList.add('opened');
  tapHint.style.opacity = '0';

  // Reveal the side button once the letter has slid out
  setTimeout(() => {
    toCakeBtn.classList.add('visible');
  }, 900);
});

// --- SECTION 5 -> SECTION 6: Go to Cake Finale ---
toCakeBtn.addEventListener('click', () => {
  letterSection.classList.remove('active');
  letterSection.classList.add('hidden');

  cakeSection.classList.remove('hidden');
  cakeSection.classList.add('active');
});

// --- SECTION 6: Cake Cutting Animation & Ending Reveal ---
let cakeCut = false;

cakeBox.addEventListener('click', () => {
  if (cakeCut) return;
  cakeCut = true;

  cakePrompt.style.opacity = '0';
  cakeBox.classList.add('cutting');
  cakeBox.classList.add('cut');
  endingMessage.classList.add('visible');

  launchConfetti();
});

function launchConfetti() {
  const colors = ['#E05263', '#FFB347', '#F7A1AC', '#5A464C', '#FF8592'];
  for (let i = 0; i < 45; i++) {
    const piece = document.createElement('div');
    piece.classList.add('confetti-piece');
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = `${2.2 + Math.random() * 2}s`;
    piece.style.animationDelay = `${0.4 + Math.random() * 0.6}s`;
    confettiLayer.appendChild(piece);
  }
}