// public/js/scriptCatalog.js

async function loadProducts() {
    try {
        const response = await fetch('/api/products');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const products = await response.json();
        console.log('✅ Загружено товаров:', products.length);
        displayProducts(products);
    } catch (error) {
        console.error('❌ Ошибка загрузки:', error);
        showMessage('Не удалось загрузить товары', 'error');
    }
}

function displayProducts(products) {
    const catalog = document.querySelector('.catalog');
    if (!catalog) return;
    
    catalog.innerHTML = '';
    
    if (products.length === 0) {
        catalog.innerHTML = '<p class="no-products">Товары не найдены</p>';
        return;
    }
    
    products.forEach(product => {
        const card = createProductCard(product);
        catalog.appendChild(card);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    // Запасные картинки на случай ошибок
    const fallbackImages = {
        'Bauer': 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=300',
        'CCM': 'https://images.unsplash.com/photo-1589802829985-817e51171d92?w=300',
        'default': 'https://via.placeholder.com/300x200?text=Нет+фото'
    };
    
    // Выбираем заглушку в зависимости от бренда
    let fallbackUrl = fallbackImages.default;
    if (product.name.includes('Bauer')) {
        fallbackUrl = fallbackImages.Bauer;
    } else if (product.name.includes('CCM')) {
        fallbackUrl = fallbackImages.CCM;
    }
    
    // Формируем правильный URL для картинки
    let imageUrl = product.image_url;
    if (imageUrl && !imageUrl.startsWith('http') && !imageUrl.startsWith('/images')) {
        imageUrl = '/images/' + imageUrl;
    }
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${imageUrl || fallbackUrl}" 
                 alt="${escapeHtml(product.name)}"
                 onerror="this.src='${fallbackUrl}'; this.onerror=null;">
        </div>
        <div class="product-info">
            <h3 class="name">${escapeHtml(product.name)}</h3>
            <p class="price">${formatPrice(product.price)} ₽</p>
            <div class="product-actions">
                <button class="details-btn" onclick="toggleDetails(${product.id})">
                    <span>Подробнее</span>
                    <svg class="arrow" viewBox="0 0 24 24" width="18" height="18">
                        <path d="M7 10l5 5 5-5H7z" fill="currentColor"/>
                    </svg>
                </button>
                <button class="buy-btn" onclick="buyProduct(${product.id}, '${escapeHtml(product.name)}', ${product.price})">
                    <span>Купить</span>
                    <svg class="cart-icon" viewBox="0 0 24 24" width="18" height="18">
                        <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" fill="currentColor"/>
                    </svg>
                </button>
            </div>
        </div>
        <div id="details-${product.id}" class="product-details" style="display: none;">
            <p><strong>Категория:</strong> ${escapeHtml(product.category || 'Не указана')}</p>
            <p>${escapeHtml(product.description || 'Описание отсутствует')}</p>
        </div>
    `;
    
    return card;
}

// Функция покупки товара
function buyProduct(productId, productName, productPrice) {
    const user = localStorage.getItem('user');
    
    if (!user) {
        showMessage('Для покупки необходимо войти в систему', 'info');
        setTimeout(() => {
            location.href = '/html/login.html';
        }, 2000);
        return;
    }
    
    // Здесь можно добавить логику добавления в корзину
    // Пока просто покажем сообщение
    showMessage(`✅ Товар "${productName}" добавлен в корзину!`, 'success');
    
    // В будущем здесь будет вызов API для добавления в корзину
    // addToCart(productId);
}

// Защита от XSS
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatPrice(price) {
    return new Intl.NumberFormat('ru-RU').format(price);
}

function toggleDetails(productId) {
    const details = document.getElementById(`details-${productId}`);
    if (details) {
        const isHidden = details.style.display === 'none';
        details.style.display = isHidden ? 'block' : 'none';
        
        // Поворачиваем стрелку
        const btn = details.previousElementSibling.querySelector('.details-btn');
        if (btn) {
            btn.classList.toggle('active', isHidden);
        }
    }
}

async function find() {
    const searchTerm = document.getElementById('findProduct').value.toLowerCase().trim();
    
    if (!searchTerm) {
        loadProducts();
        return;
    }
    
    try {
        const response = await fetch('/api/products');
        const products = await response.json();
        
        const filtered = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm)
        );
        
        displayProducts(filtered);
        
        if (filtered.length === 0) {
            showMessage('Товары не найдены', 'info');
        }
    } catch (error) {
        console.error('Ошибка поиска:', error);
    }
}

function clickProfil() {
    window.location.href = '/profile';
}

function showMessage(text, type) {
    const message = document.getElementById('message');
    if (message) {
        message.textContent = text;
        message.className = `message ${type}`;
        message.style.display = 'block';
        
        setTimeout(() => {
            message.style.display = 'none';
        }, 3000);
    }
}

// Проверка авторизации при загрузке
function checkAuthStatus() {
    const user = localStorage.getItem('user');
    const logoutBtn = document.getElementById('logout-btn');
    if (user && logoutBtn) {
        logoutBtn.style.display = 'flex';
    }
}

// Выход
function logout() {
    localStorage.removeItem('user');
    showMessage('Вы вышли из системы', 'info');
    location.reload();
}

// Вызываем при загрузке
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    checkAuthStatus();
});