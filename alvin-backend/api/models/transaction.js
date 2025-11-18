/* Importieren der benötigten Frameworks */
const mongoose = require('mongoose');

/* Erstellen des Models zu Users mit den benötigten Variablen */
const transactionSchema = mongoose.Schema({
    _id: mongoose.Schema.Types.ObjectId,
    date:{  
        type:Date  
    },  
    reciepient:{  
        type:String  
    },  
   
    amountEur:{  
        type:Number  
    },  
    
    userId:{  
        type:String  
    }
});

/* Anlegen der Collections "Users" in der MongoDB-Datenbank */
module.exports = mongoose.model('Transaction', transactionSchema);