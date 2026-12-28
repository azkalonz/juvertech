const qs=(s,r=document)=>r.querySelector(s), all=(s,r=document)=>[...r.querySelectorAll(s)], pad=n=>String(n).padStart(2,'0')
const paths={"arrow":"M4 12h16m-6-6 6 6-6 6","back":"M20 12H4m6-6-6 6 6 6","out":"M5 19 19 5H6m13 0v13","download":"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5","cross":"m6 6 12 12M6 18 18 6","down":"m6 9 6 6 6-6","menu":"M3 7h18M3 16h18","done":"m4 12 5 5L20 6","copy":"M9 9h11v12H9zM5 16H3V3h11v2","play":"M6 4v16l13-8z","image":"M3 4h18v16H3zM3 18l7-7 5 5 2-2 4 4M16 8h.1","search":"M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6","pause":"M7 4v16M17 4v16","restart":"M4 10a8 8 0 1 1 1 6M4 4v6h6"}, ic=(n='arrow',sz=18)=>`<svg aria-hidden="true" width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[n]}"/></svg>`
function menu(b){qs('.menu').setAttribute('aria-expanded',b);qs('#nav').classList.toggle('open',b);qs('.menu').innerHTML=ic(b?'cross':'menu')}
function jtHeaderInit(){
  const abort=new AbortController()
  const on=(el,k,fn)=>el.addEventListener(k,fn,{signal:abort.signal})
  const nav=qs('#nav'), line=qs('.navline'), toggle=qs('.menu')
  const current=qs('.jt-toggle[data-current],.jt-about[aria-current]',nav)
  const desktop=matchMedia('(min-width: 901px)')
  const groups=all('.jt-drop',nav)
  let hideTimer,open
  function underline(btn){
    if(!btn||!desktop.matches){line.style.opacity=0;return}
    const r=btn.getBoundingClientRect(), ref=nav.getBoundingClientRect()
    line.style.width=r.width+'px'
    line.style.transform='translateX('+(r.left-ref.left)+'px)'
    line.style.opacity=1
  }
  function show(el){
    clearTimeout(hideTimer)
    open=el
    for(const group of groups){
      qs('.jt-toggle',group).setAttribute('aria-expanded',String(group===el))
      qs('.jt-fly',group).hidden=group!==el
    }
    underline(el?qs('.jt-toggle',el):current)
  }
  for(const group of groups){
    const btn=qs('.jt-toggle',group)
    on(group,'pointerenter',e=>{
      if(desktop.matches&&e.pointerType==='mouse')show(group)
    })
    on(group,'pointerleave',e=>{
      if(desktop.matches&&e.pointerType==='mouse'&&!group.querySelector(':focus-visible'))hideTimer=setTimeout(()=>show(null),160)
    })
    on(btn,'click',e=>show(open===group&&(!desktop.matches||!e.detail||e.pointerType==='touch')?null:group))
    on(btn,'keydown',e=>{
      if(['ArrowDown','ArrowUp'].includes(e.key)){
        e.preventDefault();show(group)
        const items=all('a',group);items[e.key==='ArrowDown'?0:items.length-1].focus()
      }
    })
    on(group,'keydown',e=>{
      if(e.target===btn||!['ArrowUp','ArrowDown','Home','End'].includes(e.key))return
      e.preventDefault()
      const items=all('a',group),n=items.length
      items[e.key==='Home'?0:e.key==='End'?n-1:(items.indexOf(e.target)+(e.key==='ArrowDown'?1:-1)+n)%n].focus()
    })
    on(btn,'focus',()=>underline(btn))
    on(group,'focusout',e=>{if(!group.contains(e.relatedTarget)&&open===group)show(null)})
  }
  for(const about of all('.jt-about',nav)){
  on(about,'pointerenter',()=>{show(null);underline(about)})
  on(about,'focus',()=>underline(about))
  }
  on(nav,'pointerleave',()=>{if(!open)underline(current)})
  on(nav,'focusout',e=>{if(!nav.contains(e.relatedTarget))underline(current)})
  on(toggle,'click',()=>{const visible=nav.classList.contains('open');show(null);menu(!visible)})
  on(document,'pointerdown',e=>{if(!e.target.closest('header')){show(null);if(nav.classList.contains('open'))menu(false)}})
  on(document,'focusin',e=>{if(!e.target.closest('header')){show(null);if(nav.classList.contains('open'))menu(false)}})
  on(document,'keydown',e=>{
    if(e.key!=='Escape')return
    if(open){const btn=qs('.jt-toggle',open);show(null);btn.focus()}
    else if(nav.classList.contains('open')){menu(false);toggle.focus()}
  })
  on(desktop,'change',()=>{menu(false);show(null)})
  const watch=new ResizeObserver(()=>underline(open?qs('.jt-toggle',open):current))
  watch.observe(nav)
  return ()=>{clearTimeout(hideTimer);watch.disconnect();abort.abort()}
}
function jtMechanism(){
  const root=qs('#mechanism')
  if(!root)return
  const press=qs('.key-action',root), pic=qs('.key-frame img',root), lead=qs('.jt-promise'), flow=qs('.jt-process')
  const events=all('[data-event]',root), message=qs('#key-outcome')
  const trigger=qs('[data-play-key]'), invitation=qs('.key-invite span')
  let run=false,frame=0,timers=[],raf
  const frames=[pic.cloneNode()]
  function preload(count=23){
    if(!root.isConnected)return
    if(jtStill.matches||navigator.connection?.saveData)count=0
    for(const i of [24,...Array.from({length:count},(_,k)=>k+1)]){
      if(frames[i])continue
      const image=new Image()
      image.src='assets/press-'+pad(i)+'.webp'
      frames[i]=image
      image.decode?.().catch(()=>{})
    }
  }
  // Warm the opening frames and final view on intent. A tap or click loads the rest.
  const warm=()=>{
    if(!jtStill.matches&&!navigator.connection?.saveData)preload(2)
  }
  press.addEventListener('mouseenter',warm,{once:true})
  press.addEventListener('focus',warm,{once:true})
  function clear(){
    timers.forEach(clearTimeout);timers=[]
    cancelAnimationFrame(raf)
  }
  function showFrame(i){
    if(frames[i] && (i===0||i===24||frames[i].complete)){
      if(frame!==i)pic.src=frames[i].src
      frame=i
    }
  }
  function move(target){
    const start=performance.now(), from=frame
    const tick=t=>{
      const p=Math.min(1,(t-start)/(target?815:510))
      const n=from+(target-from)*(.5-.5*Math.cos(Math.PI*p))
      showFrame(Math.round(n))
      if(p<1)raf=requestAnimationFrame(tick)
      else root.classList.toggle('opened',target===24)
    }
    if(jtStill.matches||!frames[1]){showFrame(target);root.classList.toggle('opened',!!target)}
    else raf=requestAnimationFrame(tick)
  }
  function stage(i){
    events.forEach((el,j)=>{el.classList.toggle('seen',j<=i);el.classList.toggle('waiting',j===2 && i===2)})
    if(i===events.length-1)message.textContent='Quote approved. Finance came back online. One project and one billing draft are ready.'
  }
  function change(open,replay=false){
    clear()
    run=open
    if(open)preload()
    root.classList.toggle('inspecting',open)
    if(!open)root.classList.remove('opened')
    lead.hidden=open;flow.hidden=!open
    press.setAttribute('aria-expanded',String(open))
    press.setAttribute('aria-label',open?'Reassemble the key and close the example':'Press the key to approve a sample quote')
    pic.alt=open?'The cap, switch, circuit board and metal plate in an exploded view':'A green mechanical return key'
    invitation.textContent=open?'Reassemble the key':'Press to approve a sample quote'
    message.textContent=''
    if(!replay)move(open?24:0)
    else {showFrame(24);root.classList.add('opened')}
    if(open){
      buyer.interest='custom/quote'
      jtRefresh()
      if(jtStill.matches)stage(4)
      else{
        stage(0)
        ;[660,1260,2360,3090].forEach((delay,i)=>timers.push(setTimeout(()=>stage(i+1),delay)))
      }
    }
    if(!replay&&innerWidth<761)root.scrollIntoView({block:'start',behavior:jtStill.matches?'instant':'smooth'})
  }
  press.onclick=()=>change(!run)
  qs('[data-reset-key]').onclick=()=>{change(false);press.focus({preventScroll:true})}
  trigger.onclick=()=>change(true,true)
  const stop=()=>{
    if(!jtStill.matches)return
    clear()
    showFrame(run?24:0)
    root.classList.toggle('opened',run)
    if(run)stage(4)
  }
  jtStill.addEventListener('change',stop)
  keyTeardown=()=>{clear();jtStill.removeEventListener('change',stop)}
}
// Only the public navigation and home-page illustration use JavaScript.
// The shared functions above are bundled from the proposal by the site builder.
const buyer = {interest: ''}
const jtStill = matchMedia('(prefers-reduced-motion: reduce)')
let keyTeardown
function jtRefresh() {
  for (const link of all('[data-discuss]')) {
    link.href = '/contact/?topic=' + encodeURIComponent(buyer.interest)
  }
}
jtHeaderInit()
jtMechanism()
const section = new URLSearchParams(location.search).get('topic')
if (section && !location.hash && /^[a-z-]+$/.test(section)) {
  const prefix = location.pathname === '/pricing/' ? 'price-' : location.pathname === '/privacy/' ? 'policy-' : ''
  if (prefix) document.getElementById(prefix + section)?.scrollIntoView()
}
