const express = require("express");

const {
  getById,
  create,
  remove,
  update,
  list,
} = require("../controllers/category.controller");
const { authenticate ,authorize} = require("../middlewares");

const {
  resourceIdSchema,
  listCategorySchema,
  createCategorySchema,
  updateCategorySchema,
  validate,
} = require("../validators");

const router = express.Router();

router.get("/", validate(listCategorySchema, "query"), list);

router.get("/:id", validate(resourceIdSchema, "params"), getById);

router.use(authenticate);
router.post(
  "/",
  authorize("category:create"),
  validate(createCategorySchema),
  create,
);

router.put(
  "/:id",
  authorize("category:update"),
  validate(resourceIdSchema, "params"),
  validate(updateCategorySchema),
  update,
);

router.delete(
  "/:id",
  authorize("category:delete"),
  validate(resourceIdSchema, "params"),
  remove,
);

module.exports = router;
