import { When, Then } from "@cucumber/cucumber";
import assert from "node:assert/strict";
import ProductService from "../../src/services/ProductService.js";

const productService = new ProductService();

When("user sends a request to get all products", async function () {
  this.response = await productService.getAllProducts();
});

Then("the response should contain a list of products", function () {
  assert.ok(
    Array.isArray(this.response.body.products),
    "Properti products harus berupa array!",
  );
  assert.ok(
    this.response.body.products.length > 0,
    "Daftar produk tidak boleh kosong!",
  );
});

Then(
  "the response should have total products greater than {int}",
  function (minTotal) {
    assert.ok(
      this.response.body.total > minTotal,
      `Total produk seharusnya > ${minTotal}, aktualnya ${this.response.body.total}`,
    );
  },
);
