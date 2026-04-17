import express from 'express';
import cors from 'cors';
import { generateWebsiteHandler } from './routes/generate';

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.post('/api/generate', generateWebsiteHandler);

app.get('/api/status', (req, res) => {
  res.json({ status: 'API is running' });
});

app.listen(port, () => {
  console.log(`🤖 AI Pipeline API running at http://localhost:${port}`);
});
