const b=document.querySelector('.burger'),n=document.getElementById('nav');
b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
n.addEventListener('click',e=>{if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded',false)}});
document.querySelectorAll('.shot img').forEach(i=>{const show=()=>{i.closest('.shot').hidden=false};if(i.complete&&i.naturalWidth)show();else i.addEventListener('load',show)});

/* Footer form: load the Tally embed when the footer is near the screen */
(function(){var f=document.querySelector('.fform iframe[data-tally-src]');if(!f)return;
var load=function(){f.addEventListener('load',function(){f.parentNode.classList.add('on')});setTimeout(function(){if(!f.parentNode.classList.contains('on')){var a=f.parentNode.querySelector('.ffb');if(a)a.hidden=false}},9000);var d=document,w='https://tally.so/widgets/embed.js',v=function(){if(typeof Tally!=='undefined'){Tally.loadEmbeds()}else{d.querySelectorAll('iframe[data-tally-src]:not([src])').forEach(function(e){e.src=e.dataset.tallySrc})}};
if(typeof Tally!=='undefined'){v()}else if(!d.querySelector('script[src="'+w+'"]')){var s=d.createElement('script');s.src=w;s.onload=v;s.onerror=v;d.body.appendChild(s)}};
if('IntersectionObserver' in window){var o=new IntersectionObserver(function(en){if(en[0].isIntersecting){o.disconnect();load()}},{rootMargin:'400px'});o.observe(f)}else{load()}})();
