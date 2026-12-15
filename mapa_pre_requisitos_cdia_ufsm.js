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
const workload={
  CSEA4130:[60,0],
  CSCDIA00002:[60,0],
  CSCDIA00016:[30,0],
  CSCDIA00001:[30,30],
  CSCDIA00030:[45,15],
  CSCEN4096:[60,0],
  CSCEN4098:[60,0],
  CSCDIA00004:[30,30],
  CSCDIA00003:[45,15],
  CSCDIA00005:[60,0],
  CSCDIA00007:[45,15],
  CSCEN4099:[60,0],
  CSCDIA00008:[45,15],
  CSCDIA00006:[45,15],
  CSCEN4100:[30,30],
  CSCDIA00009:[45,15],
  CSCDIA00010:[45,15],
  CSCDIA00017:[45,15],
  CSCDIA00027:[0,180],
  CSCDIA00011:[45,15],
  CSCDIA00015:[45,15],
  CSCDIA00018:[45,45],
  CSCDIA00012:[60,0],
  CSCDIA00014:[30,30],
  CSCDIA00013:[45,15],
  CSCDIA00019:[45,45],
  CSCDIA00020:[45,15],
  CSCDIA00022:[30,30],
  CSCDIA00028:[0,180],
  CSCDIA00021:[30,30],
  CSCDIA00025:[30,30],
  CSCDIA00029:[45,15],
  CSCDIA00024:[30,30],
  CSCDIA00023:[15,75],
  CSCDIA00026:[15,75]
};
const eadHoursByCourse={
 CSCDIA00002:60, CSCDIA00004:60,CSCDIA00007:15,CSCDIA00010:45,CSCDIA00011:15,
 CSCDIA00012:30, CSCDIA00018:30,CSCDIA00019:30,CSCDIA00025:15
};
const flexibleSchedule=new Set(["CSCDIA00027","CSCDIA00028","CSCDIA00023","CSCDIA00026"]);
const byId=Object.fromEntries(courses.map(c=>[c.id,c]));
const grid=root.querySelector("#cdia-map-grid"),canvas=root.querySelector("#cdia-map-canvas"),svg=root.querySelector("#cdia-map-arrows");

