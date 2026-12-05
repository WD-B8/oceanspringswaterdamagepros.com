(function(){var t=document.querySelector('.menu-toggle'),n=document.getElementById('navlinks');
if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');t.textContent=o?'Close':'Menu';});}
var d=document.querySelector('.navdrop-btn');
if(d){d.addEventListener('click',function(e){e.stopPropagation();var li=d.parentNode;var o=li.classList.toggle('open');d.setAttribute('aria-expanded',o?'true':'false');});
document.addEventListener('click',function(e){var li=d.parentNode;if(!li.contains(e.target)){li.classList.remove('open');d.setAttribute('aria-expanded','false');}});}
})();