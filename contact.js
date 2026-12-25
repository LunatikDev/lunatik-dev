(function(){
var SITE_KEY='0x4AAAAAAHBcI7zk9f6nQZfk'; // Turnstile site key (public): paste it here
var open=document.getElementById('contact-open'),panel=document.getElementById('contact'),form=document.getElementById('contact-form');
var send=form.querySelector('[type=submit]'),box=document.getElementById('captcha'),widget=null,token='',loading=false;
function status(name){
  panel.querySelectorAll('[data-status]').forEach(function(e){e.hidden=e.dataset.status!==name});
}
function render(){
  if(widget!==null||!window.turnstile)return;
  widget=turnstile.render(box,{sitekey:SITE_KEY,language:document.documentElement.lang,theme:'auto',
    callback:function(t){token=t;send.disabled=false},
    'expired-callback':function(){token='';send.disabled=true}});
}
function load(){
  if(!SITE_KEY){status('error');return}
  if(window.turnstile){render();return}
  if(loading)return;
  loading=true;
  var s=document.createElement('script');
  s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  s.onload=render;
  s.onerror=function(){loading=false;s.remove();status('error')};
  document.head.appendChild(s);
}
open.hidden=false;
open.addEventListener('click',function(){status('');panel.showModal();load()});
document.getElementById('contact-close').addEventListener('click',function(){panel.close()});
panel.addEventListener('click',function(e){if(e.target===panel)panel.close()});
form.addEventListener('submit',function(e){
  e.preventDefault();
  if(!token)return;
  send.disabled=true;status('sending');
  var d=new FormData(form);
  fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({name:d.get('name'),email:d.get('email'),message:d.get('message'),token:token})})
  .then(function(r){if(!r.ok)throw 0;form.reset();status('sent')})
  .catch(function(){status('error')})
  .then(function(){token='';if(widget!==null)turnstile.reset(widget)});
});
})();
