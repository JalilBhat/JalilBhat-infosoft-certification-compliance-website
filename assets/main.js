
const menu=document.querySelector('.menu-btn'),links=document.querySelector('.links');
if(menu&&links){menu.addEventListener('click',()=>links.classList.toggle('open'));}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const form=document.querySelector('#lead-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Website enquiry - Certification & Compliance Services');const body=encodeURIComponent([...d.entries()].map(([k,v])=>`${k}: ${v}`).join('\n'));window.location.href=`mailto:info@infosoftsolutions.us?subject=${subject}&body=${body}`;document.querySelector('#form-message').textContent='Your email application should open with the enquiry details. Please send the email to complete your request.';});}
