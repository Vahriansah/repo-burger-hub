        // Data Menu Burger
        const menuItems = [
            {
                id: 1,
                name: "Classic Beef Burger",
                description: "Burger dengan daging sapi premium, keju, selada, tomat, dan saus spesial",
                price: 35000,
                category: "classic",
                image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1299&q=80"
            },
            {
                id: 2,
                name: "Double Cheese Burger",
                description: "Dua lapis daging sapi dengan double keju leleh, bawang, dan saus BBQ",
                price: 45000,
                category: "premium",
                image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1280&q=80"
            },
            {
                id: 3,
                name: "Spicy Chicken Burger",
                description: "Burger ayam goreng crispy dengan saus pedas spesial dan sayuran segar",
                price: 32000,
                category: "spicy",
                image: "https://images.pexels.com/photos/4669271/pexels-photo-4669271.jpeg?auto=compress&cs=tinysrgb&w=600"
            },
            {
                id: 4,
                name: "Mushroom Swiss Burger",
                description: "Daging sapi dengan jamur tumis, keju swiss, dan saus jamur krim",
                price: 42000,
                category: "premium",
                image: "https://images.pexels.com/photos/6605215/pexels-photo-6605215.jpeg?auto=compress&cs=tinysrgb&w=600"
            },
            {
                id: 5,
                name: "Veggie Burger",
                description: "Burger sayuran dengan patty berbahan dasar jamur, jagung, dan kacang-kacangan",
                price: 28000,
                category: "classic",
                image: "https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1287&q=80"
            },
            {
                id: 6,
                name: "BBQ Bacon Burger",
                description: "Daging sapi dengan bacon renyah, keju cheddar, dan saus BBQ smokey",
                price: 48000,
                category: "premium",
                image: "https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1365&q=80"
            },
            {
                id: 7,
                name: "Spicy Jalapeno Burger",
                description: "Burger dengan daging sapi, keju, dan irisan jalapeno segar dengan saus pedas",
                price: 38000,
                category: "spicy",
                image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1415&q=80"
            },
            {
                id: 8,
                name: "Fish Burger",
                description: "Burger dengan ikan fillet goreng crispy, selada, dan saus tartar",
                price: 33000,
                category: "classic",
                image: "https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg?auto=compress&cs=tinysrgb&w=600"
            }
        ];

        // State aplikasi
        let cart = JSON.parse(localStorage.getItem('burgerhub_cart')) || [];
        let currentFilter = 'all';

        // DOM Elements
        const menuGrid = document.getElementById('menu-grid');
        const cartIcon = document.querySelector('.cart-icon');
        const cartModal = document.getElementById('cart-modal');
        const closeCartBtn = document.getElementById('close-cart');
        const cartItemsContainer = document.getElementById('cart-items');
        const cartTotalElement = document.getElementById('cart-total');
        const cartCountElement = document.querySelector('.cart-count');
        const checkoutBtn = document.getElementById('checkout-btn');
        const emptyCartElement = document.getElementById('empty-cart');
        const filterButtons = document.querySelectorAll('.filter-btn');
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const nav = document.querySelector('nav');
        const notification = document.getElementById('notification');
        const notificationText = document.getElementById('notification-text');

        // Initialize aplikasi
        document.addEventListener('DOMContentLoaded', () => {
            renderMenuItems();
            updateCart();
            setupEventListeners();
        });

        // Setup event listeners
        function setupEventListeners() {
            // Cart modal
            cartIcon.addEventListener('click', () => {
                cartModal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            });
            
            closeCartBtn.addEventListener('click', () => {
                cartModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
            
            // Close modal ketika klik di luar
            cartModal.addEventListener('click', (e) => {
                if (e.target === cartModal) {
                    cartModal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }
            });
            
            // Filter menu
            filterButtons.forEach(button => {
                button.addEventListener('click', () => {
                    // Update active button
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    button.classList.add('active');
                    
                    // Filter menu items
                    currentFilter = button.getAttribute('data-filter');
                    renderMenuItems();
                });
            });
            
            // Mobile menu
            mobileMenuBtn.addEventListener('click', () => {
                nav.classList.toggle('active');
            });
            
            // Checkout button
            checkoutBtn.addEventListener('click', checkout);
            
            // Smooth scroll untuk anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        // Tutup mobile menu jika terbuka
                        nav.classList.remove('active');
                        
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        }

        // Render menu items berdasarkan filter
        function renderMenuItems() {
            // Filter items
            const filteredItems = currentFilter === 'all' 
                ? menuItems 
                : menuItems.filter(item => item.category === currentFilter);
            
            // Clear grid
            menuGrid.innerHTML = '';
            
            // Render items
            filteredItems.forEach(item => {
                const menuItemElement = document.createElement('div');
                menuItemElement.className = 'menu-item';
                menuItemElement.setAttribute('data-category', item.category);
                
                menuItemElement.innerHTML = `
                    <div class="menu-item-img">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="menu-item-content">
                        <div class="menu-item-title">
                            <h3>${item.name}</h3>
                            <span class="menu-item-price">Rp ${item.price.toLocaleString()}</span>
                        </div>
                        <p class="menu-item-desc">${item.description}</p>
                        <button class="add-to-cart" data-id="${item.id}">Tambah ke Keranjang</button>
                    </div>
                `;
                
                menuGrid.appendChild(menuItemElement);
            });
            
            // Tambahkan event listener untuk tombol add to cart
            document.querySelectorAll('.add-to-cart').forEach(button => {
                button.addEventListener('click', (e) => {
                    const itemId = parseInt(e.target.getAttribute('data-id'));
                    addToCart(itemId);
                });
            });
        }

        // Tambah item ke keranjang
        function addToCart(itemId) {
            // Cari item di menu
            const menuItem = menuItems.find(item => item.id === itemId);
            
            if (!menuItem) return;
            
            // Cek apakah item sudah ada di keranjang
            const existingItemIndex = cart.findIndex(item => item.id === itemId);
            
            if (existingItemIndex >= 0) {
                // Jika sudah ada, tambah quantity
                cart[existingItemIndex].quantity += 1;
            } else {
                // Jika belum ada, tambah item baru
                cart.push({
                    ...menuItem,
                    quantity: 1
                });
            }
            
            // Update cart di localStorage
            localStorage.setItem('burgerhub_cart', JSON.stringify(cart));
            
            // Update UI
            updateCart();
            
            // Show notification
            showNotification(`${menuItem.name} telah ditambahkan ke keranjang!`);
        }

        // Update tampilan keranjang
        function updateCart() {
            // Update cart count
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCountElement.textContent = totalItems;
            
            // Update cart items
            renderCartItems();
            
            // Update total harga
            updateCartTotal();
        }

        // Render item di keranjang
        function renderCartItems() {
            // Clear container
            cartItemsContainer.innerHTML = '';
            
            if (cart.length === 0) {
                // Tampilkan pesan keranjang kosong
                cartItemsContainer.appendChild(emptyCartElement);
                emptyCartElement.style.display = 'block';
                return;
            }
            
            // Sembunyikan pesan keranjang kosong
            emptyCartElement.style.display = 'none';
            
            // Render setiap item
            cart.forEach(item => {
                const cartItemElement = document.createElement('div');
                cartItemElement.className = 'cart-item';
                
                cartItemElement.innerHTML = `
                    <div class="cart-item-img">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">Rp ${item.price.toLocaleString()}</div>
                    </div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn decrease-btn" data-id="${item.id}">-</button>
                        <span class="cart-item-quantity">${item.quantity}</span>
                        <button class="quantity-btn increase-btn" data-id="${item.id}">+</button>
                        <button class="remove-item" data-id="${item.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                `;
                
                cartItemsContainer.appendChild(cartItemElement);
            });
            
            // Tambahkan event listeners untuk kontrol kuantitas
            document.querySelectorAll('.decrease-btn').forEach(button => {
                button.addEventListener('click', (e) => {
                    const itemId = parseInt(e.target.getAttribute('data-id'));
                    updateQuantity(itemId, -1);
                });
            });
            
            document.querySelectorAll('.increase-btn').forEach(button => {
                button.addEventListener('click', (e) => {
                    const itemId = parseInt(e.target.getAttribute('data-id'));
                    updateQuantity(itemId, 1);
                });
            });
            
            document.querySelectorAll('.remove-item').forEach(button => {
                button.addEventListener('click', (e) => {
                    const itemId = parseInt(e.target.closest('button').getAttribute('data-id'));
                    removeFromCart(itemId);
                });
            });
        }

        // Update kuantitas item di keranjang
        function updateQuantity(itemId, change) {
            const itemIndex = cart.findIndex(item => item.id === itemId);
            
            if (itemIndex >= 0) {
                cart[itemIndex].quantity += change;
                
                // Jika quantity menjadi 0, hapus item
                if (cart[itemIndex].quantity <= 0) {
                    cart.splice(itemIndex, 1);
                }
                
                // Update localStorage
                localStorage.setItem('burgerhub_cart', JSON.stringify(cart));
                
                // Update UI
                updateCart();
            }
        }

        // Hapus item dari keranjang
        function removeFromCart(itemId) {
            const itemIndex = cart.findIndex(item => item.id === itemId);
            
            if (itemIndex >= 0) {
                // Dapatkan nama item untuk notification
                const itemName = cart[itemIndex].name;
                
                // Hapus item
                cart.splice(itemIndex, 1);
                
                // Update localStorage
                localStorage.setItem('burgerhub_cart', JSON.stringify(cart));
                
                // Update UI
                updateCart();
                
                // Show notification
                showNotification(`${itemName} telah dihapus dari keranjang!`);
            }
        }

        // Update total harga keranjang
        function updateCartTotal() {
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            cartTotalElement.textContent = `Rp ${total.toLocaleString()}`;
        }

        // Fungsi checkout
        function checkout() {
            if (cart.length === 0) {
                showNotification("Keranjang Anda kosong. Tambahkan item terlebih dahulu!");
                return;
            }
            
            // Simulasi proses checkout
            showNotification("Pesanan Anda sedang diproses...", "info");
            
            // Reset cart setelah checkout
            setTimeout(() => {
                cart = [];
                localStorage.setItem('burgerhub_cart', JSON.stringify(cart));
                updateCart();
                
                showNotification("Pesanan Anda berhasil! Terima kasih telah berbelanja di BurgerHub.", "success");
                
                // Tutup modal
                cartModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }, 2000);
        }

        // Tampilkan notification
        function showNotification(message, type = "success") {
            notificationText.textContent = message;
            
            // Set warna berdasarkan type
            if (type === "success") {
                notification.style.backgroundColor = "#2ecc71";
            } else if (type === "info") {
                notification.style.backgroundColor = "#3498db";
            } else if (type === "error") {
                notification.style.backgroundColor = "#e74c3c";
            }
            
            // Tampilkan notification
            notification.classList.add('show');
            
            // Sembunyikan setelah 3 detik
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }