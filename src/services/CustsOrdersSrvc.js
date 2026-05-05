/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */
const ApiCallSrvc = require('../services/ApiCallSrvc');
const CommonSrvc = require('../services/CommonSrvc');
const CustsOrdersDao = require('../daos/CustsOrdersDao');
const CustsOrdersDaoImpl = require('../daosimplements/CustsOrdersDaoImpl');
const CustsOrdersSrvcImpl = require('../services/CustsOrdersSrvcImpl');
var {v4: uuidv4} = require('uuid');

// BEGIN: Sales Order Groups List 
const getSalesOrderGrpsList = (reqBody, tData, callback) => {
  const obj = CustsOrdersDaoImpl.getSalesOrderGrpsList(tData);
  CustsOrdersDao.getSalesOrderGrpsList(obj, reqBody.activePage, reqBody.pageLimit, callback);
}
// END: Sales Order Groups List

const custMyOrdersList  = (reqBody, tdata, cb) => {
  const soIdsQry = CustsOrdersDaoImpl.custSOIds(tdata);
  CustsOrdersDao.custMyOrdersSOList(soIdsQry, reqBody, soArr => {
    if (soArr.status == '200') {
     const ids = [];
     soArr && soArr.resData.map(data => {ids.push(data._id)});
     const soGrpsQry = CustsOrdersDaoImpl.custSOGrp(ids, reqBody);
     CustsOrdersDao.cusSOGrpList(soGrpsQry, cb);
    } else {
      cb(soArr);
    }
  })
}

const custMyOrdersView = (reqBody, cb) => {
  const qry = CustsOrdersDaoImpl.custSoGrpView(reqBody);
  CustsOrdersDao.custMyOrdersView(qry, cb);
}

const cusMyOrdersItemsView = (reqBody, cb) => {
  const qry = CustsOrdersDaoImpl.custSoGrpView(reqBody);
  CustsOrdersDao.custMyOrdersItemsView(qry, cb);
}

const custMyOrdersCancel = (reqBody, tokendata, kmvcatoken, cb) => {
  reqBody.soCode ? CustsOrdersSrvcImpl.cancelSoItms(reqBody, tokendata, kmvcatoken, cb) : CustsOrdersSrvcImpl.cancelSoGrpItms(reqBody, tokendata, kmvcatoken, cb);
}

const cusMyOrdrItemView = (reqBody, cb) => {
  const qry = CustsOrdersDaoImpl.custItemView(reqBody);
  CustsOrdersDao.custMyOrdsItemView(qry, cb);
}

const cusMyOrdrItemUpdRvw = (reqBody, tokendata, cb) => {
  const upObj = CustsOrdersDaoImpl.custMyOrderItmUpdRvw(reqBody, tokendata);
  CustsOrdersDao.custMyOrdsItemUpdate(upObj, cb);
}

const cusMyOrdersCreate = (reqBody, tokendata, kmvcatoken, res, cb) => {
  const id = uuidv4();
  const usrInfoUpd = tokendata.uso == false ? CustsOrdersDaoImpl.usrInfoFOUpd(id, reqBody, tokendata) : CustsOrdersDaoImpl.usrInfoIncUpd(reqBody, tokendata);
  ApiCallSrvc.updateFrstOrdr(usrInfoUpd, kmvcatoken, userRes => {
    const usrInf = userRes?.data.resData?.result;
    if (userRes.status == '200') {
      const soCode = soCodeGenerate(reqBody);
      CustsOrdersSrvcImpl.getOrderItems(0, reqBody.soGrp, [], [], reqBody, kmvcatoken, id, tokendata, usrInf, res, soCode, cb);
    }
  });
}
module.exports = {
  custMyOrdersList, custMyOrdersView, custMyOrdersCancel, cusMyOrdersItemsView, cusMyOrdrItemView,
  cusMyOrdrItemUpdRvw, getSalesOrderGrpsList, cusMyOrdersCreate
};


const soCodeGenerate = (reqBody) => {
  var nDate = new Date(); 
  const Year = nDate.getFullYear() - 2022;
  const rc = CommonSrvc.randomStrGen(reqBody.soDelLoc && reqBody.soDelLoc.mobCcNum.slice(1), 5);
  const hrSec = nDate.getHours() * 60 * 60;
  const minSec  = nDate.getMinutes() * 60; 
  const tmInSec = hrSec + minSec + nDate.getSeconds();
  const date = Math.floor((nDate - new Date(new Date().getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
  const doy = ('00'+ date).slice(-3);
  const ftc = rc.substring(0,2);
  const ltc = rc.slice(-3);
  return Year + ftc + doy + tmInSec + ltc;
 }