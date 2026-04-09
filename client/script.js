let ws;
let enviados = 0;
let recibidos = 0;

function conectar() {
  const url = document.getElementById("url").value;

  ws = new WebSocket(url);

  ws.onopen = () => {
    document.getElementById("estado").innerText = "🟢 Conectado";
  };

  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);

    const chat = document.getElementById("chat");
    chat.innerHTML += `<p>${data.mensaje || data.contenido}</p>`;

    recibidos++;
    document.getElementById("rec").innerText = recibidos;
  };

  ws.onclose = () => {
    document.getElementById("estado").innerText = "🔴 Desconectado";
  };

  ws.onerror = () => {
    alert("Error de conexión con el servidor");
  };
}

function desconectar() {
  if (ws) {
    ws.close();
    ws = null;
  }
}

function enviar() {
  const msg = document.getElementById("mensaje").value;

  // 🔥 VALIDACIÓN IMPORTANTE
  if (!ws || ws.readyState !== WebSocket.OPEN) {
    alert("Primero debes conectarte al servidor");
    return;
  }

  if (msg.trim() === "") return;

  ws.send(JSON.stringify({ texto: msg }));

  enviados++;
  document.getElementById("env").innerText = enviados;

  document.getElementById("mensaje").value = ""; // limpiar input
}