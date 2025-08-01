let usuarioId = null;

function validarEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function mostrarError(mensaje) {
  const errorPrevio = document.querySelector('.error-message');
  if (errorPrevio) {
    errorPrevio.remove();
  }

  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.style.cssText = `
    color: #ff4444;
    background: rgba(255, 68, 68, 0.1);
    border: 1px solid #ff4444;
    padding: 10px;
    border-radius: 5px;
    margin: 10px 0;
    text-align: center;
    position: relative;
    z-index: 1000;
  `;
  errorDiv.textContent = mensaje;

  const loginForm = document.querySelector('.login-form > div');
  loginForm.insertBefore(errorDiv, loginForm.firstChild);

  setTimeout(() => {
    if (errorDiv.parentNode) {
      errorDiv.remove();
    }
  }, 5000);
}

function mostrarCargando(elemento, texto = 'Cargando...') {
  elemento.disabled = true;
  elemento.dataset.textoOriginal = elemento.textContent;
  elemento.textContent = texto;
}

function ocultarCargando(elemento) {
  elemento.disabled = false;
  elemento.textContent = elemento.dataset.textoOriginal || 'Iniciar Sesión';
}

async function login() {
  try {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const btnLogin = document.querySelector('.login-form button');

    if (!email || !validarEmail(email)) {
      mostrarError('Por favor ingresa un email válido');
      return;
    }

    if (!password || password.length < 1) {
      mostrarError('Por favor ingresa tu contraseña');
      return;
    }

    mostrarCargando(btnLogin, 'Iniciando sesión...');

    const res = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await res.json();

    if (res.ok && data.usuario) {
      usuarioId = data.usuario.id;
      localStorage.setItem('usuario', JSON.stringify(data.usuario));

      btnLogin.textContent = '¡Bienvenido!';
      btnLogin.style.backgroundColor = '#22c55e';

      setTimeout(() => {
        window.location.href = 'encuesta.html';
      }, 1000);
    } else {
      mostrarError(data.error || 'Credenciales inválidas');
    }
  } catch (error) {
    console.error('Error en login:', error);
    mostrarError(
      'Error de conexión. Por favor verifica tu conexión a internet'
    );
  } finally {
    const btnLogin = document.querySelector('.login-form button');
    setTimeout(() => {
      ocultarCargando(btnLogin);
      btnLogin.style.backgroundColor = '';
    }, 2000);
  }
}

function desplegar() {
  const form = document.querySelector('.login-form');
  form.classList.toggle('active');
}
