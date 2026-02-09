import asyncHandler from "../middleware/asyncHandler.js";
import product from "../model/productSchema.js";

const getAllProducts = asyncHandler(async (req, res) => {
  try {
    const obj = req.body;
    const result = await product.find(obj);
    res.send(result);
  } catch (error) {
    console.log(error);
  }
});
const addProducts = asyncHandler(async (req, res) => {
  try {
    const obj = req.body;
    if (!obj.name || !obj.size || !obj.color)
      return res.status(400).send("bad request");
    const result = await product.create(obj);
    res.send(result);
  } catch (error) {
    console.log(error);
  }
});
const updateProducts = asyncHandler(async (req, res) => {
  try {
    const obj = req.body;
    const result = await product.findbyId(obj);
    res.send(result);
  } catch (error) {
    console.log(error);
  }
});
export default { getAllProducts, addProducts, updateProducts };
