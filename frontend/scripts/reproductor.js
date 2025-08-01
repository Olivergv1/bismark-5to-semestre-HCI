function iniciarReloj() {
  actualizarReloj();
  setInterval(actualizarReloj, 1000);
}

function actualizarReloj() {
  const ahora = new Date();
  const dias = [
    'Domingo',
    'Lunes',
    'Martes',
    'Miércoles',
    'Jueves',
    'Viernes',
    'Sábado',
  ];
  const nombreDia = dias[ahora.getDay()];
  const hora = ahora.getHours().toString().padStart(2, '0');
  const minutos = ahora.getMinutes().toString().padStart(2, '0');

  document.getElementById('dia').textContent = nombreDia;
  document.getElementById('hora').textContent = `${hora}:${minutos}`;
}

let canciones = [];
let indiceActual = 0;
let audio;
let generoActual = '';

function mostrarError(mensaje) {
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #ff4444;
    color: white;
    padding: 15px 20px;
    border-radius: 8px;
    z-index: 10000;
    max-width: 300px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  `;
  errorDiv.textContent = mensaje;

  document.body.appendChild(errorDiv);

  setTimeout(() => {
    if (errorDiv.parentNode) {
      errorDiv.remove();
    }
  }, 5000);
}

function mostrarNotificacion(mensaje, tipo = 'info') {
  const colors = {
    info: '#3b82f6',
    success: '#22c55e',
    warning: '#f59e0b',
  };

  const notifDiv = document.createElement('div');
  notifDiv.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${colors[tipo]};
    color: white;
    padding: 15px 20px;
    border-radius: 8px;
    z-index: 10000;
    max-width: 300px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  `;
  notifDiv.textContent = mensaje;

  document.body.appendChild(notifDiv);

  setTimeout(() => {
    if (notifDiv.parentNode) {
      notifDiv.remove();
    }
  }, 3000);
}

function cargarCanciones(genero) {
  if (!genero) {
    mostrarError('Género no especificado');
    return;
  }

  fetch(`/api/canciones/${genero}`)
    .then((res) => {
      if (!res.ok) {
        throw new Error(
          `Error ${res.status}: No se pudo cargar la lista de canciones`
        );
      }
      return res.json();
    })
    .then((data) => {
      if (!Array.isArray(data)) {
        throw new Error('Respuesta inválida del servidor');
      }

      canciones = data.map((nombre) => `/musica/${genero}/${nombre}`);

      if (canciones.length === 0) {
        const mensaje = `No hay canciones disponibles para ${genero}`;
        document.getElementById('tituloCancion').textContent = mensaje;
        mostrarNotificacion(mensaje, 'warning');
        return;
      }

      indiceActual = 0;
      reproducirCancion();
      mostrarNotificacion(
        `${canciones.length} canciones cargadas para ${genero}`,
        'success'
      );
    })
    .catch((err) => {
      console.error('Error al cargar canciones:', err);
      const mensaje = `Error al cargar canciones de ${genero}`;
      document.getElementById('tituloCancion').textContent = mensaje;
      mostrarError(err.message || mensaje);
    });
}

function reproducirCancion() {
  if (canciones.length === 0) {
    mostrarError('No hay canciones para reproducir');
    return;
  }

  if (!audio) {
    mostrarError('Reproductor de audio no inicializado');
    return;
  }

  try {
    audio.src = canciones[indiceActual];
    const nombreCancion = canciones[indiceActual].split('/').pop();
    document.getElementById(
      'tituloCancion'
    ).textContent = `Género: ${generoActual} — ${nombreCancion}`;

    audio.play().catch((e) => {
      console.warn('No se pudo reproducir automáticamente:', e.message);
      mostrarNotificacion(
        'Haz clic en play para iniciar la reproducción',
        'info'
      );
    });
  } catch (error) {
    console.error('Error al reproducir canción:', error);
    mostrarError('Error al reproducir la canción');
  }
}

function siguienteCancion() {
  if (canciones.length === 0) return;
  indiceActual = (indiceActual + 1) % canciones.length;
  reproducirCancion();
}

function anteriorCancion() {
  if (canciones.length === 0) return;
  indiceActual = (indiceActual - 1 + canciones.length) % canciones.length;
  reproducirCancion();
}

function pausar() {
  if (!audio) return;
  audio.pause();
}

function reproducir() {
  if (!audio) return;
  audio.play();
}

audio?.addEventListener('ended', siguienteCancion);

window.onload = () => {
  iniciarReloj();

  audio = document.getElementById('audio');

  if (!audio) {
    console.error('No se encontró el elemento <audio> con id "audio"');
    return;
  }

  audio.addEventListener('ended', siguienteCancion);

  const diasGenero = {
    0: 'acústica',
    1: 'electrónica',
    2: 'rock',
    3: 'pop',
    4: 'reggaeton',
    5: 'baladas',
    6: 'vallenato',
  };

  const dia = new Date().getDay();
  generoActual = diasGenero[dia];
  document.getElementById('genero').textContent = `Estas escuchando: ${
    generoActual.charAt(0).toUpperCase() + generoActual.slice(1)
  }`;

  cargarCanciones(generoActual);
};
///////////////////
///////////////////
///////////////////
///////////////////
///////////////////
///////////////////
///////////////////
function mostrarRecomendacion() {
  const nombreUser = JSON.parse(localStorage.getItem('usuario')).nombre;
  const respuesta = localStorage.getItem('respuestaEncuesta');
  const datos = respuesta ? JSON.parse(respuesta) : null;

  if (!datos || !datos.categoria || !datos.estado_animo) {
    alert('No se encontró la información de la encuesta. Redirigiendo...');
    window.location.href = '/';
    return;
  }

  const categoria = datos.categoria;
  const estado_animo = datos.estado_animo;

  const diasGenero = {
    0: 'acústica',
    1: 'electrónica',
    2: 'rock',
    3: 'pop',
    4: 'reggaeton',
    5: 'baladas',
    6: 'vallenato',
  };

  const dia = new Date().getDay();
  const genero = diasGenero[dia];
  const texto = `Hoy es ${obtenerDiaNombre(
    dia
  )}. ${nombreUser} te recomendamos ${genero} de tipo ${estado_animo} en el formato de ${categoria}.`;

  // Mostrar texto
  document.getElementById('texto').textContent = texto;
  document.getElementById('resultado').style.display = 'block';

  // Texto a voz
  const voz = new SpeechSynthesisUtterance(texto);
  speechSynthesis.speak(voz);

  // Enlaces dinámicos con verificación de existencia
  const linkSpotify = document.getElementById('linkSpotify');
  if (linkSpotify) {
    linkSpotify.href = `https://open.spotify.com/search/${genero}`;
    console.log(' Link Spotify actualizado:', linkSpotify.href);
  }

  const linkYouTube = document.getElementById('linkYouTube');
  if (linkYouTube) {
    linkYouTube.href = `https://www.youtube.com/results?search_query=${genero}+${estado_animo}+playlist`;
    console.log(' Link YouTube actualizado:', linkYouTube.href);
  }

  const linkYouTubeBusqueda = document.getElementById('linkYouTubeBusqueda');
  if (linkYouTubeBusqueda) {
    linkYouTubeBusqueda.href = `https://www.youtube.com/results?search_query=${genero}+${estado_animo}+playlist`;
    console.log(
      ' Link YouTube Búsqueda actualizado:',
      linkYouTubeBusqueda.href
    );
  } else {
    console.log(' Elemento linkYouTubeBusqueda no encontrado (es normal)');
  }
}

