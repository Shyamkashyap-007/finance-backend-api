import request from "supertest";
import app from "../app";
import mongoose from "mongoose";

let token = "";

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI!);

  // register
  await request(app).post("/api/auth/register").send({
  name: "Test",
  email: "test@test.com",
  password: "123456",
  role: "admin", 
});

  // login
  const res = await request(app).post("/api/auth/login").send({
  email: "test@test.com",  
  password: "123456"
  });

  token = res.body.token;
});

describe("Transaction API", () => {

  it("should add transaction", async () => {
    const res = await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({
        type: "expense",
        amount: 100,
        category: "food"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.amount).toBe(100);
  });

  it("should get transactions", async () => {
    const res = await request(app)
      .get("/api/transactions")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

});

afterAll(async () => {
  await mongoose.connection.close();
  await mongoose.disconnect();
});