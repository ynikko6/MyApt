import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  addDoc, 
  serverTimestamp,
  where,
  getDocs,
  doc,
  updateDoc,
  deleteDoc
} from 'firebase/firestore';
import { db } from './config';

// Message service for admin-tenant communication
export const messageService = {
  // Send a new message
  async sendMessage(senderId, receiverId, content, senderName, senderRole, receiverName, receiverRole) {
    try {
      const conversationId = [senderId, receiverId].sort().join('_');
      
      const messageData = {
        conversationId,
        senderId,
        senderName,
        senderRole,
        receiverId,
        receiverName,
        receiverRole,
        content: content.trim(),
        timestamp: serverTimestamp(),
        read: false
      };

      const docRef = await addDoc(collection(db, 'messages'), messageData);
      return { id: docRef.id, ...messageData };
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  },

  // Get real-time messages for a conversation
  subscribeToMessages(conversationId, callback) {
    const messagesQuery = query(
      collection(db, 'messages'),
      where('conversationId', '==', conversationId),
      orderBy('timestamp', 'asc')
    );

    return onSnapshot(messagesQuery, (snapshot) => {
      const messages = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(messages);
    });
  },

  // Get all conversations for a user
  async getUserConversations(userId, userRole) {
    try {
      let conversationsQuery;
      if (userRole === 'admin') {
        // Get conversations where admin is sender or receiver
        conversationsQuery = query(
          collection(db, 'messages'),
          where('senderId', '==', userId)
        );
      } else {
        // Get conversations where tenant is sender or receiver
        conversationsQuery = query(
          collection(db, 'messages'),
          where('receiverId', '==', userId)
        );
      }

      const querySnapshot = await getDocs(conversationsQuery);
      const conversations = new Map();

      querySnapshot.docs.forEach(doc => {
        const message = doc.data();
        const conversationId = message.conversationId;
        
        if (!conversations.has(conversationId)) {
          conversations.set(conversationId, {
            id: conversationId,
            lastMessage: message,
            participants: [message.senderId, message.receiverId],
            unreadCount: 0
          });
        }
      });

      return Array.from(conversations.values());
    } catch (error) {
      console.error('Error getting conversations:', error);
      throw error;
    }
  },

  // Mark messages as read
  async markMessagesAsRead(conversationId, userId) {
    try {
      const messagesQuery = query(
        collection(db, 'messages'),
        where('conversationId', '==', conversationId),
        where('receiverId', '==', userId),
        where('read', '==', false)
      );

      const querySnapshot = await getDocs(messagesQuery);
      const updatePromises = querySnapshot.docs.map(doc => 
        updateDoc(doc.ref, { read: true })
      );

      await Promise.all(updatePromises);
    } catch (error) {
      console.error('Error marking messages as read:', error);
      throw error;
    }
  },

  // Delete a message (only sender can delete)
  async deleteMessage(messageId, senderId) {
    try {
      const messageRef = doc(db, 'messages', messageId);
      const messageDoc = await getDocs(messageRef);
      
      if (messageDoc.exists() && messageDoc.data().senderId === senderId) {
        await deleteDoc(messageRef);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error deleting message:', error);
      throw error;
    }
  },

  // Get users for messaging (admins see tenants, tenants see admins)
  async getMessagingUsers(currentUserId, currentUserRole) {
    try {
      let usersQuery;
      if (currentUserRole === 'admin') {
        // Admin sees all tenants
        usersQuery = query(
          collection(db, 'users'), 
          where('role', '==', 'tenant')
        );
      } else {
        // Tenant sees all admins
        usersQuery = query(
          collection(db, 'users'), 
          where('role', '==', 'admin')
        );
      }

      const querySnapshot = await getDocs(usersQuery);
      const users = querySnapshot.docs
        .map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
        .filter(user => user.id !== currentUserId); // Exclude current user

      return users;
    } catch (error) {
      console.error('Error getting messaging users:', error);
      throw error;
    }
  },

  // Get unread message count for a user
  async getUnreadCount(userId) {
    try {
      const unreadQuery = query(
        collection(db, 'messages'),
        where('receiverId', '==', userId),
        where('read', '==', false)
      );

      const querySnapshot = await getDocs(unreadQuery);
      return querySnapshot.size;
    } catch (error) {
      console.error('Error getting unread count:', error);
      return 0;
    }
  }
};

export default messageService; 