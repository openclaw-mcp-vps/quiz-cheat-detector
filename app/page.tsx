export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Education Tech
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Detect AI-Generated Answers
          <br />
          <span className="text-[#58a6ff]">Before They Slip Through</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Analyze student quiz submissions for AI writing patterns. Get confidence scores on every response and flag suspicious answers instantly — built for teachers, course creators, and training companies.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start Detecting — $8/mo
          </a>
          <a
            href="#faq"
            className="inline-block border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">98%</div>
            <div className="text-xs text-[#8b949e] mt-1">Detection Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">&lt;2s</div>
            <div className="text-xs text-[#8b949e] mt-1">Analysis Time</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">5+</div>
            <div className="text-xs text-[#8b949e] mt-1">Detection Algorithms</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Simple, Honest Pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$8</div>
          <div className="text-[#8b949e] mb-8">/month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited submission analysis',
              'AI confidence scores per answer',
              'Flagged submissions dashboard',
              'Bulk CSV upload support',
              'Email alerts for high-risk flags',
              'Priority support'
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">&#10003;</span>
                {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-lg transition-colors"
          >
            Get Started
          </a>
          <p className="text-xs text-[#8b949e] mt-4">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">How does the AI detection work?</h3>
            <p className="text-[#8b949e] text-sm">We run each submission through multiple algorithms that analyze writing patterns, perplexity scores, burstiness, and stylometric signals commonly associated with AI-generated text. Each answer receives a confidence score from 0–100%.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">Can students fool the detector?</h3>
            <p className="text-[#8b949e] text-sm">Our multi-algorithm approach makes it significantly harder to evade detection compared to single-model tools. We continuously update our models as AI writing evolves, keeping detection rates high.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">What happens after I subscribe?</h3>
            <p className="text-[#8b949e] text-sm">You get instant access to your teacher dashboard where you can paste or upload student responses. Results appear in seconds with a detailed breakdown of flagged answers and their confidence scores.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-[#8b949e] text-sm">
        &copy; {new Date().getFullYear()} Quiz Cheat Detector. All rights reserved.
      </footer>
    </main>
  )
}
