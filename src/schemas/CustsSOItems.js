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

// --- Begin: Vendor Customer - Sales Orders(SO) Items Schema --- //
const schema = new Schema({
  _id: {type: String, default: uuidv4()},

  vndrOrg: {type: String, required: true}, // ref: config.collVndrOrgs
  voName: {type: String, required: true},
  voCode: {type: String, required: true},

  uid: {type: String, required: true},
  mobCcNum: {type: String, required: false}, // Mobile Number with Country Code
  emID: {type: String, required: false}, // Email ID
  refUID: {type: String, required: true}, // Reference Unique ID

  so: {type: String, required: true, ref: config.collCustsSalesOrders}, // Sales Order
  soCode: {type: String, required: true},
  soGrp: {type: String, required: true, ref: config.collCustsSOGrps},
  soGrpCode: {type: String, required: true},

  soiGrpCode: {type: String, required: true}, // SO Item Group Code: soGrpCode + ??
  soItemHoda: {type: String, required: true}, // SO Item Status: Placed, Confirmed, Packed, Shipped, Dispatched, On The Way, Delivered, Cancelled, Rejected
  soItemHodaSeq: {type: Number, default: 0}, // SO Item Status Sequence
  edDtStr: {type: String, required: true}, // Expected Delivery Date String
  edDtNum: {type: Number, required: true}, // Expected Delivery Date Number
  adDtStr: {type: String, required: false}, // Actual Delivered Date String
  adDtNum: {type: Number, required: false}, // Actual Delivered Date Number
  hodaArr: [{
    _id: {type: Number, default: 0}, // Status Date Number
    soiHoda: {type: String, required: false}, // SO Item Status:
    hDtStr: {type: String, required: false}, // Status Date String
  }],
  gsopTrackId: {type: String, required: false}, // Group SO Package Track ID
  gsopsCode: {type: String, required: false}, // Group SO Package Secure Code: 4 or 6 digits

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

  ciId: {type: String, required: true}, // Customers Items ID: ref: config.collCustsItems
  item: {type: String, required: true}, // ref: config.collVndrsOrgsItems
  itemCode: {type: String, required: true},
  voItem: {type: String, required: true}, // ref: config.collVndrsOrgsItemsUnits
  voiCode: {type: String, required: true}, // Vendor Organizations Item Code

  vibagam: {type: String, required: true}, // Item Section: Regular, Premium(Organic, Natural, etc)
  ipPack: {type: Boolean, default: false}, // Is Premium Package
  samuham: {type: String, required: true}, // Item Group: Premium(Quality), Regular, Organic, Natural, etc...
  vargam: {type: String, required: true}, // Item Category: Pulses, Cereals, Millets, Oils, Spices, Dry Fruits, Powders, Flours
  icn: {type: String, required: true}, // Item Common Name: Toor Dal
  itemPeru: {type: String, required: true, trim: true}, // Telangana Toor Dal
  filePath: {type: String, required: false}, // File Path Agaist Item

  raDays: {type: Number, default: 0}, // Return Accepted Days
  mrp: {type: Number, required: true},
  isTaxable: {type: Boolean, default: false},
  gstType: {type: String, required: true}, // Add GST, Including GST, No GST.
  cGst: {type: Number, required: false},
  sGst: {type: Number, required: false},
  iGst: {type: Number, required: false},
  cGstAmt: {type: Number, required: false},
  sGstAmt: {type: Number, required: false},
  iGstAmt: {type: Number, required: false},
  asPrice: {type: Number, required: true}, // Actual Sale Price(Before GST)
  sPrice: {type: Number, required: true}, // Sale Price: asPrice + iGstAmt

  iQty: {type: Number, required: true}, // Items Quantity
  // sgc: {type: Number, required: false}, // Customer Shipping Charges
  // dc: {type: Number, required: false}, //  Customer Delivery Charges
  // sc: {type: Number, required: false}, // Customer Service Charges (Fixed)
  // whc: {type: Number, required: false}, // Customer Weight Handling Charges
  // oc: {type: Number, required: false}, // Other Charges

  dPercent: {type: Number, required: false}, // Discount Percentage
  dAmt: {type: Number, required: false}, // Discount Amount
  aoAmt: {type: Number, required: false}, // Applied Offer Amount
  tdAmt: {type: Number, required: false}, // Total Refund Amount = dAmt + aoAmt
  tcGstAmt: {type: Number, required: false}, // Total cGstAmt = iQty * cGstAmt
  tsGstAmt: {type: Number, required: false}, // Total sGstAmt = iQty * sGstAmt
  tiGstAmt: {type: Number, required: false}, // Total iGstAmt = iQty * iGstAmt

  mrpTotal: {type: Number, required: true}, // Total MRP: iQty * mrp
  aspTotal: {type: Number, required: true}, // Actual Sale Price(Before GST) Total = iQty * asPrice
  spTotal: {type: Number, required: true}, // Sale Price Total = (aspTotal + tiGstAmt) or (iQty * sPrice)
  totalAmt: {type: Number, required: true}, // MRP Based Total Amount = sgc + dc + sc + whc + oc + mrpTotal
  aNetAmt: {type: Number, required: true}, // Before GST Net Amount(Actual Net Amount) = sgc + dc + sc + whc + oc + aspTotal
  netAmt: {type: Number, required: true}, // Net Amount Paid Buy Customer = sgc + dc + sc + whc + oc + spTotal

  iSkuNum: {type: String, required: false}, // Item - Stock Keeping Unit Num
  icNum: {type: String, required: false}, // Item Catalogue Number
  iHsnNum: {type: String, required: false}, // Item - Harmonized System of Nomenclature Number
  iLotNum: {type: String, required: false},
  iBatchNum: {type: String, required: false},
  iBarcode: {type: String, required: false},
  iUpcNum: {type: String, required: false},
  units: {type: String, required: true}, // 500g, 1Kg, 2Kg, 100Pcs, 250g, etc...
  isReview: {type: Boolean, default: false},
  rating: {type: String, required: false}, // Star Rating
  review: {type: String, required: false}, // ref: config.collCustsItemRvRtngs

  saka: { type: String, required: false }, // ref: config.collVndrsOrgsSakas
  sName: {type: String, required: false}, // Branch Name
  sCode: {type: String, required: false}, // Branch Code
  sGstNum: {type: String, required: false}, // Branch - GST Number
  scp: {type: String, required: false}, // Branch - Contact Person
  sMobCcNum: {type: String, required: false}, // Mobile Number with Country Code
  sEmID: {type: String, required: false}, // Contact Email ID
  giddangi: {type: String, required: false}, // ref: config.collVndrsOrgsGdls
  gType: {type: String, required: false}, // Warehouse Type: Warehouse, Store
  gName: {type: String, required: false}, // Warehouse
  gCode: {type: String, required: false}, // Warehouse Code
  gcp: {type: String, required: false}, // Warehouse - Contact Person
  gMobCcNum: {type: String, required: false}, // Mobile Number with Country Code
  gEmID: {type: String, required: false}, // Contact Email ID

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

schema.index({vndrOrg: 1, so: 1, soGrp: 1, soiGrpCode: 1}, {unique: true});
schema.index({delFlag: -1, uId: 1, soItemHoda: 1});
schema.index({soItemHodaSeq: 1, cDtNum: -1});

module.exports = mongoose.model(config.collCustsSOItems, schema);
