const express = require("express");
const app = express();
app.use(express.json());
const secondChanceItemsRoutes = require("./routes/secondChanceItemsRoutes");
app.use("/api/secondchance/items", secondChanceItemsRoutes);
app.listen(3060, () => console.log("Server running on port 3060"));
