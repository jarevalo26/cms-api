const Order = require("../models/order.model.js");

// Create and Save a new Order
exports.create = async (req, res) => {
    // Validate request
    if(!req.body)
        res.status(400).send({
            message: "Order information missing!"
        });

    //create order from request
    const order = new Order({
        reference : req.body.reference,
        user : req.body.user,
        total_amount : req.body.total_amount,
        product_count : req.body.product_count,
        status : 'created'
    });

    //save information to DB
    Order.create(order, (err, data) => {
        if(err)
            res.status(500).send({
                message:
                err.message || "Server error creating order."
            });
        else
            res.send(data);
    });
};

// Change status of order to paid
exports.payOrder = (req, res) => {
    Order.payOrder(req.params.id, (err, data) => {
        if(err){
            if(err.kind === "not_found")
                res.status(404).send({
                    message: "No order found with id " + req.params.id
                });
            else
                res.status(500).send({
                    message: "Error setting status to paid for order with id " + req.params.id
                });
        } 
        else 
            res.send(data);
    });
};

// Change status of order to canceled
exports.cancelOrder = (req, res) => {
    Order.cancelOrder(req.params.id, (err, data) => {
        if(err){
            if(err.kind === "not_found")
                res.status(404).send({
                    message: "No order found with id " + req.params.id
                });
            else
                res.status(500).send({
                    message: "Error setting status to canceled for order with id " + req.params.id
                });
        } 
        else 
            res.send(data);
    });
};

// Find a single order (param)
exports.findOne = (req, res) => {
    Order.findById(req.params.id, (err, data) => {
        if(err){
            if(err.kind === "not_found")
                res.status(404).send({
                    message: "No order found with id " + req.params.id
                });
            else
                res.status(500).send({
                    message: "Error retrieving order with id " + req.params.id
                });
        } 
        else 
            res.send(data);
    });
};

// Retrieve all Orders
exports.findAll = (req, res) => {
    Order.getAll((err, data) => {
        if(err)
            res.status(500).send({ message: "Error retrieving orders." });
        else
            res.send(data);
    });
};

// Find orders by user
exports.findByUser = (req, res) => {
    Order.findByUser(req.params.user, (err, data) => {
        if(err)
            res.status(500).send({ message: "Error retrieving orders for user." });
        else
            res.send(data);
    });
};