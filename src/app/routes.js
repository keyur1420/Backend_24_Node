const app = require("express");
const route = app.Router();

route.use(require("../modules/testUser/index"));

module.exports = route;
