
/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */
const ApiCallSrvc = require('../services/ApiCallSrvc');
const CustsOrdersDao = require('../daos/CustsOrdersDao');
const CustsOrdersDaoImpl = require('../daosimplements/CustsOrdersDaoImpl');
const CustsSOGrps = require('../schemas/CustsSOGrps');
const CustsSOGrpsLfcs = require('../schemas/CustsSOGrpsLfcs');
const CustsSOLfcs = require('../schemas/CustsSOLfcs');
const CustsSOItems = require('../schemas/CustsSOItems');
const CustsSOItemsLfcs = require('../schemas/CustsSOItemsLfcs');
const CustsSalesOrders = require('../schemas/CustsSalesOrders');
const SetRes = require('../SetRes');
const tokens = require('../tokens');
var {v4: uuidv4} = require('uuid');

const cancelSoItms = (reqBody, tokendata, kmvcatoken, cb) => {
  const qry = CustsOrdersDaoImpl.custSoView(reqBody);
  const updateObj = CustsOrdersDaoImpl.custMyOrderStatus(tokendata, 'so');
  // update Cancel order status custSO 
  CustsOrdersDao.custMyOrdersSOStatusUpd(qry, updateObj.upd, resObj => {
    if (resObj.status == '200') {
      cb(resObj);
      const soLfcData = CustsOrdersDaoImpl.soLfcData(resObj.resData, tokendata);
     // create CustsSOLfcs lifeccycle
      const createSoLfc = new CustsSOLfcs(soLfcData);
      CustsOrdersDao.createData(createSoLfc, result => {});
      CustsOrdersDao.cusSOGrpList(qry, res => {
        if (res.status == '200') {
          // update all Sale Order Grps
          createSoGrpLfc(0, res.resData, reqBody, tokendata);
          ApiCallSrvc.vovocCancelOrder(reqBody, kmvcatoken);
        }
      });
    } else {
      cb(resObj);
    }
  });
}

const cancelSoGrpItms = (reqBody, tokendata, kmvcatoken, cb) => {
  const qry = CustsOrdersDaoImpl.custSoGrpView(reqBody);
  const updateObj = CustsOrdersDaoImpl.custMyOrderStatus(tokendata, 'soGrp');
    // update Cancel order status custSOGrp
  CustsOrdersDao.custMyOrdersStatusUpd(qry, updateObj, resObj => {
    if (resObj.status == '200') {
      cb(resObj);
      const soGrpLfcData = CustsOrdersDaoImpl.soGrpItmLfcData(resObj.resData, tokendata);
       // create CustsSOGrpsLfcs lifeccycle
      const createSoGrpLfc = new CustsSOGrpsLfcs(soGrpLfcData);
      CustsOrdersDao.createData(createSoGrpLfc, resObj => { });
      CustsOrdersDao.custMyOrdersItemsView(qry, res => {
        if (res.status == '200') {
          createSoGrpItmLfc(0, res.resData, tokendata);
          ApiCallSrvc.vovocCancelOrder(reqBody, kmvcatoken);
        }
      });
    } else {
      cb(resObj);
    }
  });
}

const getOrderItems = (i, sgData, array, itemsArr, reqBody, kmvcatoken, so, tokendata, usrInf, res, soCode, cb) => {
  if (i < sgData.length) {
    const data = sgData[i];
    const sog = uuidv4();
    const soGrpCode = soCode + ('0'+ (i+1)).slice(-2);
    ApiCallSrvc.getItemsApi(data.itemsIds, kmvcatoken, resObj => {
      if (resObj.data.status == '200') {
        const itms = resObj?.data.resData.result;
        setOrderItemsData(0, so, sog, soCode, soGrpCode, data, itms, [], reqBody, tokendata, sRes => {
          const sogData = CustsOrdersDaoImpl.setSoGrpCreate(so, sog, soCode, soGrpCode, sRes, data);
          itemsArr.push(...sRes)
          array.push(sogData);
          getOrderItems(i + 1, sgData, array, itemsArr, reqBody, kmvcatoken, so, tokendata, usrInf, res, soCode, cb);
        })
      } else {
        getOrderItems(i + 1, sgData, array, itemsArr, reqBody, kmvcatoken, so, tokendata, usrInf, res, soCode, cb);
      }
    });
  } else {
    createSaleOrder(so, soCode, array, itemsArr, reqBody, tokendata, usrInf, kmvcatoken, res, cb);
  }
}
module.exports = {
  cancelSoItms, cancelSoGrpItms, getOrderItems
};


// update all Sale Order Grps
const createSoGrpLfc = (i, soGrpData, reqBody, tokendata) => {
  if (i < soGrpData.length) {
    const data = soGrpData[i];
    const qry = CustsOrdersDaoImpl.custItemView(data);
    const updateObj = CustsOrdersDaoImpl.custMyOrderStatus(tokendata, 'soGrp');
    CustsOrdersDao.custMyOrdersStatusUpd(qry, updateObj, resObj => {
      if (resObj.status == '200') {
        const soGrpItmLfcData = CustsOrdersDaoImpl.soGrpItmLfcData(resObj.resData, tokendata);
        const createSoItmLfc = new CustsSOGrpsLfcs(soGrpItmLfcData);
        CustsOrdersDao.createData(createSoItmLfc, resObj => { });
        createSoGrpLfc(i + 1, soGrpData, reqBody, tokendata);
      }
    });
  } else {
    // update all Sale Order Grps Items
    const qry = CustsOrdersDaoImpl.custSoView(reqBody);
    CustsOrdersDao.custMyOrdersItemsView(qry, res => {
      if (res.status == '200') {
        createSoGrpItmLfc(0, res.resData, tokendata)
      }
    });
  }
}

