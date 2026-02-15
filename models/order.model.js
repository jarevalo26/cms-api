const sql = require("./db.js");

const Order = function(order) {
    this.reference = order.reference;
    this.user = order.user;
    this.total_amount = order.total_amount;
    this.product_count = order.product_count;
    this.status = order.status;
};

Order.create = (order, result) => {
    sql.query("INSERT INTO orders SET ?", order, (err, res) => {
        if(err){
            console.log("error: ", err);
            result(err, null);
            return;
        }
    
        console.log("created order: ", { id: res.insertId, ...order});
        result(null, { id: res.insertId, ...order });
    });
}

Order.payOrder = (id, result) => {
    sql.query(`UPDATE orders set status='paid' where id= ${id}`, (err, res) => {
        if(err){
            console.log("error: ", err);
            result(err, null);
            return;
        }
    
        if(res.affectedRows == 0) {
            // not found order with the id
            result({ kind: "not_found" }, null);
            return;
        }

        console.log("updated order: ", {id: id});
        result(null, {id: id});
    });
};

Order.cancelOrder = (id, result) => {
    sql.query(`UPDATE orders set status='canceled' where id= ${id}`, (err, res) => {
        if(err){
            console.log("error: ", err);
            result(err, null);
            return;
        }
    
        if(res.affectedRows == 0) {
            // not found order with the id
            result({ kind: "not_found" }, null);
            return;
        }

        console.log("updated order: ", {id: id});
        result(null, {id: id});
    });
};

Order.findById = (id, result) => {
    sql.query(`SELECT * FROM orders WHERE id = ${id}`, (err, res) => {
        if(err){
            console.log("error: ", err);
            result(err, null);
            return;
        }
    
        if(res.length){
            console.log("found order: ", res[0]);
            result(null, res[0]);
            return;
        }
    
        // not found Order with the id
        result({ kind: "not_found" }, null);
    });
};

// Obtener todas las órdenes
Order.getAll = (result) => {
    sql.query("SELECT * FROM orders ORDER BY id DESC", (err, res) => {
        if(err){
            console.log("error: ", err);
            result(err, null);
            return;
        }
        result(null, res);
    });
};

// Obtener órdenes por usuario
Order.findByUser = (user, result) => {
    sql.query("SELECT * FROM orders WHERE user = ? ORDER BY id DESC", [user], (err, res) => {
        if(err){
            result(err, null);
            return;
        }
        result(null, res);
    });
};

module.exports = Order;