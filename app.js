const pages = {
  overview: ["Resumen general", "Aquí tienes una visión general de tu negocio."],
  clients: ["Clientes", "Relaciones, contactos y oportunidades en un solo lugar."],
  projects: ["Proyectos", "Controla entregas, responsables y avance del trabajo."],
  finance: ["Finanzas", "Una lectura clara del movimiento financiero del negocio."],
  team: ["Equipo", "Personas, responsabilidades y capacidad de trabajo."],
  settings: ["Configuración", "Preferencias generales de tu espacio de trabajo."]
};
const content = document.querySelector(".content");
const overviewMarkup = content.innerHTML;
const toast = document.getElementById("toast");
let timer;
function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(timer);
  timer = setTimeout(() => toast.classList.remove("show"), 2300);
}
function header(key, action) {
  return '<div class="page-heading"><div><div class="overline">NEXORA / WORKSPACE</div><h1>' + pages[key][0] + '</h1><p>' + pages[key][1] + '</p></div><button class="primary" ' + (key === "clients" ? 'type="button" id="addClient"' : key === "projects" ? 'type="button" id="addProject"' : key === "finance" ? 'type="button" id="addMovement"' : key === "team" ? 'type="button" id="addTeamMember"' : 'type="button" data-demo') + '>' + action + '</button></div>';
}
function metric(label, value, note, mark) {
  return '<article class="metric"><div class="metric-head">' + label + '<span>' + mark + '</span></div><strong>' + value + '</strong><small>' + note + '</small></article>';
}
const views = {
clients: function() { return renderClients(); },
projects: function() { return renderProjects(); },
finance: function() { return renderFinance(); },
team: function() { return renderTeam(); },
settings: function() {
return header("settings","Guardar cambios") +
'<div class="page-toolbar"><div><span class="eyebrow">PREFERENCIAS</span><h2>Personaliza tu espacio</h2><p>Esta vista muestra la organización prevista para la configuración.</p></div><span class="demo-tag">VISTA PRELIMINAR</span></div>' +
'<div class="settings-layout"><nav class="settings-nav" aria-label="Secciones de configuración"><button type="button" class="selected" aria-current="page" data-demo>General</button><button type="button" data-demo>Perfil del negocio</button><button type="button" data-demo>Notificaciones</button><button type="button" data-demo>Seguridad</button></nav><section class="panel settings-card"><div class="panel-head"><div><h2>Información general</h2><p>Datos principales del espacio de trabajo.</p></div></div><div class="setting-row"><div><b>Nombre del espacio</b><small>Nombre visible en el panel.</small></div><span>NEXORA Workspace</span></div><div class="setting-row"><div><b>Idioma</b><small>Idioma de la interfaz.</small></div><span>Español (Latinoamérica)</span></div><div class="setting-row"><div><b>Zona horaria</b><small>Se utilizará para fechas y actividad.</small></div><span>Colombia · UTC−5</span></div><div class="setting-row"><div><b>Tipo de espacio</b><small>Organización actual.</small></div><span>Empresa</span></div><div class="settings-foot">Los controles de edición y guardado se implementarán posteriormente.</div></section></div>';
}
};



