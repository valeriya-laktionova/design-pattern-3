const OrderHandler = require("./OrderHandler");

class AvailabilityHandler extends OrderHandler {
  handle(order) {
    for (let item of order.items) {
      if (!item.inStock || item.quantity > item.inStock) {
        console.log(
          `Товара "${item.name}" нет в нужном количестве. Заказ отклонён.`
        );
        return null;
      }
    }
    console.log("Все товары есть на складе.");
    return super.handle(order);
  }
}

module.exports = AvailabilityHandler;
