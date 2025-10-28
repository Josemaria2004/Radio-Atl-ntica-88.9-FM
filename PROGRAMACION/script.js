/* ===========================================================
   SCRIPT PRINCIPAL – RADIO ATLÁNTICA 88.9 FM
   =========================================================== */

/*
=====================================================
 CARGA INICIAL – ACTUALIZA PROGRAMACIÓN AL INICIAR
=====================================================
*/
window.addEventListener('DOMContentLoaded', () => {
  actualizarProgramacion();
  iniciarActualizacionAutomatica();
});

/*
=====================================================
 FUNCIÓN DE PROGRAMACIÓN DINÁMICA
=====================================================
*/
function actualizarProgramacion() {
  // Agenda de programas por hora (formato 24h)
  const agenda = [
    { nombre: "Música Nocturna", inicio: 0, fin: 5 },
    { nombre: "El Despertando con Atlántica", inicio: 5, fin: 8 },
    { nombre: "Hagamos Negocios con Virginia Guardia", inicio: 8, fin: 9 },
    { nombre: "Pequeñas Empresas Grandes Negocios", inicio: 9, fin: 10 },
    { nombre: "NILO UNO NILO OTRO Con Guido Guardia", inicio: 10, fin: 12 },
    { nombre: "Atlántica Noticias (Mediodía)", inicio: 12, fin: 14 },
    { nombre: "Mariachis en Atlántica", inicio: 14, fin: 15 },
    { nombre: "Tardes de Éxitos", inicio: 15, fin: 16 },
    { nombre: "Enfoque País con Pricila Quiroga", inicio: 16, fin: 18 },
    { nombre: "El Resumen del Día", inicio: 18, fin: 19 },
    { nombre: "Deportivo-Cabina A", inicio: 19, fin: 20 },
    { nombre: "Clásicos Inolvidables", inicio: 20, fin: 21 },
    { nombre: "Rumbo a la Media Noche", inicio: 21, fin: 24 } // 24 = medianoche
  ];

  const progActualEl = document.getElementById('programa-actual');
  const horaActualEl = document.getElementById('horario-actual');
  const progSiguienteEl = document.getElementById('programa-siguiente');
  const horaLocalEl = document.getElementById('hora-local'); // Nuevo elemento opcional

  const ahora = new Date();
  const horaActual = ahora.getHours();
  const minutos = ahora.getMinutes();

  // Muestra la hora local (si existe el elemento)
  if (horaLocalEl) {
    const horaTexto = ahora.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    horaLocalEl.textContent = `Hora local: ${horaTexto}`;
  }

  function formatoHora(hora) {
    if (hora === 24) return "00:00";
    return hora < 10 ? `0${hora}:00` : `${hora}:00`;
  }

  for (let i = 0; i < agenda.length; i++) {
    const programa = agenda[i];

    if (horaActual >= programa.inicio && horaActual < programa.fin) {
      progActualEl.textContent = programa.nombre;
      horaActualEl.textContent = `${formatoHora(programa.inicio)} - ${formatoHora(programa.fin)}`;

      let siguientePrograma;
      if (i + 1 < agenda.length) {
        siguientePrograma = agenda[i + 1];
      } else {
        siguientePrograma = agenda[0];
      }

      progSiguienteEl.textContent = `${siguientePrograma.nombre} (${formatoHora(siguientePrograma.inicio)})`;
      break;
    }
  }
}

/*
=====================================================
 ACTUALIZACIÓN AUTOMÁTICA DE LA HORA Y PROGRAMACIÓN
=====================================================
*/
function iniciarActualizacionAutomatica() {
  // Actualiza cada minuto (60000 ms)
  setInterval(() => {
    actualizarProgramacion();
  }, 10000);

  // También actualiza cada 10 segundos por seguridad (por si el minuto justo se pasa)
  setInterval(() => {
    actualizarProgramacion();
  }, 5000);
}

/*
=====================================================
 REPRODUCTOR PERSONALIZADO DE RADIO
=====================================================
*/
document.addEventListener("DOMContentLoaded", function() {
  const player = document.getElementById("player");
  const playBtn = document.getElementById("play-btn");
  const progressBar = document.querySelector(".progress-bar"); 
  const playerContainer = document.querySelector(".player-custom");
  const volumeSlider = document.getElementById("volume");
  const playerStatus = document.getElementById("player-status");

  if (!player || !playBtn || !progressBar || !playerContainer || !volumeSlider || !playerStatus) {
    console.error("Error: Faltan elementos del reproductor en el HTML.");
    return;
  }

  let isPlaying = false;

  playBtn.addEventListener("click", () => {
    if (isPlaying) {
      player.pause();
    } else {
      player.play().catch(err => console.error("Error al reproducir:", err));
    }
  });

  player.addEventListener("play", () => {
    isPlaying = true;
    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    playerContainer.classList.add("playing");
    playerStatus.textContent = "🎧 En vivo - Transmitiendo...";
  });

  player.addEventListener("pause", () => {
    isPlaying = false;
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
    playerContainer.classList.remove("playing");
    playerStatus.textContent = "⏸ Pausado";
  });

  volumeSlider.addEventListener("input", () => {
    player.volume = volumeSlider.value;
  });

  setInterval(() => {
    if (isPlaying) {
      let newWidth = (parseFloat(progressBar.style.width) || 0) + 5;
      if (newWidth > 100) newWidth = 0;
      progressBar.style.width = `${newWidth}%`;
    } else {
      progressBar.style.width = '0%';
    }
  }, 2000);
});

