/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

var axios = require('axios');
var config = require('config');

const vovocCancelOrder = (data, kmvcatoken) => {
  const headers = { headers: { kmvcatoken } };
  axios.post(config.apivcmyorders + 'kmvcd/user/sale/order/cancel', data, headers)
    .then((res) => { }).catch((err) => { });
};

const vovocOrderCreate = (data, kmvcatoken) => {
  const headers = { headers: { kmvcatoken } };
  axios.post(config.apivcmyorders + 'kmvcd/user/order/create', data, headers)
    .then((res) => { }).catch((err) => { });
};

const updateFrstOrdr = (data, kmvcatoken, cb) => {
  const headers = { headers: { kmvcatoken } };
  axios.put(config.apiUsers + 'kmvcdm/user/info/update', data, headers)
    .then((res) => { cb(res) }).catch((err) => { });
}

const updateApiCart = (kmvcatoken, cb) => {
  const headers = { headers: { kmvcatoken } };
  const data = {};
  axios.put(config.apicart + 'kmvc/custs/cart/delete', data, headers)
    .then((res) => { cb(res) }).catch((err) => { });
}

const getItemsApi = (itemsIds, kmvcatoken, cb) => {
  const headers = { headers: { kmvcatoken } };
  axios.post(config.apiItems + 'kmvc/voitems/byids/list', itemsIds, headers)
    .then((res) => { cb(res) }).catch((err) => { });
}

const custNtfcCreate = (data, kmvcatoken) => {
  const headers = {headers: {kmvcatoken}};
  axios.post(config.ntfcCreate + 'kmvc/cust/users/notifications/create', data, headers)
  .then(async (res) => {}).catch((err) => {})};

module.exports = {
  vovocCancelOrder, vovocOrderCreate, updateFrstOrdr, updateApiCart, getItemsApi, custNtfcCreate
}
