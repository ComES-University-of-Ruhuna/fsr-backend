import app from './app.js';

const PORT = Number(process.env.PORT ?? 4000);

app.listen(PORT, () => {
  console.log(`FSR backend listening on http://localhost:${PORT}`);
  console.log(`API docs:        http://localhost:${PORT}/api/docs`);
  console.log(`OpenAPI spec:    http://localhost:${PORT}/api/docs.json`);
});

