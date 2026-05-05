/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */
const CommonSrvc = require('../services/CommonSrvc');
const moment = require('moment');

var {v4: uuidv4} = require('uuid');
const status = 'Active';
const ordHoda = 'Placed';
const CancelledSts = 'Cancelled';
const soPayType = 'Cash On Delivery';

const getSalesOrderGrpsList = (tData) => {
  return { delFlag: false, uid: tData.iss, gsopTrackHoda: status }
}
const custSOIds = (tokenData) => {
  const query = {delFlag: false,  uid: tokenData.iss};
  const prjt = {'_id': 1}
  return {query, prjt}
}

const custSOGrp = (ids, reqBody) => {
  const ordersDate = userOrderDates(reqBody);
  const status =  reqBody.status == CancelledSts ? {soGrpHoda: CancelledSts} : {soGrpHoda: {$nin: [CancelledSts]}};
  return {delFlag: false, so: {'$in': ids},  ...ordersDate, ...status}
}

const custSoGrpView = (reqBody) => {
  return {delFlag: false, soGrpCode: reqBody.soId}
}

const custSoView = (reqBody) => {
  return {delFlag: false, soCode: reqBody.soCode}
}

const custItemView = (reqBody) => {
  return {delFlag: false, _id: reqBody._id}
}

const custMyOrderStatus = (tokendata, key) => {
  const currentUTC = CommonSrvc.currUTCObj();
  const sts = key == 'so' ? {soHoda: CancelledSts} : key == 'soGrp' ?  {soGrpHoda: CancelledSts} : {soItemHoda: CancelledSts};
  const push = {hodaArr: 
    {
      _id: currentUTC.currUTCDtTmNum,
      soGrpHoda: CancelledSts,
      hDtStr: currentUTC.currUTCDtTmStr
    }
  }

  const upd = {
    ...sts,
    uuRakam: tokendata.ur,
    uUser: tokendata.iss,
    uUserName: tokendata.pn,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  }
  return { push, upd}
}

const custMyOrderItmUpdRvw = (reqBody, tokendata) => {
  const currentUTC = CommonSrvc.currUTCObj();
  const qry = {delFlag: false, _id: reqBody.soItem};
  const upObj = {
    isReview: true,
    rating: reqBody.rating,
    review: reqBody._id,
    uuRakam: tokendata.ur,
    uUser: tokendata.iss,
    uUserName: tokendata.pn,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  }
  return {
    qry, upObj
  }
}

const soLfcData = (reqBody, tokendata) => {
  const currDtObj = CommonSrvc.currUTCObj();
  return {
    _id:  uuidv4() ,
    so: reqBody._id,
    idSeq: reqBody.idSeq,

    vndrOrg: reqBody.vndrOrg,
    voName: reqBody.voName,
    voCode: reqBody.voCode,

    uid: reqBody.uid,
    mobCcNum: reqBody.mobCcNum,
    emID: reqBody.emID,
    refUID: reqBody.refUID,

    soAt: reqBody.soAt,
    soBy: reqBody.soBy,
    soDevcie: reqBody.soDevcie,
    soOS: reqBody.soOS,
    soIP: reqBody.soIP,
    soua: reqBody.soua,
    soApp: reqBody.soApp,
    sot: reqBody.sot,
    soCode: reqBody.soCode,
    soiCount: reqBody.soiCount || 0,
    doiCount: reqBody.doiCount || 0,
    roiCount: reqBody.roiCount || 0,
    coiCount: reqBody.coiCount || 0, 

    sodl: reqBody.sodl,
    itQty: reqBody.itQty,
    sgc: reqBody.sgc,
    dc:  reqBody.dc,
    sc: reqBody.sc,
    whc: reqBody.whc,
    oc: reqBody.oc,

    soMrpTotal: reqBody.soMrpTotal,
    soaspTotal: reqBody.soaspTotal,
    sospTotal: reqBody.sospTotal,
    soTotalAmt: reqBody.soTotalAmt,
    soaNetAmt: reqBody.soaNetAmt,
    soNetAmt: reqBody.soNetAmt,
    
    soHoda: reqBody.soHoda,

    cuRakam: tokendata.ur,
    cUser: tokendata.iss,
    cUserName: tokendata.pn,
    cDtStr: currDtObj.currUTCDtTmStr,
    cDtNum: currDtObj.currUTCDtTmNum,
    uuRakam: tokendata.ur,
    uUser: tokendata.iss,
    uUserName: tokendata.pn,
    uDtStr: currDtObj.currUTCDtTmStr,
    uDtNum: currDtObj.currUTCDtTmNum
  }
}

