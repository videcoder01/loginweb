# loginweb

Pequeña aplicación web de ejemplo que contiene una página de inicio de sesión estática.

**Estructura**

- [index.html](index.html): página principal con el formulario de login.
- [css/styles.css](css/styles.css): estilos CSS.
- [js/app.js](js/app.js): JavaScript del cliente.
- [__tests__/app.test.js](__tests__/app.test.js): tests unitarios del formulario.

**Cómo ejecutar (modo rápido)**

- Abrir directamente [index.html](index.html) en el navegador.
- O ejecutar un servidor HTTP simple desde la raíz del proyecto:

```bash
python3 -m http.server 8000
```

y luego abrir `http://localhost:8000`.

**Instalación y Tests**

Primero instala las dependencias:

```bash
npm install
```

Para ejecutar los tests:

```bash
npm test
```

Para ver la cobertura de tests:

```bash
npm run test:coverage
```

Para ejecutar los tests en modo watch (se ejecutan automáticamente al guardar cambios):

```bash
npm run test:watch
```

**Cobertura de Tests**

Los tests cubren:
- ✓ Validación de email (vacío e inválido)
- ✓ Validación de contraseña (menos de 8 caracteres)
- ✓ Limpieza de errores al escribir
- ✓ Deshabilitar botón durante el envío
- ✓ Reseteo del formulario después del envío
- ✓ Trimming de espacios en entrada

**Notas**

- Rama actual de trabajo: `loginweb-hdu-01`.
- Este repositorio es una demo estática; no persiste usuarios ni datos en el servidor.
- Se incluye configuración de Jest con soporte para jsdom (simula el DOM del navegador).