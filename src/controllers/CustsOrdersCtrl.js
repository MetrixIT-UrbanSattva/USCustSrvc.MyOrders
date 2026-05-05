/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */
 
const CustsOrdersCtrlVldn = require('../controllers/CustsOrdersCtrlVldn');
const CustsOrdersSrvc = require('../services/CustsOrdersSrvc');
const SetRes = require('../SetRes');

const tokens = require('../tokens');
const util = require('../lib/util');

const apiServerStatus = (req, res) => {
  const resObj = SetRes.apiServerStatus();
  util.sendApiResponse(res, resObj);
}
// ---------------------- BEGIN: Customer Orders APIs ---------------------- //

// BEGIN: Sales Order Groups List 
const getSalesOrderGrpsList = (req, res) => {
  const listValid = CustsOrdersCtrlVldn.cusMyOrdersListValdtns(req);
  if (listValid.isFlag) {
    const tData = tokens.kaiaMartRefreshToken(req.headers.kmvcatoken, res);
    const tknVldn = CustsOrdersCtrlVldn.tokenValdtns(tData);
    if (tknVldn.isTrue) {
      CustsOrdersSrvc.getSalesOrderGrpsList(req.body, tData.tokenData, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    } else {
      util.sendApiResponse(res, tknVldn.result);
    }
  } else {
    util.sendApiResponse(res, listValid.result);
  }
}
// END: Sales Order Groups List 

const cusMyOrdersList = (req, res) => {
  const bodyValdn = CustsOrdersCtrlVldn.cusMyOrdersListValdtns(req);
  if (bodyValdn.isFlag) {
    const decodedData = tokens.kaiaMartRefreshToken(req.headers.kmvcatoken, res);
    const tokenValdn = CustsOrdersCtrlVldn.tokenValdtns(decodedData);
    if (tokenValdn.isTrue) {
      CustsOrdersSrvc.custMyOrdersList(req.body, decodedData.tokenData, (resArr) => {
        util.sendApiResponse(res, resArr);
      })
    } else {
      util.sendApiResponse(res, tokenValdn.result);
    }
  } else {
    util.sendApiResponse(res, bodyValdn.result);
  }
}

const cusMyOrdersView = (req, res) => {
  const bodyValdn = CustsOrdersCtrlVldn.cusMyOrdersItemsValdtns(req);
  if (bodyValdn.isFlag) {
    const decodedData = tokens.kaiaMartRefreshToken(req.headers.kmvcatoken, res);
    const tokenValdn = CustsOrdersCtrlVldn.tokenValdtns(decodedData);
    if (tokenValdn.isTrue) {
      CustsOrdersSrvc.custMyOrdersView(req.body, (resArr) => {
        util.sendApiResponse(res, resArr);
      })
    } else {
      util.sendApiResponse(res, tokenValdn.result);
    }
  } else {
    util.sendApiResponse(res, bodyValdn.result);
  }
}

const cusMyOrdersItemView = (req, res) => {
  const bodyValdn = CustsOrdersCtrlVldn.cusMyOrdersItemsValdtns(req);
  if (bodyValdn.isFlag) {
    const decodedData = tokens.kaiaMartRefreshToken(req.headers.kmvcatoken, res);
    const tokenValdn = CustsOrdersCtrlVldn.tokenValdtns(decodedData);
    if (tokenValdn.isTrue) {
      CustsOrdersSrvc.cusMyOrdersItemsView(req.body, (resArr) => {
        util.sendApiResponse(res, resArr);
      })
    } else {
      util.sendApiResponse(res, tokenValdn.result);
    }
  } else {
    util.sendApiResponse(res, bodyValdn.result);
  }
}

const cusMyOrdersCancel = (req, res) => {
  const bodyValdn = CustsOrdersCtrlVldn.cusMyOrdersItemsValdtns(req);
  if (bodyValdn.isFlag) {
    const decodedData = tokens.kaiaMartRefreshToken(req.headers.kmvcatoken, res);
    const tokenValdn = CustsOrdersCtrlVldn.tokenValdtns(decodedData);
    if (tokenValdn.isTrue) {
      CustsOrdersSrvc.custMyOrdersCancel(req.body, decodedData.tokenData, req.headers.kmvcatoken, (resArr) => {
        util.sendApiResponse(res, resArr);
      })
    } else {
      util.sendApiResponse(res, tokenValdn.result);
    }
  } else {
    util.sendApiResponse(res, bodyValdn.result);
  }
}

const cusMyOrdrItemView = (req, res) => {
  const bodyValdn = CustsOrdersCtrlVldn.cusMyOrdersItemValdtns(req);
  if (bodyValdn.isFlag) {
    const decodedData = tokens.kaiaMartRefreshToken(req.headers.kmvcatoken, res);
    const tokenValdn = CustsOrdersCtrlVldn.tokenValdtns(decodedData);
    if (tokenValdn.isTrue) {
      CustsOrdersSrvc.cusMyOrdrItemView(req.body, (resArr) => {
        util.sendApiResponse(res, resArr);
      })
    } else {
      util.sendApiResponse(res, tokenValdn.result);
    }
  } else {
    util.sendApiResponse(res, bodyValdn.result);
  }
}

const cusMyOrdrItemUpdRtng = (req, res) => {
  const bodyValdn = CustsOrdersCtrlVldn.cusMyOrdersItemUpdValdtns(req);
  if (bodyValdn.isFlag) {
    const decodedData = tokens.kaiaMartRefreshToken(req.headers.kmvcatoken, res);
    const tokenValdn = CustsOrdersCtrlVldn.tokenValdtns(decodedData);
    if (tokenValdn.isTrue) {
      CustsOrdersSrvc.cusMyOrdrItemUpdRvw(req.body, decodedData.tokenData, (resObj) => {
        util.sendApiResponse(res, resObj);
      })
    } else {
      util.sendApiResponse(res, tokenValdn.result);
    }
  } else {
    util.sendApiResponse(res, bodyValdn.result);
  }
}

const cusMyOrdersCreate = (req, res) => {
  const bodyValdn = CustsOrdersCtrlVldn.cusMyOrdersCreateValdtns(req);
  if (bodyValdn.isFlag) {
    const decodedData = tokens.kaiaMartTokenDecode(req.headers.kmvcatoken);
    const tokenValdn = CustsOrdersCtrlVldn.tokenValdtns(decodedData);
    if (tokenValdn.isTrue) {
      CustsOrdersSrvc.cusMyOrdersCreate(req.body, decodedData.tokenData, req.headers.kmvcatoken, res, (resObj) => {
        util.sendApiResponse(res, resObj);
      })
    } else {
      util.sendApiResponse(res, tokenValdn.result);
    }
  } else {
    util.sendApiResponse(res, bodyValdn.result);
  }
}
// END: Sales Order Groups List 

// ------------------- END: Customer Orders APIs ---------------------- //

module.exports = {
  apiServerStatus, getSalesOrderGrpsList,
  cusMyOrdersList, 
  cusMyOrdersView, cusMyOrdersCancel,
  cusMyOrdersItemView, cusMyOrdrItemView,
  cusMyOrdrItemUpdRtng, 
  cusMyOrdersCreate
}
