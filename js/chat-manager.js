// js/chat-manager.js
import { Client, Databases, Query } from 'appwrite';
import appwriteConfig from './appwrite-config.js';

const client = new Client()
    .setEndpoint(appwriteConfig.endpoint)
    .setProject(appwriteConfig.projectId);

const databases = new Databases(client);

export class ChatManager {
    // إرسال رسالة
    static async sendMessage(roomId, userId, message, type = 'text') {
        try {
            const messageData = {
                roomId,
                userId,
                message,
                type,
                timestamp: new Date().toISOString(),
                status: 'delivered'
            };

            const result = await databases.createDocument(
                appwriteConfig.databaseId,
                appwriteConfig.collections.messages,
                'unique()',
                messageData
            );

            return { success: true, message: result };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // جلب الرسائل
    static async getMessages(roomId, limit = 50) {
        try {
            const messages = await databases.listDocuments(
                appwriteConfig.databaseId,
                appwriteConfig.collections.messages,
                [
                    Query.equal('roomId', roomId),
                    Query.orderDesc('timestamp'),
                    Query.limit(limit)
                ]
            );

            return { success: true, messages: messages.documents.reverse() };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // حذف رسالة
    static async deleteMessage(messageId) {
        try {
            await databases.deleteDocument(
                appwriteConfig.databaseId,
                appwriteConfig.collections.messages,
                messageId
            );
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }
}