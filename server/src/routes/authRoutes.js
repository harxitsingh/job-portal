const express = require("express");

const router = express.Router();

router.get("/routes", (req, res) => {
    res.send("All Jobs");
});

module.exports = router;