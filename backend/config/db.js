import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://1849469978_db_user:li2492256@cluster0.tmbluek.mongodb.net/food-del",
    )
    .then(() => {
      console.log("MongoDB connected");
    });
};
