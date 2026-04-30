        // Product Data
        const products = [
            {
                id: 1,
                name: "Air Jordan 1 Low Black/White",
                brand: "Nike",
                price: 89.99,
                originalPrice: 129.99,
                image: "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/1e813d649-2cdb-4f42-b302-d23dc5156d06.png",
                images: [
                    "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/1e813d649-2cdb-4f42-b302-d23dc5156d06.png",
                    "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/1c0e076d2-017b-435e-8928-bd2f8771e440.png",
                    "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/1f2321210-c956-418b-9afd-acd3aea71077.png"
                ],
                sizes: [38, 39, 40, 41, 42, 43, 44, 45],
                badge: "Hot",
                desc: "The iconic Air Jordan 1 Low in classic black and white. Premium leather construction with the legendary Nike swoosh. A timeless design that pairs with any outfit."
            },
            {
                id: 2,
                name: "Air Jordan 1 High White/Black",
                brand: "Nike",
                price: 94.99,
                originalPrice: 139.99,
                image: "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/1c0e076d2-017b-435e-8928-bd2f8771e440.png",
                images: [
                    "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/1c0e076d2-017b-435e-8928-bd2f8771e440.png",
                    "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/1e813d649-2cdb-4f42-b302-d23dc5156d06.png"
                ],
                sizes: [38, 39, 40, 41, 42, 43, 44],
                badge: "New",
                desc: "Classic high-top silhouette in clean white and black. Premium materials, comfortable fit, and iconic Jordan branding. The shoe that started it all."
            },
            {
                id: 3,
                name: "Air Jordan 1 Low Black/Red",
                brand: "Nike",
                price: 99.99,
                originalPrice: 149.99,
                image: "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/1f2321210-c956-418b-9afd-acd3aea71077.png",
                images: [
                    "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/1f2321210-c956-418b-9afd-acd3aea71077.png",
                    "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/1e813d649-2cdb-4f42-b302-d23dc5156d06.png"
                ],
                sizes: [39, 40, 41, 42, 43, 44, 45],
                badge: "-33%",
                desc: "The legendary Bred colorway in low-top form. Black leather with bold red accents. A must-have for any sneaker collection."
            },
            {
                id: 4,
                name: "Nike Dunk Low White/Blue",
                brand: "Nike",
                price: 79.99,
                originalPrice: 119.99,
                image: "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/1a9640c8c-6bae-4fba-8f95-a844eac196a1.png",
                images: [
                    "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/1a9640c8c-6bae-4fba-8f95-a844eac196a1.png",
                    "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/1db57f3c4-74ba-4eb2-920d-ffd30f93f015.png"
                ],
                sizes: [38, 39, 40, 41, 42, 43, 44],
                badge: "",
                desc: "Clean white base with striking blue overlays. The Nike Dunk Low is a streetwear staple that never goes out of style."
            },
            {
                id: 5,
                name: "Retro Low Cream/Brown",
                brand: "Puma",
                price: 69.99,
                originalPrice: 99.99,
                image: "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/171a4b0ae-6af7-43d3-b1b5-94f28b81e22d.png",
                images: [
                    "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/171a4b0ae-6af7-43d3-b1b5-94f28b81e22d.png"
                ],
                sizes: [39, 40, 41, 42, 43, 44],
                badge: "Sale",
                desc: "Vintage-inspired cream and brown colorway with suede and leather mix. Retro vibes with modern comfort."
            },
            {
                id: 6,
                name: "Adidas Yeezy 350 Grey",
                brand: "Adidas",
                price: 119.99,
                originalPrice: 179.99,
                image: "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/115e64692-a1c4-4652-9b8c-75d9e06dd955.png",
                images: [
                    "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/115e64692-a1c4-4652-9b8c-75d9e06dd955.png"
                ],
                sizes: [39, 40, 41, 42, 43, 44, 45],
                badge: "Hot",
                desc: "The iconic Yeezy 350 in versatile grey. Primeknit upper with boost cushioning for unmatched comfort."
            },
            {
                id: 7,
                name: "New Balance 550 White/Green",
                brand: "New Balance",
                price: 84.99,
                originalPrice: 129.99,
                image: "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/18164d464-9d51-4180-8b50-9ab4070c4e41.png",
                images: [
                    "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/18164d464-9d51-4180-8b50-9ab4070c4e41.png"
                ],
                sizes: [38, 39, 40, 41, 42, 43, 44],
                badge: "New",
                desc: "Classic New Balance 550 in fresh white and green. Retro basketball silhouette with premium leather and suede."
            },
            {
                id: 8,
                name: "Nike Air Force 1 White",
                brand: "Nike",
                price: 74.99,
                originalPrice: 109.99,
                image: "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/1db57f3c4-74ba-4eb2-920d-ffd30f93f015.png",
                images: [
                    "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/1db57f3c4-74ba-4eb2-920d-ffd30f93f015.png",
                    "https://image.qwenlm.ai/public_source/a9d9d4c0-3d2b-4b2d-a79a-9707ace82d0c/1c0e076d2-017b-435e-8928-bd2f8771e440.png"
                ],
                sizes: [38, 39, 40, 41, 42, 43, 44, 45],
                badge: "",
                desc: "The timeless Air Force 1 in triple white. Clean, versatile, and always in style. A wardrobe essential."
            }
        ];

        // State
        let cart = JSON.parse(localStorage.getItem('urbanzone_cart') || '[]');
        let currentProduct = null;
        let selectedSize = null;
        let activeBrand = 'all';
        let activeSize = null;
        let activePriceRange = 'all';

        // WhatsApp number (change this to your actual number)
        const WHATSAPP_NUMBER = '1234567890';

        // Navigation
        function navigateTo(page) {
            document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
            document.getElementById('page-' + page).classList.add('active');

            document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
            document.querySelector(`.nav-links a[data-page="${page}"]`)?.classList.add('active');

            window.scrollTo({ top: 0, behavior: 'smooth' });

            if (page === 'shop') {
                renderShopProducts();
            }
        }

        // Mobile Menu
        function toggleMobileMenu() {
            const menu = document.getElementById('mobileMenu');
            const hamburger = document.getElementById('hamburger');
            menu.classList.toggle('show');
            hamburger.classList.toggle('active');
        }

        function closeMobileMenu() {
            document.getElementById('mobileMenu').classList.remove('show');
            document.getElementById('hamburger').classList.remove('active');
        }

        // Render Product Card
        function createProductCard(product) {
            const discount = Math.round((1 - product.price / product.originalPrice) * 100);
            return `
                <div class="product-card" onclick="openProduct(${product.id})">
                    <div class="product-card-img">
                        <img src="${product.image}" alt="${product.name}" loading="lazy">
                        ${product.badge ? `<div class="product-card-badge">${product.badge}</div>` : ''}
                        <button class="product-card-quick" onclick="event.stopPropagation(); openProduct(${product.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                    <div class="product-card-info">
                        <div class="product-card-brand">${product.brand}</div>
                        <div class="product-card-name">${product.name}</div>
                        <div class="product-card-price">
                            <span class="current">$${product.price.toFixed(2)}</span>
                            <span class="original">$${product.originalPrice.toFixed(2)}</span>
                        </div>
                        <div class="product-card-sizes">
                            ${product.sizes.slice(0, 5).map(s => `<span class="size-dot">${s}</span>`).join('')}
                            ${product.sizes.length > 5 ? `<span class="size-dot">+${product.sizes.length - 5}</span>` : ''}
                        </div>
                    </div>
                </div>
            `;
        }

        // Featured Products
        function renderFeatured() {
            const grid = document.getElementById('featuredGrid');
            const featured = products.slice(0, 4);
            grid.innerHTML = featured.map(p => createProductCard(p)).join('');
        }

        // Shop Products
        function renderShopProducts() {
            let filtered = [...products];

            if (activeBrand !== 'all') {
                filtered = filtered.filter(p => p.brand === activeBrand);
            }
            if (activeSize) {
                filtered = filtered.filter(p => p.sizes.includes(parseInt(activeSize)));
            }
            if (activePriceRange !== 'all') {
                if (activePriceRange === 'under-100') filtered = filtered.filter(p => p.price < 100);
                else if (activePriceRange === '100-150') filtered = filtered.filter(p => p.price >= 100 && p.price <= 150);
                else if (activePriceRange === 'over-150') filtered = filtered.filter(p => p.price > 150);
            }

            document.getElementById('shopCount').textContent = `Showing ${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;
            document.getElementById('shopGrid').innerHTML = filtered.map(p => createProductCard(p)).join('');
        }

        // Filters
        function filterByBrand(brand, el) {
            activeBrand = brand;
            document.querySelectorAll('.filter-group:first-child .filter-option').forEach(o => o.classList.remove('active'));
            el.classList.add('active');
            renderShopProducts();
        }

        function filterBySize(size, el) {
            if (activeSize === size) {
                activeSize = null;
                el.classList.remove('active');
            } else {
                activeSize = size;
                document.querySelectorAll('.filter-size-btn').forEach(b => b.classList.remove('active'));
                el.classList.add('active');
            }
            renderShopProducts();
        }

        function filterByPrice(range, el) {
            activePriceRange = range;
            document.querySelectorAll('.filter-group:nth-child(3) .filter-option').forEach(o => o.classList.remove('active'));
            el.classList.add('active');
            renderShopProducts();
        }

        function sortProducts(value) {
            let sorted = [...products];
            if (value === 'price-low') sorted.sort((a, b) => a.price - b.price);
            else if (value === 'price-high') sorted.sort((a, b) => b.price - a.price);
            else if (value === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name));
            products.length = 0;
            products.push(...sorted);
            renderShopProducts();
        }

        function toggleFilters() {
            document.getElementById('shopFilters').classList.toggle('mobile-show');
        }

        // Product Detail
        function openProduct(id) {
            currentProduct = products.find(p => p.id === id);
            selectedSize = null;

            if (!currentProduct) return;

            document.getElementById('productMainImg').src = currentProduct.image;
            document.getElementById('productBrand').textContent = currentProduct.brand.toUpperCase();
            document.getElementById('productName').textContent = currentProduct.name;
            document.getElementById('productPrice').textContent = `$${currentProduct.price.toFixed(2)}`;
            document.getElementById('productOriginal').textContent = `$${currentProduct.originalPrice.toFixed(2)}`;
            const discount = Math.round((1 - currentProduct.price / currentProduct.originalPrice) * 100);
            document.getElementById('productDiscount').textContent = `-${discount}%`;
            document.getElementById('productDesc').textContent = currentProduct.desc;

            // Thumbnails
            const thumbContainer = document.getElementById('productThumbnails');
            thumbContainer.innerHTML = currentProduct.images.map((img, i) => `
                <div class="product-thumb ${i === 0 ? 'active' : ''}" onclick="changeMainImage('${img}', this)">
                    <img src="${img}" alt="Thumbnail">
                </div>
            `).join('');

            // Sizes
            const sizeContainer = document.getElementById('productSizes');
            sizeContainer.innerHTML = currentProduct.sizes.map(s => `
                <button class="product-size-btn" onclick="selectSize(${s}, this)">${s}</button>
            `).join('');

            navigateTo('product');
        }

        function changeMainImage(src, el) {
            document.getElementById('productMainImg').src = src;
            document.querySelectorAll('.product-thumb').forEach(t => t.classList.remove('active'));
            el.classList.add('active');
        }

        function selectSize(size, el) {
            selectedSize = size;
            document.querySelectorAll('.product-size-btn').forEach(b => b.classList.remove('active'));
            el.classList.add('active');
        }

        // Cart
        function addToCartFromDetail() {
            if (!currentProduct) return;
            if (!selectedSize) {
                showToast('Please select a size first!');
                return;
            }
            addToCart(currentProduct, selectedSize);
        }

        function addToCart(product, size) {
            const existing = cart.find(item => item.id === product.id && item.size === size);
            if (existing) {
                existing.qty += 1;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    brand: product.brand,
                    price: product.price,
                    image: product.image,
                    size: size,
                    qty: 1
                });
            }
            saveCart();
            updateCartUI();
            showToast(`${product.name} (Size ${size}) added to cart!`);
        }

        function removeFromCart(index) {
            cart.splice(index, 1);
            saveCart();
            updateCartUI();
        }

        function updateQty(index, delta) {
            cart[index].qty += delta;
            if (cart[index].qty <= 0) {
                cart.splice(index, 1);
            }
            saveCart();
            updateCartUI();
        }

        function saveCart() {
            localStorage.setItem('urbanzone_cart', JSON.stringify(cart));
        }

        function updateCartUI() {
            const badge = document.getElementById('cartBadge');
            const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
            badge.textContent = totalItems;
            badge.classList.toggle('show', totalItems > 0);

            const cartItemsEl = document.getElementById('cartItems');
            const cartEmpty = document.getElementById('cartEmpty');
            const cartFooter = document.getElementById('cartFooter');

            if (cart.length === 0) {
                cartEmpty.style.display = 'block';
                cartFooter.style.display = 'none';
                cartItemsEl.innerHTML = '';
                cartItemsEl.appendChild(cartEmpty);
                return;
            }

            cartEmpty.style.display = 'none';
            cartFooter.style.display = 'block';

            let html = '';
            cart.forEach((item, index) => {
                html += `
                    <div class="cart-item">
                        <div class="cart-item-img">
                            <img src="${item.image}" alt="${item.name}">
                        </div>
                        <div class="cart-item-details">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-variant">Size: ${item.size} | ${item.brand}</div>
                            <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
                        </div>
                        <div class="cart-item-actions">
                            <button class="cart-item-remove" onclick="removeFromCart(${index})"><i class="fas fa-trash-alt"></i></button>
                            <div class="cart-item-qty">
                                <button class="cart-qty-btn" onclick="updateQty(${index}, -1)">−</button>
                                <span class="cart-qty-num">${item.qty}</span>
                                <button class="cart-qty-btn" onclick="updateQty(${index}, 1)">+</button>
                            </div>
                        </div>
                    </div>
                `;
            });
            cartItemsEl.innerHTML = html;

            const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
            document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
        }

        function toggleCart() {
            document.getElementById('cartOverlay').classList.toggle('show');
            document.getElementById('cartSidebar').classList.toggle('show');
            document.body.style.overflow = document.getElementById('cartSidebar').classList.contains('show') ? 'hidden' : '';
        }

        // WhatsApp Order
        function checkoutWhatsApp() {
            if (cart.length === 0) return;

            let message = "🛒 *New Order from UrbanZone*\n\n";
            message += "━━━━━━━━━━━━━━━━━━\n";
            cart.forEach(item => {
                message += ` *${item.name}*\n`;
                message += `   Size: ${item.size} | Qty: ${item.qty} | $${(item.price * item.qty).toFixed(2)}\n\n`;
            });
            const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
            message += "━━━━━━━━━━━━━━━━━━\n";
            message += ` *Total: $${total.toFixed(2)}*\n\n`;
            message += " Payment: Cash on Delivery\n";
            message += "📦 Shipping: Fast Delivery (1-3 days)\n\n";
            message += "Please confirm my order. Thank you! 🙏";

            const encoded = encodeURIComponent(message);
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank');
        }

        function orderNowWhatsApp() {
            if (!currentProduct) return;
            if (!selectedSize) {
                showToast('Please select a size first!');
                return;
            }

            let message = "🛒 *Order from UrbanZone*\n\n";
            message += `👟 *${currentProduct.name}*\n`;
            message += `   Brand: ${currentProduct.brand}\n`;
            message += `   Size: ${selectedSize}\n`;
            message += `   Price: $${currentProduct.price.toFixed(2)}\n\n`;
            message += "💵 Payment: Cash on Delivery\n";
            message += "📦 Shipping: Fast Delivery (1-3 days)\n\n";
            message += "Please confirm my order. Thank you! 🙏";

            const encoded = encodeURIComponent(message);
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank');
        }

        // Toast
        function showToast(text) {
            const toast = document.getElementById('toast');
            document.getElementById('toastText').textContent = text;
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 3000);
        }

        // Scroll Effects
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            const backToTop = document.getElementById('backToTop');

            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            if (window.scrollY > 500) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }

            // Animate on scroll
            document.querySelectorAll('.animate-on-scroll').forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight - 100) {
                    el.classList.add('visible');
                }
            });
        });

        // Initialize
        document.addEventListener('DOMContentLoaded', () => {
            renderFeatured();
            renderShopProducts();
            updateCartUI();

            // Trigger initial animations
            setTimeout(() => {
                document.querySelectorAll('.animate-on-scroll').forEach(el => {
                    const rect = el.getBoundingClientRect();
                    if (rect.top < window.innerHeight) {
                        el.classList.add('visible');
                    }
                });
            }, 100);
        });