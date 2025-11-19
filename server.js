const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);

// Configuração do Socket.IO (permite a comunicação em tempo real)
const io = socketIo(server, {
  cors: {
    // Permite conexões de qualquer origem (seu GitHub Pages)
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Lógica de comunicação do jogo
io.on('connection', (socket) => {
  console.log('Novo jogador conectado:', socket.id);

  // 1. Receber dados de um jogador (ex: posição)
  socket.on('playerMove', (data) => {
    // 2. Transmitir esses dados para todos os outros jogadores
    socket.broadcast.emit('playerUpdate', {
      id: socket.id,
      position: data.position
    });
  });

  // Lidar com a desconexão do jogador
  socket.on('disconnect', () => {
    console.log('Jogador desconectado:', socket.id);
    io.emit('playerDisconnect', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});