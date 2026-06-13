import mongoose from "mongoose";

export const initialiseDatabase = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/role_based");
    console.log("Database was connected");
  } catch (error) {
    console.log("error==>", error);
  }
};
