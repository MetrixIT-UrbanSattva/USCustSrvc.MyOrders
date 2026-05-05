/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const CustsOrdersCtrl = require('../../controllers/CustsOrdersCtrl');

module.exports.controller = (app) => {

  app.get('/', CustsOrdersCtrl.apiServerStatus);
  app.post('/kmvc/custs/so/grps/list', CustsOrdersCtrl.getSalesOrderGrpsList);
  app.post('/kmvcd/user/myorders', CustsOrdersCtrl.cusMyOrdersList);
  app.post('/kmvcd/user/myorders/order/view', CustsOrdersCtrl.cusMyOrdersView);
  app.post('/kmvcd/user/myorders/order/items/view', CustsOrdersCtrl.cusMyOrdersItemView);
  app.post('/kmvcd/user/myorders/order/cancel', CustsOrdersCtrl.cusMyOrdersCancel);
  app.post('/kmvcd/user/myorders/order/item/view', CustsOrdersCtrl.cusMyOrdrItemView);
  app.post('/kmvcd/user/myorders/order/item/update/rating', CustsOrdersCtrl.cusMyOrdrItemUpdRtng);
  app.post('/kmvcd/user/myorders/order/create', CustsOrdersCtrl.cusMyOrdersCreate);

}