const products = [
  // =========================
  // 👕 FASHION (10 PRODUCTS)
  // =========================
  {
    id: 1,
    name: "Men Casual Shirt",
    category: "Fashion",
    subCategory: "Men",
    price: 799,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
  },
  {
    id: 2,
    name: "Men Formal Shirt",
    category: "Fashion",
    subCategory: "Men",
    price: 999,
    image: "https://images.unsplash.com/photo-1593032465171-8f3a9a1c5d2d"
  },
  {
    id: 3,
    name: "Men Jeans",
    category: "Fashion",
    subCategory: "Men",
    price: 1299,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d"
  },
  {
    id: 4,
    name: "Men Jacket",
    category: "Fashion",
    subCategory: "Men",
    price: 1999,
    image: "https://images.unsplash.com/photo-1520975693411-b2c7b3b3a7b2"
  },
  {
    id: 5,
    name: "Men Hoodie",
    category: "Fashion",
    subCategory: "Men",
    price: 1499,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7"
  },

  {
    id: 6,
    name: "Women Dress",
    category: "Fashion",
    subCategory: "Women",
    price: 1499,
    image: "https://images.unsplash.com/photo-1520975922284-3f2c1d5c9b4f"
  },
  {
    id: 7,
    name: "Women Top",
    category: "Fashion",
    subCategory: "Women",
    price: 899,
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38"
  },
  {
    id: 8,
    name: "Women Kurti",
    category: "Fashion",
    subCategory: "Women",
    price: 1199,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90"
  },
  {
    id: 9,
    name: "Women Saree",
    category: "Fashion",
    subCategory: "Women",
    price: 2499,
    image: "https://images.unsplash.com/photo-1602810318383-2a6c7c2c2c2c"
  },
  {
    id: 10,
    name: "Women Jeans",
    category: "Fashion",
    subCategory: "Women",
    price: 1299,
    image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb"
  },

  // =========================
  // 📱 ELECTRONICS (10 PRODUCTS)
  // =========================
  {
    id: 11,
    name: "iPhone 15",
    category: "Electronics",
    subCategory: "Mobile",
    price: 79999,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },
  {
    id: 12,
    name: "Samsung Galaxy S23",
    category: "Electronics",
    subCategory: "Mobile",
    price: 59999,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97"
  },
  {
    id: 13,
    name: "OnePlus 11",
    category: "Electronics",
    subCategory: "Mobile",
    price: 49999,
    image: "https://images.unsplash.com/photo-1598327105921-3b7a0a1f2a3c"
  },
  {
    id: 14,
    name: "Google Pixel",
    category: "Electronics",
    subCategory: "Mobile",
    price: 64999,
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5"
  },
  {
    id: 15,
    name: "Xiaomi Phone",
    category: "Electronics",
    subCategory: "Mobile",
    price: 29999,
    image: "https://images.unsplash.com/photo-1512499617640-c2f999098c9e"
  },

  {
    id: 16,
    name: "AirPods Pro",
    category: "Electronics",
    subCategory: "Audio",
    price: 24999,
    image: "https://images.unsplash.com/photo-1585386959984-a41552231693"
  },
  {
    id: 17,
    name: "Bluetooth Speaker",
    category: "Electronics",
    subCategory: "Audio",
    price: 1999,
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab"
  },
  {
    id: 18,
    name: "Sony Headphones",
    category: "Electronics",
    subCategory: "Audio",
    price: 5999,
    image: "https://images.unsplash.com/photo-1518441902117-f0a8c7a7e7b6"
  },
  {
    id: 19,
    name: "JBL Earbuds",
    category: "Electronics",
    subCategory: "Audio",
    price: 2999,
    image: "https://images.unsplash.com/photo-1585386959984-a41552231693"
  },
  {
    id: 20,
    name: "Boat Headphones",
    category: "Electronics",
    subCategory: "Audio",
    price: 1999,
    image: "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a"
  },

  // =========================
  // 💍 ACCESSORIES (10 PRODUCTS)
  // =========================
  {
    id: 21,
    name: "Gold Necklace",
    category: "Accessories",
    subCategory: "Jewellery",
    price: 5999,
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed"
  },
  {
    id: 22,
    name: "Diamond Ring",
    category: "Accessories",
    subCategory: "Jewellery",
    price: 9999,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e"
  },
  {
    id: 23,
    name: "Silver Bracelet",
    category: "Accessories",
    subCategory: "Jewellery",
    price: 2999,
    image: "https://images.unsplash.com/photo-1603565816030-6b389eeb23cb"
  },

  {
    id: 24,
    name: "Hair Clips Set",
    category: "Accessories",
    subCategory: "Hair",
    price: 199,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348"
  },
  {
    id: 25,
    name: "Hair Band Stylish",
    category: "Accessories",
    subCategory: "Hair",
    price: 149,
    image: "https://images.unsplash.com/photo-1596704017254-9b2f5f5a4b2d"
  },

  {
    id: 26,
    name: "Leather Hand Bag",
    category: "Accessories",
    subCategory: "Bags",
    price: 1299,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3"
  },
  {
    id: 27,
    name: "Travel Backpack",
    category: "Accessories",
    subCategory: "Bags",
    price: 1899,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62"
  },
  {
    id: 28,
    name: "Mini Sling Bag",
    category: "Accessories",
    subCategory: "Bags",
    price: 999,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7"
  }
];

export default products;