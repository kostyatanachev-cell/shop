// db.js - Конфигурация подключения к базе данных PostgreSQL
const { Pool } = require('pg');

let pool;

// Для Render используется DATABASE_URL из переменных окружения
if (process.env.DATABASE_URL) {
    // Продакшн на Render
    pool = new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: {
            rejectUnauthorized: false // ВАЖНО для Render PostgreSQL
        }
    });
} else {
    // Локальная разработка
    pool = new Pool({
        user: 'postgres',
        host: 'localhost',
        database: 'shop_db',
        password: '1234',
        port: 5432,
        max: 20,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 2000,
    });
}

// Функция для проверки подключения к БД
async function testConnection() {
    try {
        const res = await pool.query('SELECT NOW()');
        console.log('✅ База данных успешно подключена!');
        console.log('🕐 Время на сервере PostgreSQL:', res.rows[0].now);
        return true;
    } catch (err) {
        console.error('❌ Ошибка подключения к базе данных:');
        console.error('📌 Детали ошибки:', err.message);
        
        if (process.env.DATABASE_URL) {
            console.error('🔧 Проверьте переменную DATABASE_URL в настройках Render');
        } else {
            console.error('🔧 Возможные причины:');
            console.error('   - PostgreSQL не запущен');
            console.error('   - Неправильный пароль или имя пользователя');
            console.error('   - База данных shop_db не создана');
            console.error('   - Порт 5432 занят или заблокирован');
        }
        return false;
    }
}

// Проверяем подключение при запуске (с задержкой)
setTimeout(() => {
    testConnection();
}, 1000);

module.exports = pool;