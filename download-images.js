// download-images.js
const https = require('https');
const fs = require('fs');
const path = require('path');

const images = [
    { name: 'bauer-vapor-3x.jpg', url: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800' },
    { name: 'bauer-supreme-m5.jpg', url: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800' },
    { name: 'bauer-hyperlite.jpg', url: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800' },
    { name: 'ccm-ft6-pro.jpg', url: 'https://images.unsplash.com/photo-1589802829985-817e51171d92?w=800' },
    { name: 'ccm-asv-pro.jpg', url: 'https://images.unsplash.com/photo-1589802829985-817e51171d92?w=800' },
    { name: 'ccm-90k.jpg', url: 'https://images.unsplash.com/photo-1589802829985-817e51171d92?w=800' },
];

// Создаем папку images если её нет
const imagesDir = path.join(__dirname, 'public', 'images');
if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir, { recursive: true });
}

// Скачиваем каждое изображение
images.forEach(img => {
    const filePath = path.join(imagesDir, img.name);
    const file = fs.createWriteStream(filePath);
    
    https.get(img.url, response => {
        response.pipe(file);
        file.on('finish', () => {
            file.close();
            console.log(`✅ Скачано: ${img.name}`);
        });
    }).on('error', err => {
        fs.unlink(filePath, () => {});
        console.error(`❌ Ошибка скачивания ${img.name}:`, err.message);
    });
});

console.log('🔄 Начинаю скачивание изображений...');