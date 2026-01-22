"use client";

import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark text-text-main dark:text-white font-sans antialiased">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#101723]/90 backdrop-blur-md">
        <div className="flex items-center justify-between px-6 py-4 lg:px-10 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-primary/20 text-primary">
              <span className="material-symbols-outlined text-2xl">medical_services</span>
            </div>
            <h2 className="text-xl font-bold leading-tight tracking-tight">careXpatient</h2>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link className="text-sm font-medium hover:text-primary transition-colors" href="/patient/doctors">Doctors</Link>
            <Link className="text-sm font-medium hover:text-primary transition-colors" href="/services">Services</Link>
            <Link className="text-sm font-medium hover:text-primary transition-colors" href="/about">About</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link
              href="/auth/login"
              className="flex h-10 items-center justify-center rounded-xl bg-primary px-6 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-600 hover:shadow-blue-500/30 active:scale-[0.98]"
            >
              Get Started
            </Link>
            <button className="md:hidden p-2">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        {/* Demo Credentials Alert */}
        <div className="max-w-7xl mx-auto px-6 pt-8">
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-base">info</span>
              </div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                <span className="font-bold text-primary">Demo Mode:</span> Use <code className="bg-white dark:bg-slate-800 px-1.5 py-0.5 rounded text-primary">patient@carex.com</code> and <code className="bg-white dark:bg-slate-800 px-1.5 py-0.5 rounded text-primary">123456</code> to login as a patient.
              </p>
            </div>
            <Link href="/auth/login" className="text-xs font-bold text-primary hover:underline">Go to Login</Link>
          </div>
        </div>

        <div className="px-6 py-12 lg:px-10 lg:py-20 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Hero Content Left */}
            <div className="flex flex-col gap-8 max-w-2xl">
              <div className="flex flex-col gap-4">
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight tracking-tight">
                  Accessible Healthcare <span className="text-primary font-extrabold italic">from Home</span>
                </h1>
                <h2 className="text-lg text-slate-500 dark:text-slate-400 font-normal leading-relaxed max-w-lg">
                  Connect with Bangladesh&apos;s top specialists instantly. Quality care, right at your fingertips.
                </h2>
              </div>

              {/* Dual Search Bar */}
              <div className="bg-white dark:bg-[#1a2230] p-2 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row gap-2">
                <div className="flex-1 flex items-center px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl">
                  <span className="material-symbols-outlined text-slate-400 mr-2">search</span>
                  <input className="w-full bg-transparent border-none focus:ring-0 p-0 text-sm text-slate-900 dark:text-white placeholder:text-slate-400" placeholder="Find a doctor or service..." type="text" />
                </div>
                <div className="hidden md:block w-px bg-slate-200 dark:bg-slate-700 my-2"></div>
                <div className="flex-1 flex items-center px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl">
                  <span className="material-symbols-outlined text-slate-400 mr-2">location_on</span>
                  <input className="w-full bg-transparent border-none focus:ring-0 p-0 text-sm text-slate-900 dark:text-white placeholder:text-slate-400" placeholder="Dhaka, Gulshan..." type="text" />
                </div>
                <button
                  onClick={() => window.location.href = '/patient/doctors'}
                  className="h-12 md:h-auto px-8 rounded-xl bg-primary hover:bg-blue-600 text-white font-bold text-sm transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98]">
                  Find Care
                </button>
              </div>

              <div className="flex items-center gap-8 text-sm text-slate-500 dark:text-slate-400 pt-2">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary" style={{ fontSize: "20px" }}>verified</span>
                  <span>Verified Doctors</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary" style={{ fontSize: "20px" }}>security</span>
                  <span>Secure & Private</span>
                </div>
              </div>
            </div>

            {/* Hero Image Right */}
            <div className="relative w-full aspect-square lg:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group border-4 border-white dark:border-slate-800">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent z-10 pointer-events-none"></div>
              <img
                src="/hero-video-call.png"
                alt="Video Consultation Session"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-6 left-6 z-20 bg-white dark:bg-[#1a2230] p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-pulse">
                <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-full text-green-600 dark:text-green-400">
                  <span className="material-symbols-outlined">videocam</span>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Consultation</p>
                  <p className="text-sm font-bold">Live Now</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Services Section (Variant 2 Design) */}
        <section id="services" className="py-16 lg:py-24 max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-main dark:text-white mb-6 tracking-tight">
              Our Comprehensive <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-600">Healthcare Services</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed font-medium">
              Bringing world-class healthcare directly to your home in Bangladesh. From virtual consultations to specialized nursing care, we&apos;ve got you covered.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCardVariant2
              title="Video Consultation"
              image="https://images.unsplash.com/photo-1584634731339-252c581abfc5?auto=format&fit=crop&q=80&w=800"
              tag="Online"
              features={[
                "24/7 Access to General Physicians",
                "Specialist Appointments (Cardiology, ENT, etc.)",
                "Digital Prescriptions & Referrals"
              ]}
              link="/patient/doctors"
            />
            <ServiceCardVariant2
              title="Lab Tests at Home"
              image="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=800"
              tag="At Home"
              features={[
                "Sample Collection from Your Doorstep",
                "Reports available on Mobile App",
                "Affordable Health Checkup Packages"
              ]}
              link="/patient/lab-tests"
            />
            <ServiceCardVariant2
              title="Nursing Care"
              image="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=800"
              tag="Professional"
              features={[
                "Post-Surgical Wound Care",
                "Injections and IV Therapy",
                "Chronic Disease Monitoring"
              ]}
              link="/services"
            />
          </div>
        </section>

        {/* About Sections (Variant 3 Design) */}
        <div id="about">
          {/* Our Story */}
          <section className="bg-slate-50 dark:bg-background-dark/50 px-6 py-16 lg:py-24 border-y border-slate-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                <div className="flex flex-col gap-6">
                  <span className="inline-flex w-fit items-center px-3 py-1 rounded-full bg-primary/10 text-cyan-600 dark:text-primary text-xs font-bold tracking-widest uppercase">Our Story</span>
                  <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight tracking-tight text-text-main dark:text-white">
                    Redefining Care for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-600">Bangladesh</span>
                  </h2>
                  <p className="text-lg lg:text-xl text-slate-500 dark:text-gray-400 font-normal leading-relaxed">
                    Born from a vision to bridge the healthcare gap in Bangladesh, careXpatient connects millions with world-class medical expertise through cutting-edge technology.
                  </p>
                  <Link href="/about" className="mt-4 flex w-fit items-center gap-2 text-primary font-bold hover:underline">
                    Learn more about our story <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </Link>
                </div>
                <div className="relative">
                  <div className="relative aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-white dark:border-slate-800">
                    <img src="https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Our Story" />
                  </div>
                  <div className="absolute -bottom-6 -left-6 bg-white dark:bg-[#1a2c2e] p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-slate-700 hidden md:block">
                    <p className="text-3xl font-black text-primary">50k+</p>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Patients Served</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Our Mission */}
          <section className="px-6 py-20 lg:py-32 bg-white dark:bg-background-dark">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col lg:flex-row gap-16 items-center">
                <div className="w-full lg:w-1/2 order-2 lg:order-1">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="aspect-square rounded-2xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-800">
                      <img src="/mission-access.png" className="size-full object-cover" alt="Healthcare Access" />
                    </div>
                    <div className="aspect-square rounded-2xl overflow-hidden shadow-lg mt-8 border border-slate-100 dark:border-slate-800">
                      <img src="/mission-tech.png" className="size-full object-cover" alt="Medical Technology" />
                    </div>
                  </div>
                </div>
                <div className="w-full lg:w-1/2 flex flex-col gap-8 order-1 lg:order-2">
                  <h2 className="text-3xl lg:text-4xl font-black text-text-main dark:text-white">Our Mission</h2>
                  <div className="space-y-6">
                    <p className="text-lg text-slate-500 dark:text-gray-400 leading-relaxed font-medium">
                      In Bangladesh, access to quality healthcare is often a challenge of geography and timing. Our mission is to democratize medical services, making top-tier doctors accessible from Dhaka to the remotest villages.
                    </p>
                    <div className="flex flex-col gap-4">
                      <MissionPoint label="Instant specialist access for every citizen" />
                      <MissionPoint label="Reduced burden on physical hospital infrastructures" />
                      <MissionPoint label="Digital healthcare records for better diagnosis" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Values */}
          <section className="px-6 py-20 lg:py-32 bg-slate-50 dark:bg-background-dark/50">
            <div className="max-w-7xl mx-auto text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-black text-text-main dark:text-white mb-4">Values that Drive Us</h2>
              <p className="text-slate-500 dark:text-gray-400 max-w-2xl mx-auto font-medium">Our commitment to excellence is built on core pillars that define every interaction.</p>
            </div>
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
              <ValueCard icon="stethoscope" title="Clinical Excellence" desc="Every doctor is strictly verified through BMDC records to ensure the highest standard of care." />
              <ValueCard icon="favorite" title="Patient-First Culture" desc="Empathy is at the heart of our service. We prioritize patient comfort and ease above all else." />
              <ValueCard icon="shield" title="Data Privacy" desc="Your health data is sacred. We use enterprise-grade encryption to protect your records." />
            </div>
          </section>

          {/* Leadership */}
          <section className="px-6 py-20 lg:py-32 bg-white dark:bg-background-dark">
            <div className="max-w-7xl mx-auto flex flex-col gap-16">
              <div className="flex flex-col md:flex-row justify-between items-end gap-6 text-center md:text-left">
                <div className="max-w-xl">
                  <h2 className="text-3xl lg:text-4xl font-black text-text-main dark:text-white mb-4">Our Leadership</h2>
                  <p className="text-slate-500 dark:text-gray-400 text-lg font-medium">Guided by experts from medicine and technology focused on revolutionizing healthcare.</p>
                </div>
                <Link href="/about" className="px-8 py-3 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all shadow-lg shadow-blue-500/10">View Full Profile</Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                <LeaderCard name="Dr. Farhana Ahmed" role="Chief Medical Officer" img="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400" />
                <LeaderCard name="Rahat Chowdhury" role="CTO & Founder" img="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" />
                <LeaderCard name="Anika Kabir" role="Head of Operations" img="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" />
                <LeaderCard name="Saif Ullah" role="Head of Product" img="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400" />
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">medical_services</span>
            <span className="text-xl font-bold">careXpatient</span>
          </div>
          <div className="flex gap-8 text-sm text-slate-500">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
            <Link href="#" className="hover:text-primary">Contact Us</Link>
          </div>
          <p className="text-sm text-slate-400">© 2024 careXpatient. Proudly built for Bangladesh.</p>
        </div>
      </footer>
    </div>
  );
}

