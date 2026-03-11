const dotenv = require("dotenv");
const app = require("./app.js");
const connectDB = require("../config/db.js");

const PORT = process.env.PORT || 5000;
dotenv.config();
connectDB();
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
