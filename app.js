(function(){var d=document.getElementById('lb');if(!d||!d.showModal)return;var f=d.querySelector('iframe'),l=d.querySelector('.bar a');
document.querySelectorAll('[data-id]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();f.src='https://www.instagram.com/reel/'+a.dataset.id+'/embed';l.href=a.href;d.showModal()})});
function x(){d.close()}d.querySelector('button').addEventListener('click',x);d.addEventListener('click',function(e){if(e.target===d)x()});d.addEventListener('close',function(){f.src='about:blank'})})();
