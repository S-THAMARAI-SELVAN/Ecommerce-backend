import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CATEGORIES = ['Mobiles', 'Fashion', 'Electronics', 'Home', 'Appliances', 'Toys', 'Furniture'];

const BRANDS = {
  Mobiles: ['Apple', 'Samsung', 'Google', 'OnePlus', 'Xiaomi', 'Motorola'],
  Fashion: ['Nike', 'Adidas', 'Puma', 'Levi\'s', 'Zara', 'H&M'],
  Electronics: ['Sony', 'Bose', 'Dell', 'HP', 'Apple', 'Lenovo'],
  Home: ['IKEA', 'Philips', 'Bosch', 'Dyson', 'Shark', 'Ninja'],
  Appliances: ['LG', 'Samsung', 'Whirlpool', 'Panasonic', 'GE'],
  Toys: ['LEGO', 'Hasbro', 'Mattel', 'Fisher-Price', 'Nerf'],
  Furniture: ['Ashley', 'Wayfair', 'West Elm', 'IKEA', 'Pottery Barn']
};

const TEMPLATES = {
  Mobiles: [
    { text: "{brand} {model} Pro Max (512GB)", keyword: "smartphone" },
    { text: "{brand} {model} Ultra 5G", keyword: "smartphone" },
    { text: "{brand} {model} Mini (128GB)", keyword: "smartphone" },
    { text: "{brand} {model} Lite", keyword: "smartphone" },
    { text: "{brand} {model} Foldable 5G", keyword: "smartphone" }
  ],
  Fashion: [
    { text: "{brand} Classic Cotton T-Shirt", keyword: "t-shirt" },
    { text: "{brand} Slim Fit Denim Jeans", keyword: "jeans" },
    { text: "{brand} Running Sneakers", keyword: "sneakers" },
    { text: "{brand} Lightweight Jacket", keyword: "jacket" },
    { text: "{brand} Athletic Shorts", keyword: "shorts" }
  ],
  Electronics: [
    { text: "{brand} Noise Cancelling Headphones", keyword: "headphones" },
    { text: "{brand} 4K Ultra HD Monitor", keyword: "monitor" },
    { text: "{brand} Gaming Laptop (16GB RAM)", keyword: "laptop" },
    { text: "{brand} Wireless Mechanical Keyboard", keyword: "keyboard" },
    { text: "{brand} Smart Fitness Watch", keyword: "smartwatch" }
  ],
  Home: [
    { text: "{brand} Ceramic Non-Stick Cookware", keyword: "cookware" },
    { text: "{brand} Robot Vacuum Cleaner", keyword: "vacuum" },
    { text: "{brand} Smart Coffee Maker", keyword: "coffeemaker" },
    { text: "{brand} Air Purifier with HEPA", keyword: "purifier" },
    { text: "{brand} Stick Vacuum", keyword: "vacuum" }
  ],
  Appliances: [
    { text: "{brand} Double Door Refrigerator", keyword: "refrigerator" },
    { text: "{brand} Front Load Washing Machine", keyword: "washingmachine" },
    { text: "{brand} Microwave Oven 25L", keyword: "microwave" },
    { text: "{brand} Split Air Conditioner 1.5 Ton", keyword: "airconditioner" },
    { text: "{brand} Dishwasher with Smart Wash", keyword: "dishwasher" }
  ],
  Toys: [
    { text: "{brand} Remote Control Car", keyword: "toycar" },
    { text: "{brand} 1000-Piece Building Blocks", keyword: "lego" },
    { text: "{brand} Educational Board Game", keyword: "boardgame" },
    { text: "{brand} Action Figure Set", keyword: "actionfigure" },
    { text: "{brand} Interactive Plush Toy", keyword: "plushtoy" }
  ],
  Furniture: [
    { text: "{brand} Ergonomic Office Chair", keyword: "officechair" },
    { text: "{brand} Modern Sectional Sofa", keyword: "sofa" },
    { text: "{brand} Solid Wood Dining Table", keyword: "diningtable" },
    { text: "{brand} Minimalist TV Stand", keyword: "tvstand" },
    { text: "{brand} Memory Foam Mattress", keyword: "mattress" }
  ]
};

const MODELS = {
  Apple: ['iPhone 15', 'iPhone 14', 'MacBook Air', 'iPad Pro', 'Watch Series 9'],
  Samsung: ['Galaxy S24', 'Galaxy Z Fold5', 'Galaxy A54', 'Galaxy Tab S9'],
  Google: ['Pixel 8', 'Pixel 7a', 'Pixel Fold'],
  OnePlus: ['12', '11R', 'Nord CE 3'],
  Xiaomi: ['13 Pro', 'Redmi Note 13', 'Poco X6'],
  Motorola: ['Edge 40', 'Moto G84', 'Razr 40']
};

