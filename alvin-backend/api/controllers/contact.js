/* Importieren der benötigten Frameworks */
const mongoose = require("mongoose");
require("dotenv").config();
var nodemailer = require('nodemailer');

/* Importieren der benötigten Models */
const Contact = require("../models/contact");

/* 
    TYPE: POST

    http://localhost:3000/contacts/create
    
    erstellt eine Kontakt eintrag mit den aus dem Frontend gesendeten Daten und speichert den in die Datenbank.

    Status-Code 201: Anfrage erfolgreich
    Status-Code 500: Error
*/
exports.contact_create = (req, res, next) => {

  const contact = new Contact({
    _id: new mongoose.Types.ObjectId(),
    email: req.body.email,
    name: req.body.name,
    message: req.body.message,
    enquiry: req.body.enquiry
  });
  contact
    .save()
    .then(result => {
      console.log(result);

      // Authentifzieren des Mail-Clients mit dem Service, der E-Mail und dem Passwort.
      var transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL,
          pass: process.env.PW
        }
      });

      // Festlegen der Parameter für den Betreff, den Absender, den Empfänger und dem Inhalt der E-Mail.
      var mailOptions = {
        from: req.body.email,
        to: 'alvingmbh@gmail.com',
        subject: 'Diese Nachricht wurde mithilfe des Kontaktformulars gesendet: von ' + req.body.name + ' | Thema: ' + req.body.enquiry,
        text: 'gesendet von: '+req.body.email +'\n'+ req.body.message 
      };
      
      // Das senden der E-Mail mit den festgelegten Parametern mittels nodemailer.
      transporter.sendMail(mailOptions, function (error, info) {
        if (error) {
          console.log(error);
        } else {
          console.log('Email sent: ' + info.response);
        }
      });
      res.status(201).json({
        message: "Contact created"
      });
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({
        error: err
      });
    });
}