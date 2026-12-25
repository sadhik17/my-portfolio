const root=document.documentElement;
const theme=document.getElementById('theme');
function setTheme(value){root.dataset.theme=value;theme.textContent=value==='dark'?'☀':'☾';theme.setAttribute('aria-label',value==='dark'?'Switch to light theme':'Switch to dark theme');try{localStorage.setItem('sadhik-theme',value)}catch{}}
try{let saved=localStorage.getItem('sadhik-theme');if(saved==='light'||saved==='dark')setTheme(saved)}catch{}
theme.addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));
const menu=document.getElementById('menu'),nav=document.getElementById('navlinks');
function closeNav(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});
document.getElementById('copy').addEventListener('click',async()=>{const status=document.getElementById('copy-status');try{await navigator.clipboard.writeText('sadhikshaik140@gmail.com');status.textContent='Email copied.'}catch{status.textContent='Select the email address to copy it.'}});
