"use strict";
const $=id=>document.getElementById(id);
let logs=[],position=9;
try {const v=JSON.parse(localStorage.getItem("lele.pwa.logs")||"[]");if(Array.isArray(v))logs=v.filter(x=>typeof x==="string").slice(0,200);$("storage").textContent="本機紀錄儲存可讀取";}catch(e){$("storage").textContent="本機儲存不可用";}
function save(){try{localStorage.setItem("lele.pwa.logs",JSON.stringify(logs));}catch(e){$("storage").textContent="儲存失敗，紀錄僅保留於本次使用";}}
function draw(){const g=$("door");g.replaceChildren();for(let i=0;i<position;i++){const r=document.createElementNS("http://www.w3.org/2000/svg","rect");for(const [k,v] of Object.entries({x:50,y:49+i*13,width:200,height:11,rx:2}))r.setAttribute(k,v);g.append(r);}}
function render(){ $("logs").replaceChildren();$("empty").hidden=logs.length>0;for(const line of logs){const li=document.createElement("li");li.textContent=line;$("logs").append(li);}}
document.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>{if($("lock").checked)return;const a=b.dataset.action;if(a==="上升")position=2;if(a==="下降")position=9;draw();$("status").textContent="模擬："+a;logs.unshift(new Date().toLocaleString("zh-TW")+" "+a);logs=logs.slice(0,200);save();render();}));
$("lock").addEventListener("change",()=>document.querySelectorAll("[data-action]").forEach(b=>b.disabled=$("lock").checked));
$("clear").addEventListener("click",()=>{if(confirm("清除所有模擬紀錄？")){logs=[];save();render();}});
document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>{for(const id of ["home","history","settings"])$(id).hidden=id!==b.dataset.tab;document.querySelectorAll("[data-tab]").forEach(x=>{if(x===b)x.setAttribute("aria-current","page");else x.removeAttribute("aria-current");});}));
draw();render();
if("serviceWorker" in navigator && window.isSecureContext){navigator.serviceWorker.register("./sw.js").then(()=>navigator.serviceWorker.ready).then(()=>{$("cache").textContent="離線快取已準備（請實測）";}).catch(()=>{$("cache").textContent="離線快取建立失敗";});}else{$("cache").textContent="需 HTTPS 網站才能啟用離線快取";}
