const form=document.getElementById('studentLoginForm');
const email=document.getElementById('email');
const password=document.getElementById('password');
const emailError=document.getElementById('emailError');
const passwordError=document.getElementById('passwordError');
const message=document.getElementById('formMessage');

document.getElementById('togglePassword').addEventListener('click',function(){
  const show=password.type==='password'; password.type=show?'text':'password';
  this.textContent=show?'Hide':'Show';
});
document.getElementById('forgotPassword').addEventListener('click',function(e){
  e.preventDefault(); message.style.color='#77758b';
  message.textContent='Password reset will be available after backend integration.';
});
form.addEventListener('submit',function(e){
  e.preventDefault(); emailError.textContent=''; passwordError.textContent=''; message.textContent='';
  let valid=true; const value=email.value.trim();
  if(!value){emailError.textContent='Please enter your email address.';valid=false;}
  else if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value)){emailError.textContent='Enter a valid email address.';valid=false;}
  if(!password.value){passwordError.textContent='Please enter your password.';valid=false;}
  if(valid){message.style.color='#27845f';message.textContent='Frontend validation passed. Authentication will be connected by the backend team.';}
});
