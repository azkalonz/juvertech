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

function setChatOpen(open, manual = false) {
  clearTimeout(chatTimer);
  const restoreFocus = !open && chatPanel.contains(document.activeElement);
  chatWidget.classList.toggle('chat-invite', open && !manual);
  chatPanel.hidden = !open;
  chatToggle.setAttribute('aria-expanded', String(open));
  chatToggle.setAttribute('aria-label', open ? 'Minimize Messenger chat panel' : 'Chat with JuverTech on Messenger');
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
// A swipe also starts with pointerdown. Only dismiss on an actual outside click or tap.
document.addEventListener('click', event => {
  if (!chatWidget.contains(event.target) && !chatPanel.hidden) setChatOpen(false);
});

// Respect a dismissal made on another page when restoring a cached document.
window.addEventListener('pageshow', event => {
  if (event.persisted && chatDismissed()) setChatOpen(false);
});
chatWidget.hidden = false;
// Keep the project inquiry prompt out of the way of email applications.
if (!chatDismissed() && !document.querySelector('main .jt-careers')) {
  chatTimer = setTimeout(() => {
    // A visitor may be filling out a form or have dismissed chat in another tab.
    if (!chatDismissed() && !document.querySelector('#request:focus-within, input:focus, textarea:focus, select:focus, #nav.open, .jt-home.inspecting')) {
      setChatOpen(true);
    }
  }, chatDelayMs);
}
