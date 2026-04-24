interface ChatbotTypeProps {
  number: number;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  borderColor: string;
  description: string;
  howItWorks: string[];
  features: string[];
  advantages: string[];
  limitations: string[];
  useCases: string[];
  examples: string[];
}

export default function ChatbotType({
  number,
  title,
  subtitle,
  icon,
  color,
  borderColor,
  description,
  howItWorks,
  features,
  advantages,
  limitations,
  useCases,
  examples
}: ChatbotTypeProps) {
  return (
    <div className={`bg-gradient-to-br ${color} rounded-xl border-3 ${borderColor} p-3 shadow-lg hover:shadow-xl transition-shadow`}>
      {/* Header */}
      <div className="text-center mb-2">
        <div className="text-4xl mb-1">{icon}</div>
        <div className="bg-white/70 rounded-lg px-2 py-1 border ${borderColor}">
          <div className="text-xs font-black text-amber-900">TYPE {number}</div>
          <h3 className="text-base font-black text-amber-950 leading-tight">{title}</h3>
          <p className="text-xs font-semibold text-orange-700">{subtitle}</p>
        </div>
      </div>

      {/* Description */}
      <div className="bg-white/60 rounded-lg p-2 mb-2 border ${borderColor}">
        <p className="text-xs text-amber-950 leading-snug">{description}</p>
      </div>

      {/* How It Works */}
      <div className="bg-white/50 rounded-lg p-2 mb-2 border ${borderColor}">
        <h4 className="text-xs font-bold text-orange-900 mb-1">⚙️ How It Works:</h4>
        <ul className="space-y-0.5">
          {howItWorks.map((step, idx) => (
            <li key={idx} className="text-[10px] text-amber-900 flex items-start">
              <span className="mr-1 text-orange-600 font-bold">{idx + 1}.</span>
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-2 gap-2 mb-2">
        {/* Features */}
        <div className="bg-white/50 rounded-lg p-2 border ${borderColor}">
          <h4 className="text-xs font-bold text-orange-900 mb-1">🔧 Features:</h4>
          <ul className="space-y-0.5">
            {features.map((feature, idx) => (
              <li key={idx} className="text-[9px] text-amber-900">• {feature}</li>
            ))}
          </ul>
        </div>

        {/* Advantages */}
        <div className="bg-white/50 rounded-lg p-2 border ${borderColor}">
          <h4 className="text-xs font-bold text-green-800 mb-1">✅ Advantages:</h4>
          <ul className="space-y-0.5">
            {advantages.slice(0, 4).map((adv, idx) => (
              <li key={idx} className="text-[9px] text-amber-900">• {adv}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Limitations */}
      <div className="bg-white/50 rounded-lg p-2 mb-2 border ${borderColor}">
        <h4 className="text-xs font-bold text-red-800 mb-1">⚠️ Limitations:</h4>
        <div className="grid grid-cols-2 gap-1">
          {limitations.slice(0, 4).map((lim, idx) => (
            <div key={idx} className="text-[9px] text-amber-900">• {lim}</div>
          ))}
        </div>
      </div>

      {/* Bottom Row - Use Cases and Examples */}
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-white/50 rounded-lg p-2 border ${borderColor}">
          <h4 className="text-xs font-bold text-blue-900 mb-1">💼 Use Cases:</h4>
          <ul className="space-y-0.5">
            {useCases.slice(0, 3).map((useCase, idx) => (
              <li key={idx} className="text-[9px] text-amber-900">• {useCase}</li>
            ))}
          </ul>
        </div>

        <div className="bg-white/50 rounded-lg p-2 border ${borderColor}">
          <h4 className="text-xs font-bold text-purple-900 mb-1">🌟 Examples:</h4>
          <ul className="space-y-0.5">
            {examples.slice(0, 3).map((example, idx) => (
              <li key={idx} className="text-[9px] text-amber-900">• {example}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
