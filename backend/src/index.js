import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// --- Starter stub endpoints ---
app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.get('/api/meetings', (_req, res) => {
  // Starter sample
  res.json([
    { subject: '1:1 – Example A', start: new Date().toISOString() },
    { subject: '1:1 – Example B', start: new Date(Date.now()+3600e3).toISOString() }
  ]);
});

app.post('/api/notes', (req, res) => {
  // In production, save to SharePoint list
  res.json({ saved: true, payload: req.body });
});

app.post('/api/tasks', (req, res) => {
  // In production, create Planner/To Do tasks
  res.json({ created: true, items: req.body?.items || [] });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Backend listening on :${port}`));
