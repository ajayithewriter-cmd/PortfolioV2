import React, { useState } from 'react';
import { Menu, X, ChevronRight, Linkedin, Mail, Phone, MapPin, ArrowRight, TrendingUp, Target, Zap, Sparkles } from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };

  const blogPosts = [
    {
      title: "Why Your Content Isn't Working: The Positioning Problem No One Talks About",
      date: "January 2, 2025",
      category: "Brand Strategy",
      excerpt: "Most businesses blame 'the algorithm' when their content doesn't perform. But the real problem isn't distribution—it's positioning. If your content sounds like everyone else in your industry, no amount of posting will differentiate you."
    },
    {
      title: "How Strategic Narrative Development Secured $30,000 in Grant Funding",
      date: "January 9, 2025",
      category: "Case Studies",
      excerpt: "When a social enterprise came to me, they had a solid program but kept getting rejected by funders. The problem wasn't their work—it was how they talked about their work. Here's what we changed..."
    },
    {
      title: "Stop Hiring Content Writers. Here's What You Actually Need.",
      date: "January 16, 2025",
      category: "Industry Insights",
      excerpt: "If you're hiring 'content writers,' you're solving the wrong problem. Most businesses don't have a content problem. They have a strategy problem disguised as a content problem."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-gray-900">
              Precious <span className="text-emerald-600">Ajayi</span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'services', 'blog', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-colors ${
                    activeSection === section ? 'text-emerald-600' : 'text-gray-600 hover:text-emerald-600'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3">
              {['home', 'about', 'services', 'blog', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left capitalize text-gray-600 hover:text-emerald-600 py-2"
                >
                  {section}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-6 bg-gradient-to-br from-gray-900 via-gray-800 to-emerald-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-6">
              <div className="inline-block px-4 py-2 bg-emerald-600/20 rounded-full text-emerald-300 text-sm font-medium">
                Brand Strategist & Content Lead
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Turning Strategic Thinking Into Market <span className="text-emerald-400">Positioning</span>
              </h1>
              <p className="text-xl text-gray-300">
                I help growing businesses think different, not just sound different. Strategic positioning + content execution for brands that compete on expertise, not price.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition-all flex items-center gap-2 group"
                >
                  Book Discovery Call
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => scrollToSection('services')}
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-lg font-semibold transition-all backdrop-blur-sm"
                >
                  View Services
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="text-white text-center px-8">
                  <div className="text-6xl mb-4">📸</div>
                  <p className="text-lg font-semibold">Your Emerald Green Suit Photo</p>
                  <p className="text-sm opacity-75 mt-2">Replace this with your actual image</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl">
                <div className="text-3xl font-bold text-gray-900">98%</div>
                <div className="text-sm text-gray-600">First-Review Approval</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">About Me</h2>
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
            <p>
              I&apos;m a brand strategist and content consultant who helps growing businesses develop strategic positioning that differentiates them in crowded markets. I don&apos;t believe in templates or &quot;best practices&quot;—I believe in eccentric thinking, deep research, and strategic narratives that make brands impossible to ignore.
            </p>
            <p>
              I work at the intersection of brand strategy and content execution. Most strategists don&apos;t write. Most writers don&apos;t strategize. I do both—which means clients get strategic positioning frameworks AND the content that brings those frameworks to life. My work has secured $30,000+ in funding for social enterprises, grown brand visibility by 200% during product launches, and improved content operations efficiency by 30% for consultancies.
            </p>
            <p>
              I specialize in working with funded startups, mission-driven organizations, and service businesses that compete on expertise (not price). If your brand sounds like everyone else in your space, if your content is consistent but not converting, if you&apos;re posting but not positioning—that&apos;s where I come in. I currently take on 2-4 clients at a time through Strategic Content Partnerships, ensuring each receives the strategic attention and custom thinking their business deserves.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="p-6 bg-emerald-50 rounded-xl">
              <TrendingUp className="text-emerald-600 mb-3" size={32} />
              <div className="text-3xl font-bold text-gray-900 mb-2">200%</div>
              <div className="text-gray-600">Brand Visibility Growth</div>
            </div>
            <div className="p-6 bg-emerald-50 rounded-xl">
              <Target className="text-emerald-600 mb-3" size={32} />
              <div className="text-3xl font-bold text-gray-900 mb-2">$30K+</div>
              <div className="text-gray-600">Grant Funding Secured</div>
            </div>
            <div className="p-6 bg-emerald-50 rounded-xl">
              <Zap className="text-emerald-600 mb-3" size={32} />
              <div className="text-3xl font-bold text-gray-900 mb-2">180+</div>
              <div className="text-gray-600">Content Assets Delivered</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Services</h2>
          <p className="text-xl text-gray-600 mb-12">Strategic positioning and content execution for growing businesses</p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-6">
                <Sparkles className="text-emerald-600" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Strategic Content Partnerships</h3>
              <div className="text-3xl font-bold text-emerald-600 mb-4">₦75K<span className="text-lg text-gray-600">/month</span></div>
              <p className="text-gray-600 mb-6">Monthly strategy sessions, competitive intelligence, positioning work, plus 6-8 content assets. Think fractional brand strategist + content lead.</p>
              <ul className="space-y-3 text-gray-700 mb-6">
                <li className="flex items-start gap-2">
                  <ChevronRight className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                  <span>3-month minimum commitment</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                  <span>Monthly strategy sessions</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                  <span>6-8 strategic content pieces</span>
                </li>
              </ul>
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition-colors"
              >
                Get Started
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-2 border-emerald-600">
              <div className="inline-block px-3 py-1 bg-emerald-600 text-white text-xs font-bold rounded-full mb-4">POPULAR</div>
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-6">
                <Target className="text-emerald-600" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Brand Strategy Intensives</h3>
              <div className="text-3xl font-bold text-emerald-600 mb-4">₦180K<span className="text-lg text-gray-600"> one-time</span></div>
              <p className="text-gray-600 mb-6">Deep strategic work for businesses ready to clarify their positioning, messaging, and go-to-market strategy.</p>
              <ul className="space-y-3 text-gray-700 mb-6">
                <li className="flex items-start gap-2">
                  <ChevronRight className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                  <span>Competitive intelligence audit</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                  <span>Positioning framework</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                  <span>Messaging playbook</span>
                </li>
              </ul>
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition-colors"
              >
                Get Started
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-6">
                <TrendingUp className="text-emerald-600" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Grant Writing</h3>
              <div className="text-3xl font-bold text-emerald-600 mb-4">₦60K<span className="text-lg text-gray-600"> per proposal</span></div>
              <p className="text-gray-600 mb-6">For NGOs and social enterprises seeking funding. Proposal development, funder alignment, and impact narrative.</p>
              <ul className="space-y-3 text-gray-700 mb-6">
                <li className="flex items-start gap-2">
                  <ChevronRight className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                  <span>Research & funder alignment</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                  <span>Proposal development</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                  <span>Impact narrative framing</span>
                </li>
              </ul>
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition-colors"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest Insights</h2>
          <p className="text-xl text-gray-600 mb-12">Strategic thinking on brand positioning and content</p>

          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article key={index} className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="text-sm text-emerald-600 font-semibold mb-2">{post.category}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{post.title}</h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">{post.date}</span>
                    <button className="text-emerald-600 font-semibold hover:text-emerald-700 flex items-center gap-1">
                      Read More <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Let&apos;s Work Together</h2>
          <p className="text-xl text-gray-600 mb-12">Currently taking on 2 Strategic Content Partnership clients for Q1 2025</p>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="text-emerald-600" size={20} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">Email</div>
                  <a href="mailto:ajayithewriter@gmail.com" className="text-emerald-600 hover:text-emerald-700">
                    ajayithewriter@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="text-emerald-600" size={20} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">Phone</div>
                  <a href="tel:+2349131623617" className="text-emerald-600 hover:text-emerald-700">
                    +234 091 3162 3617
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Linkedin className="text-emerald-600" size={20} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">LinkedIn</div>
                  <a 
                    href="https://www.linkedin.com/in/precious-ajayi-soul" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-emerald-600 hover:text-emerald-700"
                  >
                    /precious-ajayi-soul
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-emerald-600" size={20} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">Location</div>
                  <p className="text-gray-600">Lagos, Nigeria</p>
                  <p className="text-sm text-gray-500">(Available for remote work globally)</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">What to Expect</h3>
              <ol className="space-y-4">
                <li className="flex gap-3">
                  <div className="w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">1</div>
                  <div>
                    <div className="font-semibold text-gray-900">Initial Contact</div>
                    <p className="text-gray-600 text-sm">Reach out via email or phone</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">2</div>
                  <div>
                    <div className="font-semibold text-gray-900">Discovery Call</div>
                    <p className="text-gray-600 text-sm">15-minute call to assess fit</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">3</div>
                  <div>
                    <div className="font-semibold text-gray-900">Proposal</div>
                    <p className="text-gray-600 text-sm">Custom proposal within 24 hours</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">4</div>
                  <div>
                    <div className="font-semibold text-gray-900">Let&apos;s Go</div>
                    <p className="text-gray-600 text-sm">Agreement, deposit, and kickoff</p>
                  </div>
                </li>
              </ol>
              <p className="mt-6 text-sm text-gray-600 italic">
                I reply within 24 hours to all inquiries
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-2xl font-bold mb-4">
            Precious <span className="text-emerald-400">Ajayi</span>
          </div>
          <p className="text-gray-400 mb-6">Brand Strategist & Content Lead</p>
          <div className="flex justify-center gap-6 mb-8">
            <a href="mailto:ajayithewriter@gmail.com" className="hover:text-emerald-400 transition-colors">
              <Mail size={24} />
            </a>
            <a href="https://www.linkedin.com/in/precious-ajayi-soul" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">
              <Linkedin size={24} />
            </a>
            <a href="tel:+2349131623617" className="hover:text-emerald-400 transition-colors">
              <Phone size={24} />
            </a>
          </div>
          <p className="text-gray-500 text-sm">
            © 2025 Precious Ajayi. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;