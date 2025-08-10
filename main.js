// Mobile menu
const burger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
if (burger){
  burger.addEventListener('click', ()=> mobileMenu?.classList.toggle('open'));
}

// Contact form demo submission
const form = document.querySelector('#contact-form');
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = form.querySelector('[name="name"]');
    const phone = form.querySelector('[name="phone"]');
    const success = form.querySelector('.success');
    const err = form.querySelector('.error');
    if(!name.value.trim() || !phone.value.trim()){
      err && (err.style.display='block');
      success && (success.style.display='none');
      return;
    }
    err && (err.style.display='none');
    success && (success.style.display='block');
    form.reset();
    success?.scrollIntoView({behavior:'smooth', block:'center'});
  });
}

// FAQ accordion
document.querySelectorAll('.faq .q').forEach(q => {
  q.addEventListener('click', ()=> q.parentElement.classList.toggle('open'));
});

// Reduced motion hygiene
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.querySelectorAll('*').forEach(el=>{
    el.style.transition = 'none'; el.style.animation = 'none';
  });
}