//////////////////////////////////////////////////////////////////////////////////////////////
//////
/////
//////
function cambiarGenero(generoManual = null) {
  const nombreUser = JSON.parse(localStorage.getItem('usuario')).nombre;

  console.log('Nombre de usuario:', nombreUser);
  const respuesta = localStorage.getItem('respuestaEncuesta');
  const datos = respuesta ? JSON.parse(respuesta) : null;

  if (!datos || !datos.categoria || !datos.estado_animo) {
    alert('No se encontró la información de la encuesta. Redirigiendo...');
    window.location.href = '/';
    return;
  }

  const categoria = datos.categoria;
  const estado_animo = datos.estado_animo;

  const diasGenero = {
    0: 'acústica',
    1: 'electrónica',
    2: 'rock',
    3: 'pop',
    4: 'reggaeton',
    5: 'baladas',
    6: 'vallenato',
  };

  const dia = new Date().getDay();
  const genero = generoManual || diasGenero[dia];

  generoActual = genero;

  const texto = generoManual
    ? ` ${nombreUser} Has cambiado el género a ${genero}`
    : `Hoy es ${obtenerDiaNombre(
        dia
      )}. Te recomendamos ${genero} porque estás ${estado_animo} y prefieres ${categoria}.`;

  // Mostrar texto
  document.getElementById('texto').textContent = texto;
  document.getElementById('resultado').style.display = 'block';

  // Texto a voz
  const voz = new SpeechSynthesisUtterance(texto);
  speechSynthesis.speak(voz);

  // Enlaces dinámicos con verificación de existencia
  const linkSpotify = document.getElementById('linkSpotify');
  if (linkSpotify) {
    linkSpotify.href = `https://open.spotify.com/search/${genero}`;
  }

  const linkYouTube = document.getElementById('linkYouTube');
  if (linkYouTube) {
    linkYouTube.href = `https://www.youtube.com/results?search_query=${genero}+${estado_animo}+playlist`;
  }

  const linkYouTubeBusqueda = document.getElementById('linkYouTubeBusqueda');
  if (linkYouTubeBusqueda) {
    linkYouTubeBusqueda.href = `https://www.youtube.com/results?search_query=${genero}+${estado_animo}+playlist`;
  }

  // Actualizar título de género
  const generoElement = document.getElementById('genero');
  if (generoElement) {
    generoElement.textContent = `Estas escuchando: ${
      genero.charAt(0).toUpperCase() + genero.slice(1)
    }`;
  }

  // Cargar las nuevas canciones
  cargarCanciones(genero);
}

function obtenerDiaNombre(dia) {
  return [
    'Domingo',
    'Lunes',
    'Martes',
    'Miércoles',
    'Jueves',
    'Viernes',
    'Sábado',
  ][dia];
}

function desplegar() {
  const form = document.querySelector('.login-form');
  form.classList.toggle('active');
}

function salir() {
  localStorage.removeItem('usuario');
  window.location.href = '/';
}

// ========== SISTEMA DE VIDEO ESTÁTICO ==========

