import mongoose from "mongoose";
export const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://sa:123@cluster0.scxgcsx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
    );

    console.log("Liên kết thành công");
  } catch (error) {
    console.error("Lỗi kết nối", error);
  }
};
