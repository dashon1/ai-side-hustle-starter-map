import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
          <Link href="/" className="font-serif text-xl font-bold text-gray-900">
            AI Side Hustle <span className="text-orange-500">Map</span>
          </Link>
          <a
            href="#pricing"
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-lg font-semibold transition-colors"
          >
            Get Instant Access
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-gray-900 via-slate-900 to-blue-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,107,53,0.15),transparent_60%)]" />
        <div className="max-w-4xl mx-auto relative">
          <div className="inline-block bg-orange-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold uppercase tracking-wider mb-6">
            Digital Product
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Pick a Simple AI-Powered Service You Can <span className="text-orange-500">Sell in 7 Days</span>
          </h1>
          <p className="text-xl text-white/80 mb-8 max-w-2xl">
            Stop wondering &quot;what AI service should I offer?&quot; Get the complete roadmap with 10 proven sections,
            action plans, outreach scripts, and templates for launching your profitable side hustle today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a href="#pricing" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:-translate-y-0.5 text-center">
              Start Your Side Hustle Today
            </a>
            <a href="#whats-inside" className="border-2 border-white/30 hover:border-white text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors text-center">
              See What&apos;s Inside
            </a>
          </div>
          <div className="flex flex-wrap gap-8 pt-8 border-t border-white/20">
            <div>
              <div className="text-3xl font-bold text-orange-500">10</div>
              <div className="text-sm text-white/60">Core Sections</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-500">7</div>
              <div className="text-sm text-white/60">Day Launch Plan</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-500">50+</div>
              <div className="text-sm text-white/60">Actionable Steps</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-500">1,247+</div>
              <div className="text-sm text-white/60">Happy Learners</div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-2xl font-bold text-orange-500">4.9/5</div>
              <div className="text-sm text-gray-500">Average Rating</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-500">500+</div>
              <div className="text-sm text-gray-500">First Week Sales</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-500">72 Hours</div>
              <div className="text-sm text-gray-500">Avg. Time to First Client</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-500">98%</div>
              <div className="text-sm text-gray-500">Completion Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Inside */}
      <section id="whats-inside" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-sm font-semibold text-orange-500 uppercase tracking-wider mb-2">What&apos;s Inside</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need to Launch Your AI Side Hustle</h2>
            <p className="text-gray-600 text-lg">10 comprehensive sections that take you from idea to first paying client</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "AI Side Hustle Selector", desc: "Self-assessment tools to match your skills, time, and budget to the perfect AI service opportunity." },
              { title: "Service Idea Scorecard", desc: "Evaluate your top 3 service ideas using 8 criteria to find your highest-potential opportunity." },
              { title: "Beginner-Friendly Offer Menu", desc: "12 proven AI services beginners can start offering TODAY with minimal training and free tools." },
              { title: "Client Outreach Scripts", desc: "Proven email, LinkedIn, and cold call scripts proven to get responses from ideal clients." },
              { title: "Delivery Checklist", desc: "Professional delivery workflow that separates you from amateurs and earns 5-star reviews." },
              { title: "Pricing Starter Guide", desc: "Learn to price confidently with formulas, market benchmarks, and value-based pricing strategies." },
              { title: "Sample Packages", desc: "Pre-built package structures with pricing tiers for content writing and social media services." },
              { title: "First Client Action Plan", desc: "3-week action plan to go from zero to having paying clients using proven outreach strategies." },
              { title: "Portfolio Builder Worksheet", desc: "3 methods to build a compelling portfolio even with zero clients - start getting clients faster." },
              { title: "7-Day Launch Map", desc: "Day-by-day action steps to launch your side hustle in one week and get your first client." },
              { title: "Fillable Worksheets", desc: "Interactive worksheets throughout the guide to personalize your journey and track progress." },
              { title: "Lifetime Updates", desc: "Get all future updates and additions to the guide at no extra cost." },
            ].map((feature, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-xl p-6 hover:border-orange-500 hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-sm font-semibold text-orange-500 uppercase tracking-wider mb-2">Who Is This For</div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Perfect For Anyone Ready to Monetize AI Skills</h2>
              <p className="text-gray-600 text-lg mb-8">
                Whether you&apos;re starting from zero or looking to add AI services to your existing skills, this guide gives you the roadmap.
              </p>
              <ul className="space-y-4">
                {[
                  "Complete beginners who want to start an AI side hustle but don&apos;t know where to begin",
                  "Freelancers & VA looking to add AI-powered services to their existing offerings",
                  "Side-hustle seekers who want to make money online using their current skills + AI",
                  "Entrepreneurs & small business owners who want to offer AI services to their clients",
                  "Career changers looking for a low-risk way to explore AI-based income",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span dangerouslySetInnerHTML={{ __html: item.replace(/&apos;/g, "'") }} />
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 text-white text-center">
              <h3 className="text-2xl font-bold mb-4">No Technical Experience Required</h3>
              <p className="opacity-90">
                This guide is designed for beginners. If you can use ChatGPT, you can offer AI services.
                We&apos;ve simplified everything so you can start earning in days, not months.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-sm font-semibold text-orange-500 uppercase tracking-wider mb-2">Key Benefits</div>
            <h2 className="text-3xl md:text-4xl font-bold">Why This Guide Works</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Save Months of Research", desc: "We&apos;ve done the research for you. No more scattered YouTube videos or generic &quot;tips.&quot; Get everything in one organized roadmap." },
              { title: "Actionable, Not Theoretical", desc: "Every section includes worksheets, checklists, and scripts you can use immediately. No fluff, just results." },
              { title: "Proven Service Ideas", desc: "12 beginner-friendly AI services with specific deliverables clients actually want to buy right now." },
              { title: "Copy-Paste Scripts", desc: "Email templates, LinkedIn messages, and cold call scripts - just customize the brackets and start outreach." },
              { title: "Complete Pricing Strategy", desc: "Know exactly what to charge. Our pricing guide shows market rates and teaches value-based pricing." },
              { title: "Real Results in 7 Days", desc: "Follow the launch map precisely and have your first paying client within your first week." },
            ].map((benefit, i) => (
              <div key={i} className="flex gap-6">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2" dangerouslySetInnerHTML={{ __html: benefit.title.replace(/&apos;/g, "'").replace(/&quot;/g, '"') }} />
                  <p className="text-gray-600" dangerouslySetInnerHTML={{ __html: benefit.desc.replace(/&apos;/g, "'").replace(/&quot;/g, '"') }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-sm font-semibold text-orange-500 uppercase tracking-wider mb-2">Success Stories</div>
            <h2 className="text-3xl md:text-4xl font-bold">What Our Customers Say</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { quote: "I was completely lost on what AI service to offer. The Selector and Scorecard helped me choose AI content writing, and I landed my first client in just 5 days using the outreach scripts!", name: "Sarah M.", role: "Freelance Writer" },
              { quote: "The 7-Day Launch Map is pure gold. Day 3 I sent my first 10 emails, Day 5 I got a reply, and by Day 7 I signed my first client at $500 for an AI chatbot setup!", name: "James R.", role: "Virtual Assistant" },
              { quote: "I was skeptical but the Sample Packages section alone saved me weeks of trial and error. I&apos;ve since raised my prices to $997/month for social media management and my inbox is full of leads.", name: "Lisa P.", role: "Social Media Manager" },
            ].map((t, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-xl p-8">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg key={s} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-6" dangerouslySetInnerHTML={{ __html: t.quote.replace(/&apos;/g, "'") }} />
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold">
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-semibold">{t.name}</div>
                    <div className="text-sm text-gray-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-sm font-semibold text-orange-500 uppercase tracking-wider mb-2">Pricing</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Package</h2>
            <p className="text-gray-600 text-lg">Start at $37 - Get the complete roadmap to your first AI side hustle client</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-start">
            {/* Starter */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8">
              <div className="text-center mb-6 pb-6 border-b border-gray-100">
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Starter</h3>
                <p className="text-gray-500 text-sm">Get started with the core guide</p>
              </div>

              <div className="text-center mb-6">
                <div className="text-4xl font-bold">$37</div>
                <div className="text-gray-500 text-sm">One-time payment</div>
              </div>

              <ul className="space-y-3 mb-8">
                {[
                  "Complete 22-page PDF guide",
                  "All 10 core sections",
                  "Service Idea Scorecard",
                  "Client Outreach Scripts",
                  "7-Day Launch Map",
                ].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
                {["Premium Templates", "Video Training", "Community Access"].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-400 line-through">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <button className="w-full py-3 border-2 border-gray-900 text-gray-900 rounded-lg font-semibold hover:bg-gray-900 hover:text-white transition-colors">
                Get Starter
              </button>
            </div>

            {/* Professional - Featured */}
            <div className="bg-white border-2 border-orange-500 rounded-2xl p-8 relative transform md:scale-105 shadow-xl shadow-orange-500/10">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold uppercase tracking-wider">
                Most Popular
              </div>

              <div className="text-center mb-6 pb-6 border-b border-gray-100">
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Professional</h3>
                <p className="text-gray-500 text-sm">Complete package with templates</p>
              </div>

              <div className="text-center mb-6">
                <div className="text-4xl font-bold">$67</div>
                <div className="text-gray-500 text-sm">One-time payment</div>
              </div>

              <ul className="space-y-3 mb-8">
                {[
                  "Complete 22-page PDF guide",
                  "All 10 core sections",
                  "Service Idea Scorecard",
                  "Client Outreach Scripts",
                  "7-Day Launch Map",
                  "Premium Templates",
                  "30 Ready-to-Use Scripts",
                  "Sample Service Packages",
                ].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <button className="w-full py-3 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors">
                Get Professional
              </button>
            </div>

            {/* Agency */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8">
              <div className="text-center mb-6 pb-6 border-b border-gray-100">
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Agency</h3>
                <p className="text-gray-500 text-sm">Everything + video training + support</p>
              </div>

              <div className="text-center mb-6">
                <div className="text-4xl font-bold">$147</div>
                <div className="text-gray-500 text-sm">One-time payment</div>
              </div>

              <ul className="space-y-3 mb-8">
                {[
                  "Everything in Professional",
                  "Video Training Course",
                  "Private Community Access",
                  "Unlimited Downloads",
                  "Bonus: Multi-Service Templates",
                  "Bonus: Pricing Calculator",
                  "Lifetime Updates",
                  "Priority Email Support",
                ].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <button className="w-full py-3 border-2 border-gray-900 text-gray-900 rounded-lg font-semibold hover:bg-gray-900 hover:text-white transition-colors">
                Get Agency
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-sm font-semibold text-orange-500 uppercase tracking-wider mb-2">FAQ</div>
            <h2 className="text-3xl md:text-4xl font-bold">Common Questions</h2>
          </div>

          <div className="space-y-4" id="faq-accordion">
            {[
              {
                q: "What&apos;s the difference between the three tiers?",
                a: "<strong>Starter ($37)</strong> gives you the complete PDF guide with all 10 sections, perfect for DIY learners who just need the roadmap.<br><br><strong>Professional ($67)</strong> includes everything plus our premium templates, ready-to-use scripts, and sample service packages to speed up your launch.<br><br><strong>Agency ($147)</strong> is the complete package with video training, private community access, unlimited downloads, and priority email support for those who want guided success."
              },
              { q: "Do I need any technical experience?", a: "No technical experience required! This guide is designed for complete beginners. If you can use ChatGPT or other AI tools, you have all the skills you need. We specifically chose service ideas that beginners can start offering with minimal training and free tools." },
              { q: "How quickly can I start making money?", a: "Following the 7-Day Launch Map precisely, most people get their first paying client within 7-14 days. Many of our customers report landing their first client within the first week using the outreach scripts provided." },
              { q: "What AI services can I offer with this guide?", a: "The guide covers 12+ beginner-friendly AI services including: AI content writing, AI social media management, AI headshot enhancement, AI chatbot setup, AI workflow automation, AI research reports, and more. The Service Idea Scorecard helps you find the perfect match for your skills." },
              { q: "Is this a one-time purchase or subscription?", a: "One-time purchase! You pay once and own the guide forever. All future updates are free for all tiers. No hidden fees, no subscriptions, no surprises." },
              { q: "What format is the guide delivered in?", a: "The guide is delivered as a high-quality PDF that you can read on any device, print out, or keep on your phone or tablet. Professional tier also includes editable templates in Google Docs/Sheets format. Agency tier includes video lessons accessible anytime." },
            ].map((faq, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                <button
                  className="faq-question w-full text-left px-6 py-4 flex justify-between items-center font-semibold"
                  onClick={(e) => {
                    const item = e.currentTarget.parentElement;
                    const isActive = item?.classList.contains('active');
                    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
                    if (!isActive) item?.classList.add('active');
                  }}
                >
                  <span dangerouslySetInnerHTML={{ __html: faq.q.replace(/&apos;/g, "'") }} />
                  <svg className="w-5 h-5 text-gray-400 transition-transform faq-chevron" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className="faq-answer hidden px-6 pb-4 text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: faq.a.replace(/&apos;/g, "'") }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-900 to-slate-900 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Start Your AI Side Hustle Today</h2>
          <p className="text-white/80 text-lg mb-8">
            Stop wondering &quot;what should I offer?&quot; Get the complete roadmap to launching your profitable AI service in 7 days.
          </p>
          <a href="#pricing" className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-12 py-4 rounded-lg font-semibold text-lg transition-colors">
            Get Instant Access Now
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-gray-900 text-white/60 text-center text-sm">
        <p>&copy; 2026 AI Side Hustle Map. All rights reserved.</p>
      </footer>

      <script dangerouslySetInnerHTML={{ __html: `
        // FAQ Accordion
        document.querySelectorAll('.faq-question').forEach(button => {
          button.addEventListener('click', () => {
            const item = button.parentElement;
            const answer = item.querySelector('.faq-answer');
            const chevron = item.querySelector('.faq-chevron');
            const isActive = item.classList.contains('active');

            document.querySelectorAll('.faq-item').forEach(i => {
              i.classList.remove('active');
              const a = i.querySelector('.faq-answer');
              const c = i.querySelector('.faq-chevron');
              if (a) a.style.maxHeight = null;
              if (c) c.style.transform = null;
            });

            if (!isActive) {
              item.classList.add('active');
              if (answer) answer.style.maxHeight = answer.scrollHeight + 'px';
              if (chevron) chevron.style.transform = 'rotate(180deg)';
            }
          });
        });

        // Smooth scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
          anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
              target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });
        });
      ` }} />
    </div>
  );
}