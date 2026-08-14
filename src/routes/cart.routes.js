const express = require("express");

const {
  getById,
  create,
  remove,
  update,
  list,
} = require("../controllers/category.controller");
const { authenticate } = require("../middlewares");

const {
  resourceIdSchema,
  listProductsSchema,
  createProductSchema,
  updateProductSchema,
  listCategorySchema,
  createCategorySchema,
  updateCategorySchema,
  validate,
} = require("../validators");

const router = express.Router();

router.get("/", validate(listCategorySchema, "query"), list);

router.get("/:id", validate(resourceIdSchema, "params"), getById);

router.use(authenticate);
router.post("/", validate(createCategorySchema), create);

router.put(
  "/:id",
  validate(resourceIdSchema, "params"),
  validate(updateCategorySchema),
  update,
);

router.delete("/:id", validate(resourceIdSchema, "params"), remove);

module.exports = router;
