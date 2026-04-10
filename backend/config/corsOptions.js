const corsOptions = {
  origin: [
    "http://localhost:3000",
    "https://your-frontend.vercel.app",
  ],
  credentials: true,
};

module.exports = corsOptions;