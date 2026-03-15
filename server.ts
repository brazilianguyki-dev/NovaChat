import express from 'express';
import { createServer as createViteServer } from 'vite';
import { createServer } from 'http';
import { Server } from 'socket.io';
import path from 'path';

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: '*',
    },
  });

  const PORT = 3000;

  // Store active users and matches
  const users = new Map();
  const waitingUsers = new Set();
  const activeChats = new Map();

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);
    
    // Initialize user
    users.set(socket.id, {
      id: socket.id,
      status: 'online',
      profile: null
    });

    socket.on('update_profile', (profile) => {
      const user = users.get(socket.id);
      if (user) {
        user.profile = profile;
        users.set(socket.id, user);
      }
    });

    socket.on('start_matchmaking', ({ preference }) => {
      console.log('User started matchmaking:', socket.id, 'Pref:', preference);
      const user = users.get(socket.id);
      if (!user) return;

      user.status = 'searching';
      user.preference = preference || 'any';
      
      // Try to find a match
      let matchedUserId = null;
      for (const waitingId of waitingUsers) {
        if (waitingId !== socket.id) {
          const waitingUser = users.get(waitingId);
          if (!waitingUser) continue;

          const wPref = waitingUser.preference || 'any';
          const wGender = waitingUser.profile?.gender || 'other';
          const myPref = user.preference;
          const myGender = user.profile?.gender || 'other';

          const iMatchThem = wPref === 'any' || wPref === myGender;
          const theyMatchMe = myPref === 'any' || myPref === wGender;

          if (iMatchThem && theyMatchMe) {
            matchedUserId = waitingId;
            break;
          }
        }
      }

      if (matchedUserId) {
        // Match found!
        waitingUsers.delete(matchedUserId);
        
        const roomId = `chat_${socket.id}_${matchedUserId}`;
        activeChats.set(socket.id, roomId);
        activeChats.set(matchedUserId, roomId);

        socket.join(roomId);
        io.sockets.sockets.get(matchedUserId)?.join(roomId);

        const matchedUser = users.get(matchedUserId);

        // Notify both users
        socket.emit('match_found', { roomId, partner: matchedUser?.profile || { username: 'Stranger', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' } });
        io.to(matchedUserId).emit('match_found', { roomId, partner: user.profile || { username: 'Stranger', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' } });

        user.status = 'chatting';
        if (matchedUser) matchedUser.status = 'chatting';
      } else {
        // No match found, add to waiting list
        waitingUsers.add(socket.id);
      }
    });

    socket.on('cancel_matchmaking', () => {
      waitingUsers.delete(socket.id);
      const user = users.get(socket.id);
      if (user && user.status === 'searching') user.status = 'online';
    });

    socket.on('send_message', (data) => {
      const roomId = activeChats.get(socket.id);
      if (roomId) {
        socket.to(roomId).emit('receive_message', {
          id: Date.now().toString(),
          senderId: socket.id,
          text: data.text,
          timestamp: new Date().toISOString()
        });
      }
    });

    socket.on('typing', (isTyping) => {
      const roomId = activeChats.get(socket.id);
      if (roomId) {
        socket.to(roomId).emit('partner_typing', isTyping);
      }
    });

    socket.on('end_chat', () => {
      const roomId = activeChats.get(socket.id);
      if (roomId) {
        socket.to(roomId).emit('chat_ended');
        
        // Find partner and remove them from activeChats too
        for (const [userId, chatRoomId] of activeChats.entries()) {
          if (chatRoomId === roomId) {
            const u = users.get(userId);
            if (u) u.status = 'online';
            activeChats.delete(userId);
            io.sockets.sockets.get(userId)?.leave(roomId);
          }
        }
      }
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
      waitingUsers.delete(socket.id);
      
      const roomId = activeChats.get(socket.id);
      if (roomId) {
        socket.to(roomId).emit('chat_ended');
        
        // Find partner and remove them from activeChats too
        for (const [userId, chatRoomId] of activeChats.entries()) {
          if (chatRoomId === roomId) {
            const u = users.get(userId);
            if (u) u.status = 'online';
            activeChats.delete(userId);
            io.sockets.sockets.get(userId)?.leave(roomId);
          }
        }
      }
      
      users.delete(socket.id);
    });
  });

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
