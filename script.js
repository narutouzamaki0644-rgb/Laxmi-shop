const products = [
    { id: 1, name: "Temple Gold Necklace", price: "₹1,45,000", img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=500&q=60", desc: "A majestic temple-inspired gold necklace with intricate craftsmanship." },
    { id: 2, name: "Diamond Solitaire Ring", price: "₹85,000", img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=500&q=60", desc: "Hand-picked 1-carat diamond set in a premium 18k white gold band." },
    { id: 3, name: "Antique Kundan Earrings", price: "₹42,000", img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=500&q=60", desc: "Traditional Kundan earrings featuring meenakari work and pearls." },
    { id: 4, name: "Emerald Gold Bracelet", price: "₹68,000", img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=500&q=60", desc: "Sleek gold chain bracelet adorned with natural emerald stones." },
    { id: 5, name: "Ruby Choker Set", price: "₹2,10,000", img: "https://images.unsplash.com/photo-1512163143273-bde0e3cc7418?auto=format&fit=crop&w=500&q=60", desc: "A statement choker set featuring deep red rubies and gold filigree." },
    { id: 6, name: "Rose Gold Bangles", price: "₹95,000", img: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=500&q=60", desc: "Set of 4 rose gold bangles with a modern diamond-cut finish." },
    { id: 7, name: "Pearl Drop Pendant", price: "₹18,500", img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=500&q=60", desc: "Minimalist freshwater pearl drop on a delicate 22k gold chain." },
    { id: 8, name: "Gothic Black Diamond Ring", price: "₹55,000", img: "https://images.unsplash.com/photo-1603561591411-0e7320b97d33?auto=format&fit=crop&w=500&q=60", desc: "Unique black diamond solitaire for a bold, modern look." },
    { id: 9, name: "Platinum Wedding Band", price: "₹35,000", img: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=500&q=60", desc: "A timeless platinum band designed for lifelong durability." },
    { id: 10, name: "Gold Jhumka Earrings", price: "₹72,000", img: "https://images.unsplash.com/photo-1630019058373-51ad0e26d759?auto=format&fit=crop&w=500&q=60", desc: "Traditional 22k gold Jhumkas with delicate floral carvings." }
];

const productGrid = document.getElementById('productGrid');
const modal = document.getElementById('productModal');
const closeBtn = document.querySelector('.close-btn');

// Generate Product Cards
products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.img}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="price">${product.price}</p>
    `;
    card.onclick = () => openModal(product);
    productGrid.appendChild(card);
});

// Modal Logic
function openModal(product) {
    document.getElementById('modalImg').src = product.img;
    document.getElementById('modalTitle').innerText = product.name;
    document.getElementById('modalDesc').innerText = product.desc;
    document.getElementById('modalPrice').innerText = product.price;
    modal.style.display = "block";
}

closeBtn.onclick = () => modal.style.display = "none";

window.onclick = (event) => {
    if (event.target == modal) {
        modal.style.display = "none";
    }
};