import Router from "express";
import getAllProducts from "../controller/product";
import addProducts from "../controller/product";
import updateProducts from "../controller/product";

const AppRouter = Router();

AppRouter.get("/products", getAllProducts);

AppRouter.get("/products/:id", getAllProducts);

AppRouter.post("/product/add", addProducts);

AppRouter.put("/product/update/:id", updateProducts);

export default AppRouter;
