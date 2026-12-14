const root=document.documentElement;
const $=s=>document.querySelector(s);
const toggle=$('#theme'),menu=$('#menu'),nav=$('#nav');
function theme(value){
 root.dataset.theme=value;
 toggle.title=toggle.dataset[value==='light'?'dark':'light'];
 toggle.setAttribute('aria-label',toggle.title);
 try{localStorage.dakirTheme=value}catch{}
}
let current='dark';
try{if(localStorage.dakirTheme==='light')current='light'}catch{}
theme(current);
toggle.onclick=()=>theme(root.dataset.theme==='dark'?'light':'dark');
function expand(open){
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',open);
}
menu.onclick=()=>{
 const open=!nav.classList.contains('open');
 expand(open);
 if(open)nav.querySelector('a').focus();
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('open')){expand(false);menu.focus()}
});
document.addEventListener('click',e=>{if(!menu.contains(e.target))expand(false)});
document.addEventListener('focusin',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))expand(false)});
function syncLanguageLink(){ $('.language').hash=location.hash }
syncLanguageLink();
window.addEventListener('hashchange',syncLanguageLink);
