// Sample data
let destinations = [
    {
        id: 1,
        name: "Bali, Indonesia",
        category: "beach",
        description: "Paradise island with stunning beaches, temples, and vibrant culture.",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400",
        tips: ["Best time: April-October", "Rent a scooter", "Visit rice terraces"],
        rating: 4.8
    },
    {
        id: 2,
        name: "Swiss Alps",
        category: "mountain",
        description: "Breathtaking mountain scenery with world-class skiing and hiking.",
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400",
        tips: ["Get Swiss Travel Pass", "Try fondue", "Visit in summer or winter"],
        rating: 4.9
    },
    {
        id: 3,
        name: "Tokyo, Japan",
        category: "city",
        description: "Modern metropolis blending tradition with cutting-edge technology.",
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400",
        tips: ["Get JR Pass", "Learn basic Japanese", "Visit temples early morning"],
        rating: 4.7
    },
    {
        id: 4,
        name: "Patagonia",
        category: "adventure",
        description: "Wild landscapes perfect for trekking and outdoor adventures.",
        image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400",
        tips: ["Pack layers", "Book tours in advance", "Best time: November-March"],
        rating: 4.9
    },
    {
        id: 5,
        name: "Santorini, Greece",
        category: "beach",
        description: "Iconic white-washed buildings overlooking the azure Aegean Sea.",
        image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=400",
        tips: ["Watch sunset in Oia", "Try local wine", "Avoid peak summer crowds"],
        rating: 4.8
    },
    {
        id: 6,
        name: "New York City",
        category: "city",
        description: "The city that never sleeps, filled with iconic landmarks and culture.",
        image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400",
        tips: ["Get MetroCard", "Visit museums on free days", "Walk the High Line"],
        rating: 4.6
    }
];

const travelTips = [
    {
        icon: "🎒",
        title: "Pack Light",
        description: "Bring only essentials. You can always buy what you need on the road."
    },
    {
        icon: "💰",
        title: "Budget Wisely",
        description: "Track expenses and set daily limits. Use local currency for better rates."
    },
    {
        icon: "📱",
        title: "Stay Connected",
        description: "Get local SIM or portable WiFi. Download offline maps before traveling."
    },
    {
        icon: "🏥",
        title: "Travel Insurance",
        description: "Always get comprehensive travel insurance. Better safe than sorry."
    },
    {
        icon: "📸",
        title: "Document Everything",
        description: "Take photos and notes. Your future self will thank you for the memories."
    },
    {
        icon: "🗣️",
        title: "Learn Local Phrases",
        description: "Basic greetings go a long way. Locals appreciate the effort."
    }
];

