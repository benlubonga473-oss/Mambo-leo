document.addEventListener('DOMContentLoaded', function(){
  Array.from(document.querySelectorAll('.nav-toggle')).forEach(function(btn){
    btn.addEventListener('click', function(e){
      const nav = btn.nextElementSibling;
      if(!nav) return;
      if(nav.style.display === 'flex' || nav.style.display === 'block'){ nav.style.display = 'none'; }
      else { nav.style.display = 'block'; nav.style.flexDirection = 'column'; }
    });
  });

  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = encodeURIComponent(document.getElementById('name').value.trim() || 'No name');
      const phone = encodeURIComponent(document.getElementById('phone').value.trim() || '');
      const message = encodeURIComponent(document.getElementById('message').value.trim() || '');
      const pre = encodeURIComponent("Hello Mafumbo Law Firm. I am ")+name+"%2C%20Phone%3A%20"+phone+"%2C%20Message%3A%20"+message;
      const waUrl = `https://wa.me/254706696910?text=${pre}`;
      window.open(waUrl, '_blank');
    });
  }
});