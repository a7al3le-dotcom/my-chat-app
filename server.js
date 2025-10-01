import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// ✅ إعدادات مهمة للأمان والأداء
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ✅ خدم الملفات الثابتة من المجلد الحالي
app.use(express.static(__dirname, {
    setHeaders: (res, path) => {
        // ✅ إضافة headers للأمان والأداء
        if (path.endsWith('.css')) {
            res.setHeader('Content-Type', 'text/css');
        }
        if (path.endsWith('.js')) {
            res.setHeader('Content-Type', 'application/javascript');
        }
        
        // ✅ إعدادات CORS للسماح بجميع المصادر (لتطوير)
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    }
}));

// ✅ صفحة الرئيسية
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// ✅ صفحة الدردشة
app.get('/chat', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// ✅ صفحة تسجيل الدخول
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// ✅ API بسيط للتحقق من حالة الخادم
app.get('/api/health', (req, res) => {
    res.json({ 
        status: '✅ الخادم يعمل بشكل طبيعي',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// ✅ معالجة جميع المسارات الأخرى
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// ✅ معالجة الأخطاء
app.use((err, req, res, next) => {
    console.error('❌ خطأ في الخادم:', err);
    res.status(500).json({ 
        error: 'حدث خطأ داخلي في الخادم',
        message: err.message 
    });
});

// ✅ بدء الخادم
app.listen(PORT, '0.0.0.0', () => {
    console.log(`
    🚀 خادم تطبيق الدردشة يعمل!
    📍 الرابط المحلي: http://localhost:${PORT}
    🌐 الرابط الخارجي: https://my-chat-app-g7j0.onrender.com
    ⏰ وقت البدء: ${new Date().toLocaleString('ar-SA')}
    ✅ جاهز لاستقبال الطلبات...
    `);
});

// ✅ معالجة إيقاف الخادم بشكل أنيق
process.on('SIGINT', () => {
    console.log('🛑 إيقاف الخادم...');
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('🛑 إيقاف الخادم...');
    process.exit(0);
});