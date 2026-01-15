const OrderHandler = require("./OrderHandler");
const PercentDiscountDecorator = require("../decorators/PercentDiscountDecorator");

class DiscountHandler extends OrderHandler {
  handle(order) {
    console.log(
      "Сумма заказа после декораторов (скидки/упаковка):",
      order.getTotal()
    );
    if (order.getTotal() > 100) {
      console.log("Применяем дополнительную скидку 5% за большую сумму.");
      order = new PercentDiscountDecorator(order, 5);
      console.log("Новая сумма после доп. скидки:", order.getTotal());
    }

    return super.handle(order);
  }
}

module.exports = DiscountHandler;
