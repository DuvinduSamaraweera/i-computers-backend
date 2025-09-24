import express from 'express';
import { createProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from '../controller/productController.js';

const productRouter = express.Router();

productRouter.get("/", getAllProducts);



productRouter.post("/", createProduct);

productRouter.get("/:productID", getProductById);

productRouter.delete("/:productID", deleteProduct);

productRouter.put("/:productID", updateProduct);


export default productRouter;