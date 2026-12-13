// Keep the mobile flyout in sync with its toggle and the desktop breakpoint.
const menuButton = document.querySelector('.menu-button');
const mobileNav = document.querySelector('.mobile-nav');
const siteHeader = document.querySelector('.site-header');

function setMenu(open) {
  mobileNav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menuButton.addEventListener('click', () => setMenu(!mobileNav.classList.contains('open')));
mobileNav.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobileNav.classList.contains('open')) {
    setMenu(false);
    menuButton.focus({preventScroll: true});
  }
});
function dismissMenu(event) {
  if (mobileNav.classList.contains('open') && !siteHeader.contains(event.target)) setMenu(false);
}
document.addEventListener('click', dismissMenu);
document.addEventListener('focusin', dismissMenu);
matchMedia('(max-width: 920px)').addEventListener('change', () => setMenu(false));

const tabs = [...document.querySelectorAll('.solution-tab')];
function activateTab(tab, focus = false) {
  tabs.forEach(item => {
    const active = item === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
  });
  if (focus) tab.focus();
  history.replaceState(null, '', '#' + tab.dataset.solution);
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', event => {
    const next = {
      ArrowRight: (i + 1) % tabs.length,
      ArrowLeft: (i + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (typeof next === 'number') {
      event.preventDefault();
      activateTab(tabs[next], true);
    }
  });
});
function openLinkedSolution() {
  const tab = tabs.find(item => '#' + item.dataset.solution === location.hash);
  if (!tab) return;
  activateTab(tab);
  tab.parentElement.scrollIntoView({behavior: 'instant', block: 'start'});
}
if (tabs.length) {
  openLinkedSolution();
  window.addEventListener('hashchange', openLinkedSolution);
}

const productSearch=document.querySelector('#product-search');const productFilter=document.querySelector('#product-filter');
function filterProducts(){const query=(productSearch?.value||'').trim().toLowerCase();const status=productFilter?.value||'all';let count=0;document.querySelectorAll('[data-product]').forEach(row=>{const matches=row.textContent.toLowerCase().includes(query)&&(status==='all'||row.dataset.status===status);row.hidden=!matches;if(matches)count++;});const countNode=document.querySelector('#product-count');if(countNode)countNode.textContent=count+' of 4 sample products';const empty=document.querySelector('#product-empty');if(empty)empty.hidden=count!==0;}
productSearch?.addEventListener('input',filterProducts);productFilter?.addEventListener('change',filterProducts);
const simulateButton=document.querySelector('#simulate-order');let orderStep=1;
const statuses=['Received','Validated','Label generated','Shipped','Delivered'];
const statusNotes=['Order received from the sample store.','Customer, address and order items validated.','Sample shipping label generated. Print confirmation would be handled separately.','Sample carrier event received. Tracking and shipment status updated.','Delivery confirmed in this example. Customer notification queued.'];
simulateButton?.addEventListener('click',()=>{orderStep=orderStep>=5?1:orderStep+1;document.querySelectorAll('.order-step').forEach((el,i)=>el.classList.toggle('active',i<orderStep));document.querySelector('#order-status').textContent=statuses[orderStep-1];document.querySelector('#order-event').textContent=statusNotes[orderStep-1];simulateButton.querySelector('span').textContent=orderStep===5?'Restart example':'Advance sample order';});
