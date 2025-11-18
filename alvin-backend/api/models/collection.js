/* Importieren der benötigten Frameworks */
const mongoose = require('mongoose');

/* Erstellen des Models zu Collections mit den benötigten Variablen */
const collectionSchema = mongoose.Schema({
    _id: mongoose.Schema.Types.ObjectId,
    entry: { type: mongoose.Schema.Types.ObjectId, ref: 'Entry', required: true },
    quantity: { type: Number, default: 1 }
});

/* Anlegen der Collections "Colletions" in der MongoDB-Datenbank */
module.exports = mongoose.model('Collection', collectionSchema);