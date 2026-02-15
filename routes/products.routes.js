module.exports = app => {
    const products = require("../controllers/products.controller.js");
    var router = require("express").Router();

    // Retrieve all products
    router.get("/", products.findAll);

    // Retrieve top products
    router.get("/top", products.findTop);

    // Retrieve featured products
    router.get("/featured", products.findFeatured);

    // Retrieve discount products
    router.get("/offers", products.findOffers);
  
    // Retrieve a single product with id
    router.get("/:id", products.findOne);
  
    app.use('/api/products', router);
};