// js/main.js - interações mínimas
document.addEventListener('DOMContentLoaded',function(){
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if(navToggle){
    navToggle.addEventListener('click', ()=> {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      if(!expanded){
        navMenu.style.display = 'flex';
        navMenu.style.flexDirection = 'column';
      } else {
        navMenu.style.display = '';
      }
    });
  }

  // Submenu keyboard accessibility
  document.querySelectorAll('.has-sub > .sub-toggle').forEach(btn=>{
    btn.addEventListener('click', ()=> {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
    });
    btn.addEventListener('keydown', (e)=>{ if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); } });
  });

  // Simple form validation UI
  document.querySelectorAll('.form').forEach(form=>{
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      if(!form.checkValidity()){
        form.querySelectorAll(':invalid').forEach(el=> el.focus());
        // show a toast (basic)
        alert('Formulário inválido — verifique os campos.');
      } else {
        // simulate success
        alert('Cadastro enviado com sucesso (simulado).');
        form.reset();
      }
    });
  });

  // Modal open/close behavior (if used)
  document.querySelectorAll('[data-modal-open]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const id = btn.getAttribute('aria-controls') || btn.dataset.target || 'modalDemo';
      const modal = document.getElementById(id);
      if(modal){ modal.setAttribute('aria-hidden','false'); }
    });
  });
  document.querySelectorAll('[data-modal-close]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      let m = btn.closest('.modal'); if(m) m.setAttribute('aria-hidden','true');
    });
  });
});
