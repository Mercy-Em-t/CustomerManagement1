const OrderSchema = {
  id: 'string',
  user_id: 'string',
  business_id: 'string',
  items: 'Array<CartItem>',
  total: 'number',
  status: 'active | confirmed | cancelled',
  created_at: 'Date'
};

module.exports = { OrderSchema };
