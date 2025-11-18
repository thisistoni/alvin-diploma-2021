/* Importieren der benötigten Frameworks */
const express = require("express");
const app = express();
const morgan = require("morgan");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
var cookieParser = require('cookie-parser')
const config = require("./config");

/* Importieren der benötigten Routen */
const entryRoutes = require("./api/routes/entries");
const collectionRoutes = require("./api/routes/collections");
const userRoutes = require('./api/routes/user');
const contactRoutes = require('./api/routes/contact');
const transactionRoutes = require('./api/routes/transaction');


/* Erstellen der Connection zu der MongoDB-Datenbank */
const Path = config.mongoUri;

if (!Path) {
  throw new Error("No MongoDB connection string provided. Please set DB_PATH in your environment.");
}

mongoose.connect(Path,{useNewUrlParser: true,}) 
mongoose.Promise = global.Promise;

app.use(morgan("dev"));

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization"
  );
  if (req.method === "OPTIONS") {
    res.header("Access-Control-Allow-Methods", "PUT, POST, PATCH, DELETE, GET");
    return res.status(200).json({});
  }
  next();
});

/* Definieren der Routen die auf Request zugreifen sollen */
app.use("/entries", entryRoutes);
app.use("/collections", collectionRoutes);
app.use("/users", userRoutes);
app.use("/contacts", contactRoutes);
app.use("/transactions",transactionRoutes);

/* Returned einen 404 Error wenn die gesuchte Route nicht gefunden werden kann */
app.use((req, res, next) => {
  const error = new Error("Not found");
  error.status = 404;
  next(error);
});

/* Gibt die error-message im JSON Format zurück*/
app.use((error, req, res, next) => {
  res.status(error.status || 500);
  res.json({
    error: {
      message: error.message
    }
  });
});

/* Exportiert die App zum verwenden */
module.exports = app;
