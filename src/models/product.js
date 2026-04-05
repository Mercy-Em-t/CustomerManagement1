const ProductSchema = {
  id: 'string',
  name: 'string',
  description: 'string',
  price: 'number',
  category: 'string',
  tags: 'Array<string>',
  stock: 'number'
};

module.exports = { ProductSchema };
