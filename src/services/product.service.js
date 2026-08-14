const productRepository = require("../repositories/product.repository");
const logger = require("../logger/logger");
const {NotFoundError,ConflictError} = require("../errors");

async function list(options) {
  const [products, total] = await Promise.all([
    productRepository.list(options),
    productRepository.count(options),
  ]);

  return {
    data: products,
    pagination: {
      total,
      limit: options.limit,
      offset: options.offset,
    },
  };
}

async function getById(id) {
  const product = await productRepository.getById(id);

  if (!product) {
    throw new NotFoundError("Product not found");
  }

  return product;
}

async function create(data) {
    const product = await productRepository.create(data);

    logger.info(
      {
        productId: product.id,
      },
      "Product created",
    );
    return product;
}

async function update(id, data) {
  await getById(id);

  const updatedProduct = await productRepository.update(id, data);

  logger.info(
    {
      productId: id,
    },
    "Product updated",
  );

  return updatedProduct;
}

async function remove(id) {
  await getById(id);

  const deletedProduct = await productRepository.remove(id);

  logger.info(
    {
      productId: id,
    },
    "Product deleted",
  );

  return deletedProduct;
}

module.exports = {
  list,
  getById,
  create,
  update,
  remove,
};
