const productService = require("../services/product.service");

async function list(req, res, next) {
  try {
    const products = await productService.list(req.validatedQuery);

    return res.status(200).json(products);
  } catch (err) {
    next(err);
  }
}

async function getById(req, res, next) {
  try {
    const product = await productService.getById(Number(req.params.id));

    return res.status(200).json(product);
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const product = await productService.create(req.body);

    return res.status(201).json({
      message: "Product created successfully.",
      data: product,
    });
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const product = await productService.update(
      Number(req.params.id),
      req.body,
    );

    return res.status(200).json({
      message: "Product updated successfully.",
      data: product,
    });
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    await productService.remove(Number(req.params.id));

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
