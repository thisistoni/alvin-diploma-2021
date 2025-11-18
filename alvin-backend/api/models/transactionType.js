/* Importieren der benötigten Frameworks */
const mongoose = require('mongoose');

/* Erstellen des Models zu Users mit den benötigten Variablen */
class TransactionType{

    constructor (_id,Date,Reciepient,IBAN,TransType,Purpose,AmountEur,AmountForeign,ForeignCurrency,FrxSwap){
        this._id=_id;
        this.Date=Date;
        this.Reciepient=Reciepient;
        this.IBAN=IBAN;
        this.TransType=TransType;
        this.Purpose=Purpose;
        this.AmountEur=AmountEur;
        this.AmountForeign=AmountForeign;
        this.ForeignCurrency=ForeignCurrency;
        this.FrxSwap=FrxSwap;
    }

    
};

module.exports = TransactionType;
/* Anlegen der Collections "Users" in der MongoDB-Datenbank */