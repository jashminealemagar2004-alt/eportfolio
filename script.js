/* ============================================
   JASHMINE ALE MAGAR — PORTFOLIO JAVASCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
  loadLayout();
  initTypewriter();
  initScrollReveal();
  initTodoClick();
  updateTodoCount();
  initFlowAnimation();
});

// ============================================
// 1. TYPEWRITER EFFECT
// ============================================
function initTypewriter() {
  const name = "Jashmine Ale Magar";
  const el = document.getElementById('typewriter');
  if (!el) return;
  let i = 0;

  function type() {
    if (i < name.length) {
      el.textContent += name.charAt(i);
      i++;
      setTimeout(type, 80 + Math.random() * 60);
    }
  }

  // Start typing after a brief delay
  setTimeout(type, 500);
}

// ============================================
// 2. SCROLL REVEAL (Spring-like animations)
// ============================================
function initScrollReveal() {
  if (typeof ScrollReveal === 'undefined') return;

  const sr = ScrollReveal({
    duration: 800,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    distance: '40px',
    reset: false
  });

  // Section headers - fade down
  sr.reveal('.section-header', {
    origin: 'top',
    distance: '50px',
    interval: 100
  });

  // Full stack cards - staggered from bottom
  sr.reveal('.fs-card', {
    origin: 'bottom',
    interval: 150,
    distance: '60px'
  });

  // Flow steps - slide from alternating sides
  sr.reveal('.flow-step', {
    origin: 'left',
    distance: '80px',
    interval: 200,
    opacity: 0,
    scale: 0.95
  });

  // Flow connectors - fade in
  sr.reveal('.flow-connector', {
    origin: 'bottom',
    distance: '20px',
    interval: 150,
    delay: 200
  });

  // Demo blocks - staggered
  sr.reveal('.demo-block', {
    origin: 'bottom',
    distance: '60px',
    interval: 150
  });

  // Introduction paragraphs
  sr.reveal('.fs-intro, .html-intro, .css-intro, .bs-intro, .js-intro', {
    origin: 'bottom',
    distance: '30px'
  });

  // Flow note
  sr.reveal('.fs-visual-note', {
    origin: 'bottom',
    distance: '20px',
    delay: 400
  });

  // Footer content
  sr.reveal('.footer-content, .footer-copy', {
    origin: 'bottom',
    distance: '30px',
    interval: 100
  });

  // Hero elements - already have fade-down animation, so skip
}

// ============================================
// 2b. FLOW ANIMATION (Working Mechanism)
// ============================================
let flowAnimationStarted = false;
let flowCurrentIndex = -1;
let flowIsPaused = false;
let flowTimeoutId = null;
let flowSteps = [];
let flowConnectors = [];

function initFlowAnimation() {
  flowSteps = document.querySelectorAll('.flow-step');
  flowConnectors = document.querySelectorAll('.flow-connector');
  if (flowSteps.length === 0) return;

  // Don't start yet — wait for scroll trigger
  initFlowScrollTrigger();

  // Pause/resume on hover
  const flowContainer = document.querySelector('.flow-container');
  if (flowContainer) {
    flowContainer.addEventListener('mouseenter', () => { flowIsPaused = true; });
    flowContainer.addEventListener('mouseleave', () => { flowIsPaused = false; });
  }
}

function deactivateAllFlow() {
  flowSteps.forEach(s => s.classList.remove('active'));
  flowConnectors.forEach(c => c.classList.remove('active'));
}

function activateFlowStep(index) {
  deactivateAllFlow();
  
  if (index < flowSteps.length) {
    flowSteps[index].classList.add('active');
  }
  
  if (index > 0 && index - 1 < flowConnectors.length) {
    flowConnectors[index - 1].classList.add('active');
  }
}

function advanceFlow() {
  if (flowIsPaused) {
    flowTimeoutId = setTimeout(advanceFlow, 500);
    return;
  }

  flowCurrentIndex++;

  if (flowCurrentIndex >= flowSteps.length) {
    flowIsPaused = true;
    flowTimeoutId = setTimeout(() => {
      flowIsPaused = false;
      flowCurrentIndex = -1;
      deactivateAllFlow();
      advanceFlow();
    }, 1500);
    return;
  }

  activateFlowStep(flowCurrentIndex);

  const delay = flowCurrentIndex === 0 ? 600 : 1000;
  flowTimeoutId = setTimeout(advanceFlow, delay);
}

function startFlowAnimation() {
  if (flowAnimationStarted) return;
  flowAnimationStarted = true;
  flowCurrentIndex = -1;
  deactivateAllFlow();
  advanceFlow();
}

function resetFlowAnimation() {
  // Clear any running timeout
  if (flowTimeoutId) {
    clearTimeout(flowTimeoutId);
    flowTimeoutId = null;
  }
  // Reset state but don't restart yet — will restart when observer fires again
  flowAnimationStarted = false;
  flowCurrentIndex = -1;
  flowIsPaused = false;
  deactivateAllFlow();
}

// Scroll-triggered: start/restart animation when section scrolls into view
function initFlowScrollTrigger() {
  const flowSection = document.querySelector('.fs-visual');
  if (!flowSection) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startFlowAnimation();
      } else {
        resetFlowAnimation();
      }
    });
  }, { threshold: 0.3 });

  observer.observe(flowSection);
}

// ============================================
// LAYOUT SYSTEM (Shared Nav & Footer)
// ============================================
function getCurrentPage() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  return path.split('?')[0].split('#')[0];
}

function getNavHTML() {
  const page = getCurrentPage();
  const links = [
    { href: 'index.html', label: 'Home' },
    { href: 'fullstack.html', label: 'Full Stack' },
    { href: 'html.html', label: 'HTML' },
    { href: 'css.html', label: 'CSS' },
    { href: 'bootstrap.html', label: 'Bootstrap' },
    { href: 'javascript.html', label: 'JavaScript' }
  ];

  const linksHTML = links.map(l =>
    `<a href="${l.href}" class="nav-link${page === l.href ? ' active' : ''}">${l.label}</a>`
  ).join('');

  return `
  <!-- SVG Icon Sprite -->
  <svg xmlns="http://www.w3.org/2000/svg" style="display:none">
    <symbol id="icon-monitor" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
    </symbol>
    <symbol id="icon-server" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>
    </symbol>
    <symbol id="icon-database" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
    </symbol>
    <symbol id="icon-code" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
    </symbol>
    <symbol id="icon-grid" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
    </symbol>
    <symbol id="icon-package" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
    </symbol>
    <symbol id="icon-sliders" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="10" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>
    </symbol>
    <symbol id="icon-refresh" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
    </symbol>
    <symbol id="icon-user" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </symbol>
    <symbol id="icon-arrow-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
    </symbol>
  </svg>

  <nav class="navbar" id="navbar">
    <div class="nav-container">
      <a href="index.html" class="nav-logo">
        <img src="favicon-96x96.png" alt="" class="nav-logo-icon" />
        J<span class="text-purple">M</span>
      </a>
      <div class="nav-links" id="navLinks">
        ${linksHTML}
      </div>
      <button class="nav-toggle" id="navToggle" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>`;
}

function getFooterHTML() {
  return `
  <footer class="footer">
    <div class="footer-grid"></div>
    <div class="container">
      <div class="footer-content">
        <div class="footer-brand">
          <h3>Jashmine Ale Magar</h3>
          <p>Second Trimester | ISMT College</p>
          <p class="footer-tagline">Full Stack Developer in the making</p>
        </div>
        <div class="footer-links">
          <h4>Quick Links</h4>
          <a href="index.html">Home</a>
          <a href="fullstack.html">Full Stack</a>
          <a href="html.html">HTML</a>
          <a href="css.html">CSS</a>
          <a href="bootstrap.html">Bootstrap</a>
          <a href="javascript.html">JavaScript</a>
        </div>
        <div class="footer-social">
          <h4>Connect</h4>
          <div class="social-icons">
            <a href="https://github.com/jashminealemagar9099" target="_blank" rel="noopener noreferrer" class="social-icon" title="GitHub">
              <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
              </svg>
            </a>
            <a href="mailto:jashminalemagar9@gmail.com" class="social-icon" title="Email">
              <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div class="footer-divider"></div>
      <p class="footer-copy">
        &copy; 2026 Jashmine Ale Magar. Built with HTML, CSS & JavaScript.
      </p>
    </div>
  </footer>`;
}

function loadLayout() {
  const navRoot = document.getElementById('nav-root');
  const footerRoot = document.getElementById('footer-root');
  if (navRoot) navRoot.innerHTML = getNavHTML();
  if (footerRoot) footerRoot.innerHTML = getFooterHTML();
  initNavbar();
}

// ============================================
// 3. NAVBAR (Always fixed/sticky)
// ============================================
function initNavbar() {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (!navToggle || !navLinks) return;

  // Mobile menu toggle
  navToggle.addEventListener('click', function () {
    this.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close menu on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function () {
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // Close mobile nav on resize
  window.addEventListener('resize', function () {
    if (window.innerWidth > 768) {
      navLinks.classList.remove('active');
      navToggle.classList.remove('active');
    }
  });
}

// ============================================
// 4. CODE TOGGLE
// ============================================
function toggleCode(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.toggle('show');
  }
}

// ============================================
// 5. FORM HANDLER
// ============================================
function handleFormSubmit(event) {
  event.preventDefault();
  const feedback = document.getElementById('formFeedback');
  feedback.textContent = 'Form submitted successfully! (Demo)';
  feedback.style.display = 'block';
  setTimeout(() => {
    feedback.textContent = '';
    feedback.style.display = 'none';
  }, 3000);
  return false;
}

// ============================================
// 6. FLEXBOX DEMO
// ============================================
function updateFlexbox(value) {
  const container = document.querySelector('.flexbox-demo');
  if (container) {
    container.style.justifyContent = value;
  }
}

// ============================================
// 7. COUNTER DEMO
// ============================================
let count = 0;
let step = 1;

function increment() {
  count += step;
  updateCounterDisplay();
}

function decrement() {
  count -= step;
  updateCounterDisplay();
}

function resetCounter() {
  count = 0;
  updateCounterDisplay();
}

function toggleStep() {
  step = step === 1 ? 5 : 1;
  document.getElementById('stepSize').textContent = step;
}

function updateCounterDisplay() {
  const el = document.getElementById('counterValue');
  if (el) {
    el.textContent = count;
    el.style.transform = 'scale(1.2)';
    setTimeout(() => {
      el.style.transform = 'scale(1)';
    }, 150);
  }
}

// ============================================
// 8. TO-DO LIST
// ============================================
function addTodo() {
  const input = document.getElementById('todoInput');
  const text = input.value.trim();

  if (text === '') return;

  const li = document.createElement('li');
  li.className = 'todo-item';
  li.innerHTML = `
    <span class="todo-text">${escapeHtml(text)}</span>
    <button class="todo-delete" onclick="deleteTodo(this)">✕</button>
  `;

  li.addEventListener('click', function (e) {
    if (e.target.tagName !== 'BUTTON') {
      this.classList.toggle('completed');
      updateTodoCount();
    }
  });

  document.getElementById('todoList').appendChild(li);
  input.value = '';
  updateTodoCount();
}

function deleteTodo(btn) {
  const li = btn.parentElement;
  li.style.opacity = '0';
  li.style.transform = 'translateX(20px)';
  setTimeout(() => {
    li.remove();
    updateTodoCount();
  }, 300);
}

function clearCompleted() {
  const items = document.querySelectorAll('.todo-item.completed');
  items.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(20px)';
    setTimeout(() => {
      item.remove();
      updateTodoCount();
    }, 300);
  });
}

function updateTodoCount() {
  const items = document.querySelectorAll('.todo-item:not(.completed)');
  const el = document.getElementById('todoCount');
  if (el) {
    el.textContent = items.length;
  }
}

function initTodoClick() {
  document.querySelectorAll('.todo-item').forEach(item => {
    item.addEventListener('click', function (e) {
      if (e.target.tagName !== 'BUTTON') {
        this.classList.toggle('completed');
        updateTodoCount();
      }
    });
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ============================================
// 9. WORD COUNTER DEMO
// ============================================
function updateWordCounter() {
  const textarea = document.getElementById('wordCounterInput');
  if (!textarea) return;

  const text = textarea.value;

  // Character count
  const chars = text.length;

  // Word count (split by whitespace, filter empty)
  const words = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;

  // Line count
  const lines = text ? text.split('\n').length : 0;

  // Sentence count (split by . ! ?)
  const sentences = text.trim()
    ? text.trim().split(/[.!?]+/).filter(s => s.trim()).length
    : 0;

  // Update stat values
  document.getElementById('charCount').textContent = chars;
  document.getElementById('wordCount').textContent = words;
  document.getElementById('lineCount').textContent = lines;
  document.getElementById('sentenceCount').textContent = sentences;

  // Update progress bar (max 500 chars)
  const percent = Math.min((chars / 500) * 100, 100);
  const bar = document.getElementById('charBar');
  if (bar) {
    bar.style.width = percent + '%';
  }

  // Update limit text
  const limitText = document.getElementById('charLimitText');
  if (limitText) {
    limitText.textContent = `${chars} / 500 characters`;
    limitText.className = 'word-counter-limit-text' +
      (chars >= 450 ? ' danger' : chars >= 350 ? ' warning' : '');
  }
}

// ============================================
// 10. FETCH API DEMO
// ============================================
async function fetchApiData() {
  const btn = document.querySelector('.btn[onclick*="fetchApiData"]');
  const result = document.getElementById('apiResult');

  btn.disabled = true;
  btn.innerHTML = 'Loading...';
  result.textContent = 'Fetching a random fact...';

  try {
    const response = await fetch('https://uselessfacts.jsph.pl/api/v2/facts/random?language=en');
    const data = await response.json();
    result.textContent = data.text;
  } catch (error) {
    const facts = [
      "JavaScript was created in just 10 days by Brendan Eich in 1995.",
      "The first website ever created is still online at info.cern.ch.",
      "Google Chrome's V8 JavaScript engine can execute millions of operations per second.",
      "The term 'Full Stack' was popularized around 2010 as web development matured.",
      "CSS was first proposed by Håkon Wium Lie in 1994.",
      "Bootstrap was originally developed by Mark Otto and Jacob Thornton at Twitter.",
      "JavaScript is now the most used programming language according to Stack Overflow surveys.",
      "The first web page was published on August 6, 1991."
    ];
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    result.textContent = randomFact + ' (Offline fallback)';
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<svg class="icon-svg" style="width:18px;height:18px;flex-shrink:0"><use href="#icon-refresh"/></svg> Get Random Fact';
  }
}

// ============================================
// 10. RANGE INPUT SYNC
// ============================================
// Handled inline in HTML via oninput
