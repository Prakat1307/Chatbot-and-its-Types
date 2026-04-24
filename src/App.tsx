import IntroSection from './components/IntroSection';
import ChatbotType from './components/ChatbotType';
import './App.css';

function App() {
  const chatbotTypes = [
    {
      number: 1,
      title: "Rule-Based Chatbots",
      subtitle: "Menu/Button-Based",
      icon: "🔀",
      color: "from-amber-50 to-orange-100",
      borderColor: "border-amber-300",
      description: "Simplest form operating on predefined rules and decision trees. Users interact by selecting menus or typing keywords.",
      howItWorks: [
        "User selects option or types keyword",
        "Bot matches input against rule database",
        "Follows decision tree to response",
        "Says 'I don't understand' if no match"
      ],
      features: ["If-then logic", "Keyword recognition", "Fixed paths", "No learning"],
      advantages: ["Easy to develop", "Predictable", "Fast deployment", "No training data needed"],
      limitations: ["Can't handle complexity", "No context", "Limited vocabulary", "Manual updates"],
      useCases: ["FAQ automation", "Order tracking", "Appointment booking", "Survey collection"],
      examples: ["Facebook Messenger bots", "Phone menu systems", "Website popups", "Pizza ordering bots"]
    },
    {
      number: 2,
      title: "AI-Powered Chatbots",
      subtitle: "Intelligent/Conversational AI",
      icon: "🧠",
      color: "from-rose-50 to-pink-100",
      borderColor: "border-rose-300",
      description: "Uses AI, NLP, and machine learning to understand and respond to human language naturally with context awareness.",
      howItWorks: [
        "User types in natural language",
        "NLP analyzes intent & sentiment",
        "ML model processes meaning",
        "Generates contextual response",
        "Learns from interaction"
      ],
      features: ["Natural Language Processing", "Machine Learning", "Intent recognition", "Sentiment analysis"],
      advantages: ["Natural language", "Handles complexity", "Learns over time", "Personalized", "Context aware"],
      limitations: ["Expensive", "Needs training data", "Complex maintenance", "Potential bias"],
      useCases: ["Advanced support", "Virtual assistants", "Healthcare diagnosis", "Educational tutoring"],
      examples: ["ChatGPT", "Google Assistant", "IBM Watson", "Amazon Lex", "Replika"]
    },
    {
      number: 3,
      title: "Hybrid Chatbots",
      subtitle: "Smart Hybrid Systems",
      icon: "⚙️",
      color: "from-amber-50 to-yellow-100",
      borderColor: "border-yellow-300",
      description: "Combines rule-based reliability with AI intelligence. Uses rules for common queries, AI for complex ones.",
      howItWorks: [
        "User initiates conversation",
        "Checks for rule match first",
        "Uses rule-based if matched",
        "Switches to AI if no match",
        "Escalates to human if needed"
      ],
      features: ["Dual-layer architecture", "Smart routing", "Human handoff", "Fallback mechanisms"],
      advantages: ["Cost-effective balance", "Reliable routine tasks", "Flexible for complexity", "Better UX"],
      limitations: ["Complex design", "Needs both expertises", "Careful integration", "Transition awkwardness"],
      useCases: ["Customer service", "Banking", "E-commerce", "Healthcare triage", "Insurance claims"],
      examples: ["Zendesk AI", "Banking apps", "Chase", "Bank of America", "Airline support"]
    },
    {
      number: 4,
      title: "Voice-Activated Chatbots",
      subtitle: "Voice Assistants",
      icon: "🎤",
      color: "from-orange-50 to-amber-100",
      borderColor: "border-orange-300",
      description: "Uses speech recognition to interact through spoken language. Converts speech to text and responds with audio.",
      howItWorks: [
        "User speaks command",
        "ASR converts audio to text",
        "NLP processes for intent",
        "System generates response",
        "TTS converts to audio & speaks"
      ],
      features: ["Speech Recognition", "Text-to-Speech", "Wake word detection", "Voice biometrics"],
      advantages: ["Hands-free", "Accessible", "Natural interaction", "Multi-tasking friendly"],
      limitations: ["Microphone quality dependent", "Noise interference", "Accent issues", "Privacy concerns"],
      useCases: ["Smart home control", "In-car assistance", "Voice shopping", "Accessibility tools"],
      examples: ["Amazon Alexa", "Google Assistant", "Apple Siri", "Microsoft Cortana", "Samsung Bixby"]
    },
    {
      number: 5,
      title: "Contextual Chatbots",
      subtitle: "Memory-Enabled AI",
      icon: "💭",
      color: "from-red-50 to-rose-100",
      borderColor: "border-red-300",
      description: "Advanced AI that remembers previous conversations, user preferences, and maintains context across sessions.",
      howItWorks: [
        "Maintains conversation history",
        "Tracks user profile & preferences",
        "References previous interactions",
        "Understands pronoun references",
        "Personalizes based on history"
      ],
      features: ["Session management", "Long-term memory", "User profiling", "Context tracking"],
      advantages: ["Personalized", "No repetition needed", "Natural conversations", "Better resolution"],
      limitations: ["Privacy concerns", "Complex data management", "Higher computational needs"],
      useCases: ["Shopping assistants", "Therapy bots", "Educational tutoring", "Subscription services"],
      examples: ["Advanced ChatGPT", "Shopping assistants", "CRM bots", "Healthcare follow-up"]
    },
    {
      number: 6,
      title: "Transactional Chatbots",
      subtitle: "Task-Oriented Bots",
      icon: "💳",
      color: "from-yellow-50 to-amber-100",
      borderColor: "border-yellow-400",
      description: "Designed to complete specific tasks and transactions like booking, purchasing, or scheduling operations.",
      howItWorks: [
        "User states desired action",
        "Bot collects necessary info",
        "Validates data & permissions",
        "Executes transaction",
        "Provides confirmation & receipt"
      ],
      features: ["API integrations", "Payment processing", "Authentication", "Transaction verification"],
      advantages: ["Fast completion", "Reduces app switching", "24/7 available", "Error reduction"],
      limitations: ["Security concerns", "Limited to specific tasks", "Requires integrations"],
      useCases: ["Food ordering", "Flight/hotel booking", "Bill payments", "Appointment scheduling"],
      examples: ["Domino's Pizza bot", "Uber booking", "Banking bots", "Booking.com", "Calendar bots"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-4 print:p-0">
      <div className="max-w-[1600px] mx-auto">
        <IntroSection />
        {/* Grid Layout - 2 rows x 3 columns */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          {chatbotTypes.map((type) => (
            <ChatbotType key={type.number} {...type} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
