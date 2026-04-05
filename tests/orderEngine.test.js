const OrderEngine = require('../src/orders/orderEngine');

describe('OrderEngine', () => {
  let engine;

  beforeEach(() => {
    engine = new OrderEngine();
  });

  test('should create empty cart for new user', () => {
    const cart = engine.getCart('user1');
    expect(cart).toBeDefined();
    expect(cart.items).toHaveLength(0);
    expect(cart.status).toBe('active');
  });

  test('should add item to cart', () => {
    engine.addItem('user1', { product_id: 'p1', name: 'Chia Seeds', quantity: 1, price: 9.99 });
    const cart = engine.viewCart('user1');
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].name).toBe('Chia Seeds');
  });

  test('should update cart total when adding items', () => {
    engine.addItem('user1', { product_id: 'p1', name: 'Chia Seeds', quantity: 2, price: 9.99 });
    const cart = engine.viewCart('user1');
    expect(cart.total).toBeCloseTo(19.98);
  });

  test('should remove item from cart', () => {
    engine.addItem('user1', { product_id: 'p1', name: 'Chia Seeds', quantity: 1, price: 9.99 });
    engine.addItem('user1', { product_id: 'p2', name: 'Flax Seeds', quantity: 1, price: 7.99 });
    engine.removeItem('user1', 'p1');
    const cart = engine.viewCart('user1');
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].product_id).toBe('p2');
  });

  test('should update item quantity', () => {
    engine.addItem('user1', { product_id: 'p1', name: 'Chia Seeds', quantity: 1, price: 9.99 });
    engine.updateQuantity('user1', 'p1', 5);
    const cart = engine.viewCart('user1');
    expect(cart.items[0].quantity).toBe(5);
    expect(cart.total).toBeCloseTo(49.95);
  });

  test('should checkout cart and mark as confirmed', () => {
    engine.addItem('user1', { product_id: 'p1', name: 'Chia Seeds', quantity: 1, price: 9.99 });
    const confirmed = engine.checkout('user1');
    expect(confirmed.status).toBe('confirmed');
    const newCart = engine.viewCart('user1');
    expect(newCart.items).toHaveLength(0);
  });

  test('should handle multiple users independently', () => {
    engine.addItem('user1', { product_id: 'p1', name: 'Chia Seeds', quantity: 1, price: 9.99 });
    engine.addItem('user2', { product_id: 'p2', name: 'Laptop', quantity: 1, price: 999.99 });
    const cart1 = engine.viewCart('user1');
    const cart2 = engine.viewCart('user2');
    expect(cart1.items).toHaveLength(1);
    expect(cart2.items).toHaveLength(1);
    expect(cart1.items[0].product_id).toBe('p1');
    expect(cart2.items[0].product_id).toBe('p2');
  });
});
