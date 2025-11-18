/* Importieren der benötigten Frameworks */
const mongoose = require("mongoose");

/* Importieren der benötigten Models */
const Collection = require("../models/collection");
const Entry = require("../models/entry");

/* 
    TYPE: GET

    http://localhost:3000/collections/ 

    liefert eine Liste mit allen vorhanden Collections aus der Datenbank.

    Status-Code 200: Anfrage erfolgreich
    Status-Code 500: Error
*/
exports.collections_get_all = (req, res, next) => {
  Collection.find()
    .select("entry quantity _id")
    .populate("entry", "name")
    .exec()
    .then(docs => {
      res.status(200).json({
        count: docs.length,
        collections: docs.map(doc => {
          return {
            _id: doc._id,
            entry: doc.entry,
            quantity: doc.quantity,
            request: {
              type: "GET",
              url: "http://localhost:3000/collections/" + doc._id
            }
          };
        })
      });
    })
    .catch(err => {
      res.status(500).json({
        error: err
      });
    });
};

/* 
    TYPE: POST

    http://localhost:3000/collections/
    
    erstellt eine Collection und speichert sie in die Datenbank.

    Status-Code 201: Anfrage erfolgreich
    Status-Code 404: Not found
    Status-Code 500: Error
*/
exports.collections_create_collection = (req, res, next) => {
  Entry.findById(req.body.eid)
    .then(entry => {
      if (!entry) {
        
        return res.status(404).json({
          message: "Entry not found"
        });
      }
      const collection = new Collection({
        _id: mongoose.Types.ObjectId(),
        quantity: req.body.quantity,
        entry: req.body.eid
      });
      return collection.save();
    })
    .then(result => {
      console.log(result);
      res.status(201).json({
        message: "Collection stored",
        createdCollection: {
          _id: result._id,
          entry: result.entry,
          quantity: result.quantity
        },
        request: {
          type: "GET",
          url: "http://localhost:3000/collections/" + result._id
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

    http://localhost:3000/collections/ + @_id

    liefert eine Liste mit einer bestimmten Collection mit der @_id aus der Datenbank.

    Status-Code 200: Anfrage erfolgreich
    Status-Code 404: Not found
    Status-Code 500: Error
*/
exports.collections_get_collection = (req, res, next) => {
  Collection.findById(req.params._id)
    .populate("entry")
    .exec()
    .then(collection => {
      if (!collection) {
        return res.status(404).json({
          message: "Collection not found"
        });
      }
      res.status(200).json({
        collection: collection,
        request: {
          type: "GET",
          url: "http://localhost:3000/collections"
        }
      });
    })
    .catch(err => {
      res.status(500).json({
        error: err
      });
    });
};

/* 
    TYPE: DELETE
    
    http://localhost:3000/collections/ + @_id

    löscht eine bestimmten Collection mit der @_id aus der Datenbank.

    Status-Code 200: Anfrage erfolgreich
    Status-Code 500: Error
*/
exports.collections_delete_collection = (req, res, next) => {
  Collection.remove({ _id: req.params._id })
    .exec()
    .then(result => {
      res.status(200).json({
        message: "Collection deleted",
        request: {
          type: "POST",
          url: "http://localhost:3000/collections",
          body: { _id: "ID", quantity: "Number" }
        }
      });
    })
    .catch(err => {
      res.status(500).json({
        error: err
      });
    });
};
