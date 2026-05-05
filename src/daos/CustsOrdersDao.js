/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const CustsSalesOrders = require('../schemas/CustsSalesOrders');
const CustsSOGrps  = require('../schemas/CustsSOGrps');
const CustsSOItems = require('../schemas/CustsSOItems');
const SetRes = require('../SetRes');
const logger = require('../lib/logger');

// BEGIN: Sales Order Groups List 
const getSalesOrderGrpsList = (obj, crntPgNum, pageLimit, callback) => {
  let resultObj = { salesOrderGrpsListCount: 0, salesOrderGrpsListData: [] };
  CustsSOGrps.find(obj).skip((crntPgNum - 1) * pageLimit).limit(pageLimit).sort(obj.sortQuery).exec((error, resObj) => {
    if (error) {
      logger.error('Unknown Error in daos/CustsOrderDao.js, at getSalesOrderGrpsList:' + error);
      const uke = SetRes.unKnownErr(resultObj);
      callback(uke);
    } else if (resObj && resObj.length > 0) {
      resultObj = { salesOrderGrpsListCount: resObj.length, salesOrderGrpsListData: resObj };
      CustsSOGrps.countDocuments(obj).exec((errorCount, resultCount) => {
        if (errorCount) {
          logger.error('Unknown Error in daos/CustsOrderDao.js, at getSalesOrderGrpsList(countDocuments):' + errorCount);
          const result = SetRes.successResponse(resultObj);
          callback(result);
        } else if (resultCount) {
          resultObj = { salesOrderGrpsListCount: resultCount, salesOrderGrpsListData: resObj };
          const result = SetRes.successResponse(resultObj);
          callback(result);
        } else {
          const result = SetRes.successResponse(resultObj);
          callback(result);
        }
      });
    } else {
      const noData = SetRes.noData(resultObj);
      callback(noData);
    }
  });
};
// END: Sales Order Groups List 

const createData = (createData, callback) => {
  createData.save((error, resObj) => {
    if (error) {
      logger.error('There was an Un-konwn Error occured in dao/CustsOrdersDao.js, at createData:' + error);
      const err = SetRes.unKnownErr({message: '500 - Unknown Error'});
      callback(err);
    } else if (resObj && resObj._id) {
      const resData = SetRes.successResponse(resObj);
      callback(resData);
    } else {
      const nf = SetRes.createFail({message: '196 - Create failed'});
      callback(nf);
    }
  });
}

const custMyOrdersSOList = (obj, reqBody, callback) => {
  CustsSalesOrders.find(obj.query, obj.prjt).skip((reqBody.activePage - 1) * reqBody.pageLimit).limit(reqBody.pageLimit).exec((error, resultArray) => {
    if (error) {
      logger.error('There was an Un-konwn Error occured in dao/CustsOrdersDao.js, at custMyOrdersSOList:' + error);
      const err = SetRes.unKnownErr({message: '500 - Unknown Error'});
      callback(err);
    } else if (resultArray && resultArray.length > 0) {
      const resData = SetRes.successResponse(resultArray);
      callback(resData);
    } else {
      const nf = SetRes.noData({message: '204 - No Data Found'});
      callback(nf);
    }
  });
}

const cusSOGrpList = (obj, callback) => {
  CustsSOGrps.find(obj).exec((error, resultArray) => {
    if (error) {
      logger.error('There was an Un-konwn Error occured in dao/CustsOrdersDao.js, at cusSOGrpList:' + error);
      const err = SetRes.unKnownErr({message: '500 - Unknown Error'});
      callback(err);
    } else if (resultArray && resultArray.length > 0) {
      const resData = SetRes.successResponse(resultArray);
      callback(resData);
    } else {
      const nf = SetRes.noData({message: '204 - No Data Found'});
      callback(nf);
    }
  });
}

