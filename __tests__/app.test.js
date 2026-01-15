/**
 * Tests para js/app.js
 * Verifica el funcionamiento del formulario de login
 */

const { initializeLoginForm } = require('../js/app.js');

describe('Login Form Validation', () => {
  let form;
  let emailInput;
  let passwordInput;
  let emailError;
  let passwordError;
  let submitBtn;

  beforeEach(() => {
    // Crear el DOM necesario para los tests
    document.body.innerHTML = `
      <form id="loginForm" novalidate>
        <div class="field">
          <label for="email">Correo electrónico</label>
          <input type="email" id="email" name="email" autocomplete="username" required aria-describedby="emailError">
          <span class="error" id="emailError" aria-live="polite"></span>
        </div>
        <div class="field">
          <label for="password">Contraseña</label>
          <input type="password" id="password" name="password" autocomplete="current-password" minlength="8" required aria-describedby="passwordError">
          <span class="error" id="passwordError" aria-live="polite"></span>
        </div>
        <div class="actions">
          <button type="submit" class="btn-primary">Entrar</button>
        </div>
      </form>
    `;

    form = document.getElementById('loginForm');
    emailInput = document.getElementById('email');
    passwordInput = document.getElementById('password');
    emailError = document.getElementById('emailError');
    passwordError = document.getElementById('passwordError');
    submitBtn = form.querySelector('button[type="submit"]');

    // Inicializar el formulario
    initializeLoginForm();
  });

  afterEach(() => {
    document.body.innerHTML = '';
    jest.clearAllTimers();
  });

  describe('Validación de Email', () => {
    test('debe mostrar error cuando el email está vacío', () => {
      emailInput.value = '';
      passwordInput.value = 'password123';
      form.dispatchEvent(new Event('submit'));
      expect(emailError.textContent).toBe('El correo es requerido');
    });

    test('debe mostrar error cuando el email es inválido', () => {
      emailInput.value = 'emailinvalido';
      passwordInput.value = 'password123';
      form.dispatchEvent(new Event('submit'));
      expect(emailError.textContent).toBe('Correo inválido');
    });

    test('debe aceptar un email válido', () => {
      emailInput.value = 'usuario@ejemplo.com';
      passwordInput.value = 'password123';
      form.dispatchEvent(new Event('submit'));
      expect(emailError.textContent).toBe('');
    });

    test('debe aceptar diferentes formatos de email válidos', () => {
      const emailsValidos = [
        'test@example.com',
        'user.name@example.co.uk',
        'firstname+lastname@example.com',
        'a@b.c',
      ];

      emailsValidos.forEach((email) => {
        emailError.textContent = '';
        emailInput.value = email;
        passwordInput.value = 'password123';
        form.dispatchEvent(new Event('submit'));
        expect(emailError.textContent).toBe('', `El email ${email} debería ser válido`);
      });
    });
  });

  describe('Validación de Contraseña', () => {
    test('debe mostrar error cuando la contraseña está vacía', () => {
      emailInput.value = 'usuario@ejemplo.com';
      passwordInput.value = '';
      form.dispatchEvent(new Event('submit'));
      expect(passwordError.textContent).toBe('La contraseña debe tener al menos 8 caracteres');
    });

    test('debe mostrar error cuando la contraseña tiene menos de 8 caracteres', () => {
      emailInput.value = 'usuario@ejemplo.com';
      passwordInput.value = 'pass';
      form.dispatchEvent(new Event('submit'));
      expect(passwordError.textContent).toBe('La contraseña debe tener al menos 8 caracteres');
    });

    test('debe aceptar una contraseña válida', () => {
      emailInput.value = 'usuario@ejemplo.com';
      passwordInput.value = 'password123';
      form.dispatchEvent(new Event('submit'));
      expect(passwordError.textContent).toBe('');
    });

    test('debe aceptar contraseñas de exactamente 8 caracteres', () => {
      emailInput.value = 'usuario@ejemplo.com';
      passwordInput.value = '12345678';
      form.dispatchEvent(new Event('submit'));
      expect(passwordError.textContent).toBe('');
    });
  });

  describe('Validación General del Formulario', () => {
    test('debe limpiar errores previos al enviar', () => {
      // Primera validación con errores
      emailInput.value = '';
      passwordInput.value = '';
      form.dispatchEvent(new Event('submit'));
      expect(emailError.textContent).not.toBe('');
      expect(passwordError.textContent).not.toBe('');

      // Segunda validación con valores válidos
      emailInput.value = 'usuario@ejemplo.com';
      passwordInput.value = 'password123';
      form.dispatchEvent(new Event('submit'));
      expect(emailError.textContent).toBe('');
      expect(passwordError.textContent).toBe('');
    });

    test('no debe enviar el formulario si hay errores', () => {
      jest.useFakeTimers();
      const alertSpy = jest.spyOn(window, 'alert').mockImplementation();

      emailInput.value = 'invalido';
      passwordInput.value = 'pass';
      form.dispatchEvent(new Event('submit'));

      expect(alertSpy).not.toHaveBeenCalled();
      jest.runAllTimers();
      expect(alertSpy).not.toHaveBeenCalled();

      alertSpy.mockRestore();
    });

    test('debe deshabilitar el botón durante el envío', () => {
      jest.useFakeTimers();
      const alertSpy = jest.spyOn(window, 'alert').mockImplementation();

      emailInput.value = 'usuario@ejemplo.com';
      passwordInput.value = 'password123';
      form.dispatchEvent(new Event('submit'));

      expect(submitBtn.disabled).toBe(true);

      jest.runAllTimers();
      expect(submitBtn.disabled).toBe(false);

      alertSpy.mockRestore();
    });

    test('debe mostrar alerta cuando el formulario es válido', () => {
      jest.useFakeTimers();
      const alertSpy = jest.spyOn(window, 'alert').mockImplementation();

      emailInput.value = 'usuario@ejemplo.com';
      passwordInput.value = 'password123';
      form.dispatchEvent(new Event('submit'));

      jest.runAllTimers();
      expect(alertSpy).toHaveBeenCalledWith('Inicio de sesión simulado. Nunca envíe credenciales reales en este demo.');

      alertSpy.mockRestore();
    });

    test('debe resetear el formulario después del envío', () => {
      jest.useFakeTimers();
      const alertSpy = jest.spyOn(window, 'alert').mockImplementation();

      emailInput.value = 'usuario@ejemplo.com';
      passwordInput.value = 'password123';
      form.dispatchEvent(new Event('submit'));

      jest.runAllTimers();
      expect(emailInput.value).toBe('');
      expect(passwordInput.value).toBe('');

      alertSpy.mockRestore();
    });
  });

  describe('Limpieza de Errores al Escribir', () => {
    test('debe limpiar error de email al escribir en el campo de email', () => {
      emailError.textContent = 'El correo es requerido';
      emailInput.dispatchEvent(new Event('input'));
      expect(emailError.textContent).toBe('');
    });

    test('debe limpiar error de contraseña al escribir en el campo de contraseña', () => {
      passwordError.textContent = 'La contraseña debe tener al menos 8 caracteres';
      passwordInput.dispatchEvent(new Event('input'));
      expect(passwordError.textContent).toBe('');
    });

    test('no debe limpiar error de email al escribir en el campo de contraseña', () => {
      const errorMsg = 'El correo es requerido';
      emailError.textContent = errorMsg;
      passwordInput.dispatchEvent(new Event('input'));
      expect(emailError.textContent).toBe(errorMsg);
    });

    test('no debe limpiar error de contraseña al escribir en el campo de email', () => {
      const errorMsg = 'La contraseña debe tener al menos 8 caracteres';
      passwordError.textContent = errorMsg;
      emailInput.dispatchEvent(new Event('input'));
      expect(passwordError.textContent).toBe(errorMsg);
    });
  });

  describe('Integración con el Evento preventDefault', () => {
    test('debe prevenir el envío por defecto del formulario', () => {
      const form = document.getElementById('loginForm');
      const preventDefaultSpy = jest.fn();

      const event = new Event('submit');
      event.preventDefault = preventDefaultSpy;

      emailInput.value = 'usuario@ejemplo.com';
      passwordInput.value = 'password123';
      form.dispatchEvent(event);

      expect(preventDefaultSpy).toHaveBeenCalled();
    });
  });

  describe('Trimming de Espacios', () => {
    test('debe trimear espacios del email', () => {
      emailInput.value = '  usuario@ejemplo.com  ';
      passwordInput.value = 'password123';
      form.dispatchEvent(new Event('submit'));
      expect(emailError.textContent).toBe('');
    });

    test('debe considerar email solo espacios como inválido', () => {
      emailInput.value = '   ';
      passwordInput.value = 'password123';
      form.dispatchEvent(new Event('submit'));
      expect(emailError.textContent).toBe('El correo es requerido');
    });
  });
});
