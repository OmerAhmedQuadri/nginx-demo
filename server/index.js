import express from 'express';
import dotenv from 'dotenv'
import cors from 'cors';

import path from 'path'
import { fileURLToPath } from 'url'
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

dotenv.config()


const PORT = process.env.PORT || 3000;

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname, '../client', 'dist')));


app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});