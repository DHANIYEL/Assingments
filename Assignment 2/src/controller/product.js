const getAllProducts = (req, res) => {
  try {
    const obj = req.body;
    const result = product.find(obj);
    res.send(result);
  } catch (error) {
    console.log(error);
  }
};
const addProducts = (req, res) => {
  try {
    const obj = req.body;
    const result = product.find(obj);
    res.send(result);
  } catch (error) {
    console.log(error);
  }
};
const updateProducts = (req, res) => {
  try {
    const obj = req.body;
    const result = product.find(obj);
    res.send(result);
  } catch (error) {
    console.log(error);
  }
};
export default { getAllProducts, addProducts, updateProducts };
