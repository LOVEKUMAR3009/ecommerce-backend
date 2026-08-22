const express = require("express");

const {getById,create,remove,update,list} = require("../controllers/product.controller");
const {authenticate,authorize} = require("../middlewares");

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
router.post(
  "/",
  authorize("product:create"),
  validate(createProductSchema),
  create,
);

router.put(
  "/:id",
  authorize("product:update"),
  validate(resourceIdSchema, "params"),
  validate(updateProductSchema),
  update,
);

router.delete(
  "/:id",
  authorize("product:delete"),
  validate(resourceIdSchema, "params"),
  remove,
);

module.exports = router;