const soGrpItmLfcData = (reqBody, tokendata) => {
  const currDtObj = CommonSrvc.currUTCObj();
  return {
    _id: uuidv4() ,
    sog: reqBody._id,
    idSeq: reqBody.idSeq,

    vndrOrg: reqBody.vndrOrg,
    voName: reqBody.voName,
    voCode: reqBody.voCode, 

    uid: reqBody.uid,
    mobCcNum: reqBody.mobCcNum,
    emID: reqBody.emID,
    refUID: reqBody.refUID,

    soCode: reqBody.soCode,
    so: reqBody._id,
    soTotalAmt: reqBody.soTotalAmt,
    soNetAmt: reqBody.soNetAmt,

    soGrpCode: reqBody.soGrpCode,
    edDtStr: reqBody.edDtStr,
    edDtNum: reqBody.edDtNum,

    sodl: reqBody.sodl,
    gitQty: reqBody.gitQty,
    gmrpTotal: reqBody.gmrpTotal,
    gaspTotal: reqBody.gaspTotal,
    gspTotal: reqBody.gspTotal,
    gTotalAmt: reqBody.gTotalAmt,
    gaNetAmt: reqBody.gaNetAmt,
    gNetAmt: reqBody.gNetAmt,

    iGst: reqBody.iGst,
    tiGstAmt: reqBody.tiGstAmt,
    dAmt : reqBody.dAmt,

    soGrpHoda: reqBody.soGrpHoda,
    itemsIds: reqBody.itemsIds || [],
    invoice: reqBody.invoice,
    gsopTrackHoda: reqBody.gsopTrackHoda,
    cuRakam: tokendata.ur,
    cUser: tokendata.iss,
    cUserName: tokendata.pn,
    cDtStr: currDtObj.currUTCDtTmStr,
    cDtNum: currDtObj.currUTCDtTmNum,
    uuRakam: tokendata.ur,
    uUser: tokendata.iss,
    uUserName: tokendata.pn,
    uDtStr: currDtObj.currUTCDtTmStr,
    uDtNum: currDtObj.currUTCDtTmNum
  };
}

const soItmLfcData = (reqBody, tokendata) => {
  const currDtObj = CommonSrvc.currUTCObj();
  return {
    _id: uuidv4(),
    soi: reqBody._id,
    vndrOrg: reqBody.vndrOrg,
    voName: reqBody.voName,
    voCode: reqBody.voCode,
    uid: reqBody.uid,
    refUID: reqBody.refUID,
    so: reqBody.so,
    soCode: reqBody.soCode,
    soGrp: reqBody.soGrp,
    soGrpCode: reqBody.soGrpCode,
    soiGrpCode: reqBody.soiGrpCode,
    soItemHoda: reqBody.soItemHoda,
    edDtStr: reqBody.edDtStr,
    edDtNum: reqBody.edDtNum,
    sodl: reqBody.sodl,
    ciId: reqBody.ciId,
    item: reqBody.item,
    itemCode: reqBody.itemCode,
    voItem: reqBody.voItem,
    voiCode: reqBody.voiCode,
    vibagam: reqBody.vibagam,
    samuham: reqBody.samuham,
    vargam: reqBody.vargam,
    filePath: reqBody.filePath,
    icn: reqBody.icn,
    itemPeru: reqBody.itemPeru,
    mrp: reqBody.mrp,
    gstType: reqBody.gstType,
    asPrice: reqBody.asPrice,
    sPrice: reqBody.sPrice,
    iQty: reqBody.iQty,
    iGst: reqBody.iGst,
    tiGstAmt: reqBody.tiGstAmt,
    dAmt : reqBody.dAmt,
    mrpTotal: reqBody.mrpTotal,
    aspTotal: reqBody.aspTotal,
    spTotal: reqBody.spTotal,
    totalAmt: reqBody.totalAmt,
    aNetAmt: reqBody.aNetAmt,
    netAmt: reqBody.netAmt,
    iSkuNum: reqBody.iSkuNum,
    units: reqBody.units,
    cuRakam: tokendata.ur,
    cUser: tokendata.iss,
    cUserName: tokendata.pn,
    cDtStr: currDtObj.currUTCDtTmStr,
    cDtNum: currDtObj.currUTCDtTmNum,
    uuRakam: tokendata.ur,
    uUser: tokendata.iss,
    uUserName: tokendata.pn,
    uDtStr: currDtObj.currUTCDtTmStr,
    uDtNum: currDtObj.currUTCDtTmNum
  };
}
const usrInfoFOUpd = (so, reqBody, tokendata) => {
  const currDtObj = CommonSrvc.currUTCObj();
  var nDate = new Date(); 
  return {
    fOrder: {
      so,
      dtStr: currDtObj.currUTCDtTmStr,
      dtYear: nDate.getFullYear(),
      dtMonth: nDate.getMonth(),
      dtDay:  nDate.getDate(),
    },
    uid: tokendata.iss,
    soCount: 1,
    sogCount: reqBody?.soGrp.length || 0,
    soiCount: reqBody.soItemsCount,
    sogActCount: reqBody?.soGrp.length || 0,
    isFOrder: true
  }
}

