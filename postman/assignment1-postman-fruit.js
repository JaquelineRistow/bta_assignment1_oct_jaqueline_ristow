
pm.test("Status is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Pineapple costs 5.99", function () {
    const response = pm.response.json();
    const pineapple = response.products.find(function (product) {
        return product.name === "Pineapple";
    });

    pm.expect(pineapple).to.exist;
    pm.expect(pineapple.price).to.equal(5.99);
});
pm.test("No product named Cat", function () {
    const response = pm.response.json();

    const cat = response.products.find(function (product) {
        return product.name === "Cat";
    });

    pm.expect(cat).to.not.exist;
});