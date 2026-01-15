class Order {
  constructor(items) {
    this.items = items;
    this.baseTotal = this.calculateBaseTotal();
  }

  calculateBaseTotal() {
    let sum = 0;
    for (let item of this.items) {
      sum += item.price * item.quantity;
    }
    return sum;
  }

  getTotal() {
    return this.baseTotal;
  }

  getDescription() {
    return "Обычный заказ";
  }
}

module.exports = Order;
