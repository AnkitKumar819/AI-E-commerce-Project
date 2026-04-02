const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4001;

app.use(cors());
app.use(express.json());

// MongoDB Connection
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/aiproducts';
mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Product Schema
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  image: String,
  category: String,
  stock: { type: Number, default: 100 },
  createdAt: { type: Date, default: Date.now }
});

const Product = mongoose.model('Product', productSchema);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'Product Service' });
});

// Get all products
app.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get product by ID
app.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create product (admin)
app.post('/', async (req, res) => {
  try {
    const { name, description, price, image, category, stock } = req.body;
    
    const product = new Product({
      name,
      description,
      price,
      image,
      category,
      stock: stock || 100
    });

    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update product
app.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete product
app.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ message: 'Product deleted', product });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Initialize with sample products
async function initProducts() {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      const sampleProducts = [
        {
          name: 'AI Writing Assistant',
          description: 'Advanced AI-powered writing assistance for all your content needs',
          price: 15.99,
          category: 'Writing',
          stock: 100,
          image: 'https://via.placeholder.com/300x200?text=Writing+Assistant'
        },
        {
          name: 'Code Review Bot',
          description: 'Automated code review and quality analysis for GitHub PRs',
          price: 29.99,
          category: 'Development',
          stock: 100,
          image: 'https://via.placeholder.com/300x200?text=Code+Review'
        },
        {
          name: 'Data Analysis Suite',
          description: 'Comprehensive AI tools for data visualization and insight generation',
          price: 49.99,
          category: 'Analytics',
          stock: 50,
          image: 'https://via.placeholder.com/300x200?text=Data+Analysis'
        },
        {
          name: 'Image Generator Pro',
          description: 'Generate high-quality images from text descriptions',
          price: 39.99,
          category: 'Creative',
          stock: 100,
          image: 'https://via.placeholder.com/300x200?text=Image+Generator'
        }
      ];

      await Product.insertMany(sampleProducts);
      console.log('Sample products inserted');
    }
  } catch (err) {
    console.error('Error initializing products:', err);
  }
}

setTimeout(initProducts, 2000);

app.listen(PORT, () => {
  console.log(`Product Service is running on port ${PORT}`);
});