const usrInfoIncUpd = (reqBody, tokendata) => {
  return {
    uid: tokendata.iss,
    soCount: 1,
    sogCount: reqBody?.soGrp.length || 0,
    soiCount: reqBody.soItemsCount,
    sogActCount: reqBody?.soGrp.length || 0,
    isFOrder: false
  }
}

const setSOCreate = (_id, soCode, sogData, reqBody, tokendata) => {
  const dp = sogData.reduce((prev,next) => prev + next.gdp,0);
  const dAmt = Math.ceil(sogData.reduce((prev,next) => prev + next.gdAmt,0));
  const soMrpTotal = Math.ceil(sogData.reduce((prev,next) => prev + next.gmrpTotal,0));
  const soaspTotal = Math.ceil(sogData.reduce((prev,next) => prev + next.gaspTotal,0));
  const sospTotal = Math.ceil(sogData.reduce((prev,next) => prev + next.gspTotal,0));
  const sotiGstAmt = Math.ceil(sogData.reduce((prev,next) => prev + next.gtiGstAmt,0));
  const sotGstAmt = Math.ceil(sotiGstAmt / 2);
  const sgc = sogData.reduce((prev,next) => prev + next.gsgc,0);
  const dc = sogData.reduce((prev,next) => prev + next.gdc,0);
  const sc = sogData.reduce((prev,next) => prev + next.gsc,0);
  const whc = sogData.reduce((prev,next) => prev + next.gwhc,0);
  const oc = sogData.reduce((prev,next) => prev + next.goc,0);
  const eChrgs = Math.ceil(sgc + dc + sc + whc + oc) || 0;
  const currDtObj = CommonSrvc.currUTCObj();
  return {
    _id,
    idSeq: reqBody.idSeq,
    vndrOrg: tokendata.vid,
    voName: tokendata.von,
    voCode: tokendata.voc,
    uid: tokendata.iss,
    mobCcNum: reqBody.mobCcNum,
    emID: reqBody.emID,
    refUID: tokendata.uid,
    soAt: reqBody.soAt,
    soBy: reqBody.soBy,
    soDevcie: reqBody.soDevcie || 'Mobile',
    soOS: reqBody.soOS || 'Linux',
    soIP: reqBody.soIP || 'None',
    soua: reqBody.soua || "123",
    soApp: reqBody.soApp || '123',
    sot: reqBody.sot || '13',
    soCode,
    soiCount: reqBody.soItemsCount || 0,
    doiCount: reqBody.doiCount || 0,
    roiCount: reqBody.roiCount || 0,
    coiCount: reqBody.coiCount || 0,
    sodl: reqBody.soDelLoc,
    itQty: reqBody.soItemsQty,
    sgc: reqBody.sgc || 0,
    dc: reqBody.dc || 0,
    sc: reqBody.sc || 0,
    whc: reqBody.whc || 0,
    oc: reqBody.oc || 0,

    dp,
    dAmt,
    aoAmt:0,
    tdAmt: dAmt,
    sotcGstAmt: sotGstAmt,
    sotsGstAmt: sotGstAmt,
    sotiGstAmt,

    soMrpTotal,
    soaspTotal,
    sospTotal,
    soTotalAmt: eChrgs + soMrpTotal,
    soaNetAmt: eChrgs + soaspTotal,
    soNetAmt: eChrgs + sospTotal,
    soPayType: soPayType,
    paidAmt: reqBody.paidAmountt || 0,
    pendingAmt: reqBody.pendingAmount || 0,
    soHoda: ordHoda,
    sohSeq: 1,
    cuRakam: tokendata.ur,
    cUser: tokendata.iss,
    cUserName: tokendata.pn,
    cDtStr: currDtObj.currUTCDtTmStr,
    cDtNum: currDtObj.currUTCDtTmNum,
    uuRakam: tokendata.ur,
    uUser: tokendata.iss,
    uUserName: tokendata.pn,
    uDtStr: currDtObj.currUTCDtTmStr,
    uDtNum: currDtObj.currUTCDtTmNum
  }
}

