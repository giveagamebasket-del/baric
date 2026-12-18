document.querySelector('.menu-toggle')?.addEventListener('click',()=>document.querySelector('nav')?.classList.toggle('open'));
// Paste the deployed Google Apps Script Web App URL here to enable submissions.
const FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbwibRivbmRvqwfXH27dbctZm2fYKy0nKAhqJlS-fcwW9U7sp33BIUE8Sdzjsx0dLryF/exec';
document.querySelectorAll('.form-card').forEach(form=>form.addEventListener('submit',async event=>{
  event.preventDefault();
  const result=form.querySelector('.form-result');
  if(!FORM_ENDPOINT){result.textContent='Obrazac još nije povezan sa tabelom. Tim može da primi prijavu kada se završi podešavanje.';return;}
  const values=Object.fromEntries(new FormData(form).entries());
  values.formType=location.pathname.endsWith('volunteer.html')?'volunteer':'request-help';
  values.needs=[...form.querySelectorAll('input[name="need"]:checked')].map(input=>input.value);
  result.textContent='Šaljemo prijavu…';
  try{await fetch(FORM_ENDPOINT,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(values)});form.reset();result.textContent='Hvala! Prijava je poslata timu.';}
  catch{result.textContent='Slanje nije uspelo. Pokušajte ponovo ili se javite timu direktno.';}
}));
