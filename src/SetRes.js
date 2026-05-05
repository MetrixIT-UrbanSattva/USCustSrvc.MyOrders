
/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const apiServerStatus = () => {
  return { httpStatus: 200, status: '200', resData: { message: 'Kaia Mart Vendor Customers - VO Customers My Orders API server is running' } };
}

const unKnownErr = (resData) => {
  return {httpStatus: 500, status: '199', resData};
}
const invalidToken = () => {
  return {httpStatus: 500, status: '191', resData: {message: '191 - Invalid Token'}};
}

const tokenDecodeRequired = () => {
  return {httpStatus: 500, status: '192', resData: {message: '192 - Token Is Required'}};
}

const accessDenied = () => {
  return {httpStatus: 500, status: '193', resData: {message: '193 - You do not have an access'}};
}

const tokenExpired = () => {
  return {httpStatus: 500, status: '190', resData: {message: '190 - Token Expired'}};
}

const tokenDecodeFailed = () => {
  return {httpStatus: 500, status: '191', resData: {message: '191 - Token Failed'}};
}

const bodyValidation = () => {
  return {httpStatus: 500, status: '197', resData: {message: '197 - Provide required field(s) data'}};
}

const noData = (resData) => {
  return {httpStatus: 200, status: '204', resData};
}

const successResponse = (resObj) => {
  return {httpStatus: 200, status: '200', resData: resObj};
}

const createFail = (resData) => {
  return {httpStatus: 500, status: '196', resData};
}

const updateFail = (resData) => {
  return {httpStatus: 500, status: '195', resData};
}

module.exports = {
  apiServerStatus, invalidToken, tokenDecodeRequired, accessDenied, tokenExpired, tokenDecodeFailed,
  bodyValidation, noData, successResponse, unKnownErr, createFail, updateFail
};
