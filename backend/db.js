const mongoose = require("mongoose");
mongoose
  .connect("mongodb://localhost:27017/glowaura")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB Not Connected : ", err));
module.exports = mongoose;
