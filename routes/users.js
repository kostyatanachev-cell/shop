const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const pool = require('../db');

// Регистрация
router.post('/register', async (req, res) => {
    console.log('📝 Получен запрос на регистрацию:', req.body);
    
    try {
        const { username, number, email, password, ChechPass } = req.body;
        
        // Проверка обязательных полей
        if (!username || !number || !email || !password || !ChechPass) {
            console.log('❌ Не все поля заполнены');
            return res.status(400).json({ error: 'Заполните все поля' });
        }

        // Проверка совпадения паролей
        if (password !== ChechPass) {
            console.log('❌ Пароли не совпадают');
            return res.status(400).json({ error: 'Пароли не совпадают' });
        }
        
        // Проверяем, существует ли пользователь
        const userExists = await pool.query(
            'SELECT * FROM users WHERE email = $1',
            [email]
        );
        
        if (userExists.rows.length > 0) {
            console.log('❌ Пользователь уже существует:', email);
            return res.status(400).json({ error: 'Пользователь уже существует' });
        }
        
        // Хешируем пароль
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Создаем пользователя
        const newUser = await pool.query(
            'INSERT INTO users (username, number, email, password) VALUES ($1, $2, $3, $4) RETURNING id, username, email, number',
            [username, number, email, hashedPassword]
        );
        
        console.log('✅ Пользователь создан:', newUser.rows[0].email);
        
        res.json({ 
            success: true, 
            user: newUser.rows[0],
            message: 'Регистрация успешна' 
        });
        
    } catch (err) {
        console.error('❌ Ошибка сервера при регистрации:', err);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

// Вход
router.post('/login', async (req, res) => {
    console.log('🔑 Получен запрос на вход:', req.body.email);
    
    try {
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({ error: 'Заполните все поля' });
        }
        
        // Ищем пользователя
        const user = await pool.query(
            'SELECT * FROM users WHERE email = $1',
            [email]
        );
        
        if (user.rows.length === 0) {
            console.log('❌ Пользователь не найден:', email);
            return res.status(400).json({ error: 'Неверный email или пароль' });
        }
        
        // Проверяем пароль
        const validPassword = await bcrypt.compare(password, user.rows[0].password);
        
        if (!validPassword) {
            console.log('❌ Неверный пароль для:', email);
            return res.status(400).json({ error: 'Неверный email или пароль' });
        }
        
        // Не отправляем пароль в ответе
        const { password: _, ...userWithoutPassword } = user.rows[0];
        
        console.log('✅ Вход выполнен:', email);
        
        res.json({ 
            success: true, 
            user: userWithoutPassword,
            message: 'Вход выполнен успешно' 
        });
        
    } catch (err) {
        console.error('❌ Ошибка сервера при входе:', err);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

module.exports = router;