const sql = require("./db.js");

const Product = function(product) {
    this.name = product.name;
    this.price = product.price;
    this.description = product.description;
    this.discount = product.discount;
    this.top = product.top;
    this.featured = product.featured;
};

Product.findAll = result => {
    sql.query(`SELECT * FROM products`, (err, res) => {
        if(err){
            console.log("error: ", err);
            result(err, null);
            return;
        }
        else
            result(null, res);
    });
};

Product.findTop = result => {
    sql.query(`SELECT * FROM products where products.top=1`, (err, res) => {
        if(err){
            console.log("error: ", err);
            result(err, null);
            return;
        }
        else
            result(null, res);
    });
};

Product.findFeatured = result => {
    sql.query(`SELECT * FROM products where products.featured=1`, (err, res) => {
        if(err){
            console.log("error: ", err);
            result(err, null);
            return;
        }
        else
            result(null, res);
    });
};

Product.findOffers = result => {
    sql.query(`SELECT * FROM products where products.discount!=0`, (err, res) => {
        if(err){
            console.log("error: ", err);
            result(err, null);
            return;
        }
        else
            result(null, res);
    });
};

Product.findById = (id, result) => {
    sql.query(`SELECT * FROM products where products.id = '${id}'`, (err, res) => {
        if(err){
            console.log("error: ", err);
            result(err, null);
            return;
        }
        else
            result(null, res);
    });
};

module.exports = Product;
