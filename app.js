const pillars=[
["Institutions politiques","Constitution, pouvoirs publics, élections et gouvernance."],
["Économie","Production, échanges, monnaie, finances publiques et emploi."],
["Éducation","Systèmes scolaires, formation, recherche et compétences."],
["Santé","Prévention, soins, hôpitaux et politiques sanitaires."],
["Sécurité et défense","Sécurité intérieure, défense nationale et gestion des risques."],
["Infrastructures","Transports, routes, ports, eau et équipements collectifs."],
["Énergie","Production, transport, distribution et transition énergétique."],
["Technologie et numérique","Innovation, télécommunications, données et transformation numérique."],
["Agriculture et sécurité alimentaire","Production agricole, chaînes alimentaires et accès à l'alimentation."],
["Environnement","Climat, biodiversité, ressources naturelles et gestion des déchets."],
["Société, culture et démographie","Population, cohésion sociale, culture et dynamiques démographiques."],
["Diplomatie et relations internationales","Relations entre États, coopération, commerce et organisations internationales."]
];
const done=JSON.parse(localStorage.getItem("pillarsDone")||"[]");
const grid=document.querySelector("#pillars"), dialog=document.querySelector("#lessonDialog");
let selected=0;
function render(){grid.innerHTML="";pillars.forEach((p,i)=>{const b=document.createElement("button");b.className="pillar"+(done.includes(i)?" done":"");b.innerHTML=`<span class="num">PILIER ${String(i+1).padStart(2,"0")} ${done.includes(i)?"· ✓":""}</span><h3>${p[0]}</h3><p>${p[1]}</p>`;b.addEventListener("click",()=>openLesson(i));grid.append(b)});document.querySelector("#progressText").textContent=`${done.length} / 12 étudiés`}
function openLesson(i){selected=i;document.querySelector("#dialogTitle").textContent=pillars[i][0];document.querySelector("#dialogDesc").textContent=pillars[i][1];document.querySelector("#markDone").textContent=done.includes(i)?"Retirer des piliers étudiés":"Marquer comme étudié";dialog.showModal()}
document.querySelector("#closeDialog").onclick=()=>dialog.close();
document.querySelector("#markDone").onclick=()=>{if(done.includes(selected))done.splice(done.indexOf(selected),1);else done.push(selected);localStorage.setItem("pillarsDone",JSON.stringify(done));render();dialog.close()};
render();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
