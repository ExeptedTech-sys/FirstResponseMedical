'use strict';
const menu = document.querySelector('.menu-button');
const nav = document.querySelector('#nav');
function closeMenu(){nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false');}
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav?.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{document.getElementById('service').value=link.dataset.service;}));
const form=document.getElementById('quote-form');
form?.addEventListener('submit',event=>{event.preventDefault();const service=document.getElementById('service').value;const origin=document.getElementById('origin').value.trim();const destination=document.getElementById('destination').value.trim();if(!origin||!destination){const field=document.getElementById(!origin?'origin':'destination');field.setCustomValidity('Escribe una zona válida.');field.reportValidity();return;}const message=`Hola, First Response Medical. Quisiera solicitar una cotización.\nServicio: ${service}\nZona de origen: ${origin}\nZona de destino: ${destination}\n¿Podrían confirmar disponibilidad y costo?`;window.location.assign('https://wa.me/525518180517?text='+encodeURIComponent(message));});
form?.querySelectorAll('input').forEach(field=>field.addEventListener('input',()=>field.setCustomValidity('')));
