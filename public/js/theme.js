// publick/js/theme.js

// Класс для управления темой
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('theme-toggle');
        this.init();
    }
    
    init() {
        // Проверяем сохраненную тему в localStorage
        const savedTheme = localStorage.getItem('theme') || 'light';
        this.setTheme(savedTheme);
        
        // Добавляем обработчик на кнопку
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }
    
    toggleTheme() {
        const currentTheme = document.body.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }
    
    setTheme(theme) {
        // Устанавливаем атрибут data-theme на body
        document.body.setAttribute('data-theme', theme);
        
        // Сохраняем в localStorage
        localStorage.setItem('theme', theme);
        
        // Обновляем текст и иконку кнопки
        this.updateToggleButton(theme);
    }
    
    updateToggleButton(theme) {
        if (!this.themeToggle) return;
        
        const icon = this.themeToggle.querySelector('.theme-icon');
        const text = this.themeToggle.querySelector('.theme-text');
        
        if (theme === 'dark') {
            icon.textContent = '☀️';
            text.textContent = 'Светлая тема';
        } else {
            icon.textContent = '🌙';
            text.textContent = 'Темная тема';
        }
    }
}

// Инициализируем менеджер тем после загрузки страницы
document.addEventListener('DOMContentLoaded', () => {
    new ThemeManager();
});