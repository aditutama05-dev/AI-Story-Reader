/* Small navigation enhancement; no application workflow or stored data is replaced. */
(()=> {
 const nav=document.querySelector('nav[aria-label="Navigasi cepat"]');
 if(!nav)return;
 const links=[...nav.querySelectorAll('a[href^="#"]')];
 const targets=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
 const setActive=()=>{
  let active=targets[0];
  for(const target of targets){if(target.getBoundingClientRect().top<=150)active=target}
  links.forEach(link=>{
   const on=link.hash==="#"+active?.id;
   if(on)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
  });
 };
 links.forEach(link=>link.addEventListener('click',()=>{
  const target=document.querySelector(link.getAttribute('href'));
  if(target){target.scrollIntoView({behavior:document.body.classList.contains('reduce-motion')?'auto':'smooth',block:'start'});}
 }));
 window.addEventListener('scroll',setActive,{passive:true});
 window.addEventListener('resize',setActive);
 setActive();
})();