/* Importieren der benötigten Frameworks */
const mongoose = require('mongoose');

/* Erstellen des Models zu Contact mit den benötigten Variablen */
const contactSchema = mongoose.Schema({
    _id: mongoose.Schema.Types.ObjectId,
    email: { 
        type: String, 
        required: true, 
       
        match: /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/
    },
    name:  { type: String, required:true},
    enquiry:   { type: String,  required:true},
    message:   { type: String, required:true}
});

/* Anlegen der Collections "Contact" in der MongoDB-Datenbank */
module.exports = mongoose.model('Contacts', contactSchema);