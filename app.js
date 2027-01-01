const pages={overview:["Resumen general","Aquí tienes una visión general de tu negocio."],clients:["Clientes","Administra la información y las relaciones con tus clientes."],projects:["Proyectos","Organiza el trabajo y supervisa el avance de cada proyecto."],finance:["Finanzas","Consulta ingresos, gastos y movimientos financieros."],team:["Equipo","Administra los miembros y sus responsabilidades."],settings:["Configuración","Personaliza tu espacio de trabajo."]};
const toast=document.getElementById("toast");let timer;
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove("show"),2300)}
function navigate(key){const page=pages[key]||pages.overview;document.getElementById("title").textContent=page[0];document.getElementById("subtitle").textContent=page[1];document.getElementById("crumb").textContent=page[0].replace(" general","");document.querySelectorAll("[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===key));document.getElementById("sidebar").classList.remove("open");if(key!=="overview")notify("Vista de demostración: "+page[0]);}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.go)));
document.getElementById("menu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("new").addEventListener("click",()=>notify("El formulario de actividades se desarrollará en la siguiente etapa."));
document.getElementById("allActivity").addEventListener("click",()=>notify("El historial completo se añadirá más adelante."));
