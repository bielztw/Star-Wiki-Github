// Controle do Carrossel
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const totalSlides = slides.length;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
    updateIndicators(index);
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
}

// Criar indicadores
function createIndicators() {
    const indicatorsContainer = document.getElementById('indicators');
    for (let i = 0; i < totalSlides; i++) {
        const indicator = document.createElement('div');
        indicator.classList.add('indicator');
        if (i === 0) indicator.classList.add('active');
        indicator.addEventListener('click', () => {
            currentSlide = i;
            showSlide(currentSlide);
        });
        indicatorsContainer.appendChild(indicator);
    }
}

function updateIndicators(index) {
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((ind, i) => {
        if (i === index) {
            ind.classList.add('active');
        } else {
            ind.classList.remove('active');
        }
    });
}

// Event Listeners para o carrossel
document.getElementById('nextBtn')?.addEventListener('click', nextSlide);
document.getElementById('prevBtn')?.addEventListener('click', prevSlide);

// Auto-play do carrossel
let autoPlayInterval = setInterval(nextSlide, 5000);

// Pausar auto-play quando hover
document.querySelector('.carousel-container')?.addEventListener('mouseenter', () => {
    clearInterval(autoPlayInterval);
});

document.querySelector('.carousel-container')?.addEventListener('mouseleave', () => {
    autoPlayInterval = setInterval(nextSlide, 5000);
});

// Inicializar indicadores
if (document.getElementById('indicators')) {
    createIndicators();
}

// Renderizar Cards
function renderCards(category, containerId, limit = 9) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const items = getData(category).slice(0, limit);
    
    items.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="card-content">
                <h4>${item.name}</h4>
                <p>${item.type}</p>
            </div>
        `;
        card.addEventListener('click', () => {
            window.location.href = `detail.html?category=${category}&id=${item.id}`;
        });
        container.appendChild(card);
    });
}

// Renderizar todas as categorias na página inicial
if (document.getElementById('sabresCards')) {
    renderCards('sabres', 'sabresCards');
    renderCards('personagens', 'personagensCards');
    renderCards('filmes', 'filmesCards');
    renderCards('naves', 'navesCards');
    renderCards('planetas', 'planetasCards');
}

// Sistema de Busca
document.getElementById('searchBtn')?.addEventListener('click', performSearch);
document.getElementById('searchInput')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

function performSearch() {
    const query = document.getElementById('searchInput').value.trim();
    if (query) {
        window.location.href = `search.html?q=${encodeURIComponent(query)}`;
    }
}

// Renderizar resultados de busca
function renderSearchResults() {
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q');
    const resultsContainer = document.getElementById('searchResults');
    const searchQueryElement = document.getElementById('searchQuery');
    
    if (!query || !resultsContainer) return;
    
    searchQueryElement.textContent = query;
    document.getElementById('searchInput').value = query;
    
    const results = searchData(query);
    
    if (results.length === 0) {
        resultsContainer.innerHTML = `
            <div style="text-align: center; padding: 4rem; color: #999;">
                <h3>Nenhum resultado encontrado para "${query}"</h3>
                <p>Tente buscar por outro termo</p>
            </div>
        `;
        return;
    }
    
    results.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="card-content">
                <h4>${item.name}</h4>
                <p>${item.type}</p>
                <p style="color: #ffee10; font-size: 0.8rem; margin-top: 0.5rem;">${item.category.toUpperCase()}</p>
            </div>
        `;
        card.addEventListener('click', () => {
            window.location.href = `detail.html?category=${item.category}&id=${item.id}`;
        });
        resultsContainer.appendChild(card);
    });
}

