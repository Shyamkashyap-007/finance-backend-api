import request from "supertest";
import app from "../app";
import mongoose from "mongoose";

jest.setTimeout(10000);

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI!);
});

describe("Auth API", () => {
  it("should login user", async () => {

    await request(app).post("/api/auth/register").send({
      name: "Shyam",
      email: "shyam@test.com",
      password: "123456",
      role: "admin"
    });

    const res = await request(app).post("/api/auth/login").send({
      email: "shyam@test.com",
      password: "123456",
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });
});

afterAll(async () => {
  await mongoose.connection.close();
  await mongoose.disconnect(); 
});