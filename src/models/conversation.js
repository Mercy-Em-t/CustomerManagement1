const ConversationSchema = {
  id: 'string',
  user_id: 'string',
  business_id: 'string',
  messages: 'Array<{role, content, timestamp}>',
  intent_history: 'Array<string>',
  created_at: 'Date'
};

module.exports = { ConversationSchema };