function ServiceCardVariant2({ title, image, tag, features, link }: { title: string; image: string; tag: string; features: string[]; link: string }) {
  return (
    <div className="flex flex-col bg-white dark:bg-[#1a2c2e] rounded-3xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group">
      <div className="relative h-56 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute top-4 right-4 bg-primary text-[#111718] text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">{tag}</div>
      </div>
      <div className="p-8 flex flex-col flex-1">
        <h3 className="text-2xl font-bold bg-clip-text text-text-main dark:text-white mb-4">{title}</h3>
        <ul className="space-y-3 mb-8 flex-1">
          {features.map((f, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-500 dark:text-gray-400">
              <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
              <span className="text-sm font-medium">{f}</span>
            </li>
          ))}
        </ul>
        <div className="flex gap-3">
          <Link href={link} className="flex-1 bg-primary hover:bg-blue-600 text-[#111718] text-white font-bold py-3 rounded-xl text-center text-sm transition-all active:scale-95">Book Now</Link>
          <Link href="/services" className="px-4 flex items-center border border-slate-200 dark:border-slate-700 text-text-main dark:text-white font-bold rounded-xl text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Learn More</Link>
        </div>
      </div>
    </div>
  );
}

function MissionPoint({ label }: { label: string }) {
  return (
    <div className="flex gap-4 items-start">
      <div className="size-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-1">
        <span className="material-symbols-outlined text-primary text-sm font-bold">check</span>
      </div>
      <p className="text-text-main dark:text-gray-200 font-bold">{label}</p>
    </div>
  );
}

function ValueCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="bg-white dark:bg-[#1a2c2e] p-10 rounded-[2.5rem] shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center text-center group hover:shadow-2xl hover:-translate-y-2 transition-all">
      <div className="size-20 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-300">
        <span className="material-symbols-outlined text-4xl">{icon}</span>
      </div>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <p className="text-slate-500 dark:text-gray-400 font-medium">{desc}</p>
    </div>
  );
}

function LeaderCard({ name, role, img }: { name: string; role: string; img: string }) {
  return (
    <div className="group">
      <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-6 bg-slate-100 dark:bg-slate-800 shadow-md">
        <img src={img} alt={name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
          <span className="material-symbols-outlined text-white text-2xl">verified</span>
        </div>
      </div>
      <h4 className="text-xl font-bold text-text-main dark:text-white">{name}</h4>
      <p className="text-primary font-black uppercase tracking-widest text-[10px]">{role}</p>
    </div>
  );
}
