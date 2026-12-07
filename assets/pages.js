(function(){
var $=function(s){return document.querySelector(s)},pg=document.body.dataset.page,q=new URLSearchParams(location.search);
function card(p,k){var m=encodeURIComponent("Olá! Quero um orçamento: "+p.n);return '<article class="prod rv"><a href="produto.html?id='+k+'" class="ph"><img src="'+p.i+'" alt="'+p.n+'" loading="lazy"></a><h3>'+p.n+'</h3><p>'+p.d+'</p><a class="btn sm ghost" href="produto.html?id='+k+'">Ver detalhes</a> <a class="btn sm" href="'+WA+m+'" target="_blank" rel="noopener">Pedir orçamento</a></article>'}
if(pg==="linha"){var l=q.get("l")==="vd"?"vd":"mp";$("#home").classList.add(l);$("#lt").textContent="Linha "+l.toUpperCase();document.title="Linha "+l.toUpperCase()+" | Wimpel";$("#grid").innerHTML=PRODS.map(card).join("")}
if(pg==="produto"){var k=+q.get("id")||0,p=PRODS[k]||PRODS[0];k=PRODS.indexOf(p);document.title=p.n+" | Wimpel";$("#pn").textContent=p.n;$("#pimg").src=p.i;$("#pimg").alt=p.n;$("#pd").textContent=p.d;$("#pm").textContent=p.n;$("#pwa").href=WA+encodeURIComponent("Olá! Quero um orçamento: "+p.n);
$("#grid").innerHTML=PRODS.map(function(x,i){return i===k?"":card(x,i)}).join("")}
if(pg==="suporte"){$("#list").innerHTML=PRODS.map(function(p){return '<li data-n="'+p.n.toLowerCase()+'"><span>'+p.n+'</span><a class="btn sm" href="https://www.wimpel.com.br/manuais" target="_blank" rel="noopener">Ver manual</a></li>'}).join("");
$("#find").addEventListener("input",function(e){var v=e.target.value.toLowerCase();document.querySelectorAll("#list li").forEach(function(li){li.hidden=li.dataset.n.indexOf(v)<0})})}
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.15});
document.querySelectorAll(".rv").forEach(function(el,i){el.style.transitionDelay=(i%3)*90+"ms";io.observe(el)});
var hd=$("#hd"),bar=$("#bar");addEventListener("scroll",function(){hd.classList.toggle("small",scrollY>40);bar.style.transform="scaleX("+scrollY/(document.documentElement.scrollHeight-innerHeight)+")"},{passive:true});
})();
