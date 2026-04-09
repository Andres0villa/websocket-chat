const { WebSocketServer } = require('ws');
const http = require('http');

const PORT = 8080;

// Servidor HTTP
const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end("Servidor WebSocket activo");
});

// WebSocket
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  console.log("Cliente conectado");

  ws.send(JSON.stringify({
    tipo: "sistema",
    mensaje: "Conectado al servidor"
  }));

  ws.on('message', (msg) => {
    const mensaje = JSON.parse(msg);

    // Enviar a todos (broadcast)
    wss.clients.forEach(client => {
      if (client.readyState === 1) {
        client.send(JSON.stringify({
          tipo: "mensaje",
          contenido: mensaje.texto
        }));
      }
    });
  });

  ws.on('close', () => {
    console.log("Cliente desconectado");
  });
});

server.listen(PORT, () => {
  console.log("Servidor en puerto " + PORT);
});