const soGrpCreate = (reqBody, resObj, tokendata) => {
  const currDtObj = CommonSrvc.currUTCObj();
  return {
    ...reqBody,
    idSeq: resObj.idSeq,
    vndrOrg: resObj.vndrOrg,
    voName: resObj.voName,
    voCode: resObj.voCode,

    uid: resObj.uid,
    mobCcNum: resObj.mobCcNum,
    emID: resObj.emID,
    refUID: resObj.refUID,

    soCode: resObj.soCode,
    so: resObj._id,
    soTotalAmt: resObj.soTotalAmt,
    soNetAmt: resObj.soNetAmt,

    sodl: resObj.sodl,

    cuRakam: tokendata.ur,
    cUser: tokendata.iss,
    cUserName: tokendata.pn,
    cDtStr: currDtObj.currUTCDtTmStr,
    cDtNum: currDtObj.currUTCDtTmNum,
    uuRakam: tokendata.ur,
    uUser: tokendata.iss,
    uUserName: tokendata.pn,
    uDtStr: currDtObj.currUTCDtTmStr,
    uDtNum: currDtObj.currUTCDtTmNum
  };
}
const setsoItemCreate = (so, soGrp, soCode, soGrpCode, data, reqBody, soiGrpCode, sogData, tokendata) => {
  const soItem = sogData.soItems.find(val => val.voItem == data._id);
  const asPrice = Math.ceil((data.isPrice * 100)/(100 + data.iGst));
  const iGstAmt = Math.ceil(data.isPrice - asPrice);
  const gstAmt = Math.ceil(iGstAmt / 2);
  const currDtObj = CommonSrvc.currUTCObj();
  return {
    _id: uuidv4(),
    idSeq: reqBody.idSeq,
    vndrOrg: tokendata.vid,
    voName: tokendata.von,
    voCode: tokendata.voc,
    uid: tokendata.iss,
    mobCcNum: reqBody.soDelLoc.mobCcNum,
    emID: reqBody.soDelLoc.emID,
    refUID: tokendata.uid,
    so,
    soCode,
    soGrp,
    soGrpCode,
    soiGrpCode,
    soItemHoda: ordHoda,
    edDtStr: sogData.expDelDate,
    edDtNum: reqBody.edDtNum || currDtObj.currUTCDtTmNum,
    sodl: reqBody.soDelLoc,
    ciId: soItem.itemId,
    item: soItem.itemId,
    itemCode: soItem.itemCode,
    voItem: soItem.voItem,
    voiCode: soItem.voiCode,
    vibagam: soItem.itemSection,
    ipPack: soItem.premiumPackage,
    samuham: soItem.itemGroup,
    vargam: soItem.category,
    filePath: soItem.itemPath,
    icn: soItem.itemCommonName,
    itemPeru: soItem.itemName,
    mrp: data.iMrp,
    isTaxable: data.taxFlag,
    gstType: data.taxFlag ? 'Including GST' : 'No GST',
    cGst: data.cGst,
    sGst: data.sGst,
    iGst: data.iGst,
    cGstAmt: gstAmt,
    sGstAmt: gstAmt,
    iGstAmt,
    asPrice,
    sPrice: data.isPrice,
    iQty: soItem.itemQty,

    dPercent: data.isdp,
    dAmt: soItem.itemQty * data.isda,
    aoAmt: 0,
    tdAmt: data.isda,
    tcGstAmt: soItem.itemQty * gstAmt,
    tsGstAmt: soItem.itemQty * gstAmt, 
    tiGstAmt: soItem.itemQty * iGstAmt,

    mrpTotal: soItem.itemQty * data.iMrp,
    aspTotal: soItem.itemQty * asPrice,
    spTotal: soItem.itemQty * data.isPrice,
    totalAmt: soItem.itemQty * data.iMrp,
    aNetAmt: soItem.itemQty * asPrice,
    netAmt: soItem.itemQty * data.isPrice,
    iSkuNum: data.iSkuNum,
    units: data.units,

    cuRakam: tokendata.ur,
    cUser: tokendata.iss,
    cUserName: tokendata.pn,
    cDtStr: currDtObj.currUTCDtTmStr,
    cDtNum: currDtObj.currUTCDtTmNum,
    uuRakam: tokendata.ur,
    uUser: tokendata.iss,
    uUserName: tokendata.pn,
    uDtStr: currDtObj.currUTCDtTmStr,
    uDtNum: currDtObj.currUTCDtTmNum
  };
}

