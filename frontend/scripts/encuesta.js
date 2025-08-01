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

  const container = document.querySelector('.prestamo-container');
  const h2 = container.querySelector('h2');
  if (h2) {
    h2.parentNode.insertBefore(errorDiv, h2);
  } else {
    container.insertBefore(errorDiv, container.firstChild);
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
    position: relative;
    z-index: 1000;
    width: 100%;
    box-sizing: border-box;
    display: block;
  `;
  exitoDiv.textContent = mensaje;

  const container = document.querySelector('.prestamo-container');
  const h2 = container.querySelector('h2');
  if (h2) {
    h2.parentNode.insertBefore(exitoDiv, h2);
  } else {
    container.insertBefore(exitoDiv, container.firstChild);
  }

  setTimeout(() => {
    if (exitoDiv.parentNode) {
      exitoDiv.remove();
    }
  }, 8000);
}

function validarEncuesta(edad, categoria, estado_animo) {
  if (!edad || edad < 5 || edad > 120) {
    return 'Por favor ingresa una edad válida (entre 5 y 120 años)';
  }

  const categoriasValidas = ['música', 'vídeo'];
  if (!categoria || !categoriasValidas.includes(categoria.toLowerCase())) {
    return 'Por favor selecciona una categoría válida';
  }

  const estadosValidos = [
    'feliz',
    'triste',
    'pensativo',
    'energético',
    'confundido',
  ];
  if (!estado_animo || !estadosValidos.includes(estado_animo.toLowerCase())) {
    return 'Por favor selecciona un estado de ánimo válido';
  }

  return null;
}

async function enviarEncuesta() {
  try {
    const usuario = localStorage.getItem('usuario');
    const usuarioObj = usuario ? JSON.parse(usuario) : null;
    const usuarioId = usuarioObj?.id;

    if (!usuarioId) {
      mostrarError('Debes iniciar sesión antes de enviar la encuesta.');
      setTimeout(() => {
        window.location.href = '/';
      }, 2000);
      return;
    }

    const edad = parseInt(document.getElementById('edad').value);
    const categoria = document.getElementById('categoria').value;
    const estado_animo = document.getElementById('estado_animo').value;

    const errorValidacion = validarEncuesta(edad, categoria, estado_animo);
    if (errorValidacion) {
      mostrarError(errorValidacion);
      return;
    }

    const btnEnviar = document.querySelector(
      'button[onclick="enviarEncuesta()"]'
    );
    if (btnEnviar) {
      btnEnviar.disabled = true;
      btnEnviar.textContent = 'Enviando...';
    }

    const response = await fetch(
      'http://localhost:3000/api/encuesta/responder',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          edad,
          categoria,
          estado_animo,
          id_usuario: usuarioId,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Error al enviar la encuesta');
    }

    const data = await response.json();

    localStorage.setItem(
      'respuestaEncuesta',
      JSON.stringify({
        edad,
        categoria,
        estado_animo,
      })
    );

    mostrarExito('¡Encuesta enviada correctamente! Redirigiendo...');

    setTimeout(() => {
      window.location.href = 'reproductor.html';
    }, 1500);
  } catch (error) {
    console.error('Error al enviar encuesta:', error);
    mostrarError(
      error.message || 'Error de conexión. Por favor intenta de nuevo.'
    );
  } finally {
    const btnEnviar = document.querySelector(
      'button[onclick="enviarEncuesta()"]'
    );
    if (btnEnviar) {
      btnEnviar.disabled = false;
      btnEnviar.textContent = 'Enviar Encuesta';
    }
  }
}
