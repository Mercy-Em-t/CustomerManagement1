class AIEngine {
  buildPrompt(brain, message, history) {
    const systemPrompt = `You are ${brain.identity.role}.
Personality: ${brain.identity.personality}
Tone: ${brain.identity.tone}
Industry: ${brain.business_context.industry}
Sales Goal: ${brain.business_context.sales_goal}
Rules: ${brain.response_rules.join('; ')}`;

    const historyText = history.map(h => `${h.role}: ${h.content}`).join('\n');

    return `${systemPrompt}\n\nConversation History:\n${historyText}\n\nUser: ${message}\nAssistant:`;
  }

  async processMessage(brain, message, history) {
    const prompt = this.buildPrompt(brain, message, history);

    if (process.env.OPENAI_API_KEY) {
      try {
        const { default: fetch } = await import('node-fetch').catch(() => ({ default: null }));
        if (!fetch) throw new Error('node-fetch not available');

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
          },
          body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [
              { role: 'system', content: prompt },
              { role: 'user', content: message }
            ]
          })
        });

        const data = await response.json();
        const text = data.choices[0].message.content;
        const structured = this.extractStructuredOutput(text);

        if (structured) return structured;

        return {
          response: text,
          intent: 'inquiry',
          confidence: 0.8,
          entities: {}
        };
      } catch (err) {
        // Fall through to mock
      }
    }

    return this._mockResponse(brain, message);
  }

  _mockResponse(brain, message) {
    const lower = message.toLowerCase();
    let intent = 'inquiry';
    let response = `I'm here to help! ${brain.conversation_patterns.clarification}`;

    if (/\b(hello|hi|hey)\b/.test(lower)) {
      intent = 'greeting';
      response = brain.conversation_patterns.greeting;
    } else if (/purchase|buy|want/.test(lower)) {
      intent = 'purchase';
      response = `Great choice! I'd love to help you with your purchase. ${brain.conversation_patterns.closing}`;
    } else if (/search|do you have|looking for/.test(lower)) {
      intent = 'product_search';
      response = `Let me help you find what you're looking for. ${brain.conversation_patterns.clarification}`;
    } else if (/price|cost|how much/.test(lower)) {
      intent = 'pricing';
      response = `I can help with pricing information. Could you let me know which product you're interested in?`;
    }

    return {
      response,
      intent,
      confidence: 0.9,
      entities: {}
    };
  }

  extractStructuredOutput(text) {
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      return null;
    } catch {
      return null;
    }
  }
}

module.exports = AIEngine;
