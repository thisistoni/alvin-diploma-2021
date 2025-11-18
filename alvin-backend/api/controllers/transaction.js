/* Importieren der benötigten Frameworks */
const mongoose = require("mongoose");
const Transaction = require("../models/transaction");
require("dotenv").config();

/* Importieren der benötigten Models */

/* 
    TYPE: POST

    http://localhost:3000/contacts/create
    
    erstellt eine Kontakt eintrag mit den aus dem Frontend gesendeten Daten und speichert den in die Datenbank.

    Status-Code 201: Anfrage erfolgreich
    Status-Code 500: Error
*/
exports.upload = (req, res, next) => {




    const transaction = new Transaction({
        _id: new mongoose.Types.ObjectId(),
        
        reciepient: req.body.reciepient,
        date: req.body.date,
        
        amountEur: req.body.amountEur,
        
        userId: req.body.userId

      });
      transaction
        .save()
        .then(result => {
          console.log(result);
 

        
        })};



        exports.getByUser = (req, res, next) => {
          const id = req.params._id;



          Transaction.where('userId').equals(id)
            .select("date reciepient amountEur _id")
            .exec()
            .then(doc => {
              console.log("From database", doc);
              if (doc) {
                res.status(200).json({
                  entry: doc,
                  request: {
                    type: "GET",
                    url: "http://localhost:3001/transaction"
                  }
                });
              } else {
                res
                  .status(404)
                  .json({ message: "No valid entry found for provided userID" });
              }
            })
            .catch(err => {
              console.log(err);
              res.status(500).json({ error: err });
            });
        };


        exports.getByUserReciepientAmount = (req, res, next) => {
          const id = req.params._id;
          const rec = req.params._rec;
          const amount = req.params._amount;



          Transaction.where({userId: id, reciepient: rec, amountEur: amount })
            .select("date reciepient amountEur _id")
            .sort({date: 1})
            .exec()
            .then(doc => {
              console.log("From database", doc);
              if (doc) {
                res.status(200).json({
                  entry: doc,
                  request: {
                    type: "GET",
                    url: "http://localhost:3001/transaction"
                  }
                });
              } else {
                res
                  .status(404)
                  .json({ message: "No valid entry found for provided userID" });
              }
            })
            .catch(err => {
              console.log(err);
              res.status(500).json({ error: err });
            });
        };





      exports.getFixCosts = (req, res, next) => {
          const id = req.params._id;


var transByUser= Transaction.where('userId').equals(id);




const fixcosts= Transaction.aggregate([
  {
    $group: {
      _id: {
        Empfaenger: "$reciepient",
        Betrag: "$amountEur",
        IsUsr: {
          "$eq": [
            "$userId",
            id
          ]
        }
      },
      count: {
        $sum: 1
      }
    }
  },
  {
    "$match": {
      count: {
        "$gt": 1
      }
    }
  }
]).exec()
.then(doc => {
  console.log("From database", doc);
  if (doc) {
    console.log(fixcosts.reciepient);

    res.status(200).json({
      entry: doc,
      request: {
        type: "GET",
        url: "http://localhost:3001/transaction"
      }
    });
  } else {
    res
      .status(404)
      .json({ message: "No valid entry found for provided userID" });
  }
})
.catch(err => {
  console.log(err);
  res.status(500).json({ error: err });
});
  


};     

 


function fixcostTest()
{

  var fixcosts= Transaction.aggregate([
    {
      $group: {
        _id: {
          Empfaenger: "$reciepient",
          Betrag: "$amountEur"
        },
        count: {
          $sum: 1
        }
      }
    },
    {
      "$match": {
        count: {
          "$gt": 1
        }
      }
    }
  ]);

  fixcosts.forEach(element => {
    console.log(element.amountEur)
  });



}