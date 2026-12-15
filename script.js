const menuButton=document.querySelector('.menu-button');
const nav=document.querySelector('#main-nav');
menuButton?.addEventListener('click',()=>{
  const open=nav.classList.toggle('mobile-open');
  menuButton.setAttribute('aria-expanded',String(open));
});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>nav.classList.remove('mobile-open')));
document.querySelectorAll('[data-topic]').forEach(link=>link.addEventListener('click',()=>{
  const target=document.querySelector('#contact .contact-actions');
  if(target) target.dataset.topic=link.dataset.topic;
}));