const IMAGES = {
  Mobiles: [
    "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80",
    "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&q=80",
    "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80",
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",
    "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=600&q=80"
  ],
  Fashion: [
    "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&q=80",
    "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80",
    "https://images.unsplash.com/photo-1489987707023-af82705b768c?w=600&q=80"
  ],
  Electronics: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80",
    "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&q=80",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80",
    "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&q=80"
  ],
  Home: [
    "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=600&q=80",
    "https://images.unsplash.com/photo-1518133680790-399fcd6a5095?w=600&q=80",
    "https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?w=600&q=80",
    "https://images.unsplash.com/photo-1584268612147-38012bb563cc?w=600&q=80",
    "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=600&q=80"
  ],
  Appliances: [
    "https://images.unsplash.com/photo-1571175432247-5c314053e4d7?w=600&q=80",
    "https://images.unsplash.com/photo-1585659722982-79614c024ca5?w=600&q=80",
    "https://images.unsplash.com/photo-1545173168-9f1947eebd01?w=600&q=80",
    "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=600&q=80",
    "https://images.unsplash.com/photo-1585250499719-798835848bb2?w=600&q=80"
  ],
  Toys: [
    "https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=600&q=80",
    "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=600&q=80",
    "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=600&q=80",
    "https://images.unsplash.com/photo-1599623560574-39d485900c95?w=600&q=80",
    "https://images.unsplash.com/photo-1558060370-d64111d52c14?w=600&q=80"
  ],
  Furniture: [
    "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=600&q=80",
    "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=600&q=80",
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
    "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&q=80"
  ]
};

const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const getRandomFloat = (min, max) => (Math.random() * (max - min) + min).toFixed(2);
const getRandomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];
const generateObjectId = () => {
    const timestamp = Math.floor(new Date().getTime() / 1000).toString(16);
    const objectId = timestamp + 'xxxxxxxxxxxxxxxx'.replace(/[x]/g, () => {
        return Math.floor(Math.random() * 16).toString(16);
    }).toLowerCase();
    return objectId.substring(0, 24);
};

const generateProducts = () => {
  const products = [];
  const imageMap = JSON.parse(fs.readFileSync(path.join(__dirname, 'imageMap.json'), 'utf-8'));
  const keywordTracker = {};
  
  CATEGORIES.forEach(category => {
    // Generate 55 products for each category
    for (let i = 0; i < 55; i++) {
      const brand = getRandomElement(BRANDS[category]);
      const templateObj = getRandomElement(TEMPLATES[category]);
      
      let name = templateObj.text.replace("{brand}", brand);
      if (name.includes("{model}")) {
        const model = MODELS[brand] ? getRandomElement(MODELS[brand]) : "Pro 2";
        name = name.replace("{model}", model);
      }
      
      const price = parseFloat(getRandomFloat(10, 1500));
      const rating = parseFloat(getRandomFloat(3.5, 5.0));
      const numReviews = getRandomInt(0, 1500);
      const countInStock = getRandomInt(0, 100);
      
      if (!keywordTracker[templateObj.keyword]) keywordTracker[templateObj.keyword] = 0;
      
      const ids = imageMap[templateObj.keyword] || [];
      const id = ids.length > 0 ? ids[keywordTracker[templateObj.keyword] % ids.length] : '1505740420928-5e560c06d30e';
      keywordTracker[templateObj.keyword]++;
      
      const image = `https://images.unsplash.com/photo-${id}?w=600&q=80`;
      
      products.push({
        _id: generateObjectId(),
        name,
        image,
        brand,
        category,
        description: `Premium quality ${category.toLowerCase()} product. Features highly durable materials and exceptional performance perfectly suited for modern needs.`,
        price,
        countInStock,
        rating,
        numReviews,
        reviews: []
      });
    }
  });
  
  // Shuffle the products array so the default order is a mix of all categories
  for (let i = products.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [products[i], products[j]] = [products[j], products[i]];
  }
  
  return products;
};

const run = () => {
  console.log("Generating products...");
  const mockProducts = generateProducts();
  
  const fileContent = `// Automatically generated file containing ${mockProducts.length} premium products\n` +
                      `const MOCK_PRODUCTS = ${JSON.stringify(mockProducts, null, 2)};\n\n` +
                      `export default MOCK_PRODUCTS;\n`;
                      
  const dataDir = path.join(__dirname, '..', 'data');
  if (!fs.existsSync(dataDir)){
      fs.mkdirSync(dataDir);
  }
  
  const outPath = path.join(dataDir, 'mockProducts.js');
  fs.writeFileSync(outPath, fileContent);
  console.log(`Successfully generated ${mockProducts.length} products to ${outPath}`);
};

run();
