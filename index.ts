import express from 'express';
import productsRouter from './src/routes/products';

const app = express();
const port = 3000;

app.use(express.json());


app.get('/', (req, res) => {
    res.send('Hello, World!');
})

app.use('/products', productsRouter);

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});