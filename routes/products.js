// routes/products.js
const express = require('express');
const router = express.Router();
const pool = require('../db'); // Подключаем БД

// GET /api/products - получить ВСЕ товары из БД
router.get('/', async (req, res) => {
    try {
        // Запрос к БД: выбираем все товары
        const result = await pool.query('SELECT * FROM products ORDER BY id');
        
        // Отправляем товары клиенту
        res.json(result.rows);
    } catch (err) {
        console.error('Ошибка при получении товаров:', err);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

// GET /api/products/:id - получить ОДИН товар по ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // Запрос с параметром ($1 защита от SQL-инъекций)
        const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Товар не найден' });
        }
        
        res.json(result.rows[0]);
    } catch (err) {
        console.error('Ошибка при получении товара:', err);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

// GET /api/products/category/:cat - товары по категории
router.get('/category/:cat', async (req, res) => {
    try {
        const { cat } = req.params;
        const result = await pool.query('SELECT * FROM products WHERE category = $1', [cat]);
        res.json(result.rows);
    } catch (err) {
        console.error('Ошибка при получении категории:', err);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

module.exports = router;