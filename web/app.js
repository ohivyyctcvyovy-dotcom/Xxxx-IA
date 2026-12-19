const modules=[
{id:"foundation",name:"Fundação e motor neural",desc:"Estrutura do projeto e rede didática XOR.",status:"Base criada",done:true},
{id:"text",name:"Processamento de texto",desc:"Tokenização, vocabulário e experimentos de linguagem.",status:"Planejado",done:false},
{id:"chat",name:"Interface de conversa",desc:"Interface conectada a um modelo de linguagem real.",status:"Planejado",done:false},
{id:"vision",name:"Visão computacional",desc:"Análise de imagens com modelo adequado ao dispositivo.",status:"Planejado",done:false},
{id:"audio",name:"Áudio e voz",desc:"Reconhecimento de fala e síntese de voz.",status:"Planejado",done:false},
{id:"android",name:"Aplicativo Android",desc:"Aplicativo móvel após validar a arquitetura.",status:"Planejado",done:false}
];
const $=id=>document.getElementById(id);
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
let progress=read("xxxxx-ai-progress",{});
let diary=read("xxxxx-ai-diary",[]);
const views=["inicio","mente","modulos","aprendizado","multimidia","roadmap"];
const labels={inicio:"Visão geral",mente:"Mente neural",modulos:"Módulos",aprendizado:"Aprendizado",multimidia:"Multimídia",roadmap:"Roadmap"};
function showView(name){if(!views.includes(name))return;document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active-view",v.id==="view-"+name));document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===name));$("crumb-name").textContent=labels[name];history.replaceState(null,"","#"+name);window.scrollTo({top:0,behavior:"smooth"});}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)));
function completed(m){return progress[m.id]??m.done}
function renderStats(){const count=modules.filter(completed).length;const pct=Math.round(count/modules.length*100);$("progress-number").innerHTML=count+"<span>/"+modules.length+"</span>";$("progress-meter").style.width=pct+"%";$("progress-caption").textContent=pct+"% do roadmap";$("active-count").textContent=modules.filter(m=>!completed(m)).length;$("diary-count").textContent=diary.length;}
function renderModules(){$("module-cards").innerHTML=modules.map(m=>`<article class="feature-card"><span class="feature-symbol ${m.id==="foundation"?"purple":"cyan"}">${m.id==="foundation"?"◎":"◈"}</span><h3>${m.name}</h3><p>${m.desc}</p><span class="tag ${completed(m)?"tag-progress":"tag-planned"}">${completed(m)?"BASE CRIADA":"PLANEJADO"}</span></article>`).join("");}
function renderRoadmap(){$("roadmap-list").innerHTML=modules.map(m=>`<label class="roadmap-item"><input type="checkbox" data-module="${m.id}" ${completed(m)?"checked":""}><span><b>${m.name}</b><small>${m.desc}</small></span><span class="tag ${completed(m)?"tag-progress":"tag-planned"}">${completed(m)?"CONCLUÍDO":"A FAZER"}</span></label>`).join("");}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderDiary(){const recent=diary.slice(0,4);$("activity-list").innerHTML=recent.length?recent.map(d=>`<div class="activity-item"><b>${escapeHTML(d.title)}</b><small>${escapeHTML(d.date)}</small></div>`).join(""):`<div class="empty-activity"><span>✧</span><b>Seu laboratório está pronto.</b><small>As anotações que você salvar aparecerão aqui.</small></div>`;$("diary-items").innerHTML=diary.length?diary.map(d=>`<article class="diary-entry"><b>${escapeHTML(d.title)}</b><small>${escapeHTML(d.date)}</small><p>${escapeHTML(d.text)}</p></article>`).join(""):'<p class="muted">Nenhuma anotação registrada ainda.</p>';}
document.addEventListener("change",e=>{const id=e.target.dataset.module;if(!id)return;progress[id]=e.target.checked;localStorage.setItem("xxxxx-ai-progress",JSON.stringify(progress));renderRoadmap();renderModules();renderStats();});
$("save-entry").addEventListener("click",()=>{const title=$("entry-title").value.trim();const text=$("entry-text").value.trim();if(!title||!text){alert("Preencha o título e a anotação.");return;}diary.unshift({title,text,date:new Date().toLocaleString("pt-BR")});localStorage.setItem("xxxxx-ai-diary",JSON.stringify(diary));$("entry-title").value="";$("entry-text").value="";renderDiary();renderStats();});
$("export-diary").addEventListener("click",()=>{if(!diary.length){alert("Ainda não há registros para exportar.");return;}const content=diary.map(d=>d.date+" — "+d.title+"\n"+d.text).join("\n\n---\n\n");const url=URL.createObjectURL(new Blob([content],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="xxxxx-ai-diario.txt";a.click();URL.revokeObjectURL(url);});
$("motion-toggle").addEventListener("click",()=>{document.body.classList.toggle("reduced-motion");$("motion-toggle").textContent=document.body.classList.contains("reduced-motion")?"▶":"Ⅱ";});
renderStats();renderModules();renderRoadmap();renderDiary();
const initial=location.hash.slice(1);if(views.includes(initial))showView(initial);
