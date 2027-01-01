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
  return '<div class="page-heading"><div><div class="overline">NEXORA / WORKSPACE</div><h1>' + pages[key][0] + '</h1><p>' + pages[key][1] + '</p></div><button class="primary" data-demo>' + action + '</button></div>';
}
function metric(label, value, note, mark) {
  return '<article class="metric"><div class="metric-head">' + label + '<span>' + mark + '</span></div><strong>' + value + '</strong><small>' + note + '</small></article>';
}
const views = {
clients: function() {
return header("clients","＋ Añadir cliente") +
'<div class="page-toolbar"><div><span class="eyebrow">DIRECTORIO</span><h2>Tu cartera de clientes</h2><p>Datos de ejemplo para mostrar la estructura del módulo.</p></div><span class="demo-tag">DATOS DE DEMOSTRACIÓN</span></div>' +
'<div class="metrics">' + metric("Clientes totales","284","Directorio general","♙") + metric("Activos","251","88% de la cartera","●") + metric("Nuevos este mes","18","Registros recientes","＋") + metric("Por contactar","15","Seguimiento pendiente","◷") + '</div>' +
'<section class="panel data-panel"><div class="panel-head"><div><h2>Directorio de clientes</h2><p>Vista previa de los registros recientes</p></div><button type="button" class="search-chip" data-demo>⌕ Buscar cliente</button></div><div class="table-scroll"><table><thead><tr><th>CLIENTE</th><th>EMPRESA</th><th>ÚLTIMO CONTACTO</th><th>ESTADO</th><th>VALOR</th></tr></thead><tbody>' +
'<tr><td><b>Mariana Torres</b></td><td>Estudio Marea</td><td>Hoy</td><td><span class="status doing">Activo</span></td><td>$2.400.000</td></tr>' +
'<tr><td><b>Andrés Castillo</b></td><td>Comercial Andina</td><td>Ayer</td><td><span class="status doing">Activo</span></td><td>$850.000</td></tr>' +
'<tr><td><b>Valentina Ríos</b></td><td>Casa Norte</td><td>Hace 3 días</td><td><span class="status review">En seguimiento</span></td><td>$1.200.000</td></tr>' +
'<tr><td><b>Felipe Moreno</b></td><td>Grupo Vértice</td><td>Hace 5 días</td><td><span class="status waiting">Inactivo</span></td><td>$0</td></tr>' +
'</tbody></table></div><div class="table-foot">Mostrando 4 de 284 registros <span>La búsqueda y edición se habilitarán en otra etapa.</span></div></section>' +
'<div class="columns secondary-grid"><section class="panel"><div class="panel-head"><div><h2>Segmentos</h2><p>Distribución ilustrativa de clientes</p></div></div><div class="segment"><span>Clientes recurrentes</span><b>46%</b><i><em style="width:46%"></em></i></div><div class="segment"><span>Nuevos clientes</span><b>32%</b><i><em style="width:32%"></em></i></div><div class="segment"><span>En seguimiento</span><b>22%</b><i><em style="width:22%"></em></i></div></section><section class="panel note-panel"><span class="note-mark">✳</span><div><h2>Relaciones mejor organizadas</h2><p>El módulo reunirá información de contacto, historial y estado de cada cliente cuando se implemente la gestión real.</p></div></section></div>';
},
projects: function() {
return header("projects","＋ Crear proyecto") +
'<div class="page-toolbar"><div><span class="eyebrow">SEGUIMIENTO</span><h2>Vista general de proyectos</h2><p>Prioridades y entregas del equipo.</p></div><span class="demo-tag">DATOS DE DEMOSTRACIÓN</span></div>' +
'<div class="metrics">' + metric("En ejecución","18","Proyectos abiertos","▤") + metric("En revisión","04","Esperando aprobación","◷") + metric("Entregados","36","Acumulado del periodo","✓") + metric("A tiempo","94%","Cumplimiento estimado","↗") + '</div>' +
'<section class="panel data-panel"><div class="panel-head"><div><h2>Todos los proyectos</h2><p>Responsables, estado y avance</p></div><button type="button" class="search-chip" data-demo>Filtrar proyectos⌄</button></div><div class="project-list">' +
'<article class="project-item"><div class="project-symbol">AV</div><div class="project-info"><div class="project-title"><b>Identidad visual — Arista</b><span class="status doing">En progreso</span></div><p>Diseño de marca · Laura Méndez</p><div class="project-progress"><i><em style="width:72%"></em></i><small>72%</small></div></div><div class="project-date"><small>FECHA LÍMITE</small><b>08 ene, 2027</b></div></article>' +
'<article class="project-item"><div class="project-symbol violet">PN</div><div class="project-info"><div class="project-title"><b>Portal web — Norte</b><span class="status review">En revisión</span></div><p>Desarrollo web · Daniel Rojas</p><div class="project-progress"><i><em style="width:90%"></em></i><small>90%</small></div></div><div class="project-date"><small>FECHA LÍMITE</small><b>12 ene, 2027</b></div></article>' +
'<article class="project-item"><div class="project-symbol amber">CL</div><div class="project-info"><div class="project-title"><b>Campaña de lanzamiento</b><span class="status waiting">Pendiente</span></div><p>Marketing · Camila Ruiz</p><div class="project-progress"><i><em style="width:25%"></em></i><small>25%</small></div></div><div class="project-date"><small>FECHA LÍMITE</small><b>19 ene, 2027</b></div></article>' +
'<article class="project-item"><div class="project-symbol blue">SA</div><div class="project-info"><div class="project-title"><b>Sistema de atención</b><span class="status doing">En progreso</span></div><p>Operaciones · Mateo Gil</p><div class="project-progress"><i><em style="width:48%"></em></i><small>48%</small></div></div><div class="project-date"><small>FECHA LÍMITE</small><b>24 ene, 2027</b></div></article></div></section>';
},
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
document.addEventListener("click", event => {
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
