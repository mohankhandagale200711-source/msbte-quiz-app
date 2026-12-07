import mongoose from "mongoose";
const { Schema, model } = mongoose;
export const User = model("User", new Schema({
  name: String, email: { type: String, unique: true }, password: String }, { timestamps: true }));
export const Subject = model("Subject", new Schema({
  code: { type: String, unique: true }, name: String,
  units: [{ name: String, topics: String }] }));
export const Question = model("Question", new Schema({
  subject: { type: Schema.Types.ObjectId, ref: "Subject", index: true },
  unit: Number, q: String, o: [String], a: Number, e: String,
  hash: { type: String, index: true } }, { timestamps: true }));
export const Attempt = model("Attempt", new Schema({
  user: { type: Schema.Types.ObjectId, ref: "User", index: true },
  subject: { type: Schema.Types.ObjectId, ref: "Subject" },
  answers: [{ question: { type: Schema.Types.ObjectId, ref: "Question" }, unit: Number, picked: Number, correct: Boolean }],
  score: Number, total: Number }, { timestamps: true }));
