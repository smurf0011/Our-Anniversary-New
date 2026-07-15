/* =========================================================
   UNLOCK GATE
   ========================================================= */
document.getElementById('unlockQuestion').textContent = UNLOCK_QUESTION;
document.getElementById('unlockHintText').textContent = UNLOCK_INSTRUCTION;

const unlockForm = document.getElementById('unlockForm');
const unlockInput = document.getElementById('unlockInput');
const unlockFeedback = document.getElementById('unlockFeedback');
let unlockTries = 0;

unlockForm.addEventListener('submit', e => {
  e.preventDefault();
  const val = unlockInput.value.trim();
  const wordCount = val.length ? val.split(/\s+/).filter(Boolean).length : 0;
  const correct = wordCount > UNLOCK_MIN_WORDS;

  if (correct){
    document.getElementById('unlockGate').classList.add('unlocked');
    document.body.classList.remove('locked');
    unlockFeedback.textContent = '';
  } else {
    unlockTries++;
    unlockFeedback.textContent = wordCount === 0
      ? "Don't be shy — tell me in a full sentence 💭"
      : "A little more than that — a full sentence, please 💭";
    unlockFeedback.classList.remove('wrong');
    void unlockFeedback.offsetWidth; // restart animation
    unlockFeedback.classList.add('wrong');
    unlockInput.focus();
  }
});

/* =========================================================
   SETUP
   ========================================================= */
document.getElementById('herNameSlot').textContent = HER_NAME;
document.getElementById('herNameSlot2').textContent = HER_NAME === "My Love" ? "" : ", " + HER_NAME;
document.querySelectorAll('.her-name-inline').forEach(el => el.textContent = HER_NAME);

/* =========================================================
   PRELOADER
   ========================================================= */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hide');
  }, 1200);
});

/* =========================================================
   PROGRESS BAR + BACK TO TOP + DOT NAV (scrollspy)
   ========================================================= */
const progressBar = document.getElementById('progressBar');
const topBtn = document.getElementById('topBtn');
const dotLinks = document.querySelectorAll('#dotNav a');
const sections = [...dotLinks].map(a => document.querySelector(a.getAttribute('href')));

function onScroll(){
  const scrollTop = document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  progressBar.style.width = (scrollTop / height) * 100 + '%';
  topBtn.classList.toggle('show', scrollTop > 500);

  let currentIndex = 0;
  sections.forEach((sec, i) => {
    if (sec && sec.getBoundingClientRect().top <= window.innerHeight * 0.4) currentIndex = i;
  });
  dotLinks.forEach((a, i) => a.classList.toggle('active', i === currentIndex));
}
document.addEventListener('scroll', onScroll, { passive:true });
onScroll();

topBtn.onclick = () => window.scrollTo({ top:0, behavior:'smooth' });

/* =========================================================
   AMBIENT FX TOGGLE ("themeToggle" -> reduced motion / calm mode)
   ========================================================= */
const themeToggle = document.getElementById('themeToggle');
themeToggle.onclick = () => {
  const calm = document.body.classList.toggle('reduced-fx');
  themeToggle.innerHTML = calm ? '<i class="fa-solid fa-star"></i>' : '<i class="fa-solid fa-moon"></i>';
};

/* =========================================================
   MUSIC
   ========================================================= */