const FINANCE_KEY="nexora_demo_finance_v1";
const financeSeed=[
{id:"f1",concept:"Servicio de diseño — Arista",type:"Ingreso",category:"Servicios",date:"2026-12-31",status:"Recibido",amount:2400000},
{id:"f2",concept:"Hosting y herramientas",type:"Gasto",category:"Operación",date:"2026-12-29",status:"Pagado",amount:380000},
{id:"f3",concept:"Proyecto Portal Norte",type:"Ingreso",category:"Servicios",date:"2026-12-27",status:"Pendiente",amount:1200000}
];
let financeFilter="Todos",financeQuery="",editingMovementId=null;
function readMovements(){try{let x=localStorage.getItem(FINANCE_KEY);if(x===null){localStorage.setItem(FINANCE_KEY,JSON.stringify(financeSeed));return financeSeed.slice();}x=JSON.parse(x);return Array.isArray(x)?x:financeSeed.slice();}catch(e){return financeSeed.slice();}}
function writeMovements(x){try{localStorage.setItem(FINANCE_KEY,JSON.stringify(x));return true;}catch(e){notify("No se pudo guardar.");return false;}}
function money(v){return "$"+Math.round(Number(v)||0).toLocaleString("es-CO");}
function formatCOPInput(input){
 const start=input.selectionStart??input.value.length;
 const digitsBefore=input.value.slice(0,start).replace(/\D/g,"").length;
 const digits=input.value.replace(/\D/g,"");
 const formatted=digits.replace(/\B(?=(\d{3})+(?!\d))/g,".");
 input.value=formatted;
 let pos=0,count=0;
 while(pos<formatted.length&&count<digitsBefore){if(/\d/.test(formatted[pos]))count++;pos++;}
 input.setSelectionRange(pos,pos);
}
function parseCOP(value){return Number(String(value??"").replace(/\D/g,""))||0;}
function renderFinance(){
const all=readMovements(),income=all.filter(x=>x.type==="Ingreso"&&x.status!=="Pendiente").reduce((n,x)=>n+Number(x.amount),0),expenses=all.filter(x=>x.type==="Gasto"&&x.status==="Pagado").reduce((n,x)=>n+Number(x.amount),0),due=all.filter(x=>x.type==="Ingreso"&&x.status==="Pendiente").reduce((n,x)=>n+Number(x.amount),0);
const rows=all.filter(x=>([x.concept,x.category,x.type].join(" ").toLowerCase().includes(financeQuery.toLowerCase()))&&(financeFilter==="Todos"||x.type===financeFilter));
return header("finance","＋ Registrar movimiento")+'<div class="page-toolbar"><div><span class="eyebrow">CONTROL FINANCIERO</span><h2>Panorama financiero</h2><p>Indicadores calculados desde los movimientos registrados.</p></div><span class="demo-tag">DATOS FICTICIOS · LOCALES</span></div><div class="metrics">'+metric("Ingresos recibidos",money(income),"Ingresos no pendientes","↗")+metric("Gastos pagados",money(expenses),"Egresos pagados","↘")+metric("Balance neto",money(income-expenses),"Ingresos menos gastos pagados","＝")+metric("Por cobrar",money(due),"Ingresos pendientes","◷")+'</div><section class="panel data-panel"><div class="panel-head"><div><h2>Movimientos</h2><p>Registro de ingresos y gastos.</p></div><button type="button" class="primary" data-open-movement>＋ Registrar movimiento</button></div><div class="client-controls"><label class="client-search">⌕ <input id="financeSearch" type="search" placeholder="Buscar concepto..." value="'+safeText(financeQuery)+'"></label><label class="client-filter">Tipo <select id="financeType"><option>Todos</option><option'+(financeFilter==="Ingreso"?" selected":"")+'>Ingreso</option><option'+(financeFilter==="Gasto"?" selected":"")+'>Gasto</option></select></label></div><div class="table-scroll"><table><thead><tr><th>CONCEPTO</th><th>TIPO</th><th>CATEGORÍA</th><th>FECHA</th><th>ESTADO</th><th>VALOR</th><th>ACCIONES</th></tr></thead><tbody>'+(rows.length?rows.map(x=>'<tr><td><b>'+safeText(x.concept)+'</b></td><td>'+x.type+'</td><td>'+safeText(x.category)+'</td><td>'+safeText(x.date)+'</td><td><span class="status '+(x.status==="Pendiente"?"review":"doing")+'">'+x.status+'</span></td><td class="'+(x.type==="Ingreso"?"money-in":"money-out")+'">'+(x.type==="Ingreso"?"+":"−")+money(x.amount)+'</td><td><div class="client-actions"><button data-edit-movement="'+safeText(x.id)+'">Editar</button><button class="danger" data-delete-movement="'+safeText(x.id)+'">Eliminar</button></div></td></tr>').join(""):'<tr><td colspan="7">Sin resultados.</td></tr>')+'</tbody></table></div><div class="table-foot">'+rows.length+' de '+all.length+' movimientos <span>Datos de prueba; no es contabilidad oficial.</span></div></section><div class="client-modal" id="movementModal" aria-hidden="true"><form class="panel client-form" id="movementForm"><div class="panel-head"><div><h2 id="movementTitle">Registrar movimiento</h2><p>Información ficticia.</p></div><button type="button" class="modal-close" id="closeMovement">×</button></div><label>Concepto<input name="concept" required maxlength="100"></label><label>Tipo<select name="type"><option>Ingreso</option><option>Gasto</option></select></label><label>Categoría<input name="category" required maxlength="60"></label><label>Fecha<input name="date" type="date" required></label><label>Estado<select name="status"><option>Recibido</option><option>Pagado</option><option>Pendiente</option></select></label><label>Valor en COP<input name="amount" type="text" inputmode="numeric" autocomplete="off" placeholder="Ej. 1.500.000" required></label><div class="client-form-actions"><button type="button" class="secondary-button" id="cancelMovement">Cancelar</button><button type="submit" class="primary">Guardar movimiento</button></div></form></div>';
}
function openMovement(id){const m=document.getElementById("movementModal"),f=document.getElementById("movementForm");editingMovementId=id||null;f.reset();const x=id?readMovements().find(v=>v.id===id):null;document.getElementById("movementTitle").textContent=x?"Editar movimiento":"Registrar movimiento";if(x)Object.keys(x).forEach(k=>{if(f.elements[k])f.elements[k].value=k==="amount"?Number(x[k]).toLocaleString("es-CO"):x[k];});else f.elements.date.value=new Date().toISOString().slice(0,10);m.classList.add("visible");m.setAttribute("aria-hidden","false");}
function closeMovement(){const m=document.getElementById("movementModal");if(m){m.classList.remove("visible");m.setAttribute("aria-hidden","true");}editingMovementId=null;}

