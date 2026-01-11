// Sample initial products data
let products = [
    {
        id: 1,
        name: 'Wireless Noise-Cancelling Headphones',
        price: 299.99,
        description: 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Features Bluetooth 5.0, built-in microphone, and comfortable memory foam ear cushions. Perfect for travel, work, or leisure listening.',
        category: 'Electronics',
        stock: 45,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop'
    },
    {
        id: 2,
        name: 'Smart Watch Pro X',
        price: 399.99,
        description: 'Advanced fitness tracking smartwatch with heart rate monitor, GPS tracking, sleep analysis, and comprehensive workout modes. Water-resistant up to 50m, AMOLED display, and 7-day battery life. Compatible with iOS and Android.',
        category: 'Electronics',
        stock: 23,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop'
    },
    {
        id: 3,
        name: 'Premium Leather Backpack',
        price: 179.99,
        description: 'Handcrafted genuine leather backpack with padded laptop compartment (fits up to 15.6"), USB charging port, and anti-theft design. Multiple organizational pockets, adjustable straps, and water-resistant treatment. Perfect for professionals and travelers.',
        category: 'Clothing',
        stock: 15,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop'
    },
    {
        id: 4,
        name: 'Programmable Coffee Maker Deluxe',
        price: 149.99,
        description: 'Professional-grade programmable coffee maker with thermal carafe, auto-brew feature, and 12-cup capacity. Features include brew strength control, 24-hour programming, automatic shut-off, and easy-clean removable parts. Makes perfect coffee every time.',
        category: 'Home & Garden',
        stock: 32,
        image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600&h=600&fit=crop'
    },
    {
        id: 5,
        name: 'Professional Yoga Mat Premium',
        price: 79.99,
        description: 'Extra thick (6mm) non-slip yoga mat made from eco-friendly TPE material. Features alignment marks, moisture-resistant surface, and includes carrying strap and bag. Perfect for yoga, pilates, meditation, and all floor exercises. Available in multiple colors.',
        category: 'Sports',
        stock: 67,
        image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=600&fit=crop'
    },
    {
        id: 6,
        name: 'Portable Bluetooth Speaker 360°',
        price: 129.99,
        description: 'Premium waterproof Bluetooth speaker with 360-degree sound coverage, 20-hour battery life, and deep bass. IPX7 waterproof rating, built-in microphone for calls, and USB-C fast charging. Perfect for outdoor adventures, parties, and travel.',
        category: 'Electronics',
        stock: 54,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=600&fit=crop'
    },
    {
        id: 7,
        name: 'Stainless Steel Water Bottle',
        price: 34.99,
        description: 'Double-wall vacuum insulated water bottle keeps drinks cold for 24 hours or hot for 12 hours. Made from premium 18/8 stainless steel, BPA-free, leak-proof design. Wide mouth opening for easy cleaning and ice cubes. 32oz capacity.',
        category: 'Sports',
        stock: 89,
        image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=600&fit=crop'
    },
    {
        id: 8,
        name: 'Wireless Gaming Mouse RGB',
        price: 89.99,
        description: 'High-precision wireless gaming mouse with 16,000 DPI sensor, customizable RGB lighting, and 8 programmable buttons. Features rechargeable battery (70-hour life), ultra-fast wireless connection, and ergonomic design for extended gaming sessions.',
        category: 'Electronics',
        stock: 41,
        image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&h=600&fit=crop'
    },
    {
        id: 9,
        name: 'Cotton Casual T-Shirt Pack',
        price: 49.99,
        description: 'Pack of 5 premium 100% organic cotton t-shirts in assorted colors. Pre-shrunk, breathable fabric with reinforced seams. Classic fit suitable for everyday wear. Machine washable and maintains shape after multiple washes. Available in S-XXL.',
        category: 'Clothing',
        stock: 156,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop'
    },
    {
        id: 10,
        name: 'Bestseller Fiction Novel Collection',
        price: 59.99,
        description: 'Curated collection of 3 award-winning contemporary fiction novels. Includes hardcover editions with dust jackets. Perfect for book clubs or personal reading. Features diverse authors and compelling storytelling that spans different genres and themes.',
        category: 'Books',
        stock: 28,
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&h=600&fit=crop'
    },
    {
        id: 11,
        name: 'Indoor Plant Growing Kit',
        price: 44.99,
        description: 'Complete indoor herb garden kit with LED grow light, self-watering system, and organic seeds (basil, mint, parsley). Automated watering and lighting ensure optimal growth. Quiet operation, space-saving design, perfect for apartments and kitchens.',
        category: 'Home & Garden',
        stock: 37,
        image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600&h=600&fit=crop'
    },
    {
        id: 12,
        name: 'Running Shoes Performance Elite',
        price: 159.99,
        description: 'Professional running shoes with responsive cushioning, breathable mesh upper, and durable rubber outsole. Features advanced shock absorption, arch support, and reflective elements for low-light visibility. Engineered for long-distance running and daily training.',
        category: 'Sports',
        stock: 73,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop'
    }
];

// Load products from localStorage if available
function loadProducts() {
    const saved = localStorage.getItem('products');
    if (saved) {
        products = JSON.parse(saved);
    }
}

// Save products to localStorage
function saveProducts() {
    localStorage.setItem('products', JSON.stringify(products));
}

// Initialize products on page load
loadProducts();