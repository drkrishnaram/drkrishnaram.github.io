const toggle = document.querySelector('#toggle');
const nav = document.querySelector('nav');
if (nav) {
  const setOpen = open => {
    nav.classList.toggle('open',open);
    toggle.setAttribute('aria-expanded',String(open));
  };
  toggle.addEventListener('click',()=>setOpen(!nav.classList.contains('open')));
  document.addEventListener('click', e=>{ if (!toggle.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && nav.classList.contains('open')){ setOpen(false); toggle.focus(); }
  });
  const highlight = () => nav.querySelectorAll('[href^="#"]').forEach(a => {
    if (a.hash === (location.hash || '#about') || (location.hash==='#top' && a.hash==='#about')) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
  highlight();
  window.addEventListener('hashchange',highlight);
}
const filters = document.querySelector('.filters');
if(filters){
  filters.hidden = false;
  const articles = [...document.querySelectorAll('article')];
  filters.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
    filters.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(button===el)));
    const topic=button.textContent;
    articles.forEach(a=>{a.hidden=topic!=='All' && a.dataset.topic!==topic;});
    const count=articles.filter(a=>!a.hidden).length;
    document.querySelector('[role=status]').textContent=count+' '+(count===1?'publication':'publications')+' shown';
  }));
}
const printButton = document.querySelector('#print');
if(printButton){printButton.hidden=false;printButton.onclick=()=>window.print();}
