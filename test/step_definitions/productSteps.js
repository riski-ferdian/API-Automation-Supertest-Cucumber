import { When, Then } from "@cucumber/cucumber";
import assert from "node:assert/strict";
import ProductService from "../../src/services/ProductService.js";

const productService = new ProductService();

// --- Get All Products ---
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

// --- Get Single Product ---
When(
  "user sends a request to get product with id {int}",
  async function (productId) {
    this.response = await productService.getProductById(productId);
  },
);

Then("the response should contain product id {int}", function (expectedId) {
  assert.strictEqual(this.response.body.id, expectedId);
});

Then(
  "the response should contain a valid product title and price",
  function () {
    assert.strictEqual(
      typeof this.response.body.title,
      "string",
      "Title harus berupa string!",
    );
    assert.ok(
      this.response.body.title.length > 0,
      "Title produk tidak boleh kosong!",
    );
    assert.strictEqual(
      typeof this.response.body.price,
      "number",
      "Price harus berupa number!",
    );
    assert.ok(this.response.body.price > 0, "Price harus lebih dari 0!");
  },
);

// --- Search Product ---
When(
  "user searches for products with keyword {string}",
  async function (keyword) {
    this.response = await productService.searchProducts(keyword);
  },
);

Then("the search results should match keyword {string}", function (keyword) {
  const lowerKeyword = keyword.toLowerCase();
  const allMatch = this.response.body.products.every((product) => {
    const searchableText =
      `${product.title} ${product.description} ${product.category}`.toLowerCase();
    return searchableText.includes(lowerKeyword);
  });

  assert.ok(
    allMatch,
    `Ditemukan produk yang tidak mengandung kata kunci "${keyword}"!`,
  );
});
