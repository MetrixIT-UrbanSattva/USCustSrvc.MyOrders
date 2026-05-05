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

// --- Begin: Vendor Customer - Sales Orders Schema --- //
const schema = new Schema({
  _id: {type: String, default: uuidv4()},
  idSeq: {
    seq: {type: String, required: true}, // Country, State and Dist Code and Year(2022) Moth(10) Day(10)
    desamCode: {type: String, required: true}, // Country Code: IND
    rastrCode: {type: String, required: true}, // TS
    jillaCode: {type: String, required: true}, // HYD
    pincode: {type: String, required: false},
    mandal: {type: String, required: false}, // Mandal
    vuru: {type: String, required: false}, // Village / Area Locality
    year: {type: Number, required: true},
    month: {type: Number, required: true},
    day: {type: Number, required: true}
  },

  vndrOrg: {type: String, required: true}, // ref: config.collVndrOrgs
  voName: {type: String, required: true},
  voCode: {type: String, required: true},

  uid: {type: String, required: true}, // config.collCustsUsers
  mobCcNum: {type: String, required: false}, // Mobile Number with Country Code
  emID: {type: String, required: false}, // Email ID
  refUID: {type: String, required: true}, // Reference Unique ID

  soAt: {type: String, required: true}, // Sales Order At: App, Store
  soBy: {type: String, required: true}, // Sales Order By: Customer, Vendor, Admin Sales, Admin Support, Store User
  soDevcie: {type: String, required: true}, // Sales Order Device: Desktop, Tab, iPad, Android Mob, iOS Mob.
  soOS: {type: String, required: true}, // Sales Order OS: Linux, Windows, MacOS, Android, iOS
  soIP: {type: String, required: true}, // Sales Order IP Address
  soua: {type: String, required: true}, // Sales Order User Agent
  soApp: {type: String, required: true}, // Sales Order App: Vendor Web, Vendor Mob, Customer Web, Customer Mob, B2B Web, B2B Mob, Admin Web, CRM Web
  sot: {type: String, required: false}, // Sales Order Type: Express Delivery, Normal Delivery, PoS, PoS Express Delivery, PoS Normal Delivery.
  soCode: {type: String, required: true},
  soiCount: {type: Number, default: 0}, // Order Items Total Count
  doiCount: {type: Number, default: 0}, // Delivered Order Items Count
  roiCount: {type: Number, default: 0}, // Rejected Order Items Count
  coiCount: {type: Number, default: 0}, // Cancelled Order Items Count

  sodl: { // Sales Order Delivery Location
    lName: {type: String, required: true}, // Location Name
    pName: {type: String, required: false}, // Purti Peru - Full Name
    mobCcNum: {type: String, required: false}, // Mobile Number with Country Code
    emID: {type: String, required: false}, // Email ID
    chirunama: {type: String, required: false}, // Address
    lmark: {type: String, required: false}, // Landmark
    intiNum: {type: String, required: false}, // House Number
    veedhi: {type: String, required: false}, // Street / Area
    vuru: {type: String, required: false}, // Village / Area Locality
    mandal: {type: String, required: false}, // Mandal
    jilla: {type: String, required: false}, // District
    jillaCode: {type: String, required: false}, // District Code
    pincode: {type: String, required: false}, // Pincode
    rastr: {type: String, required: false}, // State
    rastrCode: {type: String, required: false}, // State Code
    zone: {type: String, required: false},
    zoneCode: {type: String, required: false},
    desam: {type: String, required: false}, // Country
    desamCode: {type: String, required: false}, // Country Code
    plusCode: {type: Object, required: false},
    geocoordinates: { // geocoordinates
      type: {type: String, default: 'Point'},
      coordinates: {type: [Number], required: false} // <longitude>(-180 and 180), <latitude>(-90 and 90)
    },
  },

  oId: {type: String, required: false}, // Offer Record Id
  oCode: {type: String, required: false}, // Offer Code
  oName: {type: String, required: false}, // Offer Name
  oMaxAmt: {type: Number, required: false}, // Offer Max Amount
  oMinPrchsAmt: {type: Number, required: false}, // Offer Min Purchase Amount
  oDisc: {type: Number, required: false}, // Offer Discount: In Percentage

  itQty: {type: Number, required: true}, // Items Total Quantity
  sgc: {type: Number, required: false}, // Customer Shipping Charges
  dc: {type: Number, required: false}, //  Customer Delivery Charges
  sc: {type: Number, required: false}, // Customer Service Charges (Fixed)
  whc: {type: Number, required: false}, // Customer Weight Handling Charges
  oc: {type: Number, required: false}, // Other Charges

  dp: {type: Number, required: false}, // Discount Percentage
  dAmt: {type: Number, required: false}, // Discount Amount
  aoAmt: {type: Number, required: false}, // Applied Offer Amount
  tdAmt: {type: Number, required: false}, // Total Discount Amount = dAmt + aoAmt
  sotcGstAmt: {type: Number, required: false}, // Total cGstAmt = Sum of gtcGstAmt of SO Groups
  sotsGstAmt: {type: Number, required: false}, // Total sGstAmt = Sum of gtsGstAmt of SO Groups
  sotiGstAmt: {type: Number, required: false}, // Total iGstAmt = Sum of gtiGstAmt of SO Groups

  soMrpTotal: {type: Number, required: true}, // MRP Total: Sum of gmrpTotal of SO Groups
  soaspTotal: {type: Number, required: true}, // Actual Sale Price(Before GST) Total: Sum of gaspTotal of SO Groups
  sospTotal: {type: Number, required: true}, // Sale Price Total = (soaspTotal + sotiGstAmt) or SUM of gspTotal of SO Groups
  soTotalAmt: {type: Number, required: true}, // Total Amount = sgc + dc + sc + whc + oc + soMrpTotal
  soaNetAmt: {type: Number, required: true}, // Before GST Net Amount(Actual Net Amount) = gsgc + gdc + gsc + gwhc + goc + soaspTotal
  soNetAmt: {type: Number, required: true}, // Net Amount Paid Buy Customer = gsgc + gdc + gsc + gwhc + goc + sospTotal

  soPayType: {type: String, required: false}, // Sales Order Payment Type: Cash on Delivery, Paid
  paidAmt: {type: Number, default: 0}, // Paid Amount*
  pendingAmt: {type: Number, default: 0}, // Pending Amount*

  soHoda: {type: String, required: true}, // Sales Order Status: Placed, Confirmed, Inprogress, Completed, Closed, Cancelled, Rejected
  sohSeq: {type: Number, default: 0}, // Sales Order Hoda(Status) Sequence: Placed(1), Confirmed(2), Inprogress(2), Completed(3), Cancelled(4), Rejected(5), Closed(6)
  refundType: {type: String, required: false}, // Cancelled, Rejected, Returned
  refundAmt: {type: Number, required: false},
  refundHoda: {type: String, required: false}, // Refund Status: Inreview, Initiated, Refunded
  hasReplaceReq: {type: Boolean, default: false}, // Has Replace Requests
  hasReturnReq: {type: Boolean, default: false}, // Has Return Requests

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

schema.index({vndrOrg: 1, soCode: 1}, {unique: true});
schema.index({idSeq: 1, delFlag: -1, soHoda: 1, uId: 1});
schema.index({sohSeq: 1, cDtNum: -1});

module.exports = mongoose.model(config.collCustsSalesOrders, schema);
