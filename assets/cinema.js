(function(){
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches,fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
var bg=document.querySelector(".burger"),mn=document.getElementById("menu");
function tg(o){bg.classList.toggle("on",o);mn.classList.toggle("open",o);bg.setAttribute("aria-expanded",o)}
bg.addEventListener("click",function(){tg(!mn.classList.contains("open"))});
mn.addEventListener("click",function(e){if(e.target.tagName==="A")tg(false)});
addEventListener("scroll",function(){if(mn.classList.contains("open"))tg(false)},{passive:true});
var tk=document.querySelector(".tk");if(tk)tk.innerHTML+=tk.innerHTML;
if(reduce||!fine)return;
var hero=document.getElementById("home");if(!hero)return;
hero.addEventListener("pointermove",function(e){hero.style.setProperty("--mx",(e.clientX/innerWidth-.5).toFixed(3));hero.style.setProperty("--my",(e.clientY/innerHeight-.5).toFixed(3))},{passive:true});
document.querySelectorAll(".line,.prod,.feat,.seg").forEach(function(el){
el.classList.add("tilt");
el.addEventListener("pointermove",function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
el.style.transform="perspective(900px) rotateX("+((.5-y)*8).toFixed(2)+"deg) rotateY("+((x-.5)*10).toFixed(2)+"deg) translateY(-6px)"});
el.addEventListener("pointerleave",function(){el.style.transform=""});
});
})();