const PROJECTS_KEY = "nexora_demo_projects_v1";
const demoProjects = [
{id:"project-demo-1",name:"Identidad visual — Arista",client:"Estudio Arista",responsible:"Laura Méndez",status:"En progreso",progress:72,dueDate:"2027-01-08",description:"Diseño de identidad y sistema visual."},
{id:"project-demo-2",name:"Portal web — Norte",client:"Comercial Norte",responsible:"Daniel Rojas",status:"En revisión",progress:90,dueDate:"2027-01-12",description:"Desarrollo y revisión del portal web."},
{id:"project-demo-3",name:"Campaña de lanzamiento",client:"Casa Norte",responsible:"Camila Ruiz",status:"Pendiente",progress:25,dueDate:"2027-01-19",description:"Preparación de campaña de lanzamiento."},
{id:"project-demo-4",name:"Sistema de atención",client:"Grupo Vértice",responsible:"Mateo Gil",status:"En progreso",progress:48,dueDate:"2027-01-24",description:"Flujo de atención y seguimiento."}
];
let projectFilter = "Todos", projectQuery = "", editingProjectId = null;
function readProjects(){try{const raw=localStorage.getItem(PROJECTS_KEY);if(raw===null){localStorage.setItem(PROJECTS_KEY,JSON.stringify(demoProjects));return demoProjects.slice();}const data=JSON.parse(raw);return Array.isArray(data)?data:demoProjects.slice();}catch(e){return demoProjects.slice();}}
function writeProjects(items){try{localStorage.setItem(PROJECTS_KEY,JSON.stringify(items));return true;}catch(e){notify("No se pudo guardar en este navegador.");return false;}}
function projectDate(value){if(!value)return "Sin fecha";const p=value.split("-");return p.length===3?p[2]+"/"+p[1]+"/"+p[0]:safeText(value);}
function projectStatusClass(status){return status==="En progreso"?"doing":status==="En revisión"?"review":status==="Completado"?"complete":"waiting";}
function renderProjects(){
 const items=readProjects(),filtered=items.filter(x=>[x.name,x.client,x.responsible,x.description].join(" ").toLowerCase().includes(projectQuery.toLowerCase())&&(projectFilter==="Todos"||x.status===projectFilter));
 const count=s=>items.filter(x=>x.status===s).length,average=items.length?Math.round(items.reduce((n,x)=>n+Number(x.progress||0),0)/items.length):0;
 return header("projects","＋ Crear proyecto")+
 '<div class="page-toolbar"><div><span class="eyebrow">SEGUIMIENTO</span><h2>Control de proyectos</h2><p>Organiza entregas, responsables y avance.</p></div><span class="demo-tag">MODO DEMOSTRACIÓN · DATOS LOCALES</span></div>'+
 '<div class="metrics">'+metric("Proyectos",String(items.length),"Registros en este navegador","▤")+metric("En progreso",String(count("En progreso")),"Trabajo en ejecución","◷")+metric("En revisión",String(count("En revisión")),"Esperando aprobación","⌕")+metric("Avance promedio",average+"%","Progreso de los proyectos","↗")+'</div>'+
 '<section class="panel data-panel"><div class="panel-head"><div><h2>Todos los proyectos</h2><p>Administra los registros de demostración.</p></div><button type="button" class="primary" id="addProject">＋ Crear proyecto</button></div>'+
 '<div class="client-controls"><label class="client-search">⌕ <input id="projectSearch" type="search" placeholder="Buscar proyecto, cliente o responsable..." value="'+safeText(projectQuery)+'"></label><label class="client-filter">Estado <select id="projectStatus"><option>Todos</option><option'+(projectFilter==="Pendiente"?" selected":"")+'>Pendiente</option><option'+(projectFilter==="En progreso"?" selected":"")+'>En progreso</option><option'+(projectFilter==="En revisión"?" selected":"")+'>En revisión</option><option'+(projectFilter==="Completado"?" selected":"")+'>Completado</option></select></label></div>'+
 '<div class="table-scroll"><table class="project-table"><thead><tr><th>PROYECTO</th><th>CLIENTE</th><th>RESPONSABLE</th><th>ESTADO</th><th>AVANCE</th><th>FECHA LÍMITE</th><th>ACCIONES</th></tr></thead><tbody>'+
 (filtered.length?filtered.map(x=>'<tr><td><b>'+safeText(x.name)+'</b><small class="client-email">'+safeText(x.description||"Sin descripción")+'</small></td><td>'+safeText(x.client||"—")+'</td><td>'+safeText(x.responsible||"—")+'</td><td><span class="status '+projectStatusClass(x.status)+'">'+safeText(x.status)+'</span></td><td><div class="project-progress-cell"><i><em style="width:'+Math.max(0,Math.min(100,Number(x.progress)||0))+'%"></em></i><small>'+Math.max(0,Math.min(100,Number(x.progress)||0))+'%</small></div></td><td>'+projectDate(x.dueDate)+'</td><td><div class="client-actions"><button type="button" data-edit-project="'+safeText(x.id)+'">Editar</button><button type="button" class="danger" data-delete-project="'+safeText(x.id)+'">Eliminar</button></div></td></tr>').join(""):'<tr><td colspan="7" class="empty-clients">No hay proyectos que coincidan.</td></tr>')+
 '</tbody></table></div><div class="table-foot">Mostrando '+filtered.length+' de '+items.length+' proyectos <span>Solo se guardan en este navegador.</span></div></section>'+
 '<div class="client-modal" id="projectModal" aria-hidden="true"><form class="panel client-form" id="projectForm"><div class="panel-head"><div><h2 id="projectFormTitle">Crear proyecto</h2><p>Información ficticia de prueba.</p></div><button type="button" class="modal-close" id="closeProjectModal">×</button></div>'+
 '<label>Nombre del proyecto<input name="name" required maxlength="100"></label><label>Cliente o empresa<input name="client" maxlength="100"></label><label>Responsable<input name="responsible" maxlength="80"></label><label>Descripción<input name="description" maxlength="180"></label><label>Estado<select name="status"><option>Pendiente</option><option>En progreso</option><option>En revisión</option><option>Completado</option></select></label><label>Porcentaje de avance<input name="progress" type="number" min="0" max="100" step="1" value="0" required></label><label>Fecha límite<input name="dueDate" type="date"></label><div class="client-form-actions"><button type="button" class="secondary-button" id="cancelProject">Cancelar</button><button type="submit" class="primary">Guardar proyecto</button></div></form></div>';
}
function openProjectModal(id){const modal=document.getElementById("projectModal"),form=document.getElementById("projectForm");if(!modal||!form)return;editingProjectId=id||null;form.reset();const item=id?readProjects().find(x=>x.id===id):null;document.getElementById("projectFormTitle").textContent=item?"Editar proyecto":"Crear proyecto";if(item)Object.keys(item).forEach(k=>{if(form.elements[k])form.elements[k].value=item[k];});modal.classList.add("visible");modal.setAttribute("aria-hidden","false");form.elements.name.focus();}
function closeProjectModal(){const modal=document.getElementById("projectModal");if(modal){modal.classList.remove("visible");modal.setAttribute("aria-hidden","true");}editingProjectId=null;}