let selected=null, showAll=false;
for(let s=1;s<=8;s++){
 const col=document.createElement("section");col.className="semester";col.dataset.sem=s;
 col.innerHTML='<h2>'+s+'º semestre</h2><div class="cards"></div>';
 grid.appendChild(col);
}
courses.forEach(c=>{
 const card=document.createElement("article");card.className="card";card.dataset.id=c.id;card.dataset.sem=c.sem;card.dataset.area=c.area;
 card.style.setProperty("--area",areas[c.area].color);
 const [theory,practice]=workload[c.id];
 const eadHours=eadHoursByCourse[c.id];
 const badges=[];
 if(eadHours!==undefined)badges.push('<span class="badge badge-ead">EaD · '+eadHours+' h</span>');
 if(flexibleSchedule.has(c.id))badges.push('<span class="badge badge-flex">Sem horário fixo</span>');
 card.innerHTML='<div class="card-title">'+c.name+' <span class="inline-code">('+c.id+')</span></div><div class="hours">Teórica: '+theory+' h · Prática: '+practice+' h</div>'+(badges.length?'<div class="card-badges">'+badges.join("")+'</div>':"")+'<span class="count">'+(c.req?c.req.length+" pré-requisito"+(c.req.length>1?"s":""):"sem pré-requisito listado")+'</span>';
 const label=c.name+", "+c.id+", teórica "+theory+" horas, prática "+practice+" horas"+(eadHours!==undefined?", EaD "+eadHours+" horas":"")+(flexibleSchedule.has(c.id)?", sem horário fixo":"");
 card.tabIndex=0;card.setAttribute("role","button");card.setAttribute("aria-label",label);
 card.addEventListener("click",()=>selectCourse(c.id));
 card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();selectCourse(c.id)}});
 root.querySelector('.semester[data-sem="'+c.sem+'"] .cards').appendChild(card);
});
Object.values(areas).forEach(a=>{
 const k=document.createElement("span");k.className="key";k.innerHTML='<i class="dot" style="background:'+a.color+'"></i>'+a.label;root.querySelector("#cdia-map-legend").appendChild(k);
});
function getPrerequisiteData(id){
 const allAncestors=new Set();
 function visit(courseId){
  (byId[courseId]?.req||[]).forEach(reqId=>{
   if(allAncestors.has(reqId))return;
   allAncestors.add(reqId);visit(reqId);
  });
 }
 visit(id);
 return {allAncestors};
}
function selectCourse(id){
 if(selected===id){
  selected=null;
  root.querySelectorAll(".card").forEach(el=>{
   el.classList.remove("selected","dimmed");
   el.setAttribute("aria-pressed","false");
  });
  drawArrows();
  return;
 }
 selected=id;
 const related=new Set([id,...getPrerequisiteData(id).allAncestors]);
 courses.filter(c=>(c.req||[]).includes(id)).forEach(c=>related.add(c.id));
 root.querySelectorAll(".card").forEach(el=>{
  const active=el.dataset.id===id;
  el.classList.toggle("selected",active);
  el.classList.toggle("dimmed",!related.has(el.dataset.id));
  el.setAttribute("aria-pressed",String(active));
 });
 drawArrows();
}
function drawArrows(){
 svg.innerHTML='<defs><marker id="cdia-arrowhead" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="#315f7d"></path></marker><marker id="cdia-arrowhead-focus" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 Z" fill="#d55e00"></path></marker></defs>';
 const allEdges=new Set(),focusedEdges=new Set();
 courses.forEach(c=>(c.req||[]).forEach(id=>allEdges.add(id+"|"+c.id)));
 if(selected){
  const ancestry=new Set([selected,...getPrerequisiteData(selected).allAncestors]);
  courses.filter(c=>ancestry.has(c.id)).forEach(c=>(c.req||[]).forEach(id=>focusedEdges.add(id+"|"+c.id)));
  courses.filter(c=>(c.req||[]).includes(selected)).forEach(c=>focusedEdges.add(selected+"|"+c.id));
 }
 const visible=showAll?allEdges:(selected?focusedEdges:new Set());
 const box=canvas.getBoundingClientRect();
 svg.setAttribute("width",canvas.scrollWidth);svg.setAttribute("height",canvas.scrollHeight);
 svg.setAttribute("viewBox","0 0 "+canvas.scrollWidth+" "+canvas.scrollHeight);
 visible.forEach(key=>{
  const [from,to]=key.split("|"),a=root.querySelector('.card[data-id="'+from+'"]'),b=root.querySelector('.card[data-id="'+to+'"]');
  if(!a||!b)return;
  const ar=a.getBoundingClientRect(),br=b.getBoundingClientRect();
  const x1=ar.right-box.left+canvas.scrollLeft,y1=ar.top-box.top+canvas.scrollTop+ar.height/2;
  const x2=br.left-box.left+canvas.scrollLeft,y2=br.top-box.top+canvas.scrollTop+br.height/2;
  const p=document.createElementNS("http://www.w3.org/2000/svg","path");
  const lead=Math.min(12,Math.max(8,(x2-x1)*.18)),curveEnd=x2-lead,span=curveEnd-x1,dx=Math.max(12,span*.45);
  p.setAttribute("d","M "+x1+" "+y1+" C "+(x1+dx)+" "+y1+", "+(curveEnd-dx)+" "+y2+", "+curveEnd+" "+y2+" L "+x2+" "+y2);
  const focus=selected&&focusedEdges.has(key);
  p.setAttribute("class","arrow"+(focus?" focus":""));
  p.setAttribute("marker-end",focus?"url(#cdia-arrowhead-focus)":"url(#cdia-arrowhead)");
  svg.appendChild(p);
 });
}
root.querySelector("#cdia-map-showAll").addEventListener("change",e=>{showAll=e.target.checked;drawArrows()});
window.addEventListener("resize",drawArrows);root.querySelector(".board-scroll").addEventListener("scroll",drawArrows);
drawArrows();

})();