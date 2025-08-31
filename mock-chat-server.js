const express = require('express');
const app = express();
const port = 3001;

app.use(express.json());

app.post('/chat', (req, res) => {
  const { prompt } = req.body;
  console.log(`[Mock Chat Server] Received prompt: '${prompt}'`);
  res.status(200).json({ 
    response: `This is a stable offline response from the mock server for the prompt: '${prompt}'.`
  });
});

app.listen(port, () => {
  console.log(`Mock chat server listening at http://localhost:${port}`);
});
