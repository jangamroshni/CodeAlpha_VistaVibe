const galleryItems = document.querySelectorAll('.gallery-item');
        const lightbox = document.querySelector('.lightbox');
        const lightboxImg = lightbox.querySelector('img');
        const prevBtn = lightbox.querySelector('.prev-btn');
        const nextBtn = lightbox.querySelector('.next-btn');
        const closeBtn = lightbox.querySelector('.close-btn');
        const filterButtonsContainer = document.getElementById('filter-buttons');
        const searchInput = document.getElementById('search-input');
        const searchBtn = document.getElementById('search-btn');
        const homeBtn = document.getElementById('home-btn');
        const settingsBtn = document.getElementById('settings-btn');
        const aboutUsBtn = document.getElementById('about-us-btn');
        const galleryContainer = document.querySelector('.gallery-container');
        const settingsPage = document.querySelector('.settings-page');
        const aboutPage = document.querySelector('.about-page');
        let currentIndex = 0;
        let filteredItems = Array.from(galleryItems);
        let lightboxItems = [];

        // Navigation handlers
        homeBtn.addEventListener('click', () => {
            galleryContainer.classList.add('active');
            settingsPage.classList.remove('active');
            aboutPage.classList.remove('active');
            filterGallery('all');
        });

        settingsBtn.addEventListener('click', () => {
            galleryContainer.classList.remove('active');
            settingsPage.classList.add('active');
            aboutPage.classList.remove('active');
        });

        aboutUsBtn.addEventListener('click', () => {
            galleryContainer.classList.remove('active');
            settingsPage.classList.remove('active');
            aboutPage.classList.add('active');
        });

        galleryItems.forEach((item) => {
            item.addEventListener('click', () => {
                const category = item.getAttribute('data-category');
                lightboxItems = Array.from(galleryItems).filter(i => i.getAttribute('data-category') === category);
                currentIndex = lightboxItems.indexOf(item);
                showLightbox();
            });
        });

        closeBtn.addEventListener('click', () => {
            lightbox.classList.remove('active');
        });

        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + lightboxItems.length) % lightboxItems.length;
            updateLightbox();
        });

        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % lightboxItems.length;
            updateLightbox();
        });

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
            }
        });

        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                const category = button.getAttribute('data-category');
                filterGallery(category);
            });
        });

        searchBtn.addEventListener('click', () => {
            updateFiltersBasedOnSearch();
        });

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                updateFiltersBasedOnSearch();
            }
        });

        function showLightbox() {
            updateLightbox();
            lightbox.classList.add('active');
        }

        function updateLightbox() {
            const item = lightboxItems[currentIndex];
            lightboxImg.src = item.querySelector('img').src;
            lightboxImg.alt = item.querySelector('img').alt;
        }

        function filterGallery(category) {
            filteredItems = Array.from(galleryItems).filter(item => {
                const itemCategory = item.getAttribute('data-category');
                return category === 'all' || itemCategory === category;
            });
            applyFilters();
        }

        function updateFiltersBasedOnSearch() {
            const searchTerm = searchInput.value.toLowerCase().trim();
            filteredItems = Array.from(galleryItems).filter(item => {
                const caption = item.querySelector('.caption').textContent.toLowerCase();
                const category = item.getAttribute('data-category').toLowerCase();
                return caption.includes(searchTerm) || category.includes(searchTerm);
            });

            const categories = ['all', 'nature', 'city', 'art'];
            let dominantCategory = 'all';
            let maxCount = 0;

            categories.forEach(cat => {
                const count = filteredItems.filter(item => item.getAttribute('data-category').toLowerCase() === cat).length;
                if (count > maxCount && cat !== 'all') {
                    maxCount = count;
                    dominantCategory = cat;
                }
            });

            filterButtonsContainer.innerHTML = '';
            const newButtons = ['all', dominantCategory, ...categories.filter(c => c !== 'all' && c !== dominantCategory)].map(cat => `
                <li><button class="filter-btn ${cat === dominantCategory ? 'active' : ''}" data-category="${cat}">${cat.charAt(0).toUpperCase() + cat.slice(1)}</button></li>
            `).join('');
            filterButtonsContainer.innerHTML = newButtons;

            const newFilterButtons = document.querySelectorAll('.filter-btn');
            newFilterButtons.forEach(button => {
                button.addEventListener('click', () => {
                    newFilterButtons.forEach(btn => btn.classList.remove('active'));
                    button.classList.add('active');
                    const category = button.getAttribute('data-category');
                    filterGallery(category);
                });
            });

            applyFilters();
        }

        function applyFilters() {
            galleryItems.forEach(item => {
                item.style.display = filteredItems.includes(item) ? 'block' : 'none';
            });
            currentIndex = 0;
            if (lightbox.classList.contains('active') && lightboxItems.length > 0) {
                updateLightbox();
            }
        }