const express = require("express");

const router = express.Router();

router.get("/application", (req, res) => {
    res.send("All Jobs");
});

module.exports = router;