const createSoGrpItmLfc = (i, soItmData, tokendata) => {
  if (i < soItmData.length) {
    const reqBody = soItmData[i];
    const qry = CustsOrdersDaoImpl.custItemView(reqBody);
    const updateObj = CustsOrdersDaoImpl.custMyOrderStatus(tokendata, 'soItm');
    const upObj = updateObj.upd;
    CustsOrdersDao.custMyOrdsItemUpdate({qry, upObj}, resObj => {
      if (resObj.status == '200') {
        const soGrpItmLfcData = CustsOrdersDaoImpl.soItmLfcData(resObj.resData, tokendata);
        const createSoItmLfc = new CustsSOItemsLfcs(soGrpItmLfcData);
        CustsOrdersDao.createData(createSoItmLfc, resObj => { });
        createSoGrpItmLfc(i + 1, soItmData, tokendata);
      }
    });
  }
}

const setOrderItemsData = (i, so, sog, soCode, soGrpCode, sogData, iData, array,reqBody, tokenData, cb) => {
  if (i < iData.length) {
    const data = iData[i];
    const soiGrpCode = soGrpCode + ('0'+ (i+1)).slice(-2);
    const rData = CustsOrdersDaoImpl.setsoItemCreate(so, sog, soCode, soGrpCode, data, reqBody, soiGrpCode, sogData, tokenData);
    array.push(rData);
    setOrderItemsData(i +1, so, sog, soCode, soGrpCode, sogData, iData, array,reqBody, tokenData, cb);
  } else {
    cb(array);
  }
}
  
const createSaleOrder = (so, soCode, grpData, itemsData, reqBody, tokendata, usrInf, kmvcatoken, res, cb) => {
  const orderCreateData = CustsOrdersDaoImpl.setSOCreate(so, soCode, grpData, reqBody, tokendata);
  const soCreate = new CustsSalesOrders(orderCreateData);
  CustsOrdersDao.createData(soCreate, resObj => {
    const soPldRes = resObj.resData;
    if (resObj.status == '200') {
      tokens.kaiaMartNewRefreshToken(tokendata, true, res);
      const result = { soOrderPlaced: soPldRes, userInfo: usrInf }
      const resData = SetRes.successResponse(result);
      cb(resData);
      ApiCallSrvc.custNtfcCreate(result, kmvcatoken);
      ApiCallSrvc.updateApiCart(kmvcatoken);
      const soLfceData = CustsOrdersDaoImpl.soLfcData(orderCreateData, tokendata);
      const soLfcCreate = new CustsSOLfcs(soLfceData);
      CustsOrdersDao.createData(soLfcCreate, soLfcRes => { });
      soGrpCreateFun(0, soPldRes, grpData, itemsData, reqBody,  tokendata, kmvcatoken);
    } else {
      cb(resObj);
    }
  });
}

const soGrpCreateFun = (i, resData, grpData, itemsData, reqBody, tokendata, kmvcatoken) => {
  if (i < grpData.length) {
    const data = grpData[i];
    const soGrp = CustsOrdersDaoImpl.soGrpCreate(data, resData, tokendata);
    const sogData = new CustsSOGrps(soGrp);
    CustsOrdersDao.createData(sogData, resObj => {
      if (resObj.status == '200') {
        const soGrpItmLfcData = CustsOrdersDaoImpl.soGrpItmLfcData(resObj.resData, tokendata);
        const createSoItmLfc = new CustsSOGrpsLfcs(soGrpItmLfcData);
        CustsOrdersDao.createData(createSoItmLfc, sogLfRes => {});
        soGrpCreateFun(i+1, resData, grpData, itemsData, reqBody, tokendata, kmvcatoken)
      }
    });
  } else {
    soItemCreateFun(0, itemsData, resData, reqBody, tokendata, kmvcatoken);
  }
}

const soItemCreateFun = (i, itemsData, resData, reqBody, tokendata, kmvcatoken) => {
  if (i < itemsData.length) {
    const data = itemsData[i];
    const sogItmData = new CustsSOItems(data);
    CustsOrdersDao.createData(sogItmData, resObj => {
      if (resObj.status == '200') {
        const soGrpItmLfcData = CustsOrdersDaoImpl.soItmLfcData(resObj.resData, tokendata);
        const createSoItmLfc = new CustsSOItemsLfcs(soGrpItmLfcData);
        CustsOrdersDao.createData(createSoItmLfc, lfcRes => {});
        soItemCreateFun(i + 1, itemsData, resData, reqBody, tokendata, kmvcatoken);
      }
    });
  } else {
    const data = {...reqBody, soCode: resData.soCode}
    ApiCallSrvc.vovocOrderCreate(data, kmvcatoken)
  }
}