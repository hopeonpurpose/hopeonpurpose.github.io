const b=document.querySelector('.burger'),n=document.getElementById('nav');
b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
n.addEventListener('click',e=>{if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded',false)}});
document.querySelectorAll('.shot img').forEach(i=>{const show=()=>{i.closest('.shot').hidden=false};if(i.complete&&i.naturalWidth)show();else i.addEventListener('load',show)});
