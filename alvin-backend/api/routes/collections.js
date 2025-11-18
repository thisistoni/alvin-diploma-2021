/* Importieren der benötigten Frameworks */
const express = require("express");
const router = express.Router();
const checkAuth = require('../middleware/check-auth');

/* Importieren der benötigten Controller */
const CollectionsController = require('../controllers/collections');

/* Handle eineghende GET Requests zu /collections */
router.get("/", checkAuth, CollectionsController.collections_get_all);

router.post("/", checkAuth, CollectionsController.collections_create_collection);

router.get("/:_id", checkAuth, CollectionsController.collections_get_collection);

router.delete("/:_id", checkAuth, CollectionsController.collections_delete_collection);

module.exports = router;
