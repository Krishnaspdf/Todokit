const express = require("http");
const routeController = require("./mergeController");


app.use("/", routeController);