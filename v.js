/**
 * v.js - Core Logic Engine for Public & Admin
 * Handles localStorage database, rendering, and cross-page data syncing.
 */

const DB_KEYS = {
    CONFIG: 'siteConfig',
    LEADS: 'siteLeads',
    AUTH: 'adminPass',
    STATS: 'siteStats'
};

// Default Data Seeding
const DEFAULT_CONFIG = {
    brand: "THỜI TRANG CÔNG SỞ",
    contact: {
        phone: "19110068",
        email: "thoitrangcongso@gmail.com",
        address: "Tòa nhà Sky, Q1, Tp HCM"
    },
    social: {
        fb: "#",
        zalo: "#"
    },
    hero: {
        title: "Nâng Tầm Phong Cách Công Sở",
        subtitle: "Thiết kế tối giản, chất liệu cao cấp, mang lại sự tự tin và chuyên nghiệp."
    },
    products: [
        {id: 1, name: "Áo Sơ Mi Luxury White", cat: "nam", price: "550.000đ", img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=400"},
        {id: 2, name: "Quần Tây Slimfit Navy", cat: "nam", price: "650.000đ", img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=400"},
        {id: 3, name: "Đầm Công Sở Elegant", cat: "nu", price: "890.000đ", img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=400"},
        {id: 4, name: "Blazer Nữ Beige", cat: "nu", price: "1.200.000đ", img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=400"},
    ],
    reviews: [
        {name: "Minh Tuấn", text: "Vải rất đẹp, mặc mát và đứng form. Sẽ ủng hộ shop dài dài.", role: "NV Văn Phòng"},
        {name: "Thanh Hằng", text: "Giao hàng nhanh, tư vấn nhiệt tình. Đầm mặc lên dáng rất chuẩn.", role: "Trưởng phòng Marketing"},
        {name: "Hoàng Nam", text: "Set đồ mix sẵn rất tiện, mình không phải suy nghĩ mặc gì mỗi sáng.", role: "CEO Tech"}
    ]
};

// --- DATABASE FUNCTIONS ---

const db = {
    get: (key) => {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    },
    save: (key, data) => {
        localStorage.setItem(key, JSON.stringify(data));
    },
    init: () => {
        if (!db.get(DB_KEYS.CONFIG)) db.save(DB_KEYS.CONFIG, DEFAULT_CONFIG);
        if (!db.get(DB_KEYS.LEADS)) db.save(DB_KEYS.LEADS, []);
        if (!db.get(DB_KEYS.AUTH)) db.save(DB_KEYS.AUTH, "admin");
        if (!db.get(DB_KEYS.STATS)) db.save(DB_KEYS.STATS, { views: 1200 });
    }
};

// Initialize DB on load
db.init();

// --- PUBLIC SITE LOGIC ---

function initPublicSite() {
    const config = db.get(DB_KEYS.CONFIG);
    
    // Increase View Count
    const stats = db.get(DB_KEYS.STATS);
    stats.views += 1;
    db.save(DB_KEYS.STATS, stats);

    // Render Config Text
    if(document.getElementById('nav-brand')) document.getElementById('nav-brand').innerText = config.brand;
    if(document.getElementById('footer-brand')) document.getElementById('footer-brand').innerText = config.brand;
    if(document.getElementById('hero-title')) document.getElementById('hero-title').innerText = config.hero.title;
    if(document.getElementById('hero-subtitle')) document.getElementById('hero-subtitle').innerText = config.hero.subtitle;
    
    // Contact Info
    if(document.getElementById('contact-phone')) document.getElementById('contact-phone').innerText = config.contact.phone;
    if(document.getElementById('contact-email')) document.getElementById('contact-email').innerText = config.contact.email;
    if(document.getElementById('contact-addr')) document.getElementById('contact-addr').innerText = config.contact.address;

    // Render Products
    renderPublicProducts('all');

    // Render Reviews
    renderReviews();

    // Filter Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active', 'bg-blue-900', 'text-white'));
            filterBtns.forEach(b => b.classList.add('text-blue-900'));
            e.target.classList.add('active', 'bg-blue-900', 'text-white');
            e.target.classList.remove('text-blue-900');
            renderPublicProducts(e.target.dataset.filter);
        });
    });

    // Lead Form
    const form = document.getElementById('lead-form');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const leads = db.get(DB_KEYS.LEADS);
            leads.unshift({
                date: new Date().toLocaleDateString('vi-VN'),
                name: formData.get('name'),
                phone: formData.get('phone'),
                message: formData.get('message'),
                status: 'Mới'
            });
            db.save(DB_KEYS.LEADS, leads);
            alert("Cảm ơn bạn! Chúng tôi sẽ liên hệ sớm nhất.");
            form.reset();
        });
    }
}

function renderPublicProducts(filter) {
    const grid = document.getElementById('product-grid');
    if(!grid) return;
    
    const config = db.get(DB_KEYS.CONFIG);
    const products = config.products.filter(p => filter === 'all' || p.cat === filter);

    grid.innerHTML = products.map(p => `
        <div class="group cursor-pointer">
            <div class="relative overflow-hidden rounded-sm mb-4">
                <img src="${p.img}" alt="${p.name}" class="w-full h-80 object-cover transform group-hover:scale-105 transition duration-500">
                <button class="absolute bottom-0 left-0 w-full bg-blue-900/90 text-white py-3 translate-y-full group-hover:translate-y-0 transition duration-300 font-medium">
                    Thêm vào giỏ
                </button>
            </div>
            <h3 class="text-lg font-serif font-bold text-slate-800">${p.name}</h3>
            <p class="text-blue-900 font-medium">${p.price}</p>
        </div>
    `).join('');
    if(window.lucide) lucide.createIcons();
}

