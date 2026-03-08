const express = require('express');
const router = express.Router();

// Временные тестовые данные
let cart = [
    { id: 1, user_id: 1, product_id: 1, quantity: 2 }
];

router.get('/', (req, res) => {
    res.json(cart);
});

module.exports = router;