class OrderEngine {
  constructor() {
    this.carts = new Map();
  }

  getCart(user_id) {
    if (!this.carts.has(user_id)) {
      this.carts.set(user_id, {
        user_id,
        items: [],
        total: 0,
        status: 'active'
      });
    }
    return this.carts.get(user_id);
  }

  addItem(user_id, item) {
    const cart = this.getCart(user_id);
    const existing = cart.items.find(i => i.product_id === item.product_id);
    if (existing) {
      existing.quantity += item.quantity || 1;
    } else {
      cart.items.push({ ...item, quantity: item.quantity || 1 });
    }
    cart.total = this.calculateTotal(cart);
    return cart;
  }

  removeItem(user_id, product_id) {
    const cart = this.getCart(user_id);
    cart.items = cart.items.filter(i => i.product_id !== product_id);
    cart.total = this.calculateTotal(cart);
    return cart;
  }

  updateQuantity(user_id, product_id, quantity) {
    const cart = this.getCart(user_id);
    const item = cart.items.find(i => i.product_id === product_id);
    if (item) {
      item.quantity = quantity;
    }
    cart.total = this.calculateTotal(cart);
    return cart;
  }

  viewCart(user_id) {
    return this.getCart(user_id);
  }

  checkout(user_id) {
    const cart = this.getCart(user_id);
    cart.status = 'confirmed';
    const confirmedCart = { ...cart, items: [...cart.items] };
    this.carts.delete(user_id);
    return confirmedCart;
  }

  calculateTotal(cart) {
    return cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }
}

module.exports = OrderEngine;
