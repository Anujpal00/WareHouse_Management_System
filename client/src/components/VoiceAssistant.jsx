import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, MicOff, Loader2, Bot, X } from 'lucide-react';
import api from '../services/api';
import { parseVoiceCommand } from '../utils/nlpParser';

const VoiceAssistant = () => {
  const navigate = useNavigate();
  // Physical Microphone State
  const [isListening, setIsListening] = useState(false);
  const isListeningRef = useRef(false);
  
  // Awake State (Processing intents)
  const [isAwake, setIsAwake] = useState(false);
  const isAwakeRef = useRef(false);

  const [transcript, setTranscript] = useState('');
  const [feedback, setFeedback] = useState('Click the mic to start background listening.');
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const recognitionRef = useRef(null);

  const [conversation, setConversation] = useState({
    active: false,
    intent: null,
    stepIndex: 0,
    steps: [],
    prompts: [],
    data: {}
  });

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 1;
      
      utterance.onstart = () => {
        if (recognitionRef.current && isListeningRef.current) {
          recognitionRef.current.stop();
        }
      };
      
      utterance.onend = () => {
        if (isListeningRef.current && recognitionRef.current) {
          try {
            recognitionRef.current.start();
          } catch (e) {}
        }
      };
      
      window.speechSynthesis.speak(utterance);
    }
  };

  const provideFeedback = (msg) => {
    setFeedback(msg);
    speak(msg);
  };

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onstart = () => {
        setIsListening(true);
        isListeningRef.current = true;
      };

      recognitionRef.current.onresult = (event) => {
        const text = event.results[0][0].transcript.toLowerCase().trim();
        setTranscript(text);
        
        // WAKE WORD DETECTION
        if (!isAwakeRef.current) {
           if (text.includes('hey chat') || text.includes('hyy chat') || text.includes('hi chat') || text.includes('wake up')) {
             isAwakeRef.current = true;
             setIsAwake(true);
             setIsOpen(true);
             provideFeedback("What can I do for you?");
           } else {
             // Passive text logging for sleeping mode
             setFeedback("Sleeping. Say 'Hyy chat' to wake me up.");
           }
        } else {
           processCommand(text);
        }
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        if (event.error === 'no-speech' && isListeningRef.current) {
          try { recognitionRef.current.stop(); } catch(e) {}
        } else {
             setIsListening(false);
             isListeningRef.current = false;
             isAwakeRef.current = false;
             setIsAwake(false);
             provideFeedback(`Microphone error: ${event.error}`);
        }
      };

      recognitionRef.current.onend = () => {
        if (isListeningRef.current && !window.speechSynthesis.speaking) {
          try { recognitionRef.current.start(); } catch (e) {}
        } else if (!isListeningRef.current) {
          setIsListening(false);
        }
      };

      // AUTO-START MIC PASSIVELY ON LOAD
      // Wrapping in a small timeout to ensure things are properly mounted
      setTimeout(() => {
        if (!isListeningRef.current) {
          isListeningRef.current = true;
          setIsListening(true);
          try { recognitionRef.current.start(); } catch(e) {}
        }
      }, 1000);

    } else {
      setFeedback('Speech Recognition is not supported in this browser.');
    }
  }, []);

  const toggleListen = () => {
    if (isListening) {
      // Force Hard Stop
      isListeningRef.current = false;
      setIsListening(false);
      isAwakeRef.current = false;
      setIsAwake(false);
      recognitionRef.current?.stop();
      setConversation({ active: false, intent: null, stepIndex: 0, steps: [], prompts: [], data: {} });
      provideFeedback("Microphone disabled.");
      setIsOpen(false);
    } else {
      // Start Passive Background Listening
      isListeningRef.current = true;
      setIsListening(true);
      isAwakeRef.current = false;
      setIsAwake(false);
      setTranscript('');
      provideFeedback("Listening in background. Say 'Hyy chat' to wake me.");
      try { recognitionRef.current?.start(); } catch(e) {}
    }
  };

  const processCommand = async (text) => {
    setLoading(true);
    setFeedback('Processing command...');
    
    try {
      const { intent, payload } = parseVoiceCommand(text);

      // Putting Chat to Sleep
      if (text.includes('cancel') || text.includes('sleep') || text.includes('nevermind') || text.includes('goodbye')) {
        isAwakeRef.current = false;
        setIsAwake(false);
        setConversation({ active: false, intent: null, stepIndex: 0, steps: [], prompts: [], data: {} });
        provideFeedback("Going to sleep. Say 'Hyy chat' to wake me up.");
        setLoading(false);
        return; 
      }
      
      // Hard stopping the entire mic via voice
      if (intent === 'STOP_LISTENING' || text.includes('turn off mic')) {
        isListeningRef.current = false;
        setIsListening(false);
        isAwakeRef.current = false;
        setIsAwake(false);
        recognitionRef.current?.stop();
        setConversation({ active: false, intent: null, stepIndex: 0, steps: [], prompts: [], data: {} });
        provideFeedback("Microphone disabled.");
        setLoading(false);
        return;
      }

      if (conversation.active) {
        await handleConversationStep(text);
      } else {
        if (intent === 'UNKNOWN') {
          provideFeedback("I couldn't understand that command. Try saying 'Add product...' or 'Create order...'");
          setLoading(false);
          return;
        }
        await executeIntent(intent, payload);
      }
    } catch (error) {
      console.error(error);
      provideFeedback('Failed to execute command. Please try again.');
    } finally {
      setLoading(false);
      setTimeout(() => {
         if (isAwakeRef.current) setFeedback('Listening...');
         else if (isListeningRef.current) setFeedback("Sleeping. Say 'Hyy chat' to wake me.");
         else setFeedback('Click the mic to start background listening.');
      }, 5000);
    }
  };

  const handleConversationStep = async (text) => {
    const key = conversation.steps[conversation.stepIndex];
    let val = text;
    // Basic casting based on key
    if (key === 'price' || key === 'amount' || key === 'minStockLevel' || key === 'totalAmount') {
      const match = text.match(/\d+(\.\d+)?/);
      val = match ? Number(match[0]) : 0;
    }
    
    const nextData = { ...conversation.data, [key]: val };
    
    if (conversation.stepIndex + 1 < conversation.steps.length) {
       setConversation({ ...conversation, stepIndex: conversation.stepIndex + 1, data: nextData });
       provideFeedback(conversation.prompts[conversation.stepIndex + 1]);
    } else {
       await finalizeConversation(conversation.intent, nextData);
    }
  };

  const executeIntent = async (intent, payload) => {
    switch (intent) {
      case 'START_ADD_PRODUCT':
        navigate('/inventory/new');
        setConversation({
          active: true, intent: 'ADD_PRODUCT', stepIndex: 0,
          steps: ['name', 'price', 'sku'],
          prompts: ['What is the product name?', 'What is the price?', 'What is the SKU?'],
          data: {}
        });
        provideFeedback('What is the product name?');
        break;

      case 'START_ADD_ORDER':
        navigate('/orders/new');
        setConversation({
          active: true, intent: 'ADD_ORDER', stepIndex: 0,
          steps: ['customerName', 'totalAmount', 'marketplace'],
          prompts: ['What is the customer name?', 'What is the total amount?', 'Which marketplace?'],
          data: {}
        });
        provideFeedback('What is the customer name?');
        break;

      case 'START_ADD_SELLER':
        navigate('/sellers/new');
        setConversation({
          active: true, intent: 'ADD_SELLER', stepIndex: 0,
          steps: ['businessName', 'email'],
          prompts: ['What is the business name?', 'What is the seller email?'],
          data: {}
        });
        provideFeedback('What is the business name?');
        break;

      case 'START_DISPATCH_ORDER':
        navigate('/dispatch/new');
        setConversation({
          active: true, intent: 'DISPATCH_ORDER', stepIndex: 0,
          steps: ['awbNumber', 'orderId'],
          prompts: ['What is the tracking AWB number?', 'What is the reference order ID?'],
          data: {}
        });
        provideFeedback('What is the tracking AWB number?');
        break;

      case 'NAVIGATE':
        navigate(payload.path);
        provideFeedback(`Navigating to ${payload.path.replace('/', '')}`);
        break;

      default:
        provideFeedback('Unknown intent.');
    }
  };

  const finalizeConversation = async (intent, submittedData) => {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    try {
      switch (intent) {
        case 'ADD_PRODUCT':
          let pSellerId = submittedData.sellerId;
          if (!pSellerId) {
            const sellers = await api.get('/sellers', { headers });
            pSellerId = sellers.data?.[0]?._id;
          }
          await api.post('/products', { ...submittedData, sellerId: pSellerId }, { headers });
          provideFeedback(`Added product ${submittedData.name} successfully!`);
          break;

        case 'ADD_ORDER':
          let oSellerId = submittedData.sellerId;
          if (!oSellerId) {
            const sellers = await api.get('/sellers', { headers });
            oSellerId = sellers.data?.[0]?._id;
          }
          await api.post('/orders', {
            ...submittedData,
            sellerId: oSellerId,
            customerDetails: { name: submittedData.customerName || 'Voice Customer', email: 'voice@example.com' },
            items: [],
            marketplaceOrderId: `VO-ORD-${Math.floor(Math.random() * 10000)}`,
            paymentType: 'Voice Transfer'
          }, { headers });
          provideFeedback(`Created order for ${submittedData.customerName} successfully!`);
          break;

        case 'ADD_SELLER':
          await api.post('/sellers', {
             ...submittedData,
             name: submittedData.businessName, 
             password: 'password123'
          }, { headers });
          provideFeedback(`Onboarded seller ${submittedData.businessName} successfully!`);
          break;

        case 'DISPATCH_ORDER':
          await api.post('/dispatch', {
            ...submittedData,
            orderId: submittedData.orderId || 'FAKE-ORDER-ID', 
            warehouseId: 'WH-01',
            courierPartner: 'Voice Delivery'
          }, { headers });
          provideFeedback(`Dispatched AWB ${submittedData.awbNumber} successfully!`);
          break;
      }
    } catch (e) {
      console.error(e);
      provideFeedback('Error saving details to database.');
    } finally {
      // Clear up
      setConversation({ active: false, intent: null, stepIndex: 0, steps: [], prompts: [], data: {} });
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {isOpen && (
        <div className="mb-4 w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in slide-in-from-bottom-5">
          <div className={`bg-gradient-to-r p-4 flex justify-between items-center text-white ${isAwake ? 'from-rose-500 to-orange-500' : 'from-indigo-600 to-cyan-500'}`}>
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              <h3 className="font-semibold">{isAwake ? 'Active Assistant' : 'Sleeping'}</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-lg transition-colors">
              <X className="h-4 w-4" />
            </button>
          </div>
          
          <div className="p-4 space-y-4">
            <div className={`p-3 rounded-lg text-sm ${transcript && isAwake ? 'bg-slate-100 dark:bg-slate-800' : 'text-slate-400'}`}>
              <span className="font-semibold block mb-1 text-slate-500">You said:</span>
              <p className="italic">"{transcript || '...'}"</p>
            </div>
            
            <div className={`${isAwake ? 'bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300' : 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300'} p-3 rounded-lg text-sm flex gap-3 items-center`}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Bot className="h-4 w-4" />}
              <p>{feedback}</p>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={toggleListen}
        className={`flex items-center justify-center h-14 w-14 rounded-full shadow-xl transition-all duration-300 ${
          isListening 
            ? isAwake 
              ? 'bg-rose-500 hover:bg-rose-600 scale-110 animate-pulse ring-4 ring-rose-500/30' 
              : 'bg-amber-500 hover:bg-amber-600 ring-4 ring-amber-500/20'
            : 'bg-indigo-600 hover:bg-indigo-700 hover:scale-105'
        }`}
      >
        {isListening ? (
          <Mic className="h-6 w-6 text-white" />
        ) : (
          <MicOff className="h-6 w-6 text-white" />
        )}
      </button>

    </div>
  );
};

export default VoiceAssistant;
