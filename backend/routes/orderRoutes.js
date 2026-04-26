const router = require("express").Router();
const c = require("../controllers/orderController");

router.post("/checkout",c.checkout);
router.get("/orders",c.getOrders);

module.exports = router;