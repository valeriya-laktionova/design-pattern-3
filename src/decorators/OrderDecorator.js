class OrderDecorator {
  constructor(order) {
    this.order = order;
  }

  get items() {
    return this.order.items;
  }

  getTotal() {
    return this.order.getTotal();
  }

  getDescription() {
    return this.order.getDescription();
  }
}

module.exports = OrderDecorator;
