const socketIO = require('socket.io');
const { authMiddleware } = require('./middleware');
const chatHandler = require('./handlers/chat');

function initSocket(server) {
  const io = socketIO(server, {
    cors: { origin: '*', methods: ['GET', 'POST'] }
  });

  // Attach middleware
  io.use(authMiddleware);

  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.user?.username}`);
    chatHandler(io, socket);

    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.user?.username}`);
    });
  });

  return io;
}

module.exports = initSocket;
