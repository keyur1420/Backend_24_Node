const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const routes = require("./routes.js");
const errorMiddleware = require("../middlewares/error.middleware.js");
const logger = require("../middlewares/logger.middleware.js");

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(logger);

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
  })
);

app.use("/api", routes);
app.use(errorMiddleware);

module.exports = app;
