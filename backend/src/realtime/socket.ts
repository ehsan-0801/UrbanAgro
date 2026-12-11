import type { Server as HttpServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';

let io: SocketIOServer | null = null;

export const initSocket = (server: HttpServer) => {
  io = new SocketIOServer(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    },
  });

  io.on('connection', (socket) => {
    socket.on('plant:join', (rentalId: string) => {
      if (rentalId) {
        socket.join(`rental:${rentalId}`);
      }
    });

    socket.on('plant:leave', (rentalId: string) => {
      if (rentalId) {
        socket.leave(`rental:${rentalId}`);
      }
    });
  });

  return io;
};

export const emitPlantUpdate = (rentalId: string, event: string, payload: unknown) => {
  if (!io) {
    return;
  }

  io.to(`rental:${rentalId}`).emit(event, payload);
  io.emit('plant:update', payload);
};
