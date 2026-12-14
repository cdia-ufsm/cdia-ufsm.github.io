// Script da página do mapa de pré-requisitos (GitHub Pages).
(function(){
const root=document.getElementById("cdia-prereq-map");
if(!root)return;

const areas={
  matematica:{label:"Matemática e estatística",color:"#8f4d9d"},
  programacao:{label:"Programação e fundamentos",color:"#287a64"},
  dados:{label:"Dados e análise",color:"#b26a13"},
  ia:{label:"Inteligência artificial",color:"#316bb0"},
  projeto:{label:"Projetos e TCC",color:"#bf4c52"},
  organizacao:{label:"Organização e negócios",color:"#536579"}
};
const courses=[
 {id:"CSEA4130",name:"Fundamentos de Cálculo",sem:1,area:"matematica"},
 {id:"CSCDIA00002",name:"Fundamentos de Computação",sem:1,area:"programacao"},
 {id:"CSCDIA00016",name:"Introdução à Ciência de Dados",sem:1,area:"dados"},
 {id:"CSCDIA00001",name:"Introdução à Programação",sem:1,area:"programacao"},
 {id:"CSCDIA00030",name:"Matemática Discreta",sem:1,area:"matematica"},
 {id:"CSCEN4096",name:"Álgebra Linear",sem:2,area:"matematica"},
 {id:"CSCEN4098",name:"Cálculo I",sem:2,area:"matematica",req:["CSEA4130"]},
 {id:"CSCDIA00004",name:"Metodologia Científica",sem:2,area:"projeto"},
 {id:"CSCDIA00003",name:"Programação Avançada",sem:2,area:"programacao",req:["CSCDIA00001"]},
 {id:"CSCDIA00005",name:"Teoria das Probabilidades",sem:2,area:"matematica"},
 {id:"CSCDIA00007",name:"Banco de Dados",sem:3,area:"dados",req:["CSCDIA00003"]},
 {id:"CSCEN4099",name:"Cálculo II",sem:3,area:"matematica",req:["CSEA4130","CSCEN4098"]},
 {id:"CSCDIA00008",name:"Estatística Descritiva e Inferência",sem:3,area:"matematica",req:["CSCDIA00005"]},
 {id:"CSCDIA00006",name:"Estruturas de Dados",sem:3,area:"programacao",req:["CSCDIA00003"]},
 {id:"CSCEN4100",name:"Métodos Numéricos e Computacionais",sem:3,area:"matematica",req:["CSCDIA00001","CSCEN4098","CSCEN4096"]},
 {id:"CSCDIA00009",name:"Algoritmos e Teoria dos Grafos",sem:4,area:"programacao",req:["CSCDIA00006"]},
 {id:"CSCDIA00010",name:"Engenharia de Software",sem:4,area:"programacao",req:["CSCDIA00003"]},
 {id:"CSCDIA00017",name:"Inteligência Artificial",sem:4,area:"ia",req:["CSCDIA00006"]},
 {id:"CSCDIA00027",name:"Projeto Integrador I",sem:4,area:"projeto",req:["CSCDIA00003","CSCDIA00004","CSCDIA00008"]},
 {id:"CSCDIA00011",name:"Séries Temporais",sem:4,area:"dados",req:["CSCDIA00008"]},
 {id:"CSCDIA00015",name:"Análise Multivariada e Aprendizado Não Supervisionado",sem:5,area:"ia",req:["CSCDIA00006","CSCDIA00011"]},
 {id:"CSCDIA00018",name:"Aprendizagem de Máquina I",sem:5,area:"ia",req:["CSCDIA00009"]},
 {id:"CSCDIA00012",name:"Gerência de Projetos de Software",sem:5,area:"projeto",req:["CSCDIA00010"]},
 {id:"CSCDIA00014",name:"Pesquisa Operacional",sem:5,area:"matematica",req:["CSCDIA00005"]},
 {id:"CSCDIA00013",name:"Projeto e Análise de Algoritmos",sem:5,area:"programacao",req:["CSCDIA00030","CSCDIA00009"]},
 {id:"CSCDIA00019",name:"Aprendizagem de Máquina II",sem:6,area:"ia",req:["CSCDIA00018"]},
 {id:"CSCDIA00020",name:"Introdução ao Processamento de Imagens e à Visão Computacional",sem:6,area:"ia",req:["CSCDIA00006"]},
 {id:"CSCDIA00022",name:"Mineração de Dados",sem:6,area:"dados",req:["CSCDIA00007","CSCDIA00015"]},
 {id:"CSCDIA00028",name:"Projeto Integrador II",sem:6,area:"projeto",req:["CSCDIA00027","CSCDIA00018","CSCDIA00012","CSCDIA00015"]},
 {id:"CSCDIA00021",name:"Visualização de Dados",sem:6,area:"dados",req:["CSCDIA00007","CSCDIA00015"]},
 {id:"CSCDIA00025",name:"Big Data",sem:7,area:"dados",req:["CSCDIA00022"]},
 {id:"CSCDIA00029",name:"Organização e Administração de Empresas",sem:7,area:"organizacao"},
 {id:"CSCDIA00024",name:"Processamento de Linguagem Natural",sem:7,area:"ia",req:["CSCDIA00019"]},
 {id:"CSCDIA00023",name:"Trabalho de Conclusão de Curso I",sem:7,area:"projeto"},
 {id:"CSCDIA00026",name:"Trabalho de Conclusão de Curso II",sem:8,area:"projeto"}
];
const byId=Object.fromEntries(courses.map(c=>[c.id,c]));
const grid=root.querySelector("#cdia-map-grid"),canvas=root.querySelector("#cdia-map-canvas"),svg=root.querySelector("#cdia-map-arrows");
const detail=root.querySelector("#cdia-map-detail"),status=root.querySelector("#cdia-map-status");
let selected=null, showAll=false;
for(let s=1;s<=8;s++){
 const col=document.createElement("section");col.className="semester";col.dataset.sem=s;
 col.innerHTML='<h2>'+s+'º semestre</h2><div class="cards"></div>';
 grid.appendChild(col);
}
courses.forEach(c=>{
 const card=document.createElement("article");card.className="card";card.dataset.id=c.id;card.dataset.sem=c.sem;card.dataset.area=c.area;
 card.style.setProperty("--area",areas[c.area].color);
 card.innerHTML='<div class="card-title">'+c.name+'</div><div class="code">'+c.id+'</div><span class="count">'+(c.req?c.req.length+" pré-requisito"+(c.req.length>1?"s":""):"sem pré-requisito listado")+'</span>';
 card.tabIndex=0;card.setAttribute("role","button");card.setAttribute("aria-label",c.name+", "+c.id);
 card.addEventListener("click",()=>selectCourse(c.id));
 card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();selectCourse(c.id)}});
 root.querySelector('.semester[data-sem="'+c.sem+'"] .cards').appendChild(card);
});
const areaFilter=root.querySelector("#cdia-map-areaFilter"),semesterFilter=root.querySelector("#cdia-map-semesterFilter");
Object.entries(areas).forEach(([key,a])=>{
 const o=document.createElement("option");o.value=key;o.textContent=a.label;areaFilter.appendChild(o);
 const k=document.createElement("span");k.className="key";k.innerHTML='<i class="dot" style="background:'+a.color+'"></i>'+a.label;root.querySelector("#cdia-map-legend").appendChild(k);
});
for(let s=1;s<=8;s++){const o=document.createElement("option");o.value=s;o.textContent=s+"º semestre";semesterFilter.appendChild(o)}
function prereqText(id){const c=byId[id];return c?c.name+" ("+c.id+")":id}
function getPrerequisiteData(id){
 const direct=new Set(byId[id].req||[]), pathsByAncestor=new Map();
 function visit(currentId,suffix,active){
  if(active.has(currentId)||!byId[currentId])return;
  const nextActive=new Set(active);nextActive.add(currentId);
  (byId[currentId].req||[]).forEach(reqId=>{
   const path=[reqId,currentId,...suffix];
   if(!direct.has(reqId)){
    if(!pathsByAncestor.has(reqId))pathsByAncestor.set(reqId,[]);
    const paths=pathsByAncestor.get(reqId),key=path.join("|");
    if(!paths.some(existing=>existing.join("|")===key))paths.push(path);
   }
   visit(reqId,[currentId,...suffix],nextActive);
  });
 }
 visit(id,[],new Set());
 return {direct:[...direct],pathsByAncestor,allAncestors:new Set([...direct,...pathsByAncestor.keys()])};
}
function selectCourse(id){
 selected=id;
 const c=byId[id],data=getPrerequisiteData(id);
 const downstream=courses.filter(x=>(x.req||[]).includes(id));
 root.querySelectorAll(".card").forEach(el=>{el.classList.remove("selected","related","dimmed");if(el.dataset.id===id)el.classList.add("selected")});
 const involved=new Set([id,...data.allAncestors,...downstream.map(x=>x.id)]);
 root.querySelectorAll(".card").forEach(el=>{if(involved.has(el.dataset.id)&&el.dataset.id!==id)el.classList.add("related");else if(!involved.has(el.dataset.id))el.classList.add("dimmed")});
 const indirectPaths=[...data.pathsByAncestor.values()].flat();
 detail.classList.add("active");
 detail.innerHTML='<h2>'+c.name+'</h2><div class="meta">'+c.id+' · '+c.sem+'º semestre ideal · '+areas[c.area].label+'</div><div class="detailgrid"><div class="detailbox"><h3>Pré-requisitos diretos</h3>'+list(data.direct)+'</div><div class="detailbox"><h3>Pré-requisitos indiretos</h3>'+pathList(indirectPaths)+'</div><div class="detailbox"><h3>Disciplinas que dependem diretamente dela</h3>'+list(downstream.map(x=>x.id))+'</div></div>';
 status.textContent="Realçando a disciplina, seus pré-requisitos diretos e indiretos e as disciplinas que dependem diretamente dela.";
 drawArrows();detail.scrollIntoView({block:"nearest",behavior:"smooth"});
}
function list(ids){
 if(!ids.length)return '<p class="empty">Nenhuma disciplina listada.</p>';
 return '<ul class="rel-list">'+ids.map(id=>'<li><button class="course-link" data-go="'+id+'">'+prereqText(id)+'</button></li>').join("")+'</ul>';
}
function pathList(paths){
 if(!paths.length)return '<p class="empty">Nenhum pré-requisito indireto identificado.</p>';
 return '<ul class="rel-list">'+paths.map(path=>'<li class="prereq-path">'+path.map((id,index)=>(index?'<span class="path-separator" aria-hidden="true">→</span>':'')+'<button class="course-link" data-go="'+id+'">'+prereqText(id)+'</button>').join(" ")+'</li>').join("")+'</ul>';
}
detail.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)selectCourse(b.dataset.go)});
function drawArrows(){
 svg.innerHTML="";
 const visible=new Set();
 if(showAll){courses.forEach(c=>(c.req||[]).forEach(id=>visible.add(id+"|"+c.id)))}
 else if(selected){
  const ancestry=new Set([selected,...getPrerequisiteData(selected).allAncestors]);
  courses.filter(c=>ancestry.has(c.id)).forEach(c=>(c.req||[]).forEach(id=>visible.add(id+"|"+c.id)));
  courses.filter(c=>(c.req||[]).includes(selected)).forEach(c=>visible.add(selected+"|"+c.id));
 }
 const box=canvas.getBoundingClientRect();svg.setAttribute("width",canvas.scrollWidth);svg.setAttribute("height",canvas.scrollHeight);svg.setAttribute("viewBox","0 0 "+canvas.scrollWidth+" "+canvas.scrollHeight);
 visible.forEach(key=>{
  const [from,to]=key.split("|"),a=root.querySelector('.card[data-id="'+from+'"]'),b=root.querySelector('.card[data-id="'+to+'"]');
  if(!a||!b||a.classList.contains("hidden")||b.classList.contains("hidden"))return;
  const ar=a.getBoundingClientRect(),br=b.getBoundingClientRect();
  const x1=ar.right-box.left+canvas.scrollLeft,y1=ar.top-box.top+canvas.scrollTop+ar.height/2;
  const x2=br.left-box.left+canvas.scrollLeft,y2=br.top-box.top+canvas.scrollTop+br.height/2;
  const dx=Math.max(18,(x2-x1)*.45),p=document.createElementNS("http://www.w3.org/2000/svg","path");
  p.setAttribute("d","M "+x1+" "+y1+" C "+(x1+dx)+" "+y1+", "+(x2-dx)+" "+y2+", "+x2+" "+y2);
  p.setAttribute("class","arrow"+(selected&&(selected===from||selected===to)?" focus":""));
  svg.appendChild(p);
 });
}
function applyFilters(){
 const q=root.querySelector("#cdia-map-search").value.trim().toLocaleLowerCase("pt-BR"),s=semesterFilter.value,a=areaFilter.value;
 let n=0;root.querySelectorAll(".card").forEach(el=>{
  const c=byId[el.dataset.id],match=(!q||(c.name+" "+c.id).toLocaleLowerCase("pt-BR").includes(q))&&(s==="all"||String(c.sem)===s)&&(a==="all"||c.area===a);
  el.classList.toggle("hidden",!match);if(match)n++;
 });
 root.querySelectorAll(".semester").forEach(col=>{const any=[...col.querySelectorAll(".card")].some(x=>!x.classList.contains("hidden"));col.style.display=any?"":"none"});
 status.textContent=n+" de "+courses.length+" disciplinas exibidas.";
 drawArrows();
}
root.querySelector("#cdia-map-search").addEventListener("input",applyFilters);
semesterFilter.addEventListener("change",applyFilters);areaFilter.addEventListener("change",applyFilters);
root.querySelector("#cdia-map-showAll").addEventListener("change",e=>{showAll=e.target.checked;drawArrows()});
root.querySelector("#cdia-map-reset").addEventListener("click",()=>{root.querySelector("#cdia-map-search").value="";semesterFilter.value="all";areaFilter.value="all";root.querySelector("#cdia-map-showAll").checked=false;showAll=false;selected=null;detail.classList.remove("active");root.querySelectorAll(".card").forEach(el=>el.classList.remove("selected","related","dimmed"));applyFilters()});
window.addEventListener("resize",drawArrows);root.querySelector(".board-scroll").addEventListener("scroll",drawArrows);
applyFilters();

})();