function renderReviews() {
    const grid = document.getElementById('reviews-grid');
    if(!grid) return;
    const config = db.get(DB_KEYS.CONFIG);
    grid.innerHTML = config.reviews.map(r => `
        <div class="bg-slate-50 p-8 rounded-lg border border-slate-100 shadow-sm">
            <div class="flex text-[#d4af37] mb-4">
                ${Array(5).fill('<i data-lucide="star" class="w-4 h-4 fill-current"></i>').join('')}
            </div>
            <p class="text-slate-600 mb-6 italic">"${r.text}"</p>
            <div>
                <h4 class="font-bold text-blue-900">${r.name}</h4>
                <p class="text-xs text-slate-400 uppercase tracking-wide">${r.role}</p>
            </div>
        </div>
    `).join('');
    if(window.lucide) lucide.createIcons();
}

// --- ADMIN LOGIC HANDLERS ---

function initAdminLogic() {
    // Check login handled in admin.html inline script or below
    // This function is called after successful login
    loadDashboardStats();
    renderAdminProducts();
    loadContentSettings();
    renderLeads();
    
    // Handle file upload to Base64
    const fileInput = document.getElementById('prod-img-file');
    if(fileInput) {
        fileInput.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    document.getElementById('prod-img-url').value = e.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Product Form Submit
    document.getElementById('product-form').addEventListener('submit', (e) => {
        e.preventDefault();
        saveProduct();
    });
}

function loadDashboardStats() {
    const stats = db.get(DB_KEYS.STATS);
    const leads = db.get(DB_KEYS.LEADS);
    const config = db.get(DB_KEYS.CONFIG);
    
    document.getElementById('stat-views').innerText = stats.views;
    document.getElementById('stat-leads').innerText = leads.length;
    document.getElementById('stat-products').innerText = config.products.length;
}

function renderAdminProducts() {
    const tbody = document.getElementById('products-table-body');
    const config = db.get(DB_KEYS.CONFIG);
    
    tbody.innerHTML = config.products.map(p => `
        <tr class="border-b hover:bg-slate-50">
            <td class="p-4"><img src="${p.img}" class="w-12 h-12 object-cover rounded"></td>
            <td class="p-4 font-medium">${p.name}</td>
            <td class="p-4 capitalize">${p.cat === 'nam' ? 'Nam' : 'Nữ'}</td>
            <td class="p-4">${p.price}</td>
            <td class="p-4">
                <button onclick="deleteProduct(${p.id})" class="text-red-500 hover:text-red-700"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </td>
        </tr>
    `).join('');
    lucide.createIcons();
}

function saveProduct() {
    const id = document.getElementById('prod-id').value;
    const name = document.getElementById('prod-name').value;
    const price = document.getElementById('prod-price').value;
    const cat = document.getElementById('prod-cat').value;
    const img = document.getElementById('prod-img-url').value || 'https://via.placeholder.com/400';
    
    const config = db.get(DB_KEYS.CONFIG);
    if(id) {
        // Edit mode (not fully implemented in UI but logic is here)
    } else {
        // Add mode
        const newProd = {
            id: Date.now(),
            name, price, cat, img
        };
        config.products.push(newProd);
    }
    db.save(DB_KEYS.CONFIG, config);
    closeProductModal();
    renderAdminProducts();
    loadDashboardStats();
}

function deleteProduct(id) {
    if(!confirm("Bạn chắc chắn muốn xóa?")) return;
    const config = db.get(DB_KEYS.CONFIG);
    config.products = config.products.filter(p => p.id !== id);
    db.save(DB_KEYS.CONFIG, config);
    renderAdminProducts();
    loadDashboardStats();
}

function loadContentSettings() {
    const config = db.get(DB_KEYS.CONFIG);
    document.getElementById('edit-brand-name').value = config.brand;
    document.getElementById('edit-hero-title').value = config.hero.title;
    document.getElementById('edit-hero-subtitle').value = config.hero.subtitle;
}

function saveContentSettings() {
    const config = db.get(DB_KEYS.CONFIG);
    config.brand = document.getElementById('edit-brand-name').value;
    config.hero.title = document.getElementById('edit-hero-title').value;
    config.hero.subtitle = document.getElementById('edit-hero-subtitle').value;
    db.save(DB_KEYS.CONFIG, config);
    alert("Đã lưu nội dung!");
}

function renderLeads() {
    const leads = db.get(DB_KEYS.LEADS);
    const tbody = document.getElementById('leads-table-body');
    tbody.innerHTML = leads.map(l => `
        <tr class="border-b hover:bg-slate-50">
            <td class="p-4">${l.date}</td>
            <td class="p-4 font-medium">${l.name}</td>
            <td class="p-4">${l.phone}</td>
            <td class="p-4 truncate max-w-xs">${l.message}</td>
            <td class="p-4"><span class="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">${l.status}</span></td>
        </tr>
    `).join('');
}

function updatePassword() {
    const newPass = document.getElementById('new-admin-pass').value;
    if(newPass) {
        db.save(DB_KEYS.AUTH, newPass);
        alert("Đã đổi mật khẩu admin!");
        document.getElementById('new-admin-pass').value = '';
    }
}

// --- RUNTIME DETECTION ---
if (window.location.pathname.includes('admin.html')) {
    // Admin specific loaded by admin-logic.js
} else {
    document.addEventListener('DOMContentLoaded', initPublicSite);
}