import { When } from "@cucumber/cucumber";
import CartService from "../../src/services/CartService.js";

const cartService = new CartService();

When("user sends a request to get all carts", async function () {
  this.response = await cartService.getAllCarts();
});
