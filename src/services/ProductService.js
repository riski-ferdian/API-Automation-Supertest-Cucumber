import request from "supertest";
import apiConfig from "../config/apiConfig.js";

class ProductService {
  getAllProducts() {
    return request(apiConfig.baseUrl)
      .get("/products")
      .set(apiConfig.defaultHeaders);
  }

  getProductById(productId) {
    return request(apiConfig.baseUrl)
      .get(`/products/${productId}`)
      .set(apiConfig.defaultHeaders);
  }
}

export default ProductService;
