class OrderHandler {
  setNext(handler) {
    this.next = handler;
    return handler;
  }

  handle(order) {
    if (this.next) {
      return this.next.handle(order);
    }
    return order;
  }
}

module.exports = OrderHandler;
