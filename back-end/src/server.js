import express from 'express';
import dotenv from 'dotenv';
import { MongoClient } from 'mongodb';
import path from 'path';

dotenv.config();

async function startServer() {
  const url = process.env.MONGODB_URI;
  const client = new MongoClient(url);
  await client.connect();
  const db = client.db('fsv-db');
  
  const app = express();
  app.use(express.json());

  app.use('/images', express.static(path.join(import.meta.dirname, '../assets')));

  app.use(express.static(
    path.resolve(import.meta.dirname, '../dist'),
    { maxAge: '1y', etag: false },
  ));

  app.get('/api/products', async (req, res) => {
    const products = await db.collection('products').find({}).toArray();
    res.send(products);
  });

  async function populateCartIds(ids) {
    return Promise.all(ids.map(id => db.collection('products').findOne({ id })))
  }

  app.get('/api/users/:userId/cart', async (req, res) => {
    const userId = req.params.userId;
    const user = await db.collection('users').findOne({ id: userId });
    const cartItems = user?.cartItems || [];
    const populatedCart = await populateCartIds(cartItems);
    res.json(populatedCart);
  });

  app.get('/api/products/:productId', async (req, res) => {
    const productId = req.params.productId;
    const product = await db.collection('products').findOne({ id: productId });
    res.json(product);
  });

  app.post('/api/users/:userId/cart', async (req, res) => {
    const userId = req.params.userId;
    const productId = req.body.id;
    const existingUser = await db.collection('users').findOne({ id: userId });

    if (!existingUser) {
      await db.collection('users').insertOne({ id: userId, cartItems: [] })
    }

    await db.collection('users').updateOne({ id: userId }, {
      $addToSet: { cartItems: productId }
    })

    const user = await db.collection('users').findOne({ id: userId });
    const populatedCart = await populateCartIds(user.cartItems || []);
    res.json(populatedCart);
  });

  app.delete('/api/users/:userId/cart/:productId', async (req, res) => {
    const userId = req.params.userId;
    const productId = req.params.productId;

    await db.collection('users').updateOne({ id: userId }, {
      $pull: { cartItems: productId }
    })

    const user = await db.collection('users').findOne({ id: userId });
    const populatedCart = await populateCartIds(user.cartItems || []);
    res.json(populatedCart);
  });

  app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(import.meta.dirname, '../dist/index.html'));
  });

  const port = process.env.PORT || 8000;

  app.listen(port, () => {
    console.log(`Server is listening on port ${port}`)
  });
}

startServer()