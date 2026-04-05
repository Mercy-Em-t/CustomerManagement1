const fs = require('fs');
const path = require('path');

const REQUIRED_FIELDS = [
  'identity',
  'business_context',
  'knowledge_scope',
  'intent_map',
  'response_rules',
  'sales_strategy',
  'conversation_patterns'
];

class BrainLoader {
  constructor() {
    this.cache = new Map();
  }

  async loadBrain(business_id) {
    if (!/^[a-zA-Z0-9_-]+$/.test(business_id)) {
      throw new Error(`Invalid business_id: "${business_id}"`);
    }

    if (this.cache.has(business_id)) {
      return this.cache.get(business_id);
    }

    const brainsDir = path.resolve(__dirname, '../../brains');
    const filePath = path.join(brainsDir, `${business_id}.json`);

    // Guard against path traversal even after sanitisation
    if (!filePath.startsWith(brainsDir + path.sep)) {
      throw new Error(`Invalid brain path for business_id: "${business_id}"`);
    }

    const data = await fs.promises.readFile(filePath, 'utf8');
    const brain = JSON.parse(data);

    this.validateBrain(brain);
    this.cache.set(business_id, brain);
    return brain;
  }

  clearCache(business_id) {
    this.cache.delete(business_id);
  }

  validateBrain(brain) {
    for (const field of REQUIRED_FIELDS) {
      if (!brain[field]) {
        throw new Error(`Brain config missing required field: ${field}`);
      }
    }
  }
}

module.exports = BrainLoader;
