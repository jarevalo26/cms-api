module.exports = app => {
    const orders = require("../controllers/orders.controller.js");
    var router = require("express").Router();
  
    // Create a new order
    router.post("/", orders.create);

    // Change order status to paid
    router.post("/pay/:id", orders.payOrder);

    // Change order status to canceled
    router.post("/cancel/:id", orders.cancelOrder);

    // Retrieve a single order with id
    router.get("/:id", orders.findOne);

    // Retrieve all orders (NUEVO)
    router.get("/", orders.findAll);

    // Retrieve orders by user (NUEVO)
    router.get("/user/:user", orders.findByUser);
  
    app.use('/api/orders', router);
};