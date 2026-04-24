export default function IntroSection() {
  return (
    <div className="bg-gradient-to-r from-amber-100 via-orange-100 to-yellow-100 rounded-2xl border-4 border-amber-300 p-6 shadow-xl">
      <div className="text-center">
        <h1 className="text-5xl font-black text-amber-900 mb-3 tracking-tight">
          🤖 TYPES OF CHATBOTS
        </h1>
        <div className="max-w-5xl mx-auto">
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 mb-3 border-2 border-amber-200">
            <h2 className="text-2xl font-bold text-orange-900 mb-2">What is a Chatbot?</h2>
            <p className="text-base text-amber-950 leading-relaxed">
              A chatbot is a software application designed to simulate human conversation through text or voice interactions. 
              They automate customer service, answer queries, and perform tasks without human intervention.
            </p>
          </div>
          
          <div className="grid grid-cols-5 gap-3">
            {[
              { icon: "⏰", text: "Available 24/7" },
              { icon: "⚡", text: "Instant Responses" },
              { icon: "💰", text: "Cost-Effective" },
              { icon: "👥", text: "Handle Multiple Users" },
              { icon: "📉", text: "Reduce Workload" }
            ].map((benefit, idx) => (
              <div 
                key={idx}
                className="bg-gradient-to-br from-white to-amber-50 rounded-lg p-3 border-2 border-orange-200 shadow-md"
              >
                <div className="text-3xl mb-1">{benefit.icon}</div>
                <div className="text-xs font-bold text-amber-900">{benefit.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
