(function(){var m=location.hash.match(/#a=(.+)$/);if(!m)return;var owner=false;
 try{var q=JSON.parse(localStorage.getItem('as_quotes')||'[]');var c=localStorage.getItem('as_cfg');owner=!!localStorage.getItem('as_owner')||(!!c&&Array.isArray(q)&&q.length>0)}catch(e){}
 if(owner){document.getElementById('box').innerHTML='<p>פותח את האפליקציה…</p>';location.replace('./#approve='+m[1])}
 else{try{history.replaceState(null,'',location.pathname)}catch(e){}}
})();