const music = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
const volumeSlider = document.getElementById('volume');
music.volume = volumeSlider.value;
let playing = false;
musicBtn.onclick = () => {
  if (!playing){ music.play().catch(()=>{}); playing = true; musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i>'; }
  else { music.pause(); playing = false; musicBtn.innerHTML = '<i class="fa-solid fa-music"></i>'; }
};
volumeSlider.oninput = () => music.volume = volumeSlider.value;

/* =========================================================
   CURSOR GLOW
   ========================================================= */
const glow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

/* =========================================================
   STARFIELD (hero canvas)
   ========================================================= */
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
let stars = [];

function resizeCanvas(){
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  stars = [];
  const count = Math.min(220, Math.floor((canvas.width * canvas.height) / 4500));
  for (let i = 0; i < count; i++){
    stars.push({ x: Math.random()*canvas.width, y: Math.random()*canvas.height, r: Math.random()*1.6, o: Math.random() });
  }
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function drawStars(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  if (!document.body.classList.contains('reduced-fx')){
    stars.forEach(s => {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(255,255,255,${s.o})`;
      ctx.fill();
      s.o += Math.random()*0.02 - 0.01;
      if (s.o < 0) s.o = 0;
      if (s.o > 1) s.o = 1;
    });
  }
  requestAnimationFrame(drawStars);
}
drawStars();

/* =========================================================
   FLOATING HEARTS + TYPED SUBLINE
   ========================================================= */
setInterval(() => {
  if (document.body.classList.contains('reduced-fx')) return;
  const heart = document.createElement('div');
  heart.className = 'heart-particle';
  heart.innerHTML = '❤';
  heart.style.left = Math.random()*100 + '%';
  heart.style.animationDuration = (5 + Math.random()*6) + 's';
  document.getElementById('floatingHearts').appendChild(heart);
  setTimeout(() => heart.remove(), 11000);
}, 700);

const heroNameSlot = document.getElementById('herNameSlot');
heroNameSlot.style.cursor = 'default';
heroNameSlot.addEventListener('mouseenter', () => {
  if (document.body.classList.contains('reduced-fx') || !window.confetti) return;
  const rect = heroNameSlot.getBoundingClientRect();
  confetti({
    particleCount: 16,
    spread: 55,
    startVelocity: 16,
    scalar: .65,
    gravity: .5,
    ticks: 70,
    origin: { x: (rect.left + rect.width/2) / window.innerWidth, y: (rect.top + rect.height/2) / window.innerHeight },
    colors: ['#e8b4c4','#c96b8a','#fffaf3']
  });
});

const typedText = "Thank you for being the best part of these two years.";
let ti = 0;
const typedEl = document.getElementById('typedLine');
function typeLine(){
  if (ti < typedText.length){
    typedEl.textContent += typedText.charAt(ti);
    ti++;
    setTimeout(typeLine, 40);
  }
}
setTimeout(typeLine, 1600);

/* =========================================================
   LIVE "TIME TOGETHER" COUNTER
   ========================================================= */
const startDate = new Date(ANNIVERSARY_START + 'T00:00:00');

function updateCounter(){
  const now = new Date();
  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();
  let days = now.getDate() - startDate.getDate();
  let hours = now.getHours() - startDate.getHours();
  let mins = now.getMinutes() - startDate.getMinutes();
  let secs = now.getSeconds() - startDate.getSeconds();

  if (secs < 0){ secs += 60; mins--; }
  if (mins < 0){ mins += 60; hours--; }
  if (hours < 0){ hours += 24; days--; }
  if (days < 0){
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonth; months--;
  }
  if (months < 0){ months += 12; years--; }

  document.getElementById('cY').textContent = years;
  document.getElementById('cM').textContent = months;
  document.getElementById('cD').textContent = days;
  document.getElementById('cH').textContent = String(hours).padStart(2,'0');
  document.getElementById('cMin').textContent = String(mins).padStart(2,'0');
  document.getElementById('cS').textContent = String(secs).padStart(2,'0');
}
updateCounter();
setInterval(updateCounter, 1000);

document.getElementById('todayDate').textContent = new Date().toLocaleDateString(undefined, { year:'numeric', month:'long', day:'numeric' });

/* =========================================================
   CONSTELLATION SCROLL DRAW
   ========================================================= */
const cPath = document.getElementById('constellationPath');
const cLen = cPath.getTotalLength();
cPath.style.strokeDasharray = cLen;
cPath.style.strokeDashoffset = cLen;

function drawConstellation(){
  const wrap = document.querySelector('.constellation-wrap');
  const rect = wrap.getBoundingClientRect();
  const vh = window.innerHeight;
  const total = rect.height + vh * 0.5;
  const seen = Math.min(Math.max(vh - rect.top, 0), total);
  const progress = Math.min(seen / total, 1);
  cPath.style.strokeDashoffset = cLen * (1 - progress);
}
document.addEventListener('scroll', () => requestAnimationFrame(drawConstellation), { passive:true });
drawConstellation();

/* Reveal star cards as they enter view */
const starObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      starObserver.unobserve(entry.target);
    }
  });
}, { threshold:0.25 });

document.querySelectorAll('.star-card').forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  card.style.transition = 'opacity .8s ease, transform .8s ease';
  starObserver.observe(card);
});

/* =========================================================
   GENERIC SCROLL REVEAL (scrapbook / letters / flip / gift)
   ========================================================= */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold:0.15 });

document.querySelectorAll('.scrap-tile,.letter-card,.flip-card,#giftBox').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .7s ease, transform .7s ease';
  revealObserver.observe(el);
});

const revealStyle = document.createElement('style');
revealStyle.textContent = `.is-visible{ opacity:1 !important; transform:translateY(0) !important; }`;
document.head.appendChild(revealStyle);

/* =========================================================
   SCRAPBOOK LIGHTBOX
   ========================================================= */
const lightbox = document.getElementById('lightbox');
const lbImage = document.getElementById('lightboxImage');
const lbVideo = document.getElementById('lightboxVideo');

document.querySelectorAll('.scrap-tile').forEach(tile => {
  tile.addEventListener('click', () => {
    const type = tile.dataset.type;
    const src = tile.dataset.src;
    lightbox.style.display = 'flex';
    if (type === 'video'){
      lbVideo.src = src;
      lbVideo.style.display = 'block';
      lbImage.style.display = 'none';
      lbVideo.play().catch(()=>{});
    } else {
      lbImage.src = src;
      lbImage.style.display = 'block';
      lbVideo.style.display = 'none';
    }
  });

  const vid = tile.querySelector('video');
  if (vid){
    tile.addEventListener('mouseenter', () => vid.play().catch(()=>{}));
    tile.addEventListener('mouseleave', () => vid.pause());
  }
});

function closeLightbox(){
  lightbox.style.display = 'none';
  lbVideo.pause();
  lbVideo.removeAttribute('src');
  lbVideo.load();
}
document.getElementById('closeLightbox').onclick = closeLightbox;
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

/* =========================================================
   HIDDEN LOVE-NOTE TRAIL
   ========================================================= */
document.querySelectorAll('.hidden-heart').forEach(h => {
  const toggle = () => {
    document.querySelectorAll('.hidden-heart.open').forEach(other => { if (other !== h) other.classList.remove('open'); });
    h.classList.toggle('open');
    h.classList.add('found');
  };
  h.addEventListener('click', e => { e.stopPropagation(); toggle(); });
  h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); e.stopPropagation(); toggle(); } });
});
document.addEventListener('click', () => document.querySelectorAll('.hidden-heart.open').forEach(h => h.classList.remove('open')));

/* =========================================================
   LETTERS (pop-out on click)
   ========================================================= */
const letterModal = document.getElementById('letterModal');
const letterModalTitle = document.getElementById('letterModalTitle');
const letterModalText = document.getElementById('letterModalText');

function openLetter(envelope){
  if (!envelope) return;
  letterModalTitle.textContent = envelope.dataset.title || '';
  letterModalText.textContent = envelope.dataset.text || '';
  envelope.classList.add('opened');
  letterModal.style.display = 'flex';
  requestAnimationFrame(() => letterModal.classList.add('show'));
}

function closeLetterModal(){
  letterModal.classList.remove('show');
  setTimeout(() => {
    letterModal.style.display = 'none';
    document.querySelectorAll('.envelope.opened').forEach(e => e.classList.remove('opened'));
  }, 350);
}

document.querySelectorAll('.envelope').forEach(env => {
  env.addEventListener('click', () => openLetter(env));
});
document.querySelectorAll('.letter-card').forEach(card => {
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' '){
      e.preventDefault();
      openLetter(card.querySelector('.envelope'));
    }
  });
});
document.getElementById('closeLetterModal').addEventListener('click', closeLetterModal);
document.getElementById('closeLetterModal').addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); closeLetterModal(); }
});
letterModal.addEventListener('click', e => { if (e.target === letterModal) closeLetterModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && letterModal.classList.contains('show')) closeLetterModal(); });

/* =========================================================
   GUESS THE MEMORY QUIZ
   ========================================================= */
// EDIT ME: swap in your own questions, options, and correct answer index
const QUIZ = [
  {
    q: "Where was our first date?",
    type: "multi",
    options: ["Suya date", "On my birthday", "On our anniversary", "Not yet"],
    answer: [0, 1, 3]
  },
  {
    q: "What's our anniversary date?",
    options: ["15th July", "25th December", "1st January", "10th June"],
    answer: 0
  },
  {
    q: "What was the first new meal we tried together?",
    options: ["Spaghetti and beans", "Jollof rice and chicken", "Pizza and wings", "Fried rice and salad"],
    answer: 0
  },
  {
    q: "What's Dara's favourite football team?",
    options: ["Chelsea", "Manchester United", "Arsenal", "Liverpool"],
    answer: 0
  }
];

let quizIndex = 0;
let quizScore = 0;
const quizStepEl = document.getElementById('quizStep');
const quizTotalEl = document.getElementById('quizTotal');
const quizQuestionText = document.getElementById('quizQuestionText');
const quizOptionsEl = document.getElementById('quizOptions');
const quizWrapEl = document.getElementById('quizWrap');
const quizResultEl = document.getElementById('quizResult');

if (quizTotalEl) quizTotalEl.textContent = QUIZ.length;

function advanceQuiz(){
  setTimeout(() => {
    quizIndex++;
    if (quizIndex < QUIZ.length) renderQuizQuestion();
    else showQuizResult();
  }, 1100);
}

function renderQuizQuestion(){
  const item = QUIZ[quizIndex];
  quizStepEl.textContent = quizIndex + 1;
  quizQuestionText.textContent = item.q;
  quizOptionsEl.innerHTML = '';

  const isMulti = item.type === 'multi';
  let selected = [];

  if (isMulti){
    const hint = document.createElement('p');
    hint.className = 'quiz-hint';
    hint.textContent = 'Select every answer that applies, then check.';
    quizOptionsEl.appendChild(hint);
  }

  item.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quiz-opt';
    btn.textContent = opt;

    if (isMulti){
      btn.addEventListener('click', () => {
        btn.classList.toggle('selected');
        const idx = selected.indexOf(i);
        if (idx > -1) selected.splice(idx, 1); else selected.push(i);
      });
    } else {
      btn.addEventListener('click', () => {
        quizOptionsEl.querySelectorAll('.quiz-opt').forEach(b => b.disabled = true);
        if (i === item.answer){ btn.classList.add('correct'); quizScore++; }
        else {
          btn.classList.add('incorrect');
          quizOptionsEl.querySelectorAll('.quiz-opt')[item.answer].classList.add('correct');
        }
        advanceQuiz();
      });
    }
    quizOptionsEl.appendChild(btn);
  });

  if (isMulti){
    const submitBtn = document.createElement('button');
    submitBtn.type = 'button';
    submitBtn.className = 'quiz-submit';
    submitBtn.textContent = 'Check answer';
    submitBtn.addEventListener('click', () => {
      quizOptionsEl.querySelectorAll('.quiz-opt').forEach(b => b.disabled = true);
      submitBtn.disabled = true;
      const correctSet = item.answer.slice().sort().join(',');
      const selectedSet = selected.slice().sort().join(',');
      if (correctSet === selectedSet) quizScore++;
      const optionButtons = quizOptionsEl.querySelectorAll('.quiz-opt');
      item.options.forEach((opt, i) => {
        const b = optionButtons[i];
        if (item.answer.includes(i)) b.classList.add('correct');
        else if (selected.includes(i)) b.classList.add('incorrect');
      });
      advanceQuiz();
    });
    quizOptionsEl.appendChild(submitBtn);
  }
}

function showQuizResult(){
  quizWrapEl.style.display = 'none';
  quizResultEl.style.display = 'block';
  document.getElementById('quizResultTitle').textContent = `You got ${quizScore} out of ${QUIZ.length}`;
  document.getElementById('quizResultText').textContent =
    "Score or no score, this was never really a test — every one of these memories is one I'll keep no matter what. Here's to making a lot more of them.";
  if (window.confetti) confetti({ particleCount: 140, spread: 100, origin: { y: .6 }, colors: ['#e8b4c4','#cda15a','#fffaf3'] });
}

function resetQuiz(){
  quizIndex = 0;
  quizScore = 0;
  quizResultEl.style.display = 'none';
  quizWrapEl.style.display = 'block';
  renderQuizQuestion();
}

if (quizWrapEl){ renderQuizQuestion(); document.getElementById('quizReplay').onclick = resetQuiz; }

/* =========================================================
   WHY I LOVE YOU JAR
   ========================================================= */
// EDIT ME: add as many (or as few) reasons as you want
const JAR_REASONS = [
  "The way you laugh at your own jokes before you even finish telling them.",
  "How you remember the small things I mention once and forget I said.",
  "The way you check on me without me having to ask.",
  "How safe I feel just being around you, even on ordinary days.",
  "The way you get excited about things that make you happy — it makes me happy too.",
  "How you make hard days feel lighter, just by being there.",
  "The way you say my name.",
  "How you still get a little shy sometimes, even now.",
  "The way you fight for us, even when it would be easier not to.",
  "How you make ordinary moments feel like something worth remembering.",
  "The way you believe in me, especially when I don't.",
  "How you're my favorite person to do absolutely nothing with."
];
let jarRemaining = [...JAR_REASONS];
document.getElementById('jarPull').onclick = () => {
  if (jarRemaining.length === 0) jarRemaining = [...JAR_REASONS];
  const idx = Math.floor(Math.random() * jarRemaining.length);
  const reason = jarRemaining.splice(idx, 1)[0];
  const note = document.createElement('div');
  note.className = 'jar-note';
  note.textContent = reason;
  document.getElementById('jarNotes').prepend(note);
  if (window.confetti) confetti({ particleCount: 30, spread: 45, startVelocity: 20, origin: { y: .75 }, scalar: .7 });
};

/* =========================================================
   GIFT BOX
   ========================================================= */
const gift = document.getElementById('giftBox');
let giftOpened = false;
function openGift(){
  if (giftOpened) return;
  giftOpened = true;
  document.querySelector('.gift-lid').style.transform = 'rotateX(160deg) translateY(-10px)';
  if (window.confetti) confetti({ particleCount:220, spread:170, origin:{ y:.6 }, colors:['#e8b4c4','#cda15a','#fffaf3'] });
  setTimeout(() => { document.getElementById('giftLetter').style.display = 'block'; }, 900);
}
gift.addEventListener('click', openGift);
gift.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); openGift(); } });

/* =========================================================
   HEART CATCH GAME
   ========================================================= */
let score = 0;
const gameArea = document.getElementById('gameArea');
const scoreEl = document.getElementById('score');
let gameWon = false;

const gameInterval = setInterval(() => {
  if (!gameArea || gameWon) return;
  const heart = document.createElement('div');
  heart.className = 'fallingHeart';
  heart.innerHTML = '❤';
  heart.style.left = Math.random()*85 + '%';
  heart.style.animationDuration = (2.5 + Math.random()*1.8) + 's';
  gameArea.appendChild(heart);

  heart.addEventListener('click', () => {
    if (gameWon) return;
    score++;
    scoreEl.textContent = score + ' / 10';
    heart.remove();
    if (score === 10){
      gameWon = true;
      if (window.confetti) confetti({ particleCount:200, spread:120, origin:{ y:.5 } });
      scoreEl.textContent = "🎉 You're amazing ❤";
    }
  });

  setTimeout(() => heart.remove(), 4500);
}, 650);

/* =========================================================
   SPIN WHEEL
   ========================================================= */
const surprises = [
  "❤ You have the cutest smile.",
  "🌸 Thank you for every memory.",
  "😊 You are so appreciated.",
  "✨ You deserve all the happiness.",
  "💖 You made these two years brighter.",
  "🎁 Surprise unlocked — ask me for a real one!"
];
const wheel = document.getElementById('wheel');
let spinning = false;
document.getElementById('spin').onclick = () => {
  if (spinning) return;
  spinning = true;
  const deg = 3600 + Math.random()*360;
  wheel.style.transform = `rotate(${deg}deg)`;
  setTimeout(() => {
    document.getElementById('result').textContent = surprises[Math.floor(Math.random()*surprises.length)];
    spinning = false;
  }, 5000);
};

/* =========================================================
   STILL TO COME (bucket list)
   ========================================================= */
document.querySelectorAll('.bucket-item').forEach((item, i) => {
  const cb = item.querySelector('input');
  const key = 'anniversarySite_bucket_' + i;
  try { cb.checked = localStorage.getItem(key) === '1'; } catch(e) {}
  item.classList.toggle('checked', cb.checked);
  cb.addEventListener('change', () => {
    item.classList.toggle('checked', cb.checked);
    try { localStorage.setItem(key, cb.checked ? '1' : '0'); } catch(e) {}
    if (cb.checked && window.confetti){
      const rect = item.getBoundingClientRect();
      confetti({ particleCount: 40, spread: 55, startVelocity: 18, scalar: .6,
        origin: { x: rect.left/window.innerWidth, y: rect.top/window.innerHeight } });
    }
  });
});

/* =========================================================
   ONE MORE PIECE (puzzle reveal)
   ========================================================= */
const puzzleWrap = document.getElementById('puzzleWrap');
const puzzleCaption = document.getElementById('puzzleCaption');
let puzzlePieces = [];

if (puzzleWrap){
  puzzlePieces = [...puzzleWrap.querySelectorAll('.puzzle-piece')].map(piece => {
    const angle = Math.random() * Math.PI * 2;
    const dist = 120 + Math.random() * 100;
    piece.dataset.tx = Math.cos(angle) * dist;
    piece.dataset.ty = Math.sin(angle) * dist;
    piece.dataset.rot = (Math.random() * 100 - 50).toFixed(0);
    return piece;
  });
}

function drawPuzzle(){
  if (!puzzleWrap) return;
  const rect = puzzleWrap.getBoundingClientRect();
  const vh = window.innerHeight;
  const total = rect.height + vh * 0.55;
  const seen = Math.min(Math.max(vh - rect.top, 0), total);
  const overall = Math.min(seen / total, 1);

  puzzlePieces.forEach((piece, i) => {
    const start = i * 0.045;
    const local = Math.min(Math.max((overall - start) / (1 - start), 0), 1);
    piece.style.opacity = local;
    piece.style.transform = `translate(${(1 - local) * piece.dataset.tx}px, ${(1 - local) * piece.dataset.ty}px) rotate(${(1 - local) * piece.dataset.rot}deg)`;
  });

  puzzleCaption.classList.toggle('show', overall > 0.92);
}
document.addEventListener('scroll', () => requestAnimationFrame(drawPuzzle), { passive:true });
drawPuzzle();

/* =========================================================
   FINALE: typed letter, fireflies, fireworks, replay, modal
   ========================================================= */
const finalMessage =
`Happy 2nd Anniversary.

Thank you for every laugh, every conversation, every quiet ordinary evening that somehow still felt like something worth remembering.

Life changes. People grow. But what we've built together only gets steadier.

No matter where life takes us, I'll always be grateful for this chapter — and I can't wait to write the next one with you.

I love you.`;

let fi = 0;
const finalEl = document.getElementById('finalLetter');
function typeFinal(){
  if (fi < finalMessage.length){
    finalEl.textContent += finalMessage.charAt(fi);
    fi++;
    setTimeout(typeFinal, 28);
  }
}
const finaleObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) typeFinal(); });
}, { threshold:0.4 });
finaleObserver.observe(document.getElementById('finale'));

setInterval(() => {
  if (document.body.classList.contains('reduced-fx')) return;
  const firefly = document.createElement('div');
  firefly.textContent = '✨';
  firefly.style.position = 'absolute';
  firefly.style.left = Math.random()*100 + '%';
  firefly.style.top = Math.random()*100 + '%';
  firefly.style.opacity = '.8';
  firefly.style.animation = 'floatHeart 7s ease forwards';
  document.getElementById('fireflies').appendChild(firefly);
  setTimeout(() => firefly.remove(), 7000);
}, 450);

setInterval(() => {
  if (window.confetti && !document.body.classList.contains('reduced-fx')){
    const finale = document.getElementById('finale');
    const rect = finale.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0){
      confetti({ particleCount:120, spread:360, startVelocity:38, origin:{ x:Math.random(), y:Math.random()*0.4 } });
    }
  }
}, 3800);

document.getElementById('replay').onclick = () => window.scrollTo({ top:0, behavior:'smooth' });

let modalShown = false;
const finaleModalObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !modalShown){
      modalShown = true;
      setTimeout(() => { document.getElementById('thankModal').style.display = 'flex'; }, 6000);
    }
  });
}, { threshold:0.6 });
finaleModalObserver.observe(document.getElementById('finale'));

document.getElementById('closeModal').onclick = () => {
  document.getElementById('thankModal').style.display = 'none';
};