const custMyOrdersView = (obj, callback) => {
  CustsSOGrps.findOne(obj).exec((error, resultObj) => {
    if (error) {
      logger.error('There was an Un-konwn Error occured in dao/CustsOrdersDao.js, at custMyOrdersView:' + error);
      const err = SetRes.unKnownErr({message: '500 - Unknown Error'});
      callback(err);
    } else if (resultObj && resultObj._id) {
      const resData = SetRes.successResponse(resultObj);
      callback(resData);
    } else {
      const nf = SetRes.noData({message: '204 - No Data Found'});
      callback(nf);
    }
  });
}

const custMyOrdersItemsView = (obj, callback) => {
  CustsSOItems.find(obj).exec((error, resultObj) => {
    if (error) {
      logger.error('There was an Un-konwn Error occured in dao/CustsOrdersDao.js, at custMyOrdersView:' + error);
      const err = SetRes.unKnownErr({message: '500 - Unknown Error'});
      callback(err);
    } else if (resultObj && resultObj.length > 0) {
      const resData = SetRes.successResponse(resultObj);
      callback(resData);
    } else {
      const nf = SetRes.noData({message: '204 - No Data Found'});
      callback(nf);
    }
  });
}

const custMyOrdersStatusUpd = (obj, updateObj, callback) => {
  CustsSOGrps.findOneAndUpdate(obj,  {$push:  updateObj.push, $set: updateObj.upd }, { new: true }, (error, resultObj)  => {
    if (error) {
      logger.error('There was an Un-konwn Error occured in dao/CustsOrdersDao.js, at custMyOrdersStatusUpd:' + error);
      const err = SetRes.unKnownErr({message: '500 - Unknown Error'});
      callback(err);
    } else if (resultObj && resultObj._id) {
      const resData = SetRes.successResponse(resultObj);
      callback(resData);
    } else {
      const nf = SetRes.updateFail({message: '195 - update failed'});
      callback(nf);
    }
  });
}

const custMyOrdersSOStatusUpd = (obj, updateObj, callback) => {
  CustsSalesOrders.findOneAndUpdate(obj, { $set: updateObj }, { new: true }, (error, resultObj)  => {
    if (error) {
      logger.error('There was an Un-konwn Error occured in dao/CustsOrdersDao.js, at custMyOrdersStatusUpd:' + error);
      const err = SetRes.unKnownErr({message: '500 - Unknown Error'});
      callback(err);
    } else if (resultObj && resultObj._id) {
      const resData = SetRes.successResponse(resultObj);
      callback(resData);
    } else {
      const nf = SetRes.updateFail({message: '195 - update failed'});
      callback(nf);
    }
  });
}

const custMyOrdsItemView = (obj, callback) => {
  CustsSOItems.findOne(obj).exec((error, resultObj) => {
    if (error) {
      logger.error('There was an Un-konwn Error occured in dao/CustsOrdersDao.js, at custMyOrdsItemView:' + error);
      const err = SetRes.unKnownErr({message: '500 - Unknown Error'});
      callback(err);
    } else if (resultObj && resultObj._id) {
      const resData = SetRes.successResponse(resultObj);
      callback(resData);
    } else {
      const nf = SetRes.noData({message: '195 - update failed'});
      callback(nf);
    }
  });
}

const custMyOrdsItemUpdate = (obj, callback) => {
  CustsSOItems.findOneAndUpdate(obj.qry, { $set: obj.upObj }, { new: true }, (error, resultObj)  => {
    if (error) {
      logger.error('There was an Un-konwn Error occured in dao/CustsOrdersDao.js, at custMyOrdsItemUpdate:' + error);
      const err = SetRes.unKnownErr({message: '500 - Unknown Error'});
      callback(err);
    } else if (resultObj && resultObj._id) {
      const resData = SetRes.successResponse(resultObj);
      callback(resData);
    } else {
      const nf = SetRes.updateFail({message: '195 - update failed'});
      callback(nf);
    }
  });
}

module.exports = {
  cusSOGrpList, custMyOrdersSOList, custMyOrdersView, custMyOrdersStatusUpd, custMyOrdersItemsView,
  custMyOrdsItemView, custMyOrdsItemUpdate, custMyOrdersSOStatusUpd, createData, getSalesOrderGrpsList
};
