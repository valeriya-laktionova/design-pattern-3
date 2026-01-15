const OrderDecorator = require("./OrderDecorator");

class PercentDiscountDecorator extends OrderDecorator {
  constructor(order, percent) {
    super(order);
    this.percent = percent;
  }

  getTotal() {
    const base = this.order.getTotal();
    const discount = (base * this.percent) / 100;
    return base - discount;
  }

  getDescription() {
    return this.order.getDescription() + ` + скидка ${this.percent}%`;
  }
}

module.exports = PercentDiscountDecorator;
