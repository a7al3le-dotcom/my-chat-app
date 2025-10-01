// js/app.js
import { AuthManager } from './auth.js';
import { ChatManager } from './chat-manager.js';

class ChatApplication {
    constructor() {
        this.currentUser = null;
        this.currentRoom = 'general';
        this.init();
    }

    async init() {
        // التحقق من حالة المستخدم
        this.currentUser = await AuthManager.getCurrentUser();
        
        if (this.currentUser) {
            this.showChatInterface();
        } else {
            this.showLoginInterface();
        }

        this.setupEventListeners();
    }

    showLoginInterface() {
        document.getElementById('app').innerHTML = `
            <div class="login-container">
                <h1>مرحباً بك في الدردشة</h1>
                <form id="loginForm">
                    <input type="email" id="email" placeholder="البريد الإلكتروني" required>
                    <input type="password" id="password" placeholder="كلمة المرور" required>
                    <button type="submit">تسجيل الدخول</button>
                </form>
                <button id="showRegister">إنشاء حساب جديد</button>
            </div>
        `;
    }

    showChatInterface() {
        document.getElementById('app').innerHTML = `
            <div class="chat-container">
                <div class="chat-header">
                    <h2>غرفة الدردشة العامة</h2>
                    <button id="logoutBtn">تسجيل الخروج</button>
                </div>
                <div class="messages-container" id="messagesContainer">
                    <!-- الرسائل تظهر هنا -->
                </div>
                <div class="message-input">
                    <input type="text" id="messageInput" placeholder="اكتب رسالتك...">
                    <button id="sendMessageBtn">إرسال</button>
                </div>
            </div>
        `;

        this.loadMessages();
        this.startRealtimeUpdates();
    }

    async loadMessages() {
        const result = await ChatManager.getMessages(this.currentRoom);
        if (result.success) {
            this.displayMessages(result.messages);
        }
    }

    displayMessages(messages) {
        const container = document.getElementById('messagesContainer');
        container.innerHTML = messages.map(msg => `
            <div class="message ${msg.userId === this.currentUser.$id ? 'own-message' : 'other-message'}">
                <div class="message-sender">${msg.userId}</div>
                <div class="message-content">${msg.message}</div>
                <div class="message-time">${new Date(msg.timestamp).toLocaleTimeString()}</div>
            </div>
        `).join('');

        container.scrollTop = container.scrollHeight;
    }

    setupEventListeners() {
        // نضيف المستمعين للأحداث
        document.addEventListener('click', (e) => {
            if (e.target.id === 'sendMessageBtn') {
                this.sendMessage();
            }
            if (e.target.id === 'logoutBtn') {
                this.logout();
            }
        });

        document.addEventListener('keypress', (e) => {
            if (e.target.id === 'messageInput' && e.key === 'Enter') {
                this.sendMessage();
            }
        });
    }

    async sendMessage() {
        const input = document.getElementById('messageInput');
        const message = input.value.trim();

        if (message) {
            const result = await ChatManager.sendMessage(
                this.currentRoom,
                this.currentUser.$id,
                message
            );

            if (result.success) {
                input.value = '';
            }
        }
    }

    async logout() {
        await AuthManager.logout();
        this.currentUser = null;
        this.showLoginInterface();
    }

    startRealtimeUpdates() {
        // سنضيف التحديثات الفورية لاحقاً
        setInterval(() => {
            this.loadMessages();
        }, 2000);
    }
}

// تشغيل التطبيق
new ChatApplication();