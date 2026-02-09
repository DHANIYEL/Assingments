import express from "express";
import asyncHandler from "./middleware/asyncHandler.js";
import Approuter from "./routes/routes.js";
const app = express();

app.use("/api", Approuter);
app.use(express.json());

// app.post("/api/product/add", async (req, res) => {
//   const { name, size, color } = req.body;
//   if (!name || !size || !color) return res.status(400).send("bad request");
//   const obj = {
//     productId: Object.createObjectId(),
//     name,
//     size,
//     color,
//   };
//   const result = await product.create(obj);
//   res.send(result);
// });
app.listen(3000, () => {
  console.log("Example app listening on port 3000!");
});

export default app;
