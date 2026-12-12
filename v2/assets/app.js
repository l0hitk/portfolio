(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
// theme
const root=document.documentElement,saved=localStorage.getItem('theme');
root.dataset.theme=saved||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');
function toggleTheme(){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.setItem('theme',root.dataset.theme)}
$('#themeBtn')?.addEventListener('click',toggleTheme);
// mobile nav
$('#menuBtn')?.addEventListener('click',e=>{const n=$('#nav');const o=n.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)});
// reveal
const io='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12}):null;
$$('.reveal').forEach(el=>io?io.observe(el):el.classList.add('in'));
// terminal typing (static text is already in the HTML; animation is progressive enhancement)
const term=$('#term');
if(term&&!reduce){const lines=JSON.parse(term.dataset.lines);term.setAttribute('aria-label',lines.map(l=>l.t).join('. '));term.innerHTML='';
 let li=0;(function next(){if(li>=lines.length){term.insertAdjacentHTML('beforeend','<span class="cursor" aria-hidden="true"></span>');return}
 const l=lines[li++],row=document.createElement('div');row.setAttribute('aria-hidden','true');term.appendChild(row);
 if(l.cmd){row.innerHTML='<span class="p">$ </span>';let i=0;(function ty(){row.append(l.t[i++]||'');if(i<=l.t.length)setTimeout(ty,45);else setTimeout(next,250)})()}
 else{row.className='c';row.textContent=l.t;setTimeout(next,200)}})()}
// project filters + dialog
const dlg=$('#projDlg');
$$('.filters button').forEach(b=>b.addEventListener('click',()=>{$$('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 $$('[data-cat]').forEach(c=>c.hidden=b.dataset.f!=='all'&&!c.dataset.cat.split(' ').includes(b.dataset.f))}));
$$('[data-open]').forEach(c=>c.addEventListener('click',()=>{const t=$('#'+c.dataset.open);if(!t||!dlg)return;$('.dlg-body',dlg).innerHTML=t.innerHTML;dlg.showModal()}));
$$('dialog .close').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
// email reveal (not present in page source)
$$('[data-mail]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();location.href='mail'+'to:'+['lohit','k2307'].join('.')+'@'+['gmail','com'].join('.')}));
// command palette
const pal=$('#palette');
if(pal){const base=document.body.dataset.base||'';
 const cmds=[['Go to Home',()=>location.href=base+'index.html'],['Go to About',()=>location.href=base+'about.html'],['Go to Projects',()=>location.href=base+'projects.html'],['Go to Labs & Write-ups',()=>location.href=base+'labs.html'],['Go to Contact',()=>location.href=base+'contact.html'],['Toggle light / dark theme',toggleTheme],['Download CV',()=>location.href=base+'assets/Lohit-K-CV.pdf'],['Open GitHub',()=>open('https://github.com/l0hitk','_blank','noopener')],['Open LinkedIn',()=>open('https://www.linkedin.com/in/lohit-k/','_blank','noopener')]];
 const inp=$('input',pal),ul=$('ul',pal);let sel=0,shown=cmds;
 function render(){ul.innerHTML='';shown.forEach((c,i)=>{const li=document.createElement('li'),b=document.createElement('button');b.textContent=c[0];if(i===sel)b.className='sel';b.onclick=()=>{pal.close();c[1]()};li.append(b);ul.append(li)})}
 function openPal(){inp.value='';shown=cmds;sel=0;render();pal.showModal();inp.focus()}
 inp.addEventListener('input',()=>{shown=cmds.filter(c=>c[0].toLowerCase().includes(inp.value.toLowerCase()));sel=0;render()});
 inp.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){sel=Math.min(sel+1,shown.length-1);render();e.preventDefault()}else if(e.key==='ArrowUp'){sel=Math.max(sel-1,0);render();e.preventDefault()}else if(e.key==='Enter'&&shown[sel]){pal.close();shown[sel][1]()}});
 $('#palBtn')?.addEventListener('click',openPal);
 addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openPal()}});}
})();