const setSoGrpCreate = (so, sog, soCode, soGrpCode, iData, reqBody) => {
  const gdp = iData.reduce((prev,next) => prev + next.dPercent,0);
  const gdAmt = Math.ceil(iData.reduce((prev,next) => prev + next.dAmt,0));
  const gtiGstAmt = Math.ceil(iData.reduce((prev,next) => prev + next.tiGstAmt,0));
  const gmrpTotal = Math.ceil(iData.reduce((prev,next) => prev + next.mrpTotal,0));
  const gaspTotal = Math.ceil(iData.reduce((prev,next) => prev + next.aspTotal,0));
  const gspTotal = iData.reduce((prev,next) => prev + next.spTotal,0);
  const gstAmt = Math.ceil(gtiGstAmt / 2);
  const echarges = Math.ceil(reqBody.gsgc + reqBody.gdc + reqBody.gsc + reqBody.gwhc + reqBody.goc) || 0;
  const currDtObj = CommonSrvc.currUTCObj();
  return {
    _id: sog,
    soCode,
    so,
    soGrpCode,
    gmrpTotal,
    gaspTotal,
    gspTotal,
    gTotalAmt: echarges + gmrpTotal,
    gaNetAmt: echarges + gaspTotal,
    gNetAmt: echarges + gspTotal,
    gdp,
    gdAmt,
    gaoAmt: 0,
    gtdAmt: gdAmt,
    gtcGstAmt: gstAmt,
    gtsGstAmt: gstAmt,
    gtiGstAmt,

    edDtStr: reqBody.expDelDate,
    edDtNum: reqBody.edDtNum || currDtObj.currUTCDtTmNum,
    soGrpCount: reqBody.soGrpItemsCount,

    gitQty: reqBody.soGrpItemsQty,

    gsgc: reqBody.gsgc || 0,
    gdc: reqBody.gdc || 0,
    gsc: reqBody.gsc || 0,
    gwhc: reqBody.gwhc || 0,
    goc: reqBody.goc || 0,

    itemsIds: reqBody.itemsIds || [],

    soGrpHoda: ordHoda,
    gsopTrackHoda: status,
    hodaArr: [
      {
        _id: currDtObj.currUTCDtTmNum,
        soGrpHoda: ordHoda,
        hDtStr: currDtObj.currUTCDtTmStr
      }
    ],
    invoice: reqBody.invoice || '',
  
  };
}

module.exports = {
 custSOIds, custSOGrp, custMyOrderItmUpdRvw, soLfcData,
 custSoGrpView, custMyOrderStatus, custItemView, custSoView, soGrpItmLfcData, soItmLfcData,
 soGrpCreate, getSalesOrderGrpsList, usrInfoFOUpd, usrInfoIncUpd, setsoItemCreate, setSoGrpCreate, setSOCreate
}

const userOrderDates = (reqBody) => {
  if (reqBody.orderYr == 'Six Months') {
   let endSixMonths = moment.utc().subtract(6, 'month').format('YYYY-MM-DD HH:mm:ss');
   let endSixMonthDay = new Date(endSixMonths);
   return {cDtStr: { $gte: JSON.stringify(endSixMonthDay) }} 
  } else {
   return {'idSeq.year': reqBody.orderYr}
  }
}

