// backend/src/app.ts
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

// Load the backend environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security and utility middleware
app.use(helmet()); 
app.use(cors()); 
app.use(express.json());

// A simple health-check route to verify the server is working
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'success', message: 'CSC Review App API is running!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend server is actively running on http://localhost:${PORT}`);
});