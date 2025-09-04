import mongoose from "mongoose";
const connectdb = async (url) => {
  await mongoose.connect(url).then(() => {
    console.log(`DB connected`);
  });
};

export default connectdb;
