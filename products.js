/* ==========================================
   XRENON SHOP - 500 PRODUCT DATABASE
   10 Categories | 50 Products Each
========================================== */

const catalog = [
{
category:"Phones",
brands:["Samsung","Apple","Tecno","Infinix","Xiaomi","Oppo","Vivo","Nokia","Realme","Google"],
base:8000,
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
items:[
"Galaxy A15","Galaxy A25","Galaxy A35","Galaxy A55","Galaxy S24","Galaxy S24 Ultra","Galaxy S23 FE","Galaxy Z Flip","Galaxy Z Fold","Galaxy M15",
"iPhone 11","iPhone 12","iPhone 13","iPhone 14","iPhone 15","iPhone 15 Pro","iPhone 16","iPhone 16 Pro Max","iPhone SE","iPhone 14 Plus",
"Spark 20","Spark 20 Pro","Camon 20","Camon 30","Phantom V Flip","Pova 5","Pova 6","Pop 8","Hot 40","Note 40",
"Redmi 12","Redmi 13","Redmi Note 13","Redmi Note 13 Pro","Redmi 13C","Poco X6","Poco F6","Xiaomi 14","Reno 11","Reno 12",
"Oppo A58","Oppo A78","Vivo Y27","Vivo V30","Nokia G22","Nokia C32","Realme C55","Realme 12","Pixel 7","Pixel 8"
]},
{
category:"Computers",
brands:["HP","Dell","Lenovo","Apple","Asus","Acer","Microsoft","MSI","Samsung","Huawei"],
base:25000,
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
items:[
"Pavilion 15","EliteBook 840","ProBook 450","Envy x360","Victus Gaming","Omen 16","Spectre x360","Chromebook 14","ZBook Studio","EliteBook 850",
"Latitude 5420","Latitude 7430","Inspiron 15","Inspiron 14","XPS 13","XPS 15","Vostro 3520","Precision 5570","Alienware M16","G15 Gaming",
"IdeaPad 3","IdeaPad Slim 5","ThinkPad X1","ThinkPad T14","ThinkBook 15","Legion 5","Legion 7","Yoga 7","Yoga Slim 7","Chromebook Duet",
"MacBook Air M1","MacBook Air M2","MacBook Air M3","MacBook Pro 14","MacBook Pro 16","Mac Mini","Mac Studio","ROG Zephyrus","TUF Gaming F15","Vivobook 15",
"Aspire 5","Swift 3","Surface Laptop 5","Surface Pro 9","MSI Katana","MSI Modern 15","Galaxy Book 3","Galaxy Book 4","MateBook D15","MateBook X Pro"
]},
{
category:"Fashion",
brands:["Nike","Adidas","Zara","H&M","Gucci","Levi's","Puma","Tommy Hilfiger","Calvin Klein","Kitenge Collection"],
base:1000,
image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
items:[
"Men's Casual Shirt","Women's Summer Dress","Slim Fit Jeans","Classic Denim Jacket","Cotton T-Shirt","Men's Formal Suit","Women's Blazer","Hooded Sweatshirt","Graphic T-Shirt","Polo Shirt",
"Cargo Trousers","Chino Pants","Leather Jacket","Winter Coat","Summer Skirt","Maxi Dress","Bodycon Dress","Evening Gown","Sports Leggings","Track Suit",
"Men's Shorts","Women's Shorts","Formal Trousers","Knit Sweater","Cardigan","Traditional Kitenge Dress","African Print Shirt","Kitenge Skirt","Dashiki Shirt","Ankara Jacket",
"Office Dress","Casual Jumpsuit","Denim Shorts","Wide Leg Pants","Linen Shirt","Bomber Jacket","Rain Jacket","Puffer Jacket","V-Neck Shirt","Flannel Shirt",
"Kids' Outfit","Baby Romper","Maternity Dress","Wedding Guest Dress","Party Dress","Beach Wear","Tracksuit Set","Summer Top","Traditional Kaftan","Fashion Hoodie"
]},
{
category:"Shoes",
brands:["Nike","Adidas","Puma","Reebok","New Balance","Converse","Vans","Bata","Clarks","Skechers"],
base:1500,
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
items:[
"Air Max Sneakers","Air Force Sneakers","Jordan Basketball Shoes","Running Shoes","Walking Shoes","Training Shoes","Football Boots","Basketball Shoes","Classic White Sneakers","Casual Sneakers",
"Leather Formal Shoes","Oxford Shoes","Derby Shoes","Men's Loafers","Women's Loafers","High Heel Shoes","Ladies Sandals","Flat Shoes","Ballet Flats","Ankle Boots",
"Winter Boots","Hiking Boots","Chelsea Boots","Sports Slides","Beach Sandals","Flip Flops","School Shoes","Kids Sneakers","Baby Shoes","Canvas Shoes",
"Skateboarding Shoes","Tennis Shoes","Golf Shoes","Trail Running Shoes","Work Boots","Safety Shoes","Wedge Sandals","Platform Shoes","Clogs","Espadrilles",
"Slip On Sneakers","High Top Sneakers","Low Top Sneakers","Gym Shoes","Cross Training Shoes","Leather Sandals","Formal Heels","Fashion Boots","Soccer Cleats","Walking Sandals"
]},
{
category:"Beauty",
brands:["Nivea","Dove","L'Oreal","Garnier","CeraVe","Neutrogena","Maybelline","MAC","Vaseline","Garnier"],
base:250,
image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
items:[
"Moisturizing Body Lotion","Face Moisturizer","Vitamin C Serum","Hyaluronic Acid Serum","Sunscreen SPF 50","Face Wash","Body Wash","Shower Gel","Body Scrub","Lip Balm",
"Foundation","Liquid Concealer","Face Powder","Mascara","Eyeliner","Lipstick","Lip Gloss","Makeup Primer","Setting Spray","Blush Palette",
"Eye Shadow Palette","Makeup Brushes","Makeup Remover","Micellar Water","Hair Shampoo","Hair Conditioner","Hair Mask","Hair Oil","Hair Gel","Hair Spray",
"Deodorant Spray","Roll On Deodorant","Perfume","Body Mist","Hand Cream","Foot Cream","Petroleum Jelly","Face Toner","Acne Cleanser","Night Cream",
"Day Cream","Cleansing Balm","Beauty Sponge","Nail Polish","Nail Care Kit","Hair Dryer","Hair Straightener","Electric Shaver","Beard Oil","Men's Face Wash"
]},
{
category:"Home Appliances",
brands:["Samsung","LG","Hisense","Sony","Ramtons","Mika","Von","Philips","Bosch","TCL"],
base:3000,
image:"https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600",
items:[
"Double Door Refrigerator","Single Door Fridge","Chest Freezer","Microwave Oven","Electric Oven","Gas Cooker","Electric Cooker","Induction Cooker","Air Fryer","Rice Cooker",
"Electric Kettle","Coffee Maker","Blender","Food Processor","Toaster","Sandwich Maker","Washing Machine","Tumble Dryer","Dishwasher","Vacuum Cleaner",
"Smart Television 32 Inch","Smart Television 43 Inch","Smart Television 50 Inch","Smart Television 55 Inch","Soundbar","Home Theatre","Bluetooth Speaker","Standing Fan","Table Fan","Ceiling Fan",
"Air Conditioner","Water Dispenser","Electric Iron","Steam Iron","Water Heater","Electric Pressure Cooker","Deep Fryer","Juicer","Meat Grinder","Hand Mixer",
"Garment Steamer","Portable Heater","Room Humidifier","Dehumidifier","Hair Dryer","Electric Shaver","Digital Kitchen Scale","Coffee Grinder","Food Warmer","Air Purifier"
]},
{
category:"Groceries",
brands:["Nestle","Brookside","Blue Band","Coca-Cola","KCC","Kellogg's","Unilever","Royco","Unga","Kenylon"],
base:50,
image:"https://images.unsplash.com/photo-1542838132-92c53300491e?w=600",
items:[
"Milk 500ml","Fresh Milk 1 Litre","Long Life Milk","Mala Fermented Milk","Mursik Traditional Milk","Yoghurt Vanilla","Yoghurt Strawberry","Cheddar Cheese","Butter 500g","Blue Band Margarine",
"Maize Flour 2kg","Wheat Flour 2kg","Rice 2kg","Pishori Rice","Basmati Rice","Green Grams","Red Beans","Yellow Beans","Lentils","Cooking Oil 1L",
"Cooking Oil 5L","Sugar 1kg","Brown Sugar","Tea Leaves","Coffee Powder","Hot Chocolate","Cocoa Powder","Cornflakes","Oats","Wheat Biscuits",
"Chocolate Biscuits","Digestive Biscuits","Peanut Butter","Jam Strawberry","Honey 500g","Tomato Sauce","Mayonnaise","Royco Seasoning","Salt 1kg","Black Pepper",
"Spaghetti","Macaroni","Instant Noodles","Canned Beans","Canned Tuna","Canned Tomatoes","Orange Juice","Mango Juice","Bottled Water","Soft Drink"
]},
{
category:"Sports & Fitness",
brands:["Nike","Adidas","Puma","Under Armour","Decathlon","Reebok","Wilson","Yonex","Everlast","Speedo"],
base:800,
image:"https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600",
items:[
"Football","Basketball","Volleyball","Tennis Racket","Badminton Racket","Table Tennis Bat","Cricket Bat","Rugby Ball","Boxing Gloves","Punching Bag",
"Yoga Mat","Exercise Mat","Dumbbell Set","Kettlebell","Barbell Set","Weight Plates","Resistance Bands","Skipping Rope","Pull Up Bar","Ab Roller",
"Treadmill","Exercise Bike","Elliptical Trainer","Gym Bench","Weightlifting Belt","Sports Water Bottle","Gym Gloves","Sports Bag","Running Vest","Football Jersey",
"Football Socks","Shin Guards","Goalkeeper Gloves","Swimming Goggles","Swimming Cap","Swimming Fins","Cycling Helmet","Bicycle Gloves","Knee Support","Ankle Support",
"Fitness Tracker","Sports Watch","Jump Box","Foam Roller","Yoga Blocks","Hiking Backpack","Camping Tent","Sleeping Bag","Trekking Poles","Sports Sunglasses"
]},
{
category:"Accessories",
brands:["Casio","Rolex","Fossil","Ray-Ban","Oakley","Seiko","Swatch","Michael Kors","Timex","JBL"],
base:500,
image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
items:[
"Classic Wrist Watch","Digital Watch","Smart Watch","Luxury Watch","Sports Watch","Leather Belt","Men's Wallet","Women's Purse","Leather Handbag","Travel Backpack",
"School Backpack","Laptop Backpack","Sunglasses","Polarized Sunglasses","Reading Glasses","Fashion Earrings","Gold Plated Necklace","Silver Bracelet","Fashion Ring","Pendant Necklace",
"Baseball Cap","Bucket Hat","Winter Beanie","Silk Scarf","Fashion Tie","Bow Tie","Leather Gloves","Travel Wallet","Card Holder","Key Holder",
"Phone Case","Phone Cover","Screen Protector","Wireless Earbuds","Bluetooth Headphones","Wired Earphones","Power Bank","USB Flash Drive","Phone Charger","Wireless Charger",
"USB Cable","Laptop Sleeve","Camera Bag","Travel Suitcase","Luggage Set","Umbrella","Hair Accessories","Fashion Brooch","Cufflinks","Watch Strap"
]},
{
category:"Toys & Kids",
brands:["Lego","Mattel","Hasbro","Fisher-Price","Hot Wheels","Barbie","VTech","Playmobil","Nerf","Chicco"],
base:400,
image:"https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600",
items:[
"Building Blocks Set","Lego City Set","Lego Friends Set","Remote Control Car","Toy Racing Car","Toy Truck","Toy Bus","Toy Airplane","Toy Helicopter","Doll House",
"Fashion Doll","Baby Doll","Barbie Dreamhouse","Teddy Bear","Plush Rabbit","Toy Dinosaur","Toy Robot","Toy Train Set","Toy Kitchen Set","Doctor Play Set",
"Toy Tool Set","Kids Bicycle","Kids Scooter","Kids Skateboard","Trampoline","Baby Walker","Baby Stroller","Baby Car Seat","Baby Feeding Set","Baby Monitor",
"Alphabet Learning Blocks","Counting Toys","Puzzle Board","Jigsaw Puzzle","Chess Set","Board Game","Playing Cards","Art and Craft Kit","Colouring Book","Crayon Set",
"Water Gun","Bubble Machine","Kite","Toy Drum Set","Kids Keyboard","Toy Guitar","Musical Toy","Kids Football","Kids Basketball","Educational Tablet"
]}
];

// Product image and price generation
const products = [];

catalog.forEach((group, categoryIndex) => {
  group.items.forEach((item, index) => {
    const brand = group.brands[index % group.brands.length];

    const price = Math.round(
      (group.base + (index * 137) % (group.base * 3 + 1000)) / 10
    ) * 10;

    products.push({
      id: products.length + 1,
      name: brand + " " + item,
      brand: brand,
      category: group.category,
      description: brand + " " + item +
        " - quality product available at XRENON SHOP.",
      price: price,
      image: group.image,
      rating: Number((3.8 + (index % 13) / 10).toFixed(1)),
      discount: index % 4 === 0 ? 10 + (index % 3) * 5 : 0,
      stock: 5 + (index % 45)
    });
  });
});

// Make database available to app.js
window.products = products;

// Brand database
window.shopBrands = [
  ...new Set(products.map(product => product.brand))
];

// Category database
window.shopCategories = [
  ...new Set(products.map(product => product.category))
];

console.log("XRENON SHOP product database loaded!");
console.log("Total products:", products.length);
console.log("Total brands:", window.shopBrands.length);
console.log("Total categories:", window.shopCategories.length);
