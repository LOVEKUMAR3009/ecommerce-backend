const express = require("express");

const {getById,create,remove,update,list} = require("../controllers/product.controller");
const {authenticate} = require("../middlewares");

const {
  createProductSchema,
  updateProductSchema,
  resourceIdSchema,
  listProductsSchema,
  validate
} = require("../validators");

const router = express.Router();

router.get("/", validate(listProductsSchema, "query"),list);

router.get("/:id",validate(resourceIdSchema, "params"),getById);

router.use(authenticate);
router.post("/", validate(createProductSchema), create);

router.put(
  "/:id",
  validate(resourceIdSchema, "params"),
  validate(updateProductSchema),
  update,
);

router.delete("/:id", validate(resourceIdSchema, "params"), remove);

module.exports = router;
