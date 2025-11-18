/* Importieren der benötigten Frameworks */
const express = require("express");
const router = express.Router();

/* Importieren der benötigten Controller und Middleware */
const checkAuth = require('../middleware/check-auth');
const EntriesController = require('../controllers/entries');

/* Handle eineghende GET Requests zu /entries */
router.get("/", checkAuth,EntriesController.entries_get_all);

router.post("/", checkAuth, EntriesController.entries_create_entry);

router.get("/:_id", checkAuth,EntriesController.entries_get_entry);

router.patch("/:_id", checkAuth, EntriesController.entries_update_entry);

router.delete("/:_id", checkAuth, EntriesController.entries_delete);

module.exports = router;
