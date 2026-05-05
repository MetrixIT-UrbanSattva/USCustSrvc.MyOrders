/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

var config = require('config');
var mongoose = require('mongoose');
var {v4: uuidv4} = require('uuid');

mongoose.createConnection(config.mongoDBConnection, {useUnifiedTopology: true, useNewUrlParser: true});
const Schema = mongoose.Schema;

// --- Begin: Vendor Customer - Sales Orders(SO) Payments Schema --- //
const schema = new Schema({
  _id: {type: String, default: uuidv4()},

  uid: {type: String, required: true},
  pName: {type: String, required: false}, // Purti Peru - Full Name
  mName: {type: String, required: false}, // Muddu Name - Short Name
  mobCcNum: {type: String, required: false}, // Mobile Number with Country Code
  emID: {type: String, required: false}, // Email ID
  refUID: {type: String, required: true}, // Reference Unique ID

  soId: {type: String, required: true, ref: config.collCustsSalesOrders},
  soAt: {type: String, required: true}, // Sales Order At: App, Store
  soBy: {type: String, required: true}, // Sales Order By: Customer, Vendor, Admin Sales, Admin Support, Store User
  soDevcie: {type: String, required: true}, // Sales Order Device: Desktop, Tab, iPad, Android Mob, iOS Mob.
  soOS: {type: String, required: true}, // Sales Order OS: Linux, Windows, MacOS, Android, iOS
  soIP: {type: String, required: true}, // Sales Order IP Address
  soua: {type: String, required: true}, // Sales Order User Agent
  soApp: {type: String, required: true}, // Sales Order App: Vendor Web, Vendor Mob, Customer Web, Customer Mob, B2B Web, B2B Mob, Admin Web, CRM Web
  sot: {type: String, required: false}, // Sales Order Type: Express Delivery, Normal Delivery, PoS, PoS Express Delivery, PoS Normal Delivery.
  soCode: {type: String, required: true, index: true},

  soGrpIds: {type: [String], required: false}, // ref: config.collCustsSOGrps
  sog: [{
    _id: {type: String, default: uuidv4()},
    soGrp: {type: String, required: false}, // ref: config.collCustsSOGrps
    soGrpCode: {type: String, required: false},
  }],
  sopTrackId: {type: String, required: false}, // SO Package Track ID

  paidAmt: {type: String, required: true}, // Paid Amount

  sopToken: {type: String, required: false}, // Sales Order Payment Token
  uiAuthObj: {type: Object, required: false},
  uils: {type: Object, required: false}, // UI Local Storage
  pData: {type: Object, required: true}, // Payment Data
  pUrl: {type: String, required: false}, // Payment URL
  pCode: {type: String, required: true}, // Payment Code
  pType: {type: String, required: false}, // Payment Type: Cash, Online
  pHoda: {type: String, required: true}, // Payment Status: Success, Pending, Failed, Canceled, Hold
  mAppUri: {type: String, required: false}, // Mobile App URI

  txnID: {type: String, required: false},
  smImei: {type: String, required: false}, // Swipe Machine IMEI
  pRes: {type: Object, required: false}, // Payment Response
  prMode: {type: String, required: false}, // Payment Response Mode: Cash, Card Payment, Netbanking, UPI
  prHash: {type: String, required: false}, // Payment Response Hash
  prPgHoda: {type: String, required: false}, // Payment Response Status from Payment Gateway
  prHoda: {type: String, required: false}, // Payment Response Status

  pWebhookRes: {type: Object, required: false}, // Payment Webhook Response Object
  pID: {type: String, required: false}, // Payment ID
  mTxnID: {type: String, required: false}, // Merchant Transaction ID
  hoda: {type: String, required: false}, // 
  pMode: {type: String, required: false},
  custEmail: {type: String, required: false},
  custPhone: {type: String, required: false},
  custName: {type: String, required: false},
  itemInfo: {type: String, required: false},
  eMsg: {type: String, required: false}, // Error Message
  hash: {type: String, required: false},

  notes: {type: String, required: false},

  delFlag: {type: Boolean, default: false}, // Deleted Flag
  cuRakam: {type: String, required: true}, // Created User Type
  cUser: {type: String, required: true}, // Created Users._id
  cUserName: {type: String, required: true}, // Created Users.pName
  cDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  cDtNum: {type: Number, required: true}, // Date & Time Number
  uuRakam: {type: String, required: true}, // Updated User Type
  uUser: {type: String, required: true}, // Updated Users._id
  uUserName: {type: String, required: true}, // Updated Users.pName
  uDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  uDtNum: {type: Number, required: true}, // Date & Time Number
});

schema.index({'$**': 'text'});

module.exports = mongoose.model(config.collCustsSOPmts, schema);
