/* Importieren der benötigten Frameworks */
const mongoose = require('mongoose');
const TransactionType = require('./transactionType');

/* Erstellen des Models zu Users mit den benötigten Variablen */
const userSchema = mongoose.Schema({
    _id: mongoose.Schema.Types.ObjectId,
    email: {
        type: String,
        required: true,
        unique: true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    password:   { type: String, required: true },
    firstname:  { type: String,  },
    lastname:   { type: String,  },
    otp:        { type: String,  },
    base32:     { type: String,  },
    isAdmnin:   { type: Boolean, required:true, default:false},
    transactions : [{
        type: String
         }]
});

/* Anlegen der Collections "Users" in der MongoDB-Datenbank */
module.exports = mongoose.model('User', userSchema);