const galleryPhotos = [
    { url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400", caption: "Mountain Vista" },
    { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400", caption: "Beach Paradise" },
    { url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400", caption: "Lake Serenity" },
    { url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400", caption: "Road Trip" },
    { url: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400", caption: "City Lights" },
    { url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400", caption: "Camping Adventure" }
];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderDestinations();
    renderTips();
    renderGallery();
    setupEventListeners();
    setupNavigation();
});

function renderDestinations(filter = 'all') {
    const grid = document.getElementById('destinationsGrid');
    const filtered = filter === 'all' 
        ? destinations 
        : destinations.filter(d => d.category === filter);
    
    grid.innerHTML = filtered.map(dest => `
        <div class="destination-card" data-id="${dest.id}">
            <img src="${dest.image}" alt="${dest.name}" class="card-image" onerror="this.src='https://via.placeholder.com/400x200?text=${encodeURIComponent(dest.name)}'">
            <div class="card-content">
                <span class="card-category">${dest.category}</span>
                <h3 class="card-title">${dest.name}</h3>
                <p class="card-description">${dest.description}</p>
                <div class="card-footer">
                    <span>⭐ ${dest.rating}</span>
                    <button class="view-btn" onclick="showDetails(${dest.id})">View Details</button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderTips() {
    const grid = document.getElementById('tipsGrid');
    grid.innerHTML = travelTips.map(tip => `
        <div class="tip-card">
            <div class="tip-icon">${tip.icon}</div>
            <h3 class="tip-title">${tip.title}</h3>
            <p class="tip-description">${tip.description}</p>
        </div>
    `).join('');
}

function renderGallery() {
    const grid = document.getElementById('galleryGrid');
    grid.innerHTML = galleryPhotos.map((photo, index) => `
        <div class="gallery-item" onclick="openImageModal('${photo.url}')">
            <img src="${photo.url}" alt="${photo.caption}" onerror="this.src='https://via.placeholder.com/400?text=${encodeURIComponent(photo.caption)}'">
            <div class="gallery-overlay">
                <p>${photo.caption}</p>
            </div>
        </div>
    `).join('');
}

function setupEventListeners() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderDestinations(e.target.dataset.filter);
        });
    });

    // Add destination modal
    const modal = document.getElementById('destinationModal');
    const addBtn = document.getElementById('addDestinationBtn');
    const closeBtn = modal.querySelector('.close');

    addBtn.onclick = () => modal.style.display = 'block';
    closeBtn.onclick = () => modal.style.display = 'none';
    window.onclick = (e) => {
        if (e.target === modal) modal.style.display = 'none';
    };

    // Form submission
    document.getElementById('destinationForm').addEventListener('submit', (e) => {
        e.preventDefault();
        addDestination();
    });
}

function addDestination() {
    const newDest = {
        id: destinations.length + 1,
        name: document.getElementById('destName').value,
        category: document.getElementById('destCategory').value,
        description: document.getElementById('destDescription').value,
        image: document.getElementById('destImage').value || `https://via.placeholder.com/400x200?text=${encodeURIComponent(document.getElementById('destName').value)}`,
        tips: document.getElementById('destTips').value.split(',').map(t => t.trim()).filter(t => t),
        rating: (Math.random() * 0.5 + 4.5).toFixed(1)
    };

    destinations.unshift(newDest);
    renderDestinations();
    document.getElementById('destinationModal').style.display = 'none';
    document.getElementById('destinationForm').reset();
    
    // Show success animation
    showNotification('Destination added successfully!');
}

function showDetails(id) {
    const dest = destinations.find(d => d.id === id);
    const modal = document.getElementById('detailModal');
    const content = document.getElementById('detailContent');
    
    content.innerHTML = `
        <img src="${dest.image}" alt="${dest.name}" style="width: 100%; border-radius: 10px; margin-bottom: 1rem;" onerror="this.src='https://via.placeholder.com/600x300?text=${encodeURIComponent(dest.name)}'">
        <h2>${dest.name}</h2>
        <span class="card-category">${dest.category}</span>
        <p style="margin: 1rem 0; color: #6b7280;">${dest.description}</p>
        <div style="margin: 1rem 0;">
            <h3>Travel Tips:</h3>
            <ul style="margin-left: 1.5rem; color: #6b7280;">
                ${dest.tips.map(tip => `<li>${tip}</li>`).join('')}
            </ul>
        </div>
        <div style="display: flex; gap: 1rem; justify-content: space-between; align-items: center; margin-top: 1.5rem;">
            <span style="font-size: 1.2rem;">⭐ ${dest.rating}</span>
            <div style="display: flex; gap: 0.5rem;">
                <button class="view-btn" style="background: #ef4444;" onclick="confirmDelete(${dest.id})">Delete</button>
                <button class="view-btn" onclick="document.getElementById('detailModal').style.display='none'">Close</button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    
    const closeBtn = modal.querySelector('.close');
    closeBtn.onclick = () => modal.style.display = 'none';
    window.onclick = (e) => {
        if (e.target === modal) modal.style.display = 'none';
    };
}

function confirmDelete(id) {
    if (confirm('Are you sure you want to delete this destination? This action cannot be undone.')) {
        deleteDestination(id);
    }
}

function deleteDestination(id) {
    const index = destinations.findIndex(d => d.id === id);
    if (index !== -1) {
        destinations.splice(index, 1);
        renderDestinations();
        document.getElementById('detailModal').style.display = 'none';
        showNotification('Destination deleted successfully!');
    }
}

function openImageModal(url) {
    const modal = document.getElementById('imageModal');
    const img = document.getElementById('modalImage');
    img.src = url;
    modal.style.display = 'block';
    
    const closeBtn = modal.querySelector('.close');
    closeBtn.onclick = () => modal.style.display = 'none';
    window.onclick = (e) => {
        if (e.target === modal) modal.style.display = 'none';
    };
}

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            const target = link.getAttribute('href');
            document.querySelector(target).scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Update active nav on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
