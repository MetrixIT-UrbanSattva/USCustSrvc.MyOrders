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

// --- Begin: Vendor Customer - Sales Orders(SO) Groups Schema --- //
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

  uid: {type: String, required: true},
  mobCcNum: {type: String, required: false}, // Mobile Number with Country Code
  emID: {type: String, required: false}, // Email ID
  refUID: {type: String, required: true}, // Reference Unique ID

  so: {type: String, required: true, ref: config.collCustsSalesOrders}, // Sales Order
  soCode: {type: String, required: true},
  soTotalAmt: {type: Number, required: true},
  soNetAmt: {type: Number, required: true},

  soGrpCode: {type: String, required: true}, // soCode + ??
  edDtStr: {type: String, required: true}, // Expected Delivery Date String
  edDtNum: {type: Number, required: true}, // Expected Delivery Date Number
  adDtStr: {type: String, required: false}, // Actual Delivered Date String
  adDtNum: {type: Number, required: false}, // Actual Delivered Date Number
  soGrpCount: {type: Number, default: 0}, // Order Group Items Total Count
  doGrpCount: {type: Number, default: 0}, // Delivered Order Items Group Count
  roiCount: {type: Number, default: 0}, // Rejected Order Items Group Count
  coiCount: {type: Number, default: 0}, // Cancelled Order Items Group Count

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
    desam: {type: String, required: false}, // Country
    desamCode: {type: String, required: false}, // Country Code
  },

  gitQty: {type: Number, required: true}, // Group Items Total Quantity
  gsgc: {type: Number, required: false}, // Group Customer Shipping Charges
  gdc: {type: Number, required: false}, // Group  Customer Delivery Charges
  gsc: {type: Number, required: false}, // Group Customer Service Charges (Fixed)
  gwhc: {type: Number, required: false}, // Group Customer Weight Handling Charges
  goc: {type: Number, required: false}, // Group Other Charges

  gdp: {type: Number, required: false}, // Group Discount Percentage
  gdAmt: {type: Number, required: false}, // Group Discount Amount
  gaoAmt: {type: Number, required: false}, // Group Applied Offer Amount
  gtdAmt: {type: Number, required: false}, // Group Total Discount Amount = gdAmt + gaoAmt
  gtcGstAmt: {type: Number, required: false}, // Group Total cGstAmt = Sum of tcGstAmt of SO Items
  gtsGstAmt: {type: Number, required: false}, // Group Total sGstAmt = Sum of tsGstAmt of SO Items
  gtiGstAmt: {type: Number, required: false}, // Group Total iGstAmt = Sum of tiGstAmt of SO Items

  gmrpTotal: {type: Number, required: true}, // Group MRP Total: Sum of mrpTotal of SO Items
  gaspTotal: {type: Number, required: true}, // Group Actual Sale Price(Before GST) Total: Sum of aspTotal of SO Items
  gspTotal: {type: Number, required: true}, // Group Sale Price Total = (gaspTotal + gtiGstAmt) or SUM of spTotal of SO Items
  gTotalAmt: {type: Number, required: true}, // Group Total Amount = gsgc + gdc + gsc + gwhc + goc + gmrpTotal
  gaNetAmt: {type: Number, required: true}, // Before GST Net Amount(Group Actual Net Amount) = gsgc + gdc + gsc + gwhc + goc + gaspTotal
  gNetAmt: {type: Number, required: true}, // Group Net Amount Paid Buy Customer = gsgc + gdc + gsc + gwhc + goc + gspTotal

  gsopTrackId: {type: String, required: false}, // Group SO Package Track ID
  gsopsCode: {type: String, required: false}, // Group SO Package Secure Code: 4 or 6 digits
  gsopTrackHoda: {type: String, required: false}, // Active  Closed

  soGrpHoda: {type: String, required: true}, // SO Group Status: Placed, Confirmed, Packed, Shipped, Dispatched, On The Way, Delivered, Cancelled, Rejected
  soGrpHodaSeq: {type: Number, default: 0}, // SO Group Status Sequence
  hodaArr: [{
    _id: {type: Number, default: 0}, // Status Date Number
    soGrpHoda: {type: String, required: false}, // SO Group Status
    hDtStr: {type: String, required: false}, // Status Date String
  }],
  refundType: {type: String, required: false}, // Cancelled, Rejected, Returned
  refundAmt: {type: Number, required: false},
  refundHoda: {type: String, required: false}, // Refund Status: Inreview, Initiated, Refunded
  hasReplaceReq: {type: Boolean, default: false}, // Has Replace Requests
  hasReturnReq: {type: Boolean, default: false}, // Has Return Requests
 
  itemsIds: {type: [String], required: false},
  // items: [{
  //   _id: {type: String, default: uuidv4()},
  //   itemPeru: {type: String, required: true}, // Telangana Toor Dal
  //   units: {type: String, required: true}, // 500g, 1Kg, 2Kg, 100Pcs, 250g, etc...
  //   iQty: {type: Number, required: true}, // Items Quantity
  //   spAmt: {type: Number, required: true}, // Selling Price Amount(Net)*
  //   mrpAmt: {type: Number, required: true}, // MRP Paid Amount(Net)*
  //   cNetAmt: {type: Number, required: true}, // Customer Total Paid Amount(Net = iQty * spAmt)*
  //   filePath: {type: String, required: false},
  //   raDtStr: {type: String, required: false}, // Return Accept Date String
  // }],

  invoice: {type: String, required: false},
  invDtStr: {type: String, required: false}, // Invoice Date Time: YYYY-MM-DD HH:mm:ss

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

schema.index({vndrOrg: 1, so: 1, soGrpCode: 1}, {unique: true});
schema.index({idSeq: 1, delFlag: -1, soGrpHoda: 1, uId: 1});
schema.index({soGrpHodaSeq: 1, cDtNum: -1});

module.exports = mongoose.model(config.collCustsSOGrps, schema);
