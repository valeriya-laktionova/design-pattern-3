const OrderHandler = require("./OrderHandler");

class DeliveryHandler extends OrderHandler {
  handle(order) {
    console.log("Оформляем доставку для заказа...");
    console.log("Итоговая сумма к оплате:", order.getTotal());
    console.log("Описание заказа:", order.getDescription());

    return super.handle(order);
  }
}

module.exports = DeliveryHandler;
