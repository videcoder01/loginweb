document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('loginForm');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const submitBtn = form.querySelector('button[type="submit"]');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function clearErrors(){
    emailError.textContent = '';
    passwordError.textContent = '';
  }

  function showError(el,msg){
    el.textContent = msg;
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    clearErrors();
    let valid = true;

    const emailVal = email.value.trim();
    const passVal = password.value || '';

    if(!emailVal){
      showError(emailError,'El correo es requerido');
      valid = false;
    } else if(!emailPattern.test(emailVal)){
      showError(emailError,'Correo inválido');
      valid = false;
    }

    if(passVal.length < 8){
      showError(passwordError,'La contraseña debe tener al menos 8 caracteres');
      valid = false;
    }

    if(!valid) return;

    // Buenas prácticas: no enviar credenciales reales aquí sin TLS y backend.
    submitBtn.disabled = true;

    // Simular petición segura (ejemplo). Reemplazar con fetch() a backend real cuando exista.
    setTimeout(function(){
      // mostrar resultado mínimo accesible
      alert('Inicio de sesión simulado. Nunca envíe credenciales reales en este demo.');
      form.reset();
      submitBtn.disabled = false;
    }, 700);
  });

  // Mejora UX: limpiar errores al escribir
  [email,password].forEach(function(input){
    input.addEventListener('input', function(){
      if(input === email) emailError.textContent = '';
      if(input === password) passwordError.textContent = '';
    });
  });
});