/* ======================================================
   LÓGICA DEL MODO OSCURO
   ====================================================== */

// Se ejecuta cuando el HTML está listo
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("dark-mode-toggle");
  
  // Si no encontramos el toggle, salimos
  if (!toggle) return;

  // 1. Revisa si ya está en modo oscuro (del script del <head>)
  // y marca el checkbox como 'checked' si es así
  if (document.documentElement.getAttribute('data-theme') === 'dark') {
    toggle.checked = true;
  }

  // 2. Escucha los clics en el toggle
  toggle.addEventListener("change", () => {
    if (toggle.checked) {
      // Si está marcado, activa el modo oscuro
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark'); // Guarda la preferencia
    } else {
      // Si no, activa el modo claro
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light'); // Guarda la preferencia
    }
  });
});

/* ======================================================
   LÓGICA DEL CHATBOT
   ====================================================== */

// Se ejecuta cuando todo el HTML está cargado
document.addEventListener("DOMContentLoaded", () => {
  // Seleccionamos todos los elementos del chat
  const toggleButton = document.getElementById("chatbot-toggle");
  const chatWindow = document.getElementById("chatbot-window");
  const closeButton = document.getElementById("chatbot-close");
  const sendButton = document.getElementById("chatbot-send");
  const chatInput = document.getElementById("chatbot-input");
  const chatBody = document.getElementById("chatbot-body");

  // --- 1. Mostrar y Ocultar la ventana del chat ---

  // Al hacer clic en el botón de la burbuja
  toggleButton.addEventListener("click", () => {
    chatWindow.classList.toggle("show");
  });

  // Al hacer clic en el botón de cerrar (X)
  closeButton.addEventListener("click", () => {
    chatWindow.classList.remove("show");
  });

  // --- 2. Enviar un mensaje ---

  // Función para manejar el envío de mensaje
  const handleSendMessage = () => {
  const userMessage = chatInput.value.trim();
  if (userMessage === "") return;

  appendMessage(userMessage, "user");
  chatInput.value = "";

  // Simular que el bot está escribiendo
  setTimeout(() => {
    appendMessage("Escribiendo...", "bot");
  }, 400);

  setTimeout(() => {
    document.querySelector(".chat-message.bot:last-child").remove();
    const botMessage = getBotResponse(userMessage);
    appendMessage(botMessage, "bot");
  }, 1200);
};


  // Al hacer clic en el botón de Enviar
  sendButton.addEventListener("click", handleSendMessage);

  // Al presionar "Enter" en el input
  chatInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
      handleSendMessage();
    }
  });

  // --- 3. Función para añadir mensajes al chat ---

  function appendMessage(message, sender) {
    // Creamos el div del mensaje
    const messageElement = document.createElement("div");
    messageElement.classList.add("chat-message", sender);

    // Creamos el párrafo del texto
    const messageText = document.createElement("p");
    messageText.innerHTML = message; // Usamos innerHTML para permitir enlaces
    messageElement.appendChild(messageText);

    // Creamos la marca de tiempo
    const timestamp = document.createElement("span");
    timestamp.classList.add("chat-timestamp");
    timestamp.textContent = sender === "user" ? "Tú" : "Bot";
    messageElement.appendChild(timestamp);

    // Añadimos el mensaje completo al cuerpo del chat
    chatBody.appendChild(messageElement);

    // Hacemos scroll automático hasta el final
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  // --- 4. El "Cerebro" del Bot (¡Aquí está tu proyecto!) ---

  function getBotResponse(input) {
    const text = input.toLowerCase(); // Convertimos a minúsculas

    // --- ¡AQUÍ AÑADES TUS REGLAS! ---

    if (text.includes("hola") || text.includes("buenos días") || text.includes("buenas")) {
      return "¡Hola! Soy el asistente de Radio Atlántica. ¿En qué puedo ayudarte?";
    }

    if (text.includes("programación") || text.includes("horarios") || text.includes("programa")) {
      return 'Puedes ver nuestra programación completa en nuestra página de <a href="programacion.html">Programación</a>.';
    }

    if (text.includes("contacto") || text.includes("teléfono") || text.includes("llamar")) {
      return 'Claro, nuestro número de contacto es +591 70821100. También puedes visitarnos en la página de <a href="contacto.html">Contacto</a>.';
    }

    if (text.includes("vivo") || text.includes("escuchar") || text.includes("radio")) {
      return "¡Puedes escucharnos en vivo ahora mismo! Solo presiona el botón de 'Play' 🎶 en el reproductor de la página.";
    }

    if (text.includes("gracias") || text.includes("gracia")) {
      return "¡De nada! Ha sido un placer ayudarte. 😊";
    }

    // Respuesta por defecto si no entiende
    return "Lo siento, no entendí esa pregunta. ¿Puedes reformularla? (Intenta preguntar por 'programación', 'contacto' o 'escuchar en vivo').";
  }
});