function initializeLoginForm() {
  const form = document.getElementById('loginForm');
  if (!form) return;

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

  function validateForm(emailVal, passVal) {
    clearErrors();
    let valid = true;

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

    return valid;
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const emailVal = email.value.trim();
    const passVal = password.value || '';

    if(!validateForm(emailVal, passVal)) return;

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
}

// Inicializar cuando el DOM esté listo
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeLoginForm);
  } else {
    initializeLoginForm();
  }
}

// Exportar para testing (si está disponible)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initializeLoginForm };
}