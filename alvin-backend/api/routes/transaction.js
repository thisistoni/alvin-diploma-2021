/* Importieren der benötigten Frameworks */
const express = require("express");
const router = express.Router();

/* Importieren der benötigten Controller und Middleware */
const TransactionController = require('../controllers/transaction');


/* Handle eineghende GET Requests zu /users */
router.post("/upload", TransactionController.upload);
router.get("/:_id", TransactionController.getByUser);
router.get("/fixcost/:_id", TransactionController.getFixCosts);
router.get("/:_id/:_rec/:_amount", TransactionController.getByUserReciepientAmount);


//router.post("/login", UserController.user_login);



module.exports = router;
