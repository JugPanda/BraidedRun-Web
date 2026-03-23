import { motion, type Variants, type Easing } from 'framer-motion'
import { Heart, Users, HandHeart, ArrowRight, MapPin, Calendar, Mail, Phone } from 'lucide-react'

const easeOut: Easing = [0.25, 0.46, 0.45, 0.94]

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } }
}

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
}

function App() {
  return (
    <div className="grain min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#faf8f5]/90 backdrop-blur-md border-b border-[#d4c7b3]/30">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#5a7d5a] to-[#466346] flex items-center justify-center">
              <span className="text-white font-display text-lg">B</span>
            </div>
            <span className="font-display text-xl text-[#2d241c] hidden sm:block">The Braided Run</span>
          </a>
          <div className="flex items-center gap-6">
            <a href="#mission" className="text-[#6b5542] hover:text-[#2d241c] transition-colors text-sm font-medium hidden md:block">Mission</a>
            <a href="#programs" className="text-[#6b5542] hover:text-[#2d241c] transition-colors text-sm font-medium hidden md:block">Programs</a>
            <a href="#involved" className="text-[#6b5542] hover:text-[#2d241c] transition-colors text-sm font-medium hidden md:block">Get Involved</a>
            <a 
              href="#involved" 
              className="bg-[#5a7d5a] hover:bg-[#466346] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:shadow-lg hover:shadow-[#5a7d5a]/20"
            >
              Join Us
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 braided-pattern overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-[#5a7d5a]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#c9983f]/10 rounded-full blur-3xl" />
        
        <div className="max-w-6xl mx-auto px-6 py-24 relative z-10">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.div variants={fadeInUp} className="mb-6">
              <span className="inline-flex items-center gap-2 bg-[#5a7d5a]/10 text-[#466346] px-4 py-2 rounded-full text-sm font-medium border border-[#5a7d5a]/20">
                <MapPin className="w-4 h-4" />
                Louisville, Kentucky
              </span>
            </motion.div>
            
            <motion.h1 
              variants={fadeInUp}
              className="font-display text-5xl sm:text-6xl lg:text-7xl text-[#2d241c] leading-[1.1] mb-6"
            >
              Threading one{' '}
              <span className="text-[#5a7d5a] italic">community</span>{' '}
              at a time
            </motion.h1>
            
            <motion.p 
              variants={fadeInUp}
              className="text-xl text-[#6b5542] mb-10 max-w-xl leading-relaxed"
            >
              The Braided Run is a community outreach initiative dedicated to promoting 
              non-violence and weaving together the diverse threads of our Louisville neighborhoods.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <a 
                href="#involved" 
                className="group inline-flex items-center gap-2 bg-[#5a7d5a] hover:bg-[#466346] text-white px-8 py-4 rounded-full text-lg font-semibold transition-all hover:shadow-xl hover:shadow-[#5a7d5a]/30"
              >
                Get Involved
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#mission" 
                className="inline-flex items-center gap-2 bg-white/70 hover:bg-white text-[#2d241c] px-8 py-4 rounded-full text-lg font-semibold transition-all border border-[#d4c7b3]"
              >
                Learn More
              </a>
            </motion.div>
          </motion.div>
          
          {/* Stats */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { value: '5+', label: 'Neighborhoods' },
              { value: '500+', label: 'Community Members' },
              { value: '50+', label: 'Events Held' },
              { value: '1', label: 'United Community' },
            ].map((stat, i) => (
              <div key={i} className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-[#d4c7b3]/50 text-center">
                <div className="font-display text-3xl sm:text-4xl text-[#5a7d5a] mb-1">{stat.value}</div>
                <div className="text-sm text-[#6b5542]">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section id="mission" className="py-24 bg-gradient-to-b from-[#faf8f5] to-[#f3efe8]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-[#c9983f] font-semibold text-sm uppercase tracking-wider">Our Mission</span>
            <h2 className="font-display text-4xl sm:text-5xl text-[#2d241c] mt-4 mb-6">
              Building Peace Through Connection
            </h2>
            <p className="text-[#6b5542] text-lg max-w-2xl mx-auto">
              We believe that violence is not the answer. Through dialogue, understanding, 
              and community action, we're creating pathways to peace in Louisville.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: 'Healing Communities',
                description: 'Providing support and resources to neighborhoods affected by violence, fostering healing through unity and compassion.'
              },
              {
                icon: Users,
                title: 'Building Bridges',
                description: 'Connecting diverse communities across Louisville to create understanding, break down barriers, and build lasting relationships.'
              },
              {
                icon: HandHeart,
                title: 'Empowering Youth',
                description: 'Mentoring young people with alternatives to violence, providing opportunities for growth, education, and positive expression.'
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="group bg-white rounded-3xl p-8 border border-[#d4c7b3]/50 hover:border-[#5a7d5a]/30 transition-all hover:shadow-xl hover:shadow-[#5a7d5a]/5"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#5a7d5a] to-[#466346] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-display text-2xl text-[#2d241c] mb-3">{item.title}</h3>
                <p className="text-[#6b5542] leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 bg-[#2d241c] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#5a7d5a] rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#c9983f] rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.blockquote
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl sm:text-4xl text-white leading-relaxed italic"
          >
            "When we braid our stories together, we create something stronger 
            than any single thread. That's the power of community."
          </motion.blockquote>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-24 bg-[#f3efe8]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#c9983f] font-semibold text-sm uppercase tracking-wider">What We Do</span>
            <h2 className="font-display text-4xl sm:text-5xl text-[#2d241c] mt-4">Our Programs</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Community Peace Walks',
                description: 'Monthly walks through Louisville neighborhoods, bringing people together in solidarity and visibility.',
                tag: 'Monthly'
              },
              {
                title: 'Youth Mentorship',
                description: 'One-on-one mentoring programs connecting at-risk youth with positive role models and opportunities.',
                tag: 'Ongoing'
              },
              {
                title: 'Conflict Resolution Workshops',
                description: 'Teaching practical skills for de-escalation, communication, and peaceful problem-solving.',
                tag: 'Workshops'
              },
              {
                title: 'Community Healing Circles',
                description: 'Safe spaces for community members affected by violence to share, heal, and support one another.',
                tag: 'Weekly'
              }
            ].map((program, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="bg-white rounded-3xl p-8 border border-[#d4c7b3]/50 hover:shadow-lg transition-shadow"
              >
                <span className="inline-block bg-[#5a7d5a]/10 text-[#466346] px-3 py-1 rounded-full text-xs font-semibold mb-4">
                  {program.tag}
                </span>
                <h3 className="font-display text-2xl text-[#2d241c] mb-3">{program.title}</h3>
                <p className="text-[#6b5542]">{program.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Get Involved Section */}
      <section id="involved" className="py-24 bg-gradient-to-b from-[#f3efe8] to-[#faf8f5]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-[#c9983f] font-semibold text-sm uppercase tracking-wider">Join The Movement</span>
              <h2 className="font-display text-4xl sm:text-5xl text-[#2d241c] mt-4 mb-6">
                Get Involved Today
              </h2>
              <p className="text-[#6b5542] text-lg mb-8 leading-relaxed">
                Whether you want to volunteer, donate, or simply spread the word, 
                there's a place for you in The Braided Run. Together, we can weave 
                a safer, more united Louisville.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#5a7d5a]/10 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-[#5a7d5a]" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#2d241c]">Next Community Walk</div>
                    <div className="text-sm text-[#6b5542]">First Saturday of every month</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#5a7d5a]/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-[#5a7d5a]" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#2d241c]">Louisville, Kentucky</div>
                    <div className="text-sm text-[#6b5542]">Serving all neighborhoods</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-3xl p-8 border border-[#d4c7b3]/50 shadow-xl shadow-[#d4c7b3]/20"
            >
              <h3 className="font-display text-2xl text-[#2d241c] mb-6">Stay Connected</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#6b5542] mb-2">Your Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-[#d4c7b3] bg-[#faf8f5] focus:outline-none focus:ring-2 focus:ring-[#5a7d5a]/50 focus:border-[#5a7d5a] transition-all"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#6b5542] mb-2">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 rounded-xl border border-[#d4c7b3] bg-[#faf8f5] focus:outline-none focus:ring-2 focus:ring-[#5a7d5a]/50 focus:border-[#5a7d5a] transition-all"
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#6b5542] mb-2">I want to...</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-[#d4c7b3] bg-[#faf8f5] focus:outline-none focus:ring-2 focus:ring-[#5a7d5a]/50 focus:border-[#5a7d5a] transition-all">
                    <option>Volunteer my time</option>
                    <option>Make a donation</option>
                    <option>Join a community walk</option>
                    <option>Learn more about programs</option>
                    <option>Partner with The Braided Run</option>
                  </select>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-[#5a7d5a] hover:bg-[#466346] text-white py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-lg hover:shadow-[#5a7d5a]/30"
                >
                  Join The Movement
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2d241c] py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#5a7d5a] to-[#466346] flex items-center justify-center">
                  <span className="text-white font-display text-xl">B</span>
                </div>
                <span className="font-display text-2xl text-white">The Braided Run</span>
              </div>
              <p className="text-[#a3b9a3] leading-relaxed">
                Threading one community at a time. Building peace and unity in Louisville, Kentucky.
              </p>
            </div>
            
            <div>
              <h4 className="font-display text-lg text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#mission" className="text-[#a3b9a3] hover:text-white transition-colors">Our Mission</a></li>
                <li><a href="#programs" className="text-[#a3b9a3] hover:text-white transition-colors">Programs</a></li>
                <li><a href="#involved" className="text-[#a3b9a3] hover:text-white transition-colors">Get Involved</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-display text-lg text-white mb-4">Contact Us</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-[#a3b9a3]">
                  <Mail className="w-5 h-5" />
                  <span>hello@thebraidedrun.org</span>
                </li>
                <li className="flex items-center gap-3 text-[#a3b9a3]">
                  <Phone className="w-5 h-5" />
                  <span>(502) 555-BRAID</span>
                </li>
                <li className="flex items-center gap-3 text-[#a3b9a3]">
                  <MapPin className="w-5 h-5" />
                  <span>Louisville, KY</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-[#4a3b2e] pt-8 text-center">
            <p className="text-[#6b5542] text-sm">
              © {new Date().getFullYear()} The Braided Run. All rights reserved. Built with ❤️ for Louisville.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
