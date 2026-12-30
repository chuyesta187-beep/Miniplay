const themeButton=document.querySelector('.theme');themeButton?.addEventListener('click',()=>{document.body.classList.toggle('light');const light=document.body.classList.contains('light');document.documentElement.style.setProperty('--bg',light?'#f4f1ff':'#09091b');document.documentElement.style.setProperty('--text',light?'#19152a':'#f7f5ff');document.documentElement.style.setProperty('--panel',light?'#fff':'#101027');document.querySelector('.topbar').style.background=light?'rgba(244,241,255,.97)':'rgba(9,9,27,.97)';document.querySelector('.topbar').style.color=light?'#19152a':'';document.querySelectorAll('.brand').forEach(x=>x.style.color=light?'#19152a':'');document.querySelector('.sidebar')?.style.setProperty('background',light?'#ebe6fb':'#0b0b20');document.querySelector('.theme').textContent=light?'☾':'☼';});
const mobileMenu=document.querySelector('.mobile-menu');
const mobileMenuToggle=document.querySelector('.mobile-menu-toggle');
const mobileMenuClose=document.querySelector('.mobile-menu-close');
const mobileMenuBackdrop=document.querySelector('.mobile-menu-backdrop');
function setMobileMenu(open){
  if(!mobileMenu||!mobileMenuToggle||!mobileMenuBackdrop)return;
  mobileMenu.classList.toggle('open',open);
  mobileMenu.setAttribute('aria-hidden',String(!open));
  mobileMenuToggle.setAttribute('aria-expanded',String(open));
  mobileMenuToggle.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
  mobileMenuBackdrop.hidden=!open;
  document.body.classList.toggle('menu-open',open);
}
mobileMenuToggle?.addEventListener('click',()=>setMobileMenu(!mobileMenu.classList.contains('open')));
mobileMenuClose?.addEventListener('click',()=>setMobileMenu(false));
mobileMenuBackdrop?.addEventListener('click',()=>setMobileMenu(false));
mobileMenu?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setMobileMenu(false)));
document.addEventListener('keydown',event=>{if(event.key==='Escape')setMobileMenu(false)});
