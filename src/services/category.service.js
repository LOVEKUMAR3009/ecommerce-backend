const categoryRepository = require("../repositories/category.repository");
const logger = require("../logger/logger");
const {NotFoundError} = require("../errors");

async function list(options) {
  const [categories, total] = await Promise.all([
    categoryRepository.list(options),
    categoryRepository.count(options),
  ]);

  return {
    data: categories,
    pagination: {
      total,
      limit: options.limit,
      offset: options.offset,
    },
  };
}

async function getById(id) {
  const category = await categoryRepository.getById(id);

  if (!category) {
    throw new NotFoundError("Category not found");
  }

  return category;
}

async function create(data) {

  const category = await categoryRepository.create(data);

  logger.info(
    {
      categoryId: category.id,
    },
    "Category created",
  );

  return category;
}

async function update(id, data) {
  await getById(id);

  const updatedCategory = await categoryRepository.update(id, data);

  logger.info(
    {
      categoryId: id,
    },
    "Category updated",
  );

  return updatedCategory;
}

async function remove(id) {
  await getById(id);

  const deletedCategory =await categoryRepository.remove(id);

  logger.info(
    {
      categoryId: id,
    },
    "Category deleted",
  );

  return deletedCategory;
}

module.exports = {
  list,
  getById,
  create,
  update,
  remove,
};
