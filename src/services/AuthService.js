import request from "supertest";
import apiConfig from "../config/apiConfig.js";

class AuthService {
  login(payload) {
    return request(apiConfig.baseUrl)
      .post("/auth/login")
      .set(apiConfig.defaultHeaders)
      .send(payload);
  }

  getCurrentUser(accessToken) {
    return request(apiConfig.baseUrl)
      .get("/auth/me")
      .set(apiConfig.defaultHeaders)
      .set("Authorization", `Bearer ${accessToken}`);
  }
}

export default AuthService;
