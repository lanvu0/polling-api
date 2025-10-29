import express from 'express';

const PORT = 3000;


const app = express();


app.get('/', (req, res) => {
  res.send('hi');
});


app.listen(PORT, () => console.log(`Server started running on PORT: http://localhost:${PORT}/`));