const OrderDecorator = require("./OrderDecorator");

class GiftWrapDecorator extends OrderDecorator {
  constructor(order, wrapPricePerItem) {
    super(order);
    this.wrapPricePerItem = wrapPricePerItem;
  }

  getTotal() {
    const base = this.order.getTotal();
    const itemsCount = this.order.items.reduce(
      (sum, item) => sum + item.quantity,
      0
    );
    const wrapCost = this.wrapPricePerItem * itemsCount;
    return base + wrapCost;
  }

  getDescription() {
    return this.order.getDescription() + " + подарочная упаковка";
  }
}

module.exports = GiftWrapDecorator;
