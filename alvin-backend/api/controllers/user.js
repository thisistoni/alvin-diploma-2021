const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const speakeasy = require("speakeasy");
const qrcode = require("qrcode");
const { jwtSecret } = require("../../config");

const User = require("../models/user");

exports.user_signup = (req, res, next) => {
  User.find({ email: req.body.email })
    .exec()
    .then(user => {
      if (user.length >= 1) {
        return res.status(409).json({
          message: "Mail exists"
        });
      } else {

        var otpDB;
        var otp = speakeasy.generateSecret({
          name: "Alvin (" +req.body.email+")"
      });
        var base32 = otp.base32;
        otp=otp.otpauth_url
        qrcode.toDataURL(otp,function(err, data){
          otpDB=data;
        }); 

        bcrypt.hash(req.body.password, 10, (err, hash) => {
          if (err) {
            return res.status(500).json({
              error: err
            });
          } else {
            const user = new User({
              _id: new mongoose.Types.ObjectId(),
              email: req.body.email,
              password: hash,
              firstname: req.body.firstname,
              lastname: req.body.lastname,
              otp: otpDB,
              base32: base32
            });
            user
              .save()
              .then(result => {
                console.log(result);
                res.status(201).json({
                  message: "User created",
                  base: base32,
                  id: user._id
                });
              })
              .catch(err => {
                console.log(err);
                res.status(500).json({
                  error: err
                });
              });
          }
        });
      }
    });
};

exports.user_login = (req, res, next) => {
  User.find({ email: req.body.email })
    .exec()
    .then(user => {
      if (user.length < 1) {
        return res.status(401).json({
          message: "Auth failed"
        });
      }
      bcrypt.compare(req.body.password, user[0].password, (err, result) => {
        if (err) {
          return res.status(401).json({
            message: "Auth failed"
          });
        }
        if (result) {
          if (!jwtSecret) {
            return res.status(500).json({
              message: "Auth configuration missing"
            });
          }
          const token = jwt.sign(
            {
              email: user[0].email,
              userId: user[0]._id
            },
            jwtSecret,
            {
              expiresIn: "1h"
            }
          );
          return res.status(200).json({
            message: user[0]._id,
            token: token
          });
        }
        res.status(401).json({
          message: "Auth failed"
        });
      });
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({
        error: err
      });
    });
};

exports.user_delete = (req, res, next) => {
  User.remove({ _id: req.params.userId })
    .exec()
    .then(result => {
      res.status(200).json({
        message: "User deleted"
      });
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({
        error: err
      });
    });
};

exports.user_validate = (req, res, next) => {
  User.findById(req.params._id)
    .exec()
    .then(user => {
      if (!user) {
        return res.status(404).json({
          message: "User not found"
        });
      }
      var verify = speakeasy.totp.verify({
        secret: user.base32,
        encoding: 'base32',
        token: req.params._token
      })
      if(!verify){
        return res.status(400).json({
          message: "Validation failed"
        });
      }
      
      res.status(200).json({
        user: user,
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

exports.user_path = (req, res, next) => {
  User.findById(req.params._id)
    .exec()
    .then(user => {
      if (!user) {
        return res.status(404).json({
          message: "User not found"
        });
      }
      res.status(200).json({
        path: user.otp,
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


exports.user_data = (req, res, next) => {
  User.findById(req.params._id)
    .exec()
    .then(user => {
      if (!user) {
        return res.status(404).json({
          message: "User not found"
        });
      }
      res.status(200).json({
        firstname: user.firstname,
        lastname: user.lastname,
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
