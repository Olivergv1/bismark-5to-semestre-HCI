function validarEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validarPassword(password) {
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/;
  return passwordRegex.test(password);
}

function mostrarError(mensaje) {
  const mensajePrevio = document.querySelector(
    '.error-message, .success-message'
  );
  if (mensajePrevio) {
    mensajePrevio.remove();
  }

  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.style.cssText = `
    color: #ffffff;
    background: #e22134;
    border: 1px solid #e22134;
    padding: 15px;
    border-radius: 8px;
    margin: 15px 0;
    text-align: center;
    font-weight: 500;
    box-shadow: 0 4px 12px rgba(226, 33, 52, 0.3);
    animation: slideIn 0.3s ease-out;
    position: relative;
    z-index: 1000;
    width: 100%;
    box-sizing: border-box;
    display: block;
  `;
  errorDiv.textContent = mensaje;

  const form = document.querySelector('.right');
  const h2 = form.querySelector('h2');
  if (h2) {
    h2.parentNode.insertBefore(errorDiv, h2);
  } else {
    form.insertBefore(errorDiv, form.firstChild);
  }

  setTimeout(() => {
    if (errorDiv.parentNode) {
      errorDiv.remove();
    }
  }, 10000);
}

function mostrarExito(mensaje) {
  const mensajePrevio = document.querySelector(
    '.error-message, .success-message'
  );
  if (mensajePrevio) {
    mensajePrevio.remove();
  }

  const exitoDiv = document.createElement('div');
  exitoDiv.className = 'success-message';
  exitoDiv.style.cssText = `
    color: #ffffff;
    background: #1DB954;
    border: 1px solid #1DB954;
    padding: 15px;
    border-radius: 8px;
    margin: 15px 0;
    text-align: center;
    font-weight: 500;
    box-shadow: 0 4px 12px rgba(29, 185, 84, 0.3);
    animation: slideIn 0.3s ease-out;
    width: 100%;
    box-sizing: border-box;
    display: block;
  `;
  exitoDiv.textContent = mensaje;

  const form = document.querySelector('.right');
  const h2 = form.querySelector('h2');
  if (h2) {
    h2.parentNode.insertBefore(exitoDiv, h2);
  } else {
    form.insertBefore(exitoDiv, form.firstChild);
  }

  setTimeout(() => {
    if (exitoDiv.parentNode) {
      exitoDiv.remove();
    }
  }, 8000);
}

async function registrar(event) {
  if (event) {
    event.preventDefault();
  }

  console.log(' Función registrar() iniciada');

  try {
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    console.log(' Datos del formulario:', {
      nombre,
      email,
      passwordLength: password.length,
    });

    if (!nombre || nombre.length < 2) {
      console.log(' Error: Nombre inválido');
      mostrarError('El nombre debe tener al menos 2 caracteres');
      return;
    }

    if (!validarEmail(email)) {
      console.log(' Error: Email inválido');
      mostrarError('Por favor ingresa un email válido');
      return;
    }

    if (!validarPassword(password)) {
      console.log(' Error: Contraseña inválida');
      mostrarError(
        'La contraseña debe tener al menos 6 caracteres, incluyendo letras y números'
      );
      return;
    }

    const btnRegistrar = document.querySelector('button');
    const textoOriginal = btnRegistrar.textContent;
    btnRegistrar.disabled = true;
    btnRegistrar.textContent = 'Registrando...';

    const res = await fetch('http://localhost:3000/api/auth/registro', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        nombre,
        email,
        password,
      }),
    });

    const data = await res.json();

    if (res.ok && data.id) {
      mostrarExito('Usuario registrado correctamente. Redirigiendo...');
      setTimeout(() => {
        window.location.href = '/';
      }, 3000);
    } else {
      mostrarError(data.error || 'Error al registrar el usuario');
    }
  } catch (error) {
    console.error('Error en registro:', error);
    mostrarError(
      'Error de conexión. Por favor verifica tu conexión a internet'
    );
  } finally {
    const btnRegistrar = document.querySelector('button');
    btnRegistrar.disabled = false;
    btnRegistrar.textContent = 'Crear Cuenta';
  }
}

function inicializarFormulario() {
  console.log(' Inicializando formulario de registro');

  const form = document.querySelector('form');
  if (form) {
    console.log('Formulario encontrado, agregando event listener');
    form.addEventListener('submit', function (event) {
      console.log(' Evento submit interceptado');
      event.preventDefault(); // Evitar recarga de página
      registrar(event);
    });
  } else {
    console.log(' No se encontró formulario');
  }

  // También manejar click directo del botón
  const btnRegistrar = document.querySelector('button[onclick*="registrar"]');
  if (btnRegistrar) {
    console.log(' Botón de registro encontrado, removiendo onclick inline');
    btnRegistrar.removeAttribute('onclick'); // Remover onclick inline
    btnRegistrar.addEventListener('click', function (event) {
      console.log(' Click en botón de registro');
      event.preventDefault();
      registrar(event);
    });
  } else {
    console.log(' No se encontró botón con onclick registrar');
  }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', inicializarFormulario);

// También inicializar inmediatamente por si el DOM ya está listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', inicializarFormulario);
} else {
  inicializarFormulario();
}
