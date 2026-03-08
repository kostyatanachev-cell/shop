// server.js
const express = require('express');
const path = require('path');
const pool = require('./db');
const os = require('os'); // Добавь эту строку

// Подключаем маршруты
const productRoutes = require('./routes/products');
const userRoutes = require('./routes/users');

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Раздача статических файлов
app.use(express.static(path.join(__dirname, 'public')));

// Логирование запросов
app.use((req, res, next) => {
    console.log(`📨 ${req.method} ${req.url}`);
    next();
});

// Подключаем маршруты API
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);

// Главная страница - каталог
app.get('/catalog', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'html', 'catalog.html'));
});

app.get('/profile', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'html', 'profile.html'));
});

// Функция для получения локального IP
function getLocalIP() {
    const nets = os.networkInterfaces();
    for (const name of Object.keys(nets)) {
        for (const net of nets[name]) {
            // Пропускаем не IPv4 и внутренние адреса
            if (net.family === 'IPv4' && !net.internal) {
                return net.address;
            }
        }ф// server.js
const express = require('express');
const path = require('path');
const pool = require('./db'); // подключение к БД
const os = require('os');

// Подключаем маршруты
const productRoutes = require('./routes/products');
const userRoutes = require('./routes/users');
// const cartRoutes = require('./routes/cart');

const app = express();

// ВАЖНО: Render сам задаст порт через переменную окружения
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Раздача статических файлов
app.use(express.static(path.join(__dirname, 'public')));

// Логирование запросов
app.use((req, res, next) => {
    console.log(`📨 ${req.method} ${req.url}`);
    next();
});

// Подключаем маршруты API
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);

// Главная страница - каталог
app.get('/catalog', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'html', 'catalog.html'));
});

// Профиль
app.get('/profile', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'html', 'profile.html'));
});

// Корневой маршрут - перенаправляем на каталог
app.get('/', (req, res) => {
    res.redirect('/catalog');
});

// Тестовый маршрут для проверки работы сервера
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        time: new Date().toISOString(),
        message: 'Сервер работает!'
    });
});

// Функция для получения локального IP (не обязательна для Render)
function getLocalIP() {
    try {
        const nets = os.networkInterfaces();
        for (const name of Object.keys(nets)) {
            for (const net of nets[name]) {
                if (net.family === 'IPv4' && !net.internal) {
                    return net.address;
                }
            }
        }
    } catch (error) {
        console.log('⚠️ Не удалось получить локальный IP');
    }
    return 'localhost';
}

// Запуск сервера - ВАЖНО: '0.0.0.0' для Render
app.listen(PORT, '0.0.0.0', () => {
    const localIP = getLocalIP();
    console.log(`=================================`);
    console.log(`🚀 Сервер успешно запущен!`);
    console.log(`=================================`);
    console.log(`📍 Порт: ${PORT}`);
    console.log(`📍 Локально: http://localhost:${PORT}`);
    console.log(`📍 Каталог: http://localhost:${PORT}/catalog`);
    
    // Для локальной сети (если запущено не на Render)
    if (process.env.NODE_ENV !== 'production') {
        console.log(`📍 В локальной сети: http://${localIP}:${PORT}/catalog`);
    }
    
    console.log(`=================================`);
    console.log(`📂 Статические файлы из папки: ${path.join(__dirname, 'public')}`);
    
    // Проверка подключения к БД
    console.log(`📊 Статус БД: Проверяется...`);
});
    }
    return 'localhost';
}

// Запуск сервера - ВАЖНО: '0.0.0.0' позволяет подключаться с других устройств
app.listen(PORT, '0.0.0.0', () => {
    const localIP = getLocalIP();
    console.log(`🚀 Сервер запущен:`);
    console.log(`   📍 Локально: http://localhost:${PORT}`);
    console.log(`   📍 Локально: http://localhost:${PORT}/catalog`);
    console.log(`   🌐 В сети: http://${localIP}:${PORT}`);
    console.log(`   🌐 В сети: http://${localIP}:${PORT}/catalog`);
    console.log(`📂 Статические файлы из папки: ${path.join(__dirname, 'public')}`);
});