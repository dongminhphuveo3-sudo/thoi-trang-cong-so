// Specific glue code for Admin UI interactions

// Login Handling
document.getElementById('admin-login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const inputPass = document.getElementById('admin-pass').value;
    const storedPass = db.get(DB_KEYS.AUTH);
    
    if (inputPass === storedPass) {
        document.getElementById('login-gate').classList.add('hidden');
        document.getElementById('admin-panel').classList.remove('hidden');
        initAdminLogic(); // From v.js
    } else {
        document.getElementById('login-error').classList.remove('hidden');
    }
});

document.getElementById('logout-btn').addEventListener('click', () => {
    location.reload();
});

// Tab Switching
window.switchTab = (tabName) => {
    document.querySelectorAll('.admin-tab').forEach(el => el.classList.add('hidden'));
    document.getElementById(`tab-${tabName}`).classList.remove('hidden');
    
    document.querySelectorAll('.sidebar-link').forEach(el => el.classList.remove('active'));
    // Find button that triggered this or logic to highlight sidebar
    // (Simplified for this demo: assumes click event updates UI)
};

// Modal Handling
window.openProductModal = () => {
    document.getElementById('product-form').reset();
    document.getElementById('prod-id').value = '';
    document.getElementById('modal-title').innerText = 'Thêm Sản Phẩm';
    document.getElementById('product-modal').classList.remove('hidden');
    document.getElementById('product-modal').classList.add('flex');
};

window.closeProductModal = () => {
    document.getElementById('product-modal').classList.add('hidden');
    document.getElementById('product-modal').classList.remove('flex');
};