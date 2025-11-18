/* Importieren der benötigten Frameworks */
const express = require("express");
const router = express.Router();

/* Importieren der benötigten Controller */
const ContactController = require('../controllers/contact');

/* Handle eineghende GET Requests zu /contact */
router.post("/create", ContactController.contact_create);

module.exports = router;
