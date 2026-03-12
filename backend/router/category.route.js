const express = require("express");
const { create, get } = require("../controller/category.controller");

const categoryRouter = express.Router();

categoryRouter.get("/", get);
categoryRouter.post("/create", create);

module.exports = categoryRouter;
