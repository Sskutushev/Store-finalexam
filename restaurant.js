document.addEventListener('DOMContentLoaded', function() {
    const restaurants = [
        {
            name: 'Макдоналдс — Газетный',
            cuisine: '₽₽ • Бургеры',
            image: 'img/photo.png',
            time: '25 - 35 мин'
        },
        {
            name: 'DimSum & Co — ЦДМ',
            cuisine: '₽ • Японская • Китайская • Азиатская',
            image: 'img/photo1.png',
            time: '40 - 50 мин'
        },
        {
            name: 'ДвижОК — Манежная',
            cuisine: '₽ • Американская • Европейская',
            image: 'img/photo2.png',
            time: '35 - 45 мин'
        },
        {
            name: 'НЯ — NHA',
            cuisine: '₽₽ • Вьетнамская',
            image: 'img/photo3.png',
            time: '30 - 40 мин'
        },
        {
            name: 'Точка Дзы — Цветной',
            cuisine: '₽₽ • Вьетнамская',
            image: 'img/photo4.png',
            time: '40 - 50 мин'
        },
        {
            name: 'Cinnabon',
            cuisine: '₽ • Выпечка • Десерты • Капкейки',
            image: 'img/photo5.png',
            time: '25 - 35 мин'
        },
        {
            name: 'PIZZELOVE',
            cuisine: '₽₽ • Пицца',
            image: 'img/photo6.png',
            time: '15 - 25 мин'
        },
        {
            name: 'Zю кафе — Тверская',
            cuisine: '₽₽ • Японская',
            image: 'img/photo7.png',
            time: '25 - 35 мин'
        },
        {
            name: 'Bar BQ Cafe — Манежная',
            cuisine: '₽₽₽ • Европейская',
            image: 'img/photo8.png',
            time: '30 - 40 мин'
        },
        {
            name: 'Трактир «Пушкин»',
            cuisine: '₽₽₽ • Европейская',
            image: 'img/photo9.png',
            time: '40 - 50 мин'
        }
    ];

    const urlParams = new URLSearchParams(window.location.search);
    const restaurantId = parseInt(urlParams.get('id'));

    if (!isNaN(restaurantId) && restaurantId >= 0 && restaurantId < restaurants.length) {
        const restaurant = restaurants[restaurantId];

        const heroSection = document.getElementById('hero-section');
        const titleEl = document.getElementById('restaurant-title');
        const cuisineEl = document.getElementById('restaurant-cuisine');
        const timeEl = document.getElementById('restaurant-time');

        if (heroSection) {
            heroSection.style.backgroundImage = `url('${restaurant.image}')`;
        }
        if (titleEl) {
            titleEl.textContent = restaurant.name;
        }
        if (cuisineEl) {
            cuisineEl.textContent = restaurant.cuisine;
        }
        if (timeEl) {
            timeEl.textContent = restaurant.time;
        }
    }
});