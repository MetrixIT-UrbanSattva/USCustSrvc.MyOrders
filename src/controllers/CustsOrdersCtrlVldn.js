/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const SetRes = require('../SetRes');
const tType = 'VC User';


const cusMyOrdersListValdtns = (req) => {
  const reqBody = req.body;
  if (!req.headers.kmvcatoken) {
    const tr = SetRes.tokenDecodeRequired();
    return {isFlag: false, result: tr}
  } else if (!reqBody.activePage || !reqBody.pageLimit) {
    const bv = SetRes.bodyValidation();
    return {isFlag: false, result: bv}
  } else {
    return {isFlag: true}
  }
}

const tokenValdtns = (tokenData) => {
  if(!tokenData) {
    const inT = SetRes.invalidToken();
    return {isTrue: false, result: inT};
  } else if(tokenData.isExpired) {
    const te = SetRes.tokenExpired();
    return {isTrue: false, result: te};
  } else if(tokenData.tokenData && tokenData.tokenData.ur !== tType) {
    const ad = SetRes.accessDenied();
    return {isTrue: false, result: ad};
  } else {
    return {isTrue: true};
  }
}

const cusMyOrdersItemsValdtns = (req) => {
  const reqBody = req.body;
  if (!req.headers.kmvcatoken) {
    const tr = SetRes.tokenDecodeRequired();
    return {isFlag: false, result: tr}
  } else if (!reqBody.soId && !reqBody.soCode) {
    const bv = SetRes.bodyValidation();
    return {isFlag: false, result: bv}
  } else {
    return {isFlag: true}
  }
}

const cusMyOrdersItemValdtns = (req) => {
  const reqBody = req.body;
  if (!req.headers.kmvcatoken) {
    const tr = SetRes.tokenDecodeRequired();
    return {isFlag: false, result: tr}
  } else if (!reqBody._id) {
    const bv = SetRes.bodyValidation();
    return {isFlag: false, result: bv}
  } else {
    return {isFlag: true}
  }
}

const cusMyOrdersItemUpdValdtns = (req) => {
  const reqBody = req.body;
  if (!req.headers.kmvcatoken) {
    const tr = SetRes.tokenDecodeRequired();
    return {isFlag: false, result: tr}
  } else if (!reqBody._id) {
    const bv = SetRes.bodyValidation();
    return {isFlag: false, result: bv}
  } else {
    return {isFlag: true}
  }
}

const cusMyOrdersCreateValdtns = (req) => {
  const reqBody = req.body;
  if (!req.headers.kmvcatoken) {
    const tr = SetRes.tokenDecodeRequired();
    return {isFlag: false, result: tr}
  // } else if (!reqBody._id) {
  //   const bv = SetRes.bodyValidation();
  //   return {isFlag: false, result: bv}
  } else {
    return {isFlag: true}
  }
}
module.exports = {
  cusMyOrdersListValdtns, tokenValdtns, cusMyOrdersItemsValdtns, cusMyOrdersItemValdtns,
  cusMyOrdersItemUpdValdtns, cusMyOrdersCreateValdtns
};
