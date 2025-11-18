const dotenv = require('dotenv');

dotenv.config();

const mongoUri = process.env.DB_PATH || '';
const jwtSecret = process.env.JWT_KEY || '';
const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 3001;

const warnMissing = (name) => {
  // eslint-disable-next-line no-console
  console.warn(`[config] Warning: Environment variable ${name} is not set.`);
};

if (!mongoUri) {
  warnMissing('DB_PATH');
}

if (!jwtSecret) {
  warnMissing('JWT_KEY');
}

module.exports = {
  mongoUri,
  jwtSecret,
  port: Number.isNaN(port) ? 3001 : port,
};

