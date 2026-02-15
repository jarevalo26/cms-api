const response = await fetch("http://localhost:8080/api/orders", {
    method: 'POST',
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify({ 
        reference: 'REF_00000X',
        user: "usuario_pedido",
        product_count: 10,
        total_amount: 2475
    })
});
const data = await response.json();

const response_get = await fetch("http://localhost:8080/api/products", {
    method: 'GET'
});
const data_get = await response_get.json();