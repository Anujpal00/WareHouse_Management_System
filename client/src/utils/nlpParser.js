/**
 * Simple Regex-based NLP Parser for Voice Commands
 * Parses transcription strings into intents and payload objects.
 */

export const parseVoiceCommand = (text) => {
  const lowerText = text.toLowerCase().trim();

  const hasAdd = lowerText.includes('add') || lowerText.includes('create') || lowerText.includes('new') || lowerText.includes('make');

  // 1. ADD PRODUCT INTENT
  if (hasAdd && (lowerText.includes('product') || lowerText.includes('inventory') || lowerText.includes('item'))) {
    return { intent: 'START_ADD_PRODUCT', payload: {} };
  }

  // 2. ADD ORDER INTENT
  if (hasAdd && (lowerText.includes('order') || lowerText.includes('purchase'))) {
    return { intent: 'START_ADD_ORDER', payload: {} };
  }

  // 3. ADD SELLER INTENT
  if (hasAdd && (lowerText.includes('seller') || lowerText.includes('vendor') || lowerText.includes('supplier'))) {
    return { intent: 'START_ADD_SELLER', payload: {} };
  }

  // 4. DISPATCH ORDER INTENT
  if (hasAdd && (lowerText.includes('dispatch') || lowerText.includes('ship') || lowerText.includes('delivery') || lowerText.includes('label'))) {
    return { intent: 'START_DISPATCH_ORDER', payload: {} };
  }

  // 5. NAVIGATION INTENT
  // Extremely loose fuzzy matching. If they say "order page", "go order", "open order", "show order", or just "orders" alone (when active).
  const isNav = lowerText.includes('click') || lowerText.includes('go') || lowerText.includes('open') || lowerText.includes('navigate') || lowerText.includes('show') || lowerText.includes('page');
  
  if (isNav || lowerText.length < 25) { 
    // If it's a short phrase like "order page" or "invoices", and not captured by creation intents, assume they want to navigate.
    let targetPath = null;
    
    if (lowerText.includes('order') || lowerText.includes('purchase')) {
      targetPath = '/orders';
    } else if (lowerText.includes('product') || lowerText.includes('inventory') || lowerText.includes('item')) {
      targetPath = '/inventory';
    } else if (lowerText.includes('seller') || lowerText.includes('vendor') || lowerText.includes('supplier')) {
      targetPath = '/sellers';
    } else if (lowerText.includes('dispatch') || lowerText.includes('ship') || lowerText.includes('delivery') || lowerText.includes('label') || lowerText.includes('print')) {
      targetPath = '/dispatch'; // Print labels map to Dispatch
    } else if (lowerText.includes('billing') || lowerText.includes('invoice') || lowerText.includes('receipt') || lowerText.includes('bill')) {
      targetPath = '/billing';
    } else if (lowerText.includes('report') || lowerText.includes('analytic') || lowerText.includes('dashboard') || lowerText.includes('home')) {
      targetPath = '/dashboard';
      if (lowerText.includes('report') || lowerText.includes('analytic')) targetPath = '/reports';
    } else if (lowerText.includes('setting') || lowerText.includes('config')) {
      targetPath = '/settings';
    }
    
    if (targetPath) {
      return { intent: 'NAVIGATE', payload: { path: targetPath } };
    }
  }

  // 6. STOP LISTENING INTENT
  // Examples: "stop listening", "cancel", "goodbye"
  if (lowerText.includes('stop listening') || lowerText.includes('cancel') || lowerText.includes('goodbye') || lowerText.includes('shut up')) {
    return { intent: 'STOP_LISTENING', payload: {} };
  }

  return { intent: 'UNKNOWN', payload: {} };
};

// --- Helper Functions ---

/**
 * Extracts words after a trigger phrase and before any of the stop words.
 */
function extractBetween(text, triggers, stops) {
  let triggerIndex = -1;
  let triggerWordUsed = '';

  for (const t of triggers) {
    const idx = text.indexOf(t);
    if (idx !== -1 && (triggerIndex === -1 || idx < triggerIndex)) {
      triggerIndex = idx;
      triggerWordUsed = t;
    }
  }

  if (triggerIndex === -1) return '';

  const startIndex = triggerIndex + triggerWordUsed.length;
  let endIndex = text.length;

  for (const s of stops) {
    const idx = text.indexOf(' ' + s + ' ', startIndex);
    if (idx !== -1 && idx < endIndex) {
      endIndex = idx;
    } else {
       // Also check if it's the very next word
       const idx2 = text.indexOf(' ' + s, startIndex);
       if (idx2 !== -1 && idx2 < endIndex) {
         endIndex = idx2;
       }
    }
  }

  return text.substring(startIndex, endIndex).trim();
}

/**
 * Extracts everything after a specific word
 */
function extractAfter(text, trigger) {
  const idx = text.indexOf(trigger);
  if (idx === -1) return '';
  return text.substring(idx + trigger.length).trim();
}

/**
 * Extracts the first continuous number after a word
 */
function extractNumberAfter(text, trigger) {
  const str = extractAfter(text, trigger); // gets rest of string
  const match = str.match(/\d+(\.\d+)?/);
  return match ? Number(match[0]) : null;
}
