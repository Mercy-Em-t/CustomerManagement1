const BrainLoader = require('../brain/brainLoader');
const AIEngine = require('../ai/aiEngine');
const OrderEngine = require('../orders/orderEngine');
const MemoryEngine = require('../memory/memoryEngine');

class Orchestrator {
  constructor() {
    this.brainLoader = new BrainLoader();
    this.aiEngine = new AIEngine();
    this.orderEngine = new OrderEngine();
    this.memoryEngine = new MemoryEngine();
  }

  async handleMessage({ business_id, user_id, message }) {
    // 1. Load brain for business_id
    const brain = await this.brainLoader.loadBrain(business_id);

    // 2. Get conversation state from memory
    const state = this.memoryEngine.getState(user_id);
    const history = this.memoryEngine.getHistory(user_id);

    // 3. Call AI engine with brain + message + history
    const aiResult = await this.aiEngine.processMessage(brain, message, history);

    // 4. If intent is "purchase" or "add_to_cart", update order engine
    if (aiResult.intent === 'purchase' || aiResult.intent === 'add_to_cart') {
      if (aiResult.entities && aiResult.entities.product_id) {
        this.orderEngine.addItem(user_id, {
          product_id: aiResult.entities.product_id,
          name: aiResult.entities.name || 'Unknown Product',
          quantity: aiResult.entities.quantity || 1,
          price: aiResult.entities.price || 0
        });
      }
    }

    // 5. Update memory with new message + response
    this.memoryEngine.addMessage(user_id, 'user', message);
    this.memoryEngine.addMessage(user_id, 'assistant', aiResult.response);
    this.memoryEngine.setIntent(user_id, aiResult.intent);

    // 6. Return result
    const cart = this.orderEngine.viewCart(user_id);

    return {
      response: aiResult.response,
      intent: aiResult.intent,
      entities: aiResult.entities,
      cart
    };
  }
}

module.exports = Orchestrator;
