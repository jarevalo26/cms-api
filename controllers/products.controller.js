const Product = require("../models/product.model.js");

// Find all Products
exports.findAll = (req, res) => {
    Product.findAll((err, data) => {
        if(err)
            res.status(500).send({
                message: "Error retrieving all products"
            });
        else 
            res.send(data);
    });
};

// Find all Products
exports.findTop = (req, res) => {
    Product.findTop((err, data) => {
        if(err)
            res.status(500).send({
                message: "Error retrieving top products"
            });
        else 
            res.send(data);
    });
};

// Find all Products
exports.findFeatured = (req, res) => {
    Product.findFeatured((err, data) => {
        if(err)
            res.status(500).send({
                message: "Error retrieving featured products"
            });
        else 
            res.send(data);
    });
};



// Find all Products
exports.findOffers = (req, res) => {
    Product.findOffers((err, data) => {
        if(err)
            res.status(500).send({
                message: "Error retrieving discounted products"
            });
        else 
            res.send(data);
    });
};

// Find a single Analysis (param)
exports.findOne = (req, res) => {
    Product.findById(req.params.id, (err, data) => {
        if(err){
            if(err.kind === "not_found")
                res.status(404).send({
                    message: "No product found with id " + req.params.id
                });
            else
                res.status(500).send({
                    message: "Error retrieving product with id " + req.params.id
                });
        } 
        else 
            res.send(data);
    });
};