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

    const container = document.getElementById('restaurants-container');
    const showMoreBtn = document.getElementById('show-more-btn');

    if (container) {
        restaurants.forEach((restaurant, index) => {
            const card = `
                <div class="col-lg-4 col-md-6 col-xs-12 restaurant-card-wrapper">
                    <a href="restaurant.html?id=${index}" class="restaurant-card">
                        <img src="${restaurant.image}" alt="${restaurant.name}" class="card-image">
                        <h3 class="card-title">${restaurant.name}</h3>
                        <p class="card-cuisine">${restaurant.cuisine}</p>
                        <p class="card-time">${restaurant.time}</p>
                    </a>
                </div>
            `;
            container.innerHTML += card;
        });
    }

    if (showMoreBtn) {
        showMoreBtn.addEventListener('click', () => {
            const container = document.getElementById('restaurants-container');
            container.classList.add('show-all');
            showMoreBtn.style.display = 'none';
        });
    }

    const scrollToTopBtn = document.querySelector('.scroll-to-top');

    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.style.display = 'flex';
            } else {
                scrollToTopBtn.style.display = 'none';
            }
        });

        scrollToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});