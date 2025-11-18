/* Importieren der benötigten Frameworks */
const mongoose = require('mongoose');

/* Erstellen des Models zu Entries mit den benötigten Variablen */
const entrySchema = mongoose.Schema({
    _id: mongoose.Schema.Types.ObjectId,
    name: { type: String, required: true },
    price: { type: Number, required: true }
});

/* Anlegen der Collections "Entries" in der MongoDB-Datenbank */
module.exports = mongoose.model('Entry', entrySchema);