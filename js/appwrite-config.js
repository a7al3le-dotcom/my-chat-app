// js/appwrite-config.js
const appwriteConfig = {
    endpoint: 'https://your-app.railway.app',
    projectId: 'your-project-id',
    databaseId: 'chat-database',
    collections: {
        users: 'users',
        messages: 'messages',
        rooms: 'rooms'
    }
};

export default appwriteConfig;