const CLIENTS_KEY = "nexora_demo_clients_v1";
const demoClients = [
{id:"demo-1",name:"Mariana Torres",company:"Estudio Marea",phone:"300 000 0001",email:"mariana@example.test",status:"Activo"},
{id:"demo-2",name:"Andrés Castillo",company:"Comercial Andina",phone:"300 000 0002",email:"andres@example.test",status:"Activo"},
{id:"demo-3",name:"Valentina Ríos",company:"Casa Norte",phone:"300 000 0003",email:"valentina@example.test",status:"En seguimiento"},
{id:"demo-4",name:"Felipe Moreno",company:"Grupo Vértice",phone:"300 000 0004",email:"felipe@example.test",status:"Inactivo"}
];
let clientFilter = "Todos";
let clientQuery = "";
let editingClientId = null;
function readClients() {
 try { const raw=localStorage.getItem(CLIENTS_KEY); if(raw===null){localStorage.setItem(CLIENTS_KEY,JSON.stringify(demoClients));return demoClients.slice();} const data=JSON.parse(raw); return Array.isArray(data)?data:demoClients.slice(); }
 catch(e){return demoClients.slice();}
}
function writeClients(items) { try {localStorage.setItem(CLIENTS_KEY,JSON.stringify(items));return true;} catch(e){notify("No se pudo guardar en este navegador.");return false;} }
function safeText(value) { return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function renderClients() {
 const items=readClients();
 const filtered=items.filter(x=>[x.name,x.company,x.phone,x.email].join(" ").toLowerCase().includes(clientQuery.toLowerCase())&&(clientFilter==="Todos"||x.status===clientFilter));
 const count=s=>items.filter(x=>x.status===s).length;
 return header("clients","＋ Añadir cliente")+
 '<div class="page-toolbar"><div><span class="eyebrow">DIRECTORIO</span><h2>Tu cartera de clientes</h2><p>Registros ficticios para probar la gestión del módulo.</p></div><span class="demo-tag">MODO DEMOSTRACIÓN · DATOS LOCALES</span></div>'+
 '<div class="metrics">'+metric("Clientes registrados",String(items.length),"Guardados en este navegador","♙")+metric("Activos",String(count("Activo")),"Estado activo","●")+metric("En seguimiento",String(count("En seguimiento")),"Requieren contacto","◷")+metric("Inactivos",String(count("Inactivo")),"Sin actividad actual","—")+'</div>'+
 '<section class="panel data-panel"><div class="panel-head"><div><h2>Directorio de clientes</h2><p>Busca, filtra y administra registros de prueba.</p></div><button type="button" class="primary" id="addClient">＋ Añadir cliente</button></div>'+
 '<div class="client-controls"><label class="client-search">⌕ <input id="clientSearch" type="search" placeholder="Buscar cliente..." value="'+safeText(clientQuery)+'"></label><label class="client-filter">Estado <select id="clientStatus"><option>Todos</option><option'+(clientFilter==="Activo"?" selected":"")+'>Activo</option><option'+(clientFilter==="En seguimiento"?" selected":"")+'>En seguimiento</option><option'+(clientFilter==="Inactivo"?" selected":"")+'>Inactivo</option></select></label></div>'+
 '<div class="table-scroll"><table><thead><tr><th>CLIENTE</th><th>EMPRESA</th><th>TELÉFONO</th><th>ESTADO</th><th>ACCIONES</th></tr></thead><tbody>'+
 (filtered.length?filtered.map(x=>'<tr><td><b>'+safeText(x.name)+'</b><small class="client-email">'+safeText(x.email)+'</small></td><td>'+safeText(x.company||"—")+'</td><td>'+safeText(x.phone||"—")+'</td><td><span class="status '+(x.status==="Activo"?"doing":x.status==="En seguimiento"?"review":"waiting")+'">'+safeText(x.status)+'</span></td><td><div class="client-actions"><button type="button" data-edit-client="'+safeText(x.id)+'">Editar</button><button type="button" class="danger" data-delete-client="'+safeText(x.id)+'">Eliminar</button></div></td></tr>').join(""):'<tr><td colspan="5" class="empty-clients">No hay coincidencias.</td></tr>')+
 '</tbody></table></div><div class="table-foot">Mostrando '+filtered.length+' de '+items.length+' registros <span>Solo se guardan en este navegador.</span></div></section>'+
 '<div class="client-modal" id="clientModal" aria-hidden="true"><form class="panel client-form" id="clientForm"><div class="panel-head"><div><h2 id="clientFormTitle">Añadir cliente</h2><p>Información ficticia de prueba.</p></div><button type="button" class="modal-close" id="closeClientModal">×</button></div>'+
 '<label>Nombre completo<input name="name" required maxlength="80"></label><label>Empresa<input name="company" maxlength="100"></label><label>Teléfono<input name="phone" maxlength="30"></label><label>Correo electrónico<input name="email" type="email" maxlength="120"></label><label>Estado<select name="status"><option>Activo</option><option>En seguimiento</option><option>Inactivo</option></select></label><div class="client-form-actions"><button type="button" class="secondary-button" id="cancelClient">Cancelar</button><button type="submit" class="primary">Guardar cliente</button></div></form></div>';
}
function openClientModal(id) {
 const modal=document.getElementById("clientModal"),form=document.getElementById("clientForm");if(!modal||!form)return;
 editingClientId=id||null;form.reset();const item=id?readClients().find(x=>x.id===id):null;
 document.getElementById("clientFormTitle").textContent=item?"Editar cliente":"Añadir cliente";
 if(item)Object.keys(item).forEach(k=>{if(form.elements[k])form.elements[k].value=item[k];});
 modal.classList.add("visible");modal.setAttribute("aria-hidden","false");form.elements.name.focus();
}
function closeClientModal(){const modal=document.getElementById("clientModal");if(modal){modal.classList.remove("visible");modal.setAttribute("aria-hidden","true");}editingClientId=null;}


const TEAM_KEY = "nexora_demo_team_v1";
const demoTeam = [
 {id:"team-demo-1",name:"Laura Méndez",role:"Directora creativa",area:"Diseño",email:"laura@example.test",status:"Disponible",projects:3},
 {id:"team-demo-2",name:"Daniel Rojas",role:"Desarrollador web",area:"Tecnología",email:"daniel@example.test",status:"Disponible",projects:2},
 {id:"team-demo-3",name:"Camila Ruiz",role:"Especialista de marketing",area:"Marketing",email:"camila@example.test",status:"Ocupado",projects:4},
 {id:"team-demo-4",name:"Mateo Gil",role:"Coordinador de operaciones",area:"Operaciones",email:"mateo@example.test",status:"Disponible",projects:1}
];
let teamQuery = "", teamFilter = "Todos", editingTeamId = null;
function readTeam(){
 try{
  const raw=localStorage.getItem(TEAM_KEY);
  if(raw===null){localStorage.setItem(TEAM_KEY,JSON.stringify(demoTeam));return demoTeam.slice();}
  const data=JSON.parse(raw);return Array.isArray(data)?data:demoTeam.slice();
 }catch(e){return demoTeam.slice();}
}
function writeTeam(items){
 try{localStorage.setItem(TEAM_KEY,JSON.stringify(items));return true;}
 catch(e){notify("No se pudo guardar en este navegador.");return false;}
}
function initials(name){
 return String(name||"").trim().split(/\\s+/).slice(0,2).map(x=>x.charAt(0).toUpperCase()).join("");
}
function renderTeam(){
 const items=readTeam();
 const filtered=items.filter(x=>[x.name,x.role,x.area,x.email].join(" ").toLowerCase().includes(teamQuery.toLowerCase())&&(teamFilter==="Todos"||x.status===teamFilter));
 const available=items.filter(x=>x.status==="Disponible").length;
 const occupied=items.filter(x=>x.status==="Ocupado").length;
 const areas=new Set(items.map(x=>String(x.area||"").trim()).filter(Boolean)).size;
 return header("team","＋ Añadir integrante")+
 '<div class="page-toolbar"><div><span class="eyebrow">PERSONAS</span><h2>Tu equipo de trabajo</h2><p>Administra integrantes, cargos y responsabilidades.</p></div><span class="demo-tag">DATOS FICTICIOS · LOCALES</span></div>'+
 '<div class="metrics">'+metric("Integrantes",String(items.length),"Registros en este navegador","♧")+metric("Disponibles",String(available),"Disponibles para trabajar","●")+metric("Ocupados",String(occupied),"Con trabajo asignado","▤")+metric("Áreas",String(areas),"Áreas representadas","⌘")+'</div>'+
 '<section class="panel data-panel"><div class="panel-head"><div><h2>Directorio del equipo</h2><p>Busca, filtra y administra integrantes de prueba.</p></div><button type="button" class="primary" id="addTeamMember">＋ Añadir integrante</button></div>'+
 '<div class="client-controls"><label class="client-search">⌕ <input id="teamSearch" type="search" placeholder="Buscar nombre, cargo o área..." value="'+safeText(teamQuery)+'"></label><label class="client-filter">Estado <select id="teamStatus"><option>Todos</option><option'+(teamFilter==="Disponible"?" selected":"")+'>Disponible</option><option'+(teamFilter==="Ocupado"?" selected":"")+'>Ocupado</option><option'+(teamFilter==="Inactivo"?" selected":"")+'>Inactivo</option></select></label></div>'+
 '<div class="table-scroll"><table class="team-table"><thead><tr><th>INTEGRANTE</th><th>CARGO</th><th>ÁREA</th><th>ESTADO</th><th>PROYECTOS</th><th>ACCIONES</th></tr></thead><tbody>'+
 (filtered.length?filtered.map(x=>'<tr><td><b>'+safeText(x.name)+'</b><small class="client-email">'+safeText(x.email||"Sin correo")+'</small></td><td>'+safeText(x.role)+'</td><td>'+safeText(x.area)+'</td><td><span class="status '+(x.status==="Disponible"?"doing":x.status==="Ocupado"?"review":"waiting")+'">'+safeText(x.status)+'</span></td><td>'+Math.max(0,Number(x.projects)||0)+'</td><td><div class="client-actions"><button type="button" data-edit-team="'+safeText(x.id)+'">Editar</button><button type="button" class="danger" data-delete-team="'+safeText(x.id)+'">Eliminar</button></div></td></tr>').join(""):'<tr><td colspan="6" class="empty-clients">No hay integrantes que coincidan.</td></tr>')+
 '</tbody></table></div><div class="table-foot">Mostrando '+filtered.length+' de '+items.length+' integrantes <span>Solo se guardan en este navegador.</span></div></section>'+
 '<div class="client-modal" id="teamModal" aria-hidden="true"><form class="panel client-form" id="teamForm"><div class="panel-head"><div><h2 id="teamFormTitle">Añadir integrante</h2><p>Información ficticia de prueba.</p></div><button type="button" class="modal-close" id="closeTeamModal">×</button></div>'+
 '<label>Nombre completo<input name="name" required maxlength="80"></label><label>Correo electrónico<input name="email" type="email" maxlength="120"></label><label>Cargo o responsabilidad<input name="role" required maxlength="80"></label><label>Área<input name="area" required maxlength="60"></label><label>Estado<select name="status"><option>Disponible</option><option>Ocupado</option><option>Inactivo</option></select></label><label>Proyectos asignados<input name="projects" type="number" min="0" max="99" step="1" value="0" required></label><div class="client-form-actions"><button type="button" class="secondary-button" id="cancelTeam">Cancelar</button><button type="submit" class="primary">Guardar integrante</button></div></form></div>';
}
function openTeamModal(id){
 const modal=document.getElementById("teamModal"),form=document.getElementById("teamForm");if(!modal||!form)return;
 editingTeamId=id||null;form.reset();const item=id?readTeam().find(x=>x.id===id):null;
 document.getElementById("teamFormTitle").textContent=item?"Editar integrante":"Añadir integrante";
 if(item)Object.keys(item).forEach(k=>{if(form.elements[k])form.elements[k].value=item[k];});
 modal.classList.add("visible");modal.setAttribute("aria-hidden","false");form.elements.name.focus();
}
function closeTeamModal(){
 const modal=document.getElementById("teamModal");if(modal){modal.classList.remove("visible");modal.setAttribute("aria-hidden","true");}
 editingTeamId=null;
}

function bindDemoButtons() {
  // Los controles de demostración se gestionan mediante delegación global.
}
function navigate(key) {
  const selected = pages[key] ? key : "overview";
  document.getElementById("crumb").textContent = pages[selected][0].replace(" general", "");
  document.querySelectorAll("[data-page]").forEach(button => button.classList.toggle("active", button.dataset.page === selected));
  closeSidebar();
  if (selected === "overview") {
    content.innerHTML = overviewMarkup;
    document.getElementById("title").textContent = pages.overview[0];
    document.getElementById("subtitle").textContent = pages.overview[1];
    updateOverviewDate();
  } else {
    content.innerHTML = views[selected]();
  }
  bindDemoButtons();
}
const sidebar = document.getElementById("sidebar");
const menuButton = document.getElementById("menu");
const backdrop = document.createElement("button");
backdrop.type = "button";
backdrop.className = "sidebar-backdrop";
backdrop.setAttribute("aria-label", "Cerrar menú");
document.body.appendChild(backdrop);

function closeSidebar() {
  sidebar.classList.remove("open");
  backdrop.classList.remove("visible");
  menuButton.setAttribute("aria-expanded", "false");
}
function openSidebar() {
  sidebar.classList.add("open");
  backdrop.classList.add("visible");
  menuButton.setAttribute("aria-expanded", "true");
}
menuButton.setAttribute("aria-expanded", "false");
menuButton.addEventListener("click", () => {
  if (sidebar.classList.contains("open")) closeSidebar();
  else openSidebar();
});
backdrop.addEventListener("click", closeSidebar);

// Delegación: la navegación sigue funcionando aunque el contenido de cada vista cambie.
document.addEventListener("submit", event => {
 if(event.target.id==="movementForm"){event.preventDefault();const d=Object.fromEntries(new FormData(event.target).entries()),a=readMovements(),edit=!!editingMovementId;d.amount=Math.max(1,parseCOP(d.amount));if(edit){const i=a.findIndex(x=>x.id===editingMovementId);if(i>=0)a[i]={...a[i],...d};}else a.unshift({id:"move-"+Date.now(),...d});if(!writeMovements(a))return;closeMovement();content.innerHTML=views.finance();notify(edit?"Movimiento actualizado.":"Movimiento registrado.");return;}
 if(event.target.id==="teamForm"){event.preventDefault();const data=Object.fromEntries(new FormData(event.target).entries()),items=readTeam(),wasEditing=!!editingTeamId;data.projects=Math.max(0,Math.min(99,Number(data.projects)||0));if(wasEditing){const i=items.findIndex(x=>x.id===editingTeamId);if(i>=0)items[i]={...items[i],...data};}else items.unshift({id:"team-"+Date.now(),...data});if(!writeTeam(items))return;closeTeamModal();content.innerHTML=views.team();notify(wasEditing?"Integrante actualizado.":"Integrante añadido.");return;}
 if(event.target.id==="projectForm"){event.preventDefault();const data=Object.fromEntries(new FormData(event.target).entries()),items=readProjects(),wasEditing=!!editingProjectId;data.progress=Math.max(0,Math.min(100,Number(data.progress)||0));if(wasEditing){const i=items.findIndex(x=>x.id===editingProjectId);if(i>=0)items[i]={...items[i],...data};}else items.unshift({id:"project-"+Date.now(),...data});if(!writeProjects(items))return;closeProjectModal();content.innerHTML=views.projects();notify(wasEditing?"Proyecto actualizado.":"Proyecto creado.");return;}
 if(event.target.id!=="clientForm")return;event.preventDefault();
 const data=Object.fromEntries(new FormData(event.target).entries()),items=readClients(),wasEditing=!!editingClientId;
 if(wasEditing){const i=items.findIndex(x=>x.id===editingClientId);if(i>=0)items[i]={...items[i],...data};}
 else items.unshift({id:"client-"+Date.now(),...data});
 if(!writeClients(items))return;closeClientModal();content.innerHTML=views.clients();notify(wasEditing?"Cliente actualizado.":"Cliente añadido.");
});
document.addEventListener("input",event=>{if(event.target.name==="amount"&&event.target.form?.id==="movementForm"){formatCOPInput(event.target);return;}if(event.target.id==="financeSearch"){financeQuery=event.target.value;const p=financeQuery.length;content.innerHTML=views.finance();const el=document.getElementById("financeSearch");el.focus();el.setSelectionRange(p,p);return;}if(event.target.id==="projectSearch"){projectQuery=event.target.value;const pos=projectQuery.length;content.innerHTML=views.projects();const input=document.getElementById("projectSearch");input.focus();input.setSelectionRange(pos,pos);return;}if(event.target.id==="teamSearch"){teamQuery=event.target.value;const pos=teamQuery.length;content.innerHTML=views.team();const input=document.getElementById("teamSearch");input.focus();input.setSelectionRange(pos,pos);return;}if(event.target.id==="clientSearch"){clientQuery=event.target.value;const pos=clientQuery.length;content.innerHTML=views.clients();const input=document.getElementById("clientSearch");input.focus();input.setSelectionRange(pos,pos);}});
document.addEventListener("change",event=>{if(event.target.id==="financeType"){financeFilter=event.target.value;content.innerHTML=views.finance();return;}if(event.target.id==="projectStatus"){projectFilter=event.target.value;content.innerHTML=views.projects();return;}if(event.target.id==="teamStatus"){teamFilter=event.target.value;content.innerHTML=views.team();return;}if(event.target.id==="clientStatus"){clientFilter=event.target.value;content.innerHTML=views.clients();}});
document.addEventListener("click", event => {
 if(event.target.closest("#addMovement, [data-open-movement]")){openMovement();return;}
 if(event.target.closest("#closeMovement, #cancelMovement")){closeMovement();return;}
 const em=event.target.closest("[data-edit-movement]");if(em){openMovement(em.dataset.editMovement);return;}
 const dm=event.target.closest("[data-delete-movement]");if(dm){const item=readMovements().find(x=>x.id===dm.dataset.deleteMovement);if(item&&confirm("¿Eliminar el movimiento ficticio "+item.concept+"?")){if(writeMovements(readMovements().filter(x=>x.id!==item.id))){content.innerHTML=views.finance();notify("Movimiento eliminado.");}}return;}
 if(event.target.id==="movementModal"){closeMovement();return;}
 if(event.target.closest("#addProject")){openProjectModal();return;}
 if(event.target.closest("#closeProjectModal, #cancelProject")){closeProjectModal();return;}
 const editProject=event.target.closest("[data-edit-project]");if(editProject){openProjectModal(editProject.dataset.editProject);return;}
 const deleteProject=event.target.closest("[data-delete-project]");if(deleteProject){const item=readProjects().find(x=>x.id===deleteProject.dataset.deleteProject);if(item&&confirm("¿Eliminar el proyecto ficticio "+item.name+"?")){if(writeProjects(readProjects().filter(x=>x.id!==item.id))){content.innerHTML=views.projects();notify("Proyecto eliminado.");}}return;}
 if(event.target.id==="projectModal"){closeProjectModal();return;}
 if(event.target.closest("#addTeamMember")){openTeamModal();return;}
 if(event.target.closest("#closeTeamModal, #cancelTeam")){closeTeamModal();return;}
 const editTeam=event.target.closest("[data-edit-team]");if(editTeam){openTeamModal(editTeam.dataset.editTeam);return;}
 const deleteTeam=event.target.closest("[data-delete-team]");if(deleteTeam){const item=readTeam().find(x=>x.id===deleteTeam.dataset.deleteTeam);if(item&&confirm("¿Eliminar a "+item.name+" del equipo ficticio?")){if(writeTeam(readTeam().filter(x=>x.id!==item.id))){content.innerHTML=views.team();notify("Integrante eliminado.");}}return;}
 if(event.target.id==="teamModal"){closeTeamModal();return;}
 if(event.target.closest("#addClient")){openClientModal();return;}
 if(event.target.closest("#closeClientModal, #cancelClient")){closeClientModal();return;}
 const edit=event.target.closest("[data-edit-client]");if(edit){openClientModal(edit.dataset.editClient);return;}
 const del=event.target.closest("[data-delete-client]");if(del){const item=readClients().find(x=>x.id===del.dataset.deleteClient);if(item&&confirm("¿Eliminar el registro ficticio de "+item.name+"?")){if(writeClients(readClients().filter(x=>x.id!==item.id))){content.innerHTML=views.clients();notify("Cliente eliminado.");}}return;}
 if(event.target.id==="clientModal"){closeClientModal();return;}
 const demoButton = event.target.closest("[data-demo], #new, #allActivity");
  if (demoButton) {
    notify("Vista de demostración: esta función se habilitará en una siguiente etapa.");
    return;
  }
  const goButton = event.target.closest("[data-go]");
  if (goButton) {
    navigate(goButton.dataset.go);
    return;
  }
  const navButton = event.target.closest("[data-page]");
  if (navButton) navigate(navButton.dataset.page);
});

function updateOverviewDate() {
  const date = content.querySelector(".intro .overline");
  if (!date) return;
  date.textContent = new Intl.DateTimeFormat("es-CO", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric"
  }).format(new Date()).toUpperCase();
}

updateOverviewDate();
bindDemoButtons();
