import express, { type Request, type Response } from 'express';

const PORT = 3000;
const app = express();

// Middleware to parse JSON
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.json({ message: "Welcome to the Polling API!" });
});

app.listen(PORT, () => console.log(`Server now running on PORT: ${PORT}`));