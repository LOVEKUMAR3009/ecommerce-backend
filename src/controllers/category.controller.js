const categoryService = require("../services/category.service");

async function list(req, res, next) {
  try {
    const categories = await categoryService.list(req.validatedQuery);

    return res.status(200).json(categories);
  } catch (err) {
    next(err);
  }
}

async function getById(req, res, next) {
  try {
    const category = await categoryService.getById(Number(req.params.id));

    return res.status(200).json(category);
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const category = await categoryService.create(req.body);

    return res.status(201).json({
      message: "Category created successfully.",
      data: category,
    });
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const category = await categoryService.update(
      Number(req.params.id),
      req.body,
    );

    return res.status(200).json({
      message: "Category updated successfully.",
      data: category,
    });
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    await categoryService.remove(Number(req.params.id));

    return res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = {
  list,
  getById,
  create,
  update,
  remove,
};
