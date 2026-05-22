const socketIo = require('socket.io');

const initSocket = (server) => {
  const io = socketIo(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  io.on('connection', (socket) => {
    console.log(`New client connected: ${socket.id}`);

    // Join a specific room based on Order ID or Booking ID
    socket.on('join_tracking_room', (roomId) => {
      socket.join(roomId);
      console.log(`Socket ${socket.id} joined room ${roomId}`);
    });

    // Delivery/Worker emits their location to the room
    socket.on('update_location', (data) => {
      // data = { roomId, lat, lng }
      io.to(data.roomId).emit('location_updated', {
        lat: data.lat,
        lng: data.lng,
        timestamp: new Date()
      });
    });

    socket.on('disconnect', () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });
};

module.exports = initSocket;
