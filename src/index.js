const Order = require("./models/Order");
const GiftWrapDecorator = require("./decorators/GiftWrapDecorator");
const PercentDiscountDecorator = require("./decorators/PercentDiscountDecorator");

const AvailabilityHandler = require("./handlers/AvailabilityHandler");
const DiscountHandler = require("./handlers/DiscountHandler");
const DeliveryHandler = require("./handlers/DeliveryHandler");

const items = [
  { name: "Книга", price: 20, quantity: 2, inStock: 10 },
  { name: "Наушники", price: 50, quantity: 1, inStock: 5 },
];

let order = new Order(items);

console.log("Базовая сумма заказа:", order.getTotal());

order = new GiftWrapDecorator(order, 2);
order = new PercentDiscountDecorator(order, 10);

console.log("Сумма после декораторов:", order.getTotal());
console.log("Описание после декораторов:", order.getDescription());

const availabilityHandler = new AvailabilityHandler();
const discountHandler = new DiscountHandler();
const deliveryHandler = new DeliveryHandler();

availabilityHandler.setNext(discountHandler).setNext(deliveryHandler);

console.log("\n--- Запуск цепочки обработки заказа ---");
availabilityHandler.handle(order);
