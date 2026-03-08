// debug.js - проверка всех маршрутов
console.log('🔍 ПРОВЕРКА МАРШРУТОВ:\n');

try {
    const products = require('./routes/products');
    console.log('✅ products.js - тип:', typeof products, 'это router?', !!products.stack);
} catch (e) {
    console.error('❌ products.js - ОШИБКА:', e.message);
}

try {
    const users = require('./routes/users');
    console.log('✅ users.js - тип:', typeof users, 'это router?', !!users.stack);
} catch (e) {
    console.error('❌ users.js - ОШИБКА:', e.message);
}

try {
    const cart = require('./routes/cart');
    console.log('✅ cart.js - тип:', typeof cart, 'это router?', !!cart.stack);
} catch (e) {
    console.error('❌ cart.js - ОШИБКА:', e.message);
}