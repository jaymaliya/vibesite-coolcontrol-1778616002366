import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-blue-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-cyan-100/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">CoolControl</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-slate-700 hover:text-cyan-600 transition-colors duration-300 font-medium">How It Works</a>
            <a href="#products" className="text-slate-700 hover:text-cyan-600 transition-colors duration-300 font-medium">Products</a>
            <a href="#benefits" className="text-slate-700 hover:text-cyan-600 transition-colors duration-300 font-medium">Benefits</a>
            <a href="#reviews" className="text-slate-700 hover:text-cyan-600 transition-colors duration-300 font-medium">Reviews</a>
          </div>
          <Link href="/checkout" className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-105">
            Shop Now
          </Link>
        </div>
      </nav>

      {/* Hero Section - Asymmetric */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative">
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 rounded-full border border-amber-300">
              <span className="text-amber-600 font-semibold text-sm">⭐ 10,000+ Happy Customers</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-tight">
              Master Your Climate, <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">Effortlessly</span>
            </h1>
            
            <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
              Experience next-gen smart cooling remotes that transform how you control temperature. Precision, style, and innovation in your hands.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link href="/checkout" className="px-9 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105 hover:-translate-y-1">
                Shop Now
              </Link>
              <a href="#how-it-works" className="px-9 py-4 bg-white border-2 border-cyan-500 text-cyan-600 rounded-xl font-bold text-lg hover:bg-cyan-50 transition-all duration-300 hover:scale-105">
                Learn More
              </a>
            </div>
          </div>
          
          <div className="relative animate-float">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/30 to-blue-500/30 rounded-3xl blur-2xl"></div>
            <img 
              src="/product-1.jpeg" 
              alt="CoolControl Smart Remote" 
              className="relative rounded-3xl shadow-2xl shadow-cyan-500/20 hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* Wave Divider */}
      <div className="relative h-20">
        <svg className="absolute bottom-0 w-full h-20" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" fill="#ffffff"/>
        </svg>
      </div>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">How It Works</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">Three simple steps to transform your cooling experience</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group relative p-8 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 border border-cyan-100 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-500 hover:-translate-y-2">
              <div className="absolute -top-6 left-8 w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">1</div>
              <div className="mt-8 mb-4 text-5xl">📦</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Unbox & Connect</h3>
              <p className="text-slate-600 leading-relaxed">Simply unbox your CoolControl remote, download our app, and pair via Bluetooth in under 60 seconds.</p>
            </div>
            
            <div className="group relative p-8 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 border border-cyan-100 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-500 hover:-translate-y-2 md:mt-12">
              <div className="absolute -top-6 left-8 w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">2</div>
              <div className="mt-8 mb-4 text-5xl">⚙️</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Customize Settings</h3>
              <p className="text-slate-600 leading-relaxed">Set your temperature preferences, create schedules, and let our AI learn your comfort patterns.</p>
            </div>
            
            <div className="group relative p-8 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 border border-cyan-100 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-500 hover:-translate-y-2 md:mt-24">
              <div className="absolute -top-6 left-8 w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">3</div>
              <div className="mt-8 mb-4 text-5xl">🎉</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Enjoy Smart Comfort</h3>
              <p className="text-slate-600 leading-relaxed">Control from anywhere, save energy automatically, and experience cooling that adapts to you.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase Section */}
      <section id="products" className="py-24 px-6 bg-gradient-to-br from-slate-50 via-cyan-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">Featured Product</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">Revolutionary smart cooling technology at your fingertips</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Image Gallery */}
            <div className="space-y-6">
              <div className="relative group rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="/product-2.jpeg" 
                  alt="CoolControl Main View" 
                  className="w-full h-auto group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer border-2 border-cyan-500">
                  <img src="/product-2.jpeg" alt="View 1" className="w-full h-auto hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer hover:border-2 hover:border-cyan-500">
                  <img src="/product-3.jpeg" alt="View 2" className="w-full h-auto hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer hover:border-2 hover:border-cyan-500">
                  <img src="/product-4.jpeg" alt="View 3" className="w-full h-auto hover:scale-110 transition-transform duration-500" />
                </div>
              </div>
            </div>
            
            {/* Product Details */}
            <div className="lg:sticky lg:top-24 space-y-8 bg-white/70 backdrop-blur-xl rounded-3xl p-10 border border-cyan-100 shadow-xl">
              <div>
                <div className="inline-block px-4 py-1 bg-amber-100 text-amber-600 rounded-full text-sm font-semibold mb-4">
                  Home Appliance Accessories
                </div>
                <h3 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-3">Blue Star AC Remote Control Unit</h3>
                <p className="text-lg text-cyan-600 font-semibold mb-4">Master Your Comfort, Instantly.</p>
                <p className="text-slate-600 leading-relaxed">
                  Restore complete control over your Blue Star AC with this original replacement remote. Engineered for seamless functionality, it offers intuitive access to all key settings like temperature, fan speed, and modes, ensuring your home stays perfectly comfortable. A durable and reliable accessory, it's designed to bring convenience back to your fingertips.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-bold text-slate-900">₹699</span>
                  <span className="text-2xl text-slate-400 line-through">₹999</span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold">30% OFF</span>
                </div>
                
                <div className="p-4 bg-cyan-50 rounded-xl border border-cyan-200">
                  <p className="text-sm text-cyan-800"><span className="font-bold">Material:</span> High-grade ABS Plastic</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-bold text-slate-900 text-lg">Key Features:</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3 text-slate-600">
                    <svg className="w-5 h-5 text-cyan-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Intuitive LCD display with clear temperature read-out</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600">
                    <svg className="w-5 h-5 text-cyan-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Comprehensive controls for all AC functions (Temp, Mode, Fan, Swing)</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600">
                    <svg className="w-5 h-5 text-cyan-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Specialized features including Turbo, Sleep, I-Self Clean, and Eco Quiet modes</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600">
                    <svg className="w-5 h-5 text-cyan-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Ergonomic design for comfortable handling and long-lasting durability</span>
                  </li>
                </ul>
              </div>
              
              <Link href="/checkout" className="block w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-center rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105 hover:-translate-y-1">
                Buy Now
              </Link>
              
              <div className="flex items-center justify-center gap-8 pt-4 border-t border-slate-200">
                <div className="text-center">
                  <div className="text-2xl mb-1">🚚</div>
                  <p className="text-xs text-slate-600 font-medium">Free Delivery</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-1">↩️</div>
                  <p className="text-xs text-slate-600 font-medium">7-Day Returns</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-1">🔒</div>
                  <p className="text-xs text-slate-600 font-medium">Secure Payment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section id="benefits" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">Why Choose CoolControl?</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">Empowering features that transform your cooling experience</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-cyan-50 to-white border border-cyan-100 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 hover:-translate-y-2">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">❄️</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Precision Temperature Control</h3>
              <p className="text-slate-600 leading-relaxed">Maintain your ideal temperature within 0.5°C accuracy for ultimate comfort year-round.</p>
            </div>
            
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-cyan-50 to-white border border-cyan-100 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 hover:-translate-y-2">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">⚡</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Save Up to 40% Energy</h3>
              <p className="text-slate-600 leading-relaxed">Smart scheduling and AI optimization reduce your electricity bills without sacrificing comfort.</p>
            </div>
            
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-cyan-50 to-white border border-cyan-100 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 hover:-translate-y-2">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">📱</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Control From Anywhere</h3>
              <p className="text-slate-600 leading-relaxed">Manage your AC via smartphone, voice assistant, or gesture from any corner of your home.</p>
            </div>
            
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-cyan-50 to-white border border-cyan-100 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 hover:-translate-y-2">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">🎯</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Learn Your Preferences</h3>
              <p className="text-slate-600 leading-relaxed">Our AI adapts to your lifestyle, automatically adjusting temperatures and modes based on patterns.</p>
            </div>
            
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-cyan-50 to-white border border-cyan-100 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 hover:-translate-y-2">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">🔐</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Bank-Level Security</h3>
              <p className="text-slate-600 leading-relaxed">Military-grade encryption protects your home data and ensures your privacy always.</p>
            </div>
            
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-cyan-50 to-white border border-cyan-100 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 hover:-translate-y-2">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">🌱</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Eco-Friendly Cooling</h3>
              <p className="text-slate-600 leading-relaxed">Reduce your carbon footprint while enjoying smarter, more sustainable temperature management.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Testimonials Section */}
      <section id="reviews" className="py-24 px-6 bg-gradient-to-br from-slate-50 via-cyan-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">Real stories from people who transformed their homes</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group p-8 rounded-2xl bg-white/80 backdrop-blur-sm border border-cyan-100 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 hover:-translate-y-2">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed mb-6 italic">"CoolControl changed my life! I control my AC from the office and come home to perfect temperature. Saves so much on electricity too."</p>
              <div>
                <p className="font-bold text-slate-900">Priya Sharma</p>
                <p className="text-sm text-slate-500">Mumbai</p>
              </div>
            </div>
            
            <div className="group p-8 rounded-2xl bg-white/80 backdrop-blur-sm border border-cyan-100 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 hover:-translate-y-2">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed mb-6 italic">"The app is so smooth and the voice control actually works. Worth every penny. No more fumbling for the remote!"</p>
              <div>
                <p className="font-bold text-slate-900">Rahul Verma</p>
                <p className="text-sm text-slate-500">Delhi</p>
              </div>
            </div>
            
            <div className="group p-8 rounded-2xl bg-white/80 backdrop-blur-sm border border-cyan-100 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 hover:-translate-y-2">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed mb-6 italic">"I'm amazed by how smart this is. It literally learned when I prefer cooler temperatures at night. Best tech purchase I've made."</p>
              <div>
                <p className="font-bold text-slate-900">Anita Patel</p>
                <p className="text-sm text-slate-500">Ahmedabad</p>
              </div>
            </div>
            
            <div className="group p-8 rounded-2xl bg-white/80 backdrop-blur-sm border border-cyan-100 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 hover:-translate-y-2">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed mb-6 italic">"The Apex S7 feels premium and controls all three ACs in my home beautifully. Customer support is fantastic!"</p>
              <div>
                <p className="font-bold text-slate-900">Vikram Singh</p>
                <p className="text-sm text-slate-500">Bangalore</p>
              </div>
            </div>
            
            <div className="group p-8 rounded-2xl bg-white/80 backdrop-blur-sm border border-cyan-100 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 hover:-translate-y-2">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed mb-6 italic">"Finally, a smart remote that actually makes sense. Installation was easy and the energy savings are visible in my bill."</p>
              <div>
                <p className="font-bold text-slate-900">Sneha Gupta</p>
                <p className="text-sm text-slate-500">Pune</p>
              </div>
            </div>
            
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white hover:shadow-2xl hover:shadow-cyan-500/40 transition-all duration-500 hover:-translate-y-2">
              <div className="text-6xl mb-4">🌟</div>
              <p className="text-3xl font-bold mb-2">4.9/5.0</p>
              <p className="text-cyan-100 text-lg">Average Rating</p>
              <p className="text-cyan-100 mt-4">From 10,000+ verified customers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-cyan-600 via-blue-600 to-blue-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to Master Your Climate?
          </h2>
          <p className="text-xl lg:text-2xl text-cyan-100 mb-10 leading-relaxed">
            Join 10,000+ happy customers experiencing the future of smart cooling today
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <Link href="/checkout" className="px-12 py-5 bg-white text-cyan-600 rounded-xl font-bold text-xl hover:shadow-2xl hover:shadow-white/50 transition-all duration-300 hover:scale-110 hover:-translate-y-2">
              Shop Now - ₹699
            </Link>
            <div className="flex items-center gap-3 text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="font-semibold">Free Delivery • 7-Day Returns</span>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-8 pt-12 border-t border-cyan-400/30">
            <div>
              <p className="text-4xl font-bold text-white mb-2">10,000+</p>
              <p className="text-cyan-100">Happy Customers</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white mb-2">40%</p>
              <p className="text-cyan-100">Energy Savings</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white mb-2">4.9★</p>
              <p className="text-cyan-100">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold">CoolControl</p>
                <p className="text-sm text-slate-400">Smart Cooling, Effortless Control</p>
              </div>
            </div>
            
            <div className="text-center md:text-left max-w-md">
              <p className="text-slate-300 leading-relaxed">
                CoolControl empowers modern homes with intelligent cooling technology that adapts to your life.
              </p>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-slate-800 text-center text-slate-400 text-sm">
            <p>&copy; 2024 CoolControl. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}