// Renderizar página de detalhes
function renderDetailPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const id = urlParams.get('id');
    
    if (!category || !id) return;
    
    const item = getData(category, id);
    if (!item) return;
    
    document.title = `${item.name} - Star Wars Wiki`;
    
    const detailContainer = document.querySelector('.detail-page');
    if (!detailContainer) return;
    
    let statsHTML = '';
    
    // Stats específicos por categoria
    switch(category) {
        case 'sabres':
            statsHTML = `
                <div class="stat-item">
                    <span class="stat-label">Proprietário:</span>
                    <span class="stat-value">${item.owner}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Cor:</span>
                    <span class="stat-value">${item.color}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Cristal:</span>
                    <span class="stat-value">${item.crystal}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Origem:</span>
                    <span class="stat-value">${item.origin}</span>
                </div>
            `;
            break;
        case 'personagens':
            statsHTML = `
                <div class="stat-item">
                    <span class="stat-label">Espécie:</span>
                    <span class="stat-value">${item.species}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Planeta Natal:</span>
                    <span class="stat-value">${item.homeworld}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Afiliação:</span>
                    <span class="stat-value">${item.affiliation}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Arma:</span>
                    <span class="stat-value">${item.weapon}</span>
                </div>
            `;
            break;
        case 'filmes':
            statsHTML = `
                <div class="stat-item">
                    <span class="stat-label">Diretor:</span>
                    <span class="stat-value">${item.director}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Ano:</span>
                    <span class="stat-value">${item.year}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Duração:</span>
                    <span class="stat-value">${item.duration}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Avaliação:</span>
                    <span class="stat-value">${item.rating}</span>
                </div>
            `;
            break;
        case 'naves':
            statsHTML = `
                <div class="stat-item">
                    <span class="stat-label">Classe:</span>
                    <span class="stat-value">${item.class}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Comprimento:</span>
                    <span class="stat-value">${item.length}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Tripulação:</span>
                    <span class="stat-value">${item.crew}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Velocidade:</span>
                    <span class="stat-value">${item.speed}</span>
                </div>
            `;
            break;
        case 'planetas':
            statsHTML = `
                <div class="stat-item">
                    <span class="stat-label">Clima:</span>
                    <span class="stat-value">${item.climate}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Terreno:</span>
                    <span class="stat-value">${item.terrain}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">População:</span>
                    <span class="stat-value">${item.population}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Sistema:</span>
                    <span class="stat-value">${item.system}</span>
                </div>
            `;
            break;
    }
    
    detailContainer.innerHTML = `
        <a href="index.html" class="back-btn">← Voltar ao Início</a>
        
        <div class="detail-header">
            <div class="detail-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="detail-info">
                <h1>${item.name}</h1>
                <p class="type">${item.type}</p>
                <p class="description">${item.description}</p>
                <div class="detail-stats">
                    ${statsHTML}
                </div>
            </div>
        </div>
        
        <div class="related-section">
            <h2>Relacionados</h2>
            <div class="cards-container" id="relatedItems"></div>
        </div>
    `;
    
    // Renderizar itens relacionados
    const relatedItems = getData(category).filter(i => i.id !== item.id).slice(0, 4);
    const relatedContainer = document.getElementById('relatedItems');
    
    relatedItems.forEach(relItem => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <img src="${relItem.image}" alt="${relItem.name}">
            <div class="card-content">
                <h4>${relItem.name}</h4>
                <p>${relItem.type}</p>
            </div>
        `;
        card.addEventListener('click', () => {
            window.location.href = `detail.html?category=${category}&id=${relItem.id}`;
        });
        relatedContainer.appendChild(card);
    });
}

// Renderizar página de categoria completa
function renderCategoryPage() {
    const path = window.location.pathname;
    const page = path.substring(path.lastIndexOf('/') + 1).replace('.html', '');
    
    const categoryMap = {
        'sabres': 'sabres',
        'personagens': 'personagens',
        'filmes': 'filmes',
        'naves': 'naves',
        'planetas': 'planetas'
    };
    
    const category = categoryMap[page];
    if (!category) return;
    
    const container = document.getElementById('categoryItems');
    if (!container) return;
    
    const items = getData(category);
    
    items.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="card-content">
                <h4>${item.name}</h4>
                <p>${item.type}</p>
            </div>
        `;
        card.addEventListener('click', () => {
            window.location.href = `detail.html?category=${category}&id=${item.id}`;
        });
        container.appendChild(card);
    });
}

// Inicialização baseada na página
document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    
    if (path.includes('search.html')) {
        renderSearchResults();
    } else if (path.includes('detail.html')) {
        renderDetailPage();
    } else if (path.includes('sabres.html') || path.includes('personagens.html') || 
               path.includes('filmes.html') || path.includes('naves.html') || 
               path.includes('planetas.html')) {
        renderCategoryPage();
    }
    
    // Inicializar modal de login
    initLoginModal();
});

// Sistema de Login Modal
function initLoginModal() {
    const loginBtn = document.getElementById('loginBtn');
    const loginModal = document.getElementById('loginModal');
    const closeModal = document.getElementById('closeModal');
    const loginForm = document.getElementById('loginForm');
    
    if (!loginBtn || !loginModal) return;
    
    loginBtn.addEventListener('click', () => {
        loginModal.classList.add('active');
    });
    
    closeModal?.addEventListener('click', () => {
        loginModal.classList.remove('active');
    });
    
    loginModal.addEventListener('click', (e) => {
        if (e.target === loginModal) {
            loginModal.classList.remove('active');
        }
    });
    
    loginForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Login funcional! Em produção, aqui seria feita a autenticação.');
        loginModal.classList.remove('active');
    });
    
    // Fechar modal com ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && loginModal.classList.contains('active')) {
            loginModal.classList.remove('active');
        }
    });
}