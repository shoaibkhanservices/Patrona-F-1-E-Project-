

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    setupMobileMenu();

    if (document.getElementById('dog-grid')) {
        renderDogs(dogsDB);
    }

    if (document.getElementById('gallery-grid')) {
        renderGallery(dogsDB);
    }

    setupSearch();
}

// Search Functionality
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = dogsDB.filter(dog =>
            dog.name.toLowerCase().includes(query) ||
            dog.type.toLowerCase().includes(query)
        );
        renderDogs(filtered);
    });
}

// Navigation
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.onclick = null; // Clean safety
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            navLinks.classList.toggle('active');
        });
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
            }
        });
    }
}


function renderDogs(data) {
    const grid = document.getElementById('dog-grid');
    if (!grid) return;

    grid.innerHTML = data.map(dog => `
        <div class="dog-card">
            <img src="${dog.image}" class="card-img-top" alt="${dog.name}" loading="lazy">
            <div class="card-body">
                <h3 class="card-title" style="font-weight:700;">${dog.name}</h3>
                <p class="card-meta">Origin: ${dog.country}</p>
                <div style="flex-grow:1;"></div> <!-- Spacer -->
                <button class="btn-sm btn-outline-brown w-100" onclick="openModal(${dog.id})">View Details</button>
            </div>
        </div>
    `).join('');
}

function renderGallery(data) {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;

    grid.innerHTML = data.map(dog => `
        <div class="gallery-item" onclick="openModal(${dog.id})">
            <img src="${dog.image}" alt="${dog.name}" loading="lazy">
            <div class="gallery-overlay">
                <p class="gallery-name">${dog.name}</p>
            </div>
        </div>
    `).join('');
}


window.filterDogs = function (category) {

    const buttons = document.querySelectorAll('#filter-buttons button');
    buttons.forEach(btn => {
        if (btn.innerText === category) btn.classList.add('active');
        else btn.classList.remove('active');
    });

    if (category === 'All') {
        renderDogs(dogsDB);
    } else {
        const filtered = dogsDB.filter(dog => dog.type === category);
        renderDogs(filtered);
    }
};


window.openModal = function (id) {
    const dog = dogsDB.find(d => d.id === id);
    if (!dog) return;


    document.getElementById('modalTitle').innerText = dog.name;
    document.getElementById('modalImage').src = dog.image;
    document.getElementById('modalType').innerText = dog.type;
    document.getElementById('modalOrigin').innerText = dog.country;
    document.getElementById('modalDesc').innerText = dog.description;


    const modal = document.getElementById('dogModal');
    modal.classList.add('active');
};

window.closeModal = function () {
    document.getElementById('dogModal').classList.remove('active');
};


document.addEventListener('click', (e) => {
    const modal = document.getElementById('dogModal');
    if (e.target === modal) {
        closeModal();
    }
});