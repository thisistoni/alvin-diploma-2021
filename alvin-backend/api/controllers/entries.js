/* Importieren der benötigten Frameworks */
const mongoose = require("mongoose");

/* Importieren der benötigten Models */
const Entry = require("../models/entry");

/* 
    TYPE: GET

    http://localhost:3000/entries/ 

    liefert eine Liste mit allen vorhanden Entries aus der Datenbank.

    Status-Code 200: Anfrage erfolgreich
    Status-Code 404: Not found
    Status-Code 500: Error
*/
exports.entries_get_all = (req, res, next) => {
  Entry.find()
    .select("name price _id")
    .exec()
    .then(docs => {
      const response = {
        count: docs.length,
        entries: docs.map(doc => {
          return {
            name: doc.name,
            price: doc.price,
            
            _id: doc._id,
            request: {
              type: "GET",
              url: "http://localhost:3000/entries/" + doc._id
            }
          };
        })
      };
      if (docs.length >= 0) {
      res.status(200).json(response);
     } else {
           res.status(404).json({
               message: 'No entries found'
        });
       }
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({
        error: err
      });
    });
};

/* 
    TYPE: POST

    http://localhost:3000/entries/
    
    erstellt einen Entry und speichert ihn in die Datenbank.

    Status-Code 201: Anfrage erfolgreich
    Status-Code 500: Error
*/
exports.entries_create_entry = (req, res, next) => {
  const entry = new Entry({
    _id: new mongoose.Types.ObjectId(),
    name: req.body.name,
    price: req.body.price
    
  });
  entry
    .save()
    .then(result => {
      console.log(result);
      res.status(201).json({
        message: "Created entry successfully",
        createdEntry: {
          name: result.name,
          price: result.price,
          _id: result._id,
          request: {
            type: "GET",
            url: "http://localhost:3000/entries/" + result._id
          }
        }
      });
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({
        error: err
      });
    });
};

/* 
    TYPE: GET

    http://localhost:3000/entries/ + @_id

    liefert eine Liste mit einem bestimmten Entry mit der @_id aus der Datenbank.

    Status-Code 200: Anfrage erfolgreich
    Status-Code 404: Not found
    Status-Code 500: Error
*/
exports.entries_get_entry = (req, res, next) => {
  const id = req.params._id;
  Entry.findById(id)
    .select("name price _id")
    .exec()
    .then(doc => {
      console.log("From database", doc);
      if (doc) {
        res.status(200).json({
          entry: doc,
          request: {
            type: "GET",
            url: "http://localhost:3000/entries"
          }
        });
      } else {
        res
          .status(404)
          .json({ message: "No valid entry found for provided ID" });
      }
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({ error: err });
    });
};

/* 
    TYPE: PATCH
    
    http://localhost:3000/entries/ + @_id

    updatet einen bestimmten Entry mit der @_id aus der Datenbank.

    Status-Code 200: Anfrage erfolgreich
    Status-Code 500: Error
*/
exports.entries_update_entry = (req, res, next) => {
  const id = req.params._id;
  const updateOps = {};
  for (const ops of req.body) {
    updateOps[ops.propName] = ops.value;
  }
  Entry.updateOne({ _id: id }, { $set: updateOps })
    .exec()
    .then(result => {
      res.status(200).json({
        message: "Entry updated",
        request: {
          type: "GET",
          url: "http://localhost:3000/entries/" + id
        }
      });
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({
        error: err
      });
    });
};

/* 
    TYPE: DELETE
    
    http://localhost:3000/entries/ + @_id

    löscht einen bestimmten Entry mit der @_id aus der Datenbank.

    Status-Code 200: Anfrage erfolgreich
    Status-Code 500: Error
*/
exports.entries_delete = (req, res, next) => {
  const id = req.params._id;
  Entry.remove({ _id: id })
    .exec()
    .then(result => {
      res.status(200).json({
        message: "Entry deleted",
        request: {
          type: "POST",
          url: "http://localhost:3000/entries",
          body: { name: "String", price: "Number" }
        }
      });
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({
        error: err
      });
    });
};
