/* Importieren der benötigten Frameworks */
const express = require("express");
const router = express.Router();

/* Importieren der benötigten Controller und Middleware */
const UserController = require('../controllers/user');
const checkAuth = require('../middleware/check-auth');
const checkAdmin = require('../middleware/check-admin');

/* Handle eineghende GET Requests zu /users */
router.post("/signup", UserController.user_signup);

router.post("/login", UserController.user_login);

router.get("/validate/:_id/:_token", UserController.user_validate);

router.get("/path/:_id", UserController.user_path);

router.delete("/:_id", checkAuth, checkAdmin, UserController.user_delete);

router.get("/data/:_id",checkAuth, UserController.user_data);


module.exports = router;
