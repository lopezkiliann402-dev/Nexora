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
  return '<div class="page-heading"><div><div class="overline">NEXORA / WORKSPACE</div><h1>' + pages[key][0] + '</h1><p>' + pages[key][1] + '</p></div><button class="primary" ' + (key === "clients" ? 'type="button" id="addClient"' : key === "projects" ? 'type="button" id="addProject"' : 'type="button" data-demo') + '>' + action + '</button></div>';
}
function metric(label, value, note, mark) {
  return '<article class="metric"><div class="metric-head">' + label + '<span>' + mark + '</span></div><strong>' + value + '</strong><small>' + note + '</small></article>';
}
const views = {
clients: function() { return renderClients(); },
projects: function() { return renderProjects(); },
finance: function() {
return header("finance","＋ Registrar movimiento") +
'<div class="page-toolbar"><div><span class="eyebrow">CONTROL FINANCIERO</span><h2>Panorama financiero</h2><p>Indicadores y movimientos de ejemplo.</p></div><span class="demo-tag">DATOS DE DEMOSTRACIÓN</span></div>' +
'<div class="metrics">' + metric("Ingresos","$24,58 M","↑ 12,8% vs. periodo anterior","↗") + metric("Gastos","$8,34 M","Costos registrados","↘") + metric("Balance neto","$16,24 M","Ingresos menos gastos","＝") + metric("Por cobrar","$3,80 M","4 cuentas pendientes","◷") + '</div>' +
'<div class="columns finance-grid"><section class="panel"><div class="panel-head"><div><h2>Flujo del periodo</h2><p>Comparativo ilustrativo de ingresos y gastos</p></div><button type="button" class="search-chip" data-demo>Últimos 6 meses⌄</button></div><div class="finance-bars"><div><span>Jul</span><i style="height:48%"></i><em style="height:24%"></em></div><div><span>Ago</span><i style="height:62%"></i><em style="height:31%"></em></div><div><span>Sep</span><i style="height:54%"></i><em style="height:28%"></em></div><div><span>Oct</span><i style="height:75%"></i><em style="height:39%"></em></div><div><span>Nov</span><i style="height:68%"></i><em style="height:34%"></em></div><div><span>Dic</span><i style="height:91%"></i><em style="height:43%"></em></div></div><div class="chart-legend"><span><i></i>Ingresos</span><span><i></i>Gastos</span></div></section><section class="panel balance-panel"><span class="eyebrow">BALANCE NETO</span><strong>$16.240.000</strong><p>Resultado estimado del periodo mostrado.</p><div class="balance-line"><span>Margen neto</span><b>66,1%</b></div><div class="balance-track"><i></i></div><small>Los valores son ilustrativos, no corresponden a registros contables.</small></section></div>' +
'<section class="panel data-panel"><div class="panel-head"><div><h2>Movimientos recientes</h2><p>Registro de ejemplo</p></div><button type="button" class="search-chip" data-demo>Ver periodo⌄</button></div><div class="table-scroll"><table><thead><tr><th>CONCEPTO</th><th>CATEGORÍA</th><th>FECHA</th><th>ESTADO</th><th>VALOR</th></tr></thead><tbody><tr><td><b>Servicio de diseño — Arista</b></td><td>Ingreso</td><td>31 dic, 2026</td><td><span class="status doing">Recibido</span></td><td class="money-in">+$2.400.000</td></tr><tr><td><b>Hosting y herramientas</b></td><td>Operación</td><td>29 dic, 2026</td><td><span class="status doing">Pagado</span></td><td>−$380.000</td></tr><tr><td><b>Proyecto Portal Norte</b></td><td>Ingreso</td><td>27 dic, 2026</td><td><span class="status review">Pendiente</span></td><td class="money-in">+$1.200.000</td></tr></tbody></table></div></section>';
},
team: function() {
return header("team","＋ Invitar integrante") +
'<div class="page-toolbar"><div><span class="eyebrow">PERSONAS</span><h2>Tu equipo de trabajo</h2><p>Roles y responsabilidades de ejemplo.</p></div><span class="demo-tag">DATOS DE DEMOSTRACIÓN</span></div>' +
'<div class="metrics">' + metric("Integrantes","12","Personas en el equipo","♧") + metric("Disponibles","08","Capacidad actual","●") + metric("En proyectos","04","Con tareas asignadas","▤") + metric("Áreas","03","Equipos de trabajo","⌘") + '</div>' +
'<div class="team-grid"><article class="panel member-card"><div class="member-top"><div class="member-avatar">LM</div><span class="status doing">Disponible</span></div><h3>Laura Méndez</h3><p>Diseño y dirección creativa</p><div class="member-meta"><span>PROYECTOS ACTIVOS</span><b>03</b></div></article><article class="panel member-card"><div class="member-top"><div class="member-avatar purple">DR</div><span class="status doing">Disponible</span></div><h3>Daniel Rojas</h3><p>Desarrollo web</p><div class="member-meta"><span>PROYECTOS ACTIVOS</span><b>02</b></div></article><article class="panel member-card"><div class="member-top"><div class="member-avatar gold">CR</div><span class="status review">Ocupada</span></div><h3>Camila Ruiz</h3><p>Marketing y comunicación</p><div class="member-meta"><span>PROYECTOS ACTIVOS</span><b>04</b></div></article><article class="panel member-card"><div class="member-top"><div class="member-avatar blue">MG</div><span class="status doing">Disponible</span></div><h3>Mateo Gil</h3><p>Operaciones</p><div class="member-meta"><span>PROYECTOS ACTIVOS</span><b>01</b></div></article></div>';
},
settings: function() {
return header("settings","Guardar cambios") +
'<div class="page-toolbar"><div><span class="eyebrow">PREFERENCIAS</span><h2>Personaliza tu espacio</h2><p>Esta vista muestra la organización prevista para la configuración.</p></div><span class="demo-tag">VISTA PRELIMINAR</span></div>' +
'<div class="settings-layout"><nav class="settings-nav" aria-label="Secciones de configuración"><button type="button" class="selected" aria-current="page" data-demo>General</button><button type="button" data-demo>Perfil del negocio</button><button type="button" data-demo>Notificaciones</button><button type="button" data-demo>Seguridad</button></nav><section class="panel settings-card"><div class="panel-head"><div><h2>Información general</h2><p>Datos principales del espacio de trabajo.</p></div></div><div class="setting-row"><div><b>Nombre del espacio</b><small>Nombre visible en el panel.</small></div><span>NEXORA Workspace</span></div><div class="setting-row"><div><b>Idioma</b><small>Idioma de la interfaz.</small></div><span>Español (Latinoamérica)</span></div><div class="setting-row"><div><b>Zona horaria</b><small>Se utilizará para fechas y actividad.</small></div><span>Colombia · UTC−5</span></div><div class="setting-row"><div><b>Tipo de espacio</b><small>Organización actual.</small></div><span>Empresa</span></div><div class="settings-foot">Los controles de edición y guardado se implementarán posteriormente.</div></section></div>';
}
};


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
 if(event.target.id==="projectForm"){event.preventDefault();const data=Object.fromEntries(new FormData(event.target).entries()),items=readProjects(),wasEditing=!!editingProjectId;data.progress=Math.max(0,Math.min(100,Number(data.progress)||0));if(wasEditing){const i=items.findIndex(x=>x.id===editingProjectId);if(i>=0)items[i]={...items[i],...data};}else items.unshift({id:"project-"+Date.now(),...data});if(!writeProjects(items))return;closeProjectModal();content.innerHTML=views.projects();notify(wasEditing?"Proyecto actualizado.":"Proyecto creado.");return;}
 if(event.target.id!=="clientForm")return;event.preventDefault();
 const data=Object.fromEntries(new FormData(event.target).entries()),items=readClients(),wasEditing=!!editingClientId;
 if(wasEditing){const i=items.findIndex(x=>x.id===editingClientId);if(i>=0)items[i]={...items[i],...data};}
 else items.unshift({id:"client-"+Date.now(),...data});
 if(!writeClients(items))return;closeClientModal();content.innerHTML=views.clients();notify(wasEditing?"Cliente actualizado.":"Cliente añadido.");
});
document.addEventListener("input",event=>{if(event.target.id==="projectSearch"){projectQuery=event.target.value;const pos=projectQuery.length;content.innerHTML=views.projects();const input=document.getElementById("projectSearch");input.focus();input.setSelectionRange(pos,pos);return;}if(event.target.id==="clientSearch"){clientQuery=event.target.value;const pos=clientQuery.length;content.innerHTML=views.clients();const input=document.getElementById("clientSearch");input.focus();input.setSelectionRange(pos,pos);}});
document.addEventListener("change",event=>{if(event.target.id==="projectStatus"){projectFilter=event.target.value;content.innerHTML=views.projects();return;}if(event.target.id==="clientStatus"){clientFilter=event.target.value;content.innerHTML=views.clients();}});
document.addEventListener("click", event => {
 if(event.target.closest("#addProject")){openProjectModal();return;}
 if(event.target.closest("#closeProjectModal, #cancelProject")){closeProjectModal();return;}
 const editProject=event.target.closest("[data-edit-project]");if(editProject){openProjectModal(editProject.dataset.editProject);return;}
 const deleteProject=event.target.closest("[data-delete-project]");if(deleteProject){const item=readProjects().find(x=>x.id===deleteProject.dataset.deleteProject);if(item&&confirm("¿Eliminar el proyecto ficticio "+item.name+"?")){if(writeProjects(readProjects().filter(x=>x.id!==item.id))){content.innerHTML=views.projects();notify("Proyecto eliminado.");}}return;}
 if(event.target.id==="projectModal"){closeProjectModal();return;}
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
