// Vercel serverless entry point — every request to the deployment is handled
// by the same Express app used in local/Docker mode.
import app from '../src/app.js';

export default function handler(req, res) {
  return app(req, res);
}
