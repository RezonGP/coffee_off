const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const { createOrder, getAllOrders } = require("../controllers/order.controller");

router.post("/", createOrder);
router.get("/", authMiddleware, getAllOrders);

module.exports = router;
