import request from "supertest";
import apiConfig from "../config/apiConfig.js";

class CartService {
  getAllCarts() {
    return request(apiConfig.baseUrl)
      .get("/carts")
      .set(apiConfig.defaultHeaders);
  }
}

export default CartService;
