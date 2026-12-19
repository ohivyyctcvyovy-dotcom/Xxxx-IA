const modules = [
  {id:"foundation",name:"Fundação e motor neural",desc:"Estrutura do projeto e rede didática XOR.",done:true},
  {id:"text",name:"Processamento de texto",desc:"Tokenização, dados e experimentos de linguagem.",done:false},
  {id:"chat",name:"Interface de conversa",desc:"Interface web conectada a um modelo real.",done:false},
  {id:"vision",name:"Análise de imagens",desc:"Escolha e integração futura de um modelo visual.",done:false},
  {id:"audio",name:"Áudio",desc:"Reconhecimento de fala e síntese de voz.",done:false},
  {id:"android",name:"Aplicativo Android",desc:"Aplicativo móvel após definir a arquitetura.",done:false}
];
const $ = (id) => document.getElementById(id);
let state = JSON.parse(localStorage.getItem("xxxxx-ai-progress") || "{}");
let diary = JSON.parse(localStorage.getItem("xxxxx-ai-diary") || "[]");
function render(){
  $("modules").innerHTML = modules.map(m => {
    const checked = state[m.id] ?? m.done;
    return `<article class="module"><h3>${m.name}</h3><p>${m.desc}</p><label><input type="checkbox" data-id="${m.id}" ${checked?"checked":""}> Etapa concluída</label></article>`;
  }).join("");
  const completed = modules.filter(m => state[m.id] ?? m.done).length;
  const pct = Math.round(completed/modules.length*100);
  $("progress-label").textContent = pct+"% das etapas marcadas";
  $("progress-bar").style.width = pct+"%";
  $("diary").innerHTML = diary.map(item => `<li><strong>${escapeHtml(item.date)}</strong> — ${escapeHtml(item.text)}</li>`).join("");
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("modules").addEventListener("change",e=>{
  if(e.target.matches("input[data-id]")){
    state[e.target.dataset.id]=e.target.checked;
    localStorage.setItem("xxxxx-ai-progress",JSON.stringify(state));render();
  }
});
$("save").addEventListener("click",()=>{
  const text=$("entry").value.trim();if(!text)return;
  diary.unshift({date:new Date().toLocaleString("pt-BR"),text});
  localStorage.setItem("xxxxx-ai-diary",JSON.stringify(diary));$("entry").value="";render();
});
$("export").addEventListener("click",()=>{
  const blob=new Blob([diary.map(x=>x.date+" — "+x.text).join("\n\n")],{type:"text/plain;charset=utf-8"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="xxxxx-ai-diario.txt";a.click();URL.revokeObjectURL(a.href);
});
render();
