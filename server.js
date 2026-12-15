const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;
const utilizadores = {};

app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', (socket) => {
  socket.on('entrar', (nome) => {
    nome = String(nome || '').trim();
    if (!nome) return socket.emit('erro', 'O nome é obrigatório.');
    utilizadores[socket.id] = nome;
    socket.emit('entrou', nome);
    io.emit('utilizadores', Object.values(utilizadores));
    socket.broadcast.emit('notificacao', `${nome} entrou no chat.`);
  });

  socket.on('mensagem', (texto) => {
    texto = String(texto || '').trim();
    if (!utilizadores[socket.id] || !texto) return;
    io.emit('mensagem', {
      id: socket.id,
      autor: utilizadores[socket.id],
      texto,
      hora: new Date().toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })
    });
  });

  socket.on('disconnect', () => {
    const nome = utilizadores[socket.id];
    if (!nome) return;
    delete utilizadores[socket.id];
    io.emit('utilizadores', Object.values(utilizadores));
    socket.broadcast.emit('notificacao', `${nome} saiu do chat.`);
  });
});

server.listen(PORT, () => console.log(`Servidor a correr em http://localhost:${PORT}`));
