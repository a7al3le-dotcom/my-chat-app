// js/auth.js
import { Client, Account } from 'appwrite';
import appwriteConfig from './appwrite-config.js';

const client = new Client()
    .setEndpoint(appwriteConfig.endpoint)
    .setProject(appwriteConfig.projectId);

const account = new Account(client);

export class AuthManager {
    // تسجيل الدخول
    static async login(email, password) {
        try {
            const session = await account.createEmailSession(email, password);
            return { success: true, user: session };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // تسجيل مستخدم جديد
    static async register(email, password, name) {
        try {
            const user = await account.create('unique()', email, password, name);
            return { success: true, user };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // التحقق من حالة المستخدم
    static async getCurrentUser() {
        try {
            return await account.get();
        } catch (error) {
            return null;
        }
    }

    // تسجيل الخروج
    static async logout() {
        try {
            await account.deleteSession('current');
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }
}