// Base de datos de videos estáticos por género y estado de ánimo
const videosEstaticos = {
  reggaeton: {
    feliz: {
      videoId: 'p38WgakuYDo',
      title: 'Video Recomendado',
      channel: 'Bad Bunny',
      channelId: 'UCmBA_wu8xGg1OfOkfW13Q0Q',
    },
    triste: {
      videoId: '5f1sJuJOJSQ',
      title: 'Video Recomendado',
      channel: 'Bad Bunny',
      channelId: 'UCmBA_wu8xGg1OfOkfW13Q0Q',
    },
    energético: {
      videoId: 'W08zfAZdlTA',
      title: 'Video Recomendado',
      channel: 'Bad Bunny',
      channelId: 'UCmBA_wu8xGg1OfOkfW13Q0Q',
    },
    pensativo: {
      videoId: 'YRKTstVKw87Ptnyv',
      title: 'Video Recomendado',
      channel: 'Bad Bunny',
      channelId: 'UCmBA_wu8xGg1OfOkfW13Q0Q',
    },
    confundido: {
      videoId: 'GtSRKwDCaZM&list',
      title: 'Video Recomendado',
      channel: 'Bad Bunny',
      channelId: 'UCmBA_wu8xGg1OfOkfW13Q0Q',
    },
  },
  pop: {
    feliz: {
      videoId: 'YQHsXMglC9A',
      title: 'Video Recomendado',
      channel: 'Adele',
      channelId: 'UComP_epzeKzvBX156r6pm1Q',
    },
    triste: {
      videoId: '3tmd-ClpJxA',
      title: 'Video Recomendado',
      channel: 'Adele',
      channelId: 'UComP_epzeKzvBX156r6pm1Q',
    },
    energético: {
      videoId: 'rYEDA3JcQqw',
      title: 'Video Recomendado',
      channel: 'Adele',
      channelId: 'UComP_epzeKzvBX156r6pm1Q',
    },
    pensativo: {
      videoId: 'hLQl3WQQoQ0',
      title: 'Video Recomendado',
      channel: 'Adele',
      channelId: 'UComP_epzeKzvBX156r6pm1Q',
    },
    confundido: {
      videoId: 'YQHsXMglC9A',
      title: 'Video Recomendado',
      channel: 'Adele',
      channelId: 'UComP_epzeKzvBX156r6pm1Q',
    },
  },
  rock: {
    feliz: {
      videoId: 'fJ9rUzIMcZQ',
      title: 'Video Recomendado',
      channel: 'Queen Official',
      channelId: 'UCiMhD4jzUqG-IgPzUmmytRQ',
    },
    triste: {
      videoId: 'Zi_XLOBDo_Y',
      title: 'Video Recomendado',
      channel: 'Queen Official',
      channelId: 'UCiMhD4jzUqG-IgPzUmmytRQ',
    },
    energético: {
      videoId: '-tJYN-eG1zk',
      title: 'Video Recomendado',
      channel: 'Queen Official',
      channelId: 'UCiMhD4jzUqG-IgPzUmmytRQ',
    },
    pensativo: {
      videoId: 'A22oy8dFjqc',
      title: 'Video Recomendado',
      channel: 'Queen Official',
      channelId: 'UCiMhD4jzUqG-IgPzUmmytRQ',
    },
    confundido: {
      videoId: 'HgzGwKwLmgM',
      title: 'Video Recomendado',
      channel: 'Queen Official',
      channelId: 'UCiMhD4jzUqG-IgPzUmmytRQ',
    },
  },
  electrónica: {
    feliz: {
      videoId: 'hTWKbfoikeg',
      title: 'Video Recomendado',
      channel: 'Skrillex',
      channelId: 'UC_TVqp_SyG6j5hG-xVRy95A',
    },
    triste: {
      videoId: 'YJVmu6yttiw',
      title: 'Video Recomendado',
      channel: 'Skrillex',
      channelId: 'UC_TVqp_SyG6j5hG-xVRy95A',
    },
    energético: {
      videoId: 'WSeNSzJ2-Jw',
      title: 'Video Recomendado',
      channel: 'Skrillex',
      channelId: 'UC_TVqp_SyG6j5hG-xVRy95A',
    },
    pensativo: {
      videoId: 'bgwS_FMZ3nQ',
      title: 'Video Recomendado',
      channel: 'Skrillex',
      channelId: 'UC_TVqp_SyG6j5hG-xVRy95A',
    },
    confundido: {
      videoId: 'hTWKbfoikeg',
      title: 'Video Recomendado',
      channel: 'Skrillex',
      channelId: 'UC_TVqp_SyG6j5hG-xVRy95A',
    },
  },
  acústica: {
    feliz: {
      videoId: 'KRAMNWzfjcg',
      title: 'Video Recomendado',
      channel: 'Ed Sheeran',
      channelId: 'UC0C-w0YjGpqDXGB8IHb662A',
    },
    triste: {
      videoId: 'nfs8NYg7yQM',
      title: 'Video Recomendado',
      channel: 'Ed Sheeran',
      channelId: 'UC0C-w0YjGpqDXGB8IHb662A',
    },
    energético: {
      videoId: 'JGwWNGJdvx8',
      title: 'Video Recomendado',
      channel: 'Ed Sheeran',
      channelId: 'UC0C-w0YjGpqDXGB8IHb662A',
    },
    pensativo: {
      videoId: 'c4BLVznuWnU',
      title: 'Video Recomendado',
      channel: 'Ed Sheeran',
      channelId: 'UC0C-w0YjGpqDXGB8IHb662A',
    },
    confundido: {
      videoId: '2Vv-BfVoq4g',
      title: 'Video Recomendado',
      channel: 'Ed Sheeran',
      channelId: 'UC0C-w0YjGpqDXGB8IHb662A',
    },
  },
  baladas: {
    feliz: {
      videoId: 'xFrGuyw1V8s',
      title: 'Video Recomendado',
      channel: 'Billie Eilish',
      channelId: 'UCiGm_E4ZwYSHV3bcW1pnSeQ',
    },
    triste: {
      videoId: 'V1Pl8CzNzCw',
      title: 'Video Recomendado',
      channel: 'Billie Eilish',
      channelId: 'UCiGm_E4ZwYSHV3bcW1pnSeQ',
    },
    energético: {
      videoId: 'DyDfgMOUjCI',
      title: 'Video Recomendado',
      channel: 'Billie Eilish',
      channelId: 'UCiGm_E4ZwYSHV3bcW1pnSeQ',
    },
    pensativo: {
      videoId: 'pbMwTqkKSps',
      title: 'Video Recomendado',
      channel: 'Billie Eilish',
      channelId: 'UCiGm_E4ZwYSHV3bcW1pnSeQ',
    },
    confundido: {
      videoId: 'gBRzMjZ9SrQ',
      title: 'Video Recomendado',
      channel: 'Billie Eilish',
      channelId: 'UCiGm_E4ZwYSHV3bcW1pnSeQ',
    },
  }, //ORzwHmeJAmU?si=Vg_rRReiNiZ2QzY-
  vallenato: {
    feliz: {
      videoId: 'TMp6_9RVx10',
      title: 'Video Recomendado',
      channel: 'Carlos Vives',
      channelId: 'UCcoTDF00osWsjkiO3eC9viw',
    },
    triste: {
      videoId: 'bKSMX4K_ceM',
      title: 'Video Recomendado',
      channel: 'Sentir Vallenato',
      channelId: 'UCjh3tSsDkHeY_y4w9h3WYZw',
    },
    energético: {
      videoId: 'j8WLYzA0lCs',
      title: 'Video Recomendado',
      channel: 'Carlos Vives',
      channelId: 'UCsw2YPikwtUc8a7WimFoJjQ',
    },
    pensativo: {
      videoId: 'P8OoUZC-IDQ',
      title: 'Video Recomendado',
      channel: 'Carlos Vives',
      channelId: 'UCsw2YPikwtUc8a7WimFoJjQ',
    },
    confundido: {
      videoId: 'rOPbGV-J7jY',
      title: 'Video Recomendado',
      channel: 'Carlos Vives',
      channelId: 'UCsw2YPikwtUc8a7WimFoJjQ',
    },
  },
};

function mostrarVideoRecomendado() {
  console.log('🎬 Iniciando función mostrarVideoRecomendado()');

  const respuesta = localStorage.getItem('respuestaEncuesta');
  const datos = respuesta ? JSON.parse(respuesta) : null;

  if (!datos || !datos.estado_animo) {
    console.error('❌ No se encontró información del estado de ánimo');
    mostrarError(
      'No se encontró información del estado de ánimo. Completa primero la encuesta.'
    );
    return;
  }

  const estado_animo = datos.estado_animo;
  console.log('😊 Estado de ánimo:', estado_animo);

  const diasGenero = {
    0: 'acústica',
    1: 'electrónica',
    2: 'rock',
    3: 'pop',
    4: 'reggaeton',
    5: 'baladas',
    6: 'vallenato',
  };

  const dia = new Date().getDay();
  const genero = generoActual || diasGenero[dia];
  console.log('🎵 Género seleccionado:', genero, '(Día:', dia, ')');

  const videoData = videosEstaticos[genero]?.[estado_animo];
  console.log('🎬 Video data encontrado:', videoData);

  if (!videoData) {
    console.error('❌ No hay video disponible para', genero, '-', estado_animo);
    mostrarError(`No hay video disponible para ${genero} - ${estado_animo}`);
    return;
  }

  const videoSection = document.getElementById('videoRecomendado');
  if (videoSection) {
    videoSection.style.display = 'block';
    console.log('✅ Sección de video mostrada');
  } else {
    console.error('❌ No se encontró el elemento videoRecomendado');
    mostrarError('Error: No se encontró la sección de video en la página');
    return;
  }

  const iframe = document.getElementById('youtubePlayer');
  iframe.src = `https://www.youtube.com/embed/${
    videoData.videoId
  }?autoplay=1&rel=0&list=UU${videoData.channelId.substring(2)}`;

  // Actualizar información del video
  document.getElementById('videoTitle').textContent = videoData.title;
  document.getElementById(
    'videoChannel'
  ).textContent = `Canal: ${videoData.channel}`;

  // Hacer scroll hacia el video
  setTimeout(() => {
    document.getElementById('videoRecomendado').scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }, 500);

  mostrarNotificacion(`🎵 Video cargado: ${videoData.title}`, 'success');
  console.log('📹 Video recomendado cargado con playlist del canal');
}

function cerrarVideo() {
  document.getElementById('videoRecomendado').style.display = 'none';
  document.getElementById('youtubePlayer').src = '';
  mostrarNotificacion('🔇 Video cerrado', 'info');
}
