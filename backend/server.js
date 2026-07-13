const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;
const indexRoutes = require("./routes");

app.use("/", indexRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});   