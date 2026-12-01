// Vercel serverless entry: serves the Express backend under /api on the same
// domain as the React frontend (replaces the old Fly.io server in bin/www).
const app = require("../waldo/app");

module.exports = (req, res) => {
  req.url = req.url.replace(/^\/api/, "") || "/";
  return app(req, res);
};
