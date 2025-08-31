const express = require('express');
const app = express();
const port = 3001;

app.use(express.json());

app.post('/chat', (req, res) => {
  const { prompt, math_rule, physical_rule, din_norm, metric } = req.body;
  console.log(`[Mock Chat Server] Received prompt: '${prompt}'`);

  let response = `This is a stable offline response from the mock server for the prompt: '${prompt}'.`;

  // Example: Incorporate math rule
  if (math_rule) {
    response += ` Math Rule: ${math_rule * 2}`;
  }

  // Example: Incorporate physical rule
  if (physical_rule) {
    response += ` Physical Rule: ${physical_rule + 10}`;
  }

    // Example: Incorporate DIN norm
  if (din_norm) {
    response += ` DIN Norm: ${din_norm}`;
  }

      // Example: Incorporate metric
  if (metric) {
    response += ` Metric: ${metric}`;
  }

  res.status(200).json({ response });
});

app.listen(port, () => {
  console.log(`Mock chat server listening at http://localhost:${port}`);
});
