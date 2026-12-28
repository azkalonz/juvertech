const chatWidget = document.querySelector('#messenger-widget');
const chatToggle = document.querySelector('#chat-toggle');
const chatPanel = document.querySelector('#chat-panel');
const chatClose = document.querySelector('#chat-close');
const chatKey = 'juvertech:messenger';
const chatDelayMs = 3000;
let chatTimer;

function chatDismissed() {
  try {
    return localStorage.getItem(chatKey) === 'dismissed';
  } catch {
    return false;
  }
}

// Keep the invitation clear of the visible home-page controls. Only shift it
// if it can fit in the gap above them, and never move a manually opened panel.
function placeInvite() {
  chatWidget.style.removeProperty('translate');
  if (!chatWidget.classList.contains('chat-invite')) return;
  const box = chatWidget.getBoundingClientRect();
  const avoid = [...document.querySelectorAll('main .btn, .key-invite, .promo-band h2, main .simple, #request :is(input,select,textarea)')]
    .map(el => el.getBoundingClientRect())
    .filter(rect => rect.width && rect.right > box.left && rect.left < box.right)
    .sort((a,b) => b.top - a.top);
  let shift = 0;
  for (const rect of avoid) {
    if (box.bottom - shift > rect.top && box.top - shift < rect.bottom) {
      shift = box.bottom - rect.top + 6;
    }
  }
  if (shift > 0 && shift <= 138 && box.top - shift > 90) {
    chatWidget.style.translate = '0 -' + shift + 'px';
  }
}

function setChatOpen(open, manual = false) {
  clearTimeout(chatTimer);
  const restoreFocus = !open && chatPanel.contains(document.activeElement);
  chatWidget.classList.toggle('chat-invite', open && !manual);
  chatPanel.hidden = !open;
  chatToggle.setAttribute('aria-expanded', String(open));
  chatToggle.setAttribute('aria-label', open ? 'Minimize Messenger chat panel' : 'Chat with JuverTech on Messenger');
  placeInvite();
  if (open && manual) chatPanel.querySelector('a').focus({ preventScroll: true });
  if (restoreFocus) chatToggle.focus({ preventScroll: true });
}

// Only the × saves a preference. Minimize and Escape apply to this page.
chatClose.addEventListener('click', () => {
  try {
    localStorage.setItem(chatKey, 'dismissed');
  } catch { /* With storage disabled the panel still closes on this page. */ }
  setChatOpen(false);
});
chatToggle.addEventListener('click', () => setChatOpen(chatPanel.hidden, true));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !chatPanel.hidden) setChatOpen(false);
});
document.addEventListener('focusin', event => {
  if (event.target.matches('input, textarea, select') || event.target.closest('#request')) {
    setChatOpen(false);
  }
});
// Keep the home illustration, menus and form usable behind the floating panel.
document.addEventListener('pointerdown', event => {
  if (!chatWidget.contains(event.target) && !chatPanel.hidden) setChatOpen(false);
});
function tuckInvite() {
  if (chatWidget.classList.contains('chat-invite') && !chatWidget.contains(document.activeElement)) setChatOpen(false);
}
window.addEventListener('scroll', tuckInvite, { passive: true });
window.addEventListener('resize', placeInvite);

// Respect a dismissal made on another page when restoring a cached document.
window.addEventListener('pageshow', event => {
  if (event.persisted && chatDismissed()) setChatOpen(false);
});
chatWidget.hidden = false;
if (!chatDismissed()) {
  chatTimer = setTimeout(() => {
    // A visitor may be filling out a form or have dismissed chat in another tab.
    if (!chatDismissed() && !document.querySelector('#request:focus-within, input:focus, textarea:focus, select:focus, #nav.open, .jt-home.inspecting')) {
      setChatOpen(true);
    }
  }, chatDelayMs);
}
