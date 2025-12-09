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
    if (!container) {
        console.warn(`Container ${containerId} não encontrado`);
        return;
    }
    
    console.log(`Renderizando cards para categoria: ${category}`);
    const items = getData(category);
    console.log(`Total de items encontrados: ${items.length}`, items);
    
    const itemsToShow = items.slice(0, limit);
    console.log(`Items a serem mostrados: ${itemsToShow.length}`);
    
    itemsToShow.forEach((item, index) => {
        console.log(`Renderizando card ${index + 1}:`, item.name);
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/220x300?text=Sem+Imagem'">
            <div class="card-content">
                <h4>${item.name}</h4>
                <p>${item.type}</p>
                ${item.addedBy && item.addedBy !== 'system' ? `<p style="color: #ffee10; font-size: 0.8rem; margin-top: 0.5rem;">Por: ${item.addedBy}</p>` : ''}
            </div>
        `;
        card.addEventListener('click', () => {
            window.location.href = `detail.html?category=${category}&id=${item.id}`;
        });
        container.appendChild(card);
    });
    
    // Adicionar card de "Adicionar Novo"
    const addCard = document.createElement('div');
    addCard.classList.add('add-card');
    addCard.innerHTML = `
        <div class="add-card-icon">+</div>
        <div class="add-card-text">Adicionar Novo</div>
        <div class="add-card-subtitle">Clique para adicionar</div>
    `;
    addCard.addEventListener('click', () => {
        openAddModal(category);
    });
    container.appendChild(addCard);
    
    console.log(`Renderização completa para ${category}`);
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
    
    // Adicionar card de "Adicionar Novo"
    const addCard = document.createElement('div');
    addCard.classList.add('add-card');
    addCard.innerHTML = `
        <div class="add-card-icon">+</div>
        <div class="add-card-text">Adicionar Novo</div>
        <div class="add-card-subtitle">Clique para adicionar</div>
    `;
    addCard.addEventListener('click', () => {
        openAddModal(category);
    });
    container.appendChild(addCard);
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
});

// Sistema de Adicionar Novos Items
let currentAddCategory = '';

const categoryFields = {
    sabres: [
        { name: 'owner', label: 'Proprietário', placeholder: 'Ex: Luke Skywalker' },
        { name: 'color', label: 'Cor', placeholder: 'Ex: Azul' },
        { name: 'crystal', label: 'Cristal', placeholder: 'Ex: Cristal Kyber' },
        { name: 'origin', label: 'Origem', placeholder: 'Ex: Construído por...' }
    ],
    personagens: [
        { name: 'species', label: 'Espécie', placeholder: 'Ex: Humano' },
        { name: 'homeworld', label: 'Planeta Natal', placeholder: 'Ex: Tatooine' },
        { name: 'affiliation', label: 'Afiliação', placeholder: 'Ex: Aliança Rebelde' },
        { name: 'weapon', label: 'Arma', placeholder: 'Ex: Lightsaber Azul' }
    ],
    filmes: [
        { name: 'director', label: 'Diretor', placeholder: 'Ex: George Lucas' },
        { name: 'year', label: 'Ano', placeholder: 'Ex: 1977' },
        { name: 'duration', label: 'Duração', placeholder: 'Ex: 121 min' },
        { name: 'rating', label: 'Avaliação', placeholder: 'Ex: 9.5/10' }
    ],
    naves: [
        { name: 'class', label: 'Classe', placeholder: 'Ex: Caça Estelar' },
        { name: 'length', label: 'Comprimento', placeholder: 'Ex: 12.5 metros' },
        { name: 'crew', label: 'Tripulação', placeholder: 'Ex: 1 + 1 droide' },
        { name: 'speed', label: 'Velocidade', placeholder: 'Ex: 1050 km/h' }
    ],
    planetas: [
        { name: 'climate', label: 'Clima', placeholder: 'Ex: Temperado' },
        { name: 'terrain', label: 'Terreno', placeholder: 'Ex: Florestas' },
        { name: 'population', label: 'População', placeholder: 'Ex: 1 bilhão' },
        { name: 'system', label: 'Sistema', placeholder: 'Ex: Sistema Solar' }
    ]
};

function openAddModal(category) {
    // Remover verificação de login
    currentAddCategory = category;
    const addModal = document.getElementById('addModal');
    const categoryName = document.getElementById('addCategoryName');
    const dynamicFields = document.getElementById('dynamicFields');
    
    // Tradução de categorias
    const categoryNames = {
        sabres: 'Sabres de Luz',
        personagens: 'Personagens',
        filmes: 'Filmes',
        naves: 'Naves',
        planetas: 'Planetas'
    };
    
    categoryName.textContent = categoryNames[category] || category;
    
    // Limpar campos anteriores
    dynamicFields.innerHTML = '';
    
    // Adicionar campos específicos da categoria
    const fields = categoryFields[category] || [];
    fields.forEach(field => {
        const formGroup = document.createElement('div');
        formGroup.classList.add('form-group');
        formGroup.innerHTML = `
            <label>${field.label.toUpperCase()} *</label>
            <input type="text" id="add_${field.name}" required placeholder="${field.placeholder}">
        `;
        dynamicFields.appendChild(formGroup);
    });
    
    addModal.classList.add('active');
}

function closeAddModal() {
    const addModal = document.getElementById('addModal');
    addModal.classList.remove('active');
    document.getElementById('addForm').reset();
    currentAddCategory = '';
}

// Event listeners para o modal de adicionar
document.getElementById('closeAddModal')?.addEventListener('click', closeAddModal);

document.getElementById('addModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'addModal') {
        closeAddModal();
    }
});

document.getElementById('addForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    console.log('=== INICIANDO ADIÇÃO DE ITEM ===');
    
    // Coletar dados do formulário
    const itemData = {
        name: document.getElementById('addName').value,
        type: document.getElementById('addType').value,
        description: document.getElementById('addDescription').value,
        image: document.getElementById('addImage').value
    };
    
    console.log('Dados básicos:', itemData);
    
    // Adicionar campos específicos da categoria
    const fields = categoryFields[currentAddCategory] || [];
    fields.forEach(field => {
        const input = document.getElementById(`add_${field.name}`);
        if (input) {
            itemData[field.name] = input.value;
        }
    });
    
    console.log('Categoria:', currentAddCategory);
    console.log('Dados completos:', itemData);
    
    try {
        // Usar o novo sistema simples
        const newItem = addCustomItem(currentAddCategory, itemData);
        console.log('✅ Item adicionado:', newItem);
        
        // Verificar se foi salvo
        const allItems = getData(currentAddCategory);
        console.log('✅ Total de items agora:', allItems.length);
        
        // Feedback visual
        alert(`✅ ${newItem.name} foi adicionado com sucesso!\n\nO item está disponível para todos!`);
        
        // Fechar modal
        closeAddModal();
        
        // Recarregar após pequeno delay
        setTimeout(() => {
            console.log('Recarregando página...');
            window.location.reload();
        }, 300);
        
    } catch (error) {
        console.error('❌ Erro ao adicionar:', error);
        alert('❌ Erro ao adicionar item: ' + error.message);
    }
    
    console.log('=== FIM DA ADIÇÃO ===');
});

// Carregar dados do localStorage ao iniciar
// Sistema agora usa simple-add.js que gerencia tudo automaticamente