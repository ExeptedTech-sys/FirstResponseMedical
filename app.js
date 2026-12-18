'use strict';
const menu=document.querySelector('.menu-button');
const nav=document.querySelector('#nav');
if(menu&&nav){menu.hidden=false;nav.classList.add('js-ready');}
function closeMenu(){nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false');}
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav?.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const form=document.getElementById('quote-form');
const service=document.getElementById('service');
function choose(value){if(service&&Array.from(service.options).some(o=>o.value===value))service.value=value;}
if(form){form.hidden=false;choose(new URLSearchParams(location.search).get('servicio'));}
document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>choose(link.dataset.service)));
form?.addEventListener('submit',event=>{event.preventDefault();const origin=document.getElementById('origin').value.trim();const destination=document.getElementById('destination').value.trim();if(!origin||!destination){const field=document.getElementById(!origin?'origin':'destination');field.setCustomValidity('Escribe una zona válida.');field.reportValidity();return;}if(!service.value){service.reportValidity();return;}const message=`Hola, First Response Medical. Quisiera solicitar una cotización.\nServicio: ${service.value}\nZona de origen: ${origin}\nZona de destino: ${destination}\n¿Podrían confirmar disponibilidad y costo?`;window.location.assign('https://wa.me/525518180517?text='+encodeURIComponent(message));});
form?.querySelectorAll('input').forEach(field=>field.addEventListener('input',()=>field.setCustomValidity('')));
