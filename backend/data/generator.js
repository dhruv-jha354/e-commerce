const fs = require('fs');

const categories = [
  'Electronics',
  'Clothing',
  'Home',
  'Sports',
  'Books',
  'Toys',
  'Beauty',
  'Grocery'
];

const categoryImages = {
  Electronics: [
    'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=80',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&q=80',
    'https://images.unsplash.com/photo-1550009158-9effb6623347?w=800&q=80',
    'https://images.unsplash.com/photo-1526406915894-7bcd65f60845?w=800&q=80',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80'
  ],
  Clothing: [
    'https://images.unsplash.com/photo-1489987707023-af6153676e2c?w=800&q=80',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    'https://images.unsplash.com/photo-1434389673232-e423315415ee?w=800&q=80',
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80'
  ],
  Home: [
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80',
    'https://images.unsplash.com/photo-1583847268964-b28ce8fba18e?w=800&q=80',
    'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80',
    'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=800&q=80',
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80'
  ],
  Sports: [
    'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800&q=80',
    'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80',
    'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80',
    'https://images.unsplash.com/photo-1526509867162-5b0c0d1b4b33?w=800&q=80',
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80'
  ],
  Books: [
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=80',
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80',
    'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800&q=80',
    'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=800&q=80',
    'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&q=80'
  ],
  Toys: [
    'https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?w=800&q=80',
    'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&q=80',
    'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800&q=80',
    'https://images.unsplash.com/photo-1618842676087-8d3a84fa9d2b?w=800&q=80',
    'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=800&q=80'
  ],
  Beauty: [
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80',
    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80',
    'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80',
    'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80',
    'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80'
  ],
  Grocery: [
    'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80',
    'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?w=800&q=80',
    'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?w=800&q=80',
    'https://images.unsplash.com/photo-1506617420156-8e4536971650?w=800&q=80',
    'https://images.unsplash.com/photo-1573246123716-6b1782bfc492?w=800&q=80'
  ]
};

const adjectives = ["Premium", "Advanced", "Classic", "Modern", "Essential", "Deluxe", "Pro", "Ultra", "Sleek", "Compact", "Signature", "Smart"];
const getAdjective = () => adjectives[Math.floor(Math.random() * adjectives.length)];

function generateProducts() {
  const products = [];
  
  categories.forEach(category => {
    const images = categoryImages[category];
    for (let i = 1; i <= 50; i++) {
      const adjective = getAdjective();
      products.push({
        name: `${adjective} ${category} Item ${i}`,
        image: images[i % images.length],
        description: `This is a high-quality, ${adjective.toLowerCase()} item from our ${category} collection. Designed for maximum performance and satisfaction, it is a perfect addition to your lifestyle.`,
        price: Number((Math.random() * 200 + 10).toFixed(2)),
        category: category,
        countInStock: Math.floor(Math.random() * 50),
        rating: Number((Math.random() * 2 + 3).toFixed(1)), // 3.0 to 5.0
        numReviews: Math.floor(Math.random() * 200)
      });
    }
  });

  return products;
}

const allProducts = generateProducts();

const fileContent = "const products = " + JSON.stringify(allProducts, null, 2) + ";\n\nmodule.exports = products;\n";

fs.writeFileSync(__dirname + '/products.js', fileContent);
console.log('Successfully generated 400 products in products.js');
