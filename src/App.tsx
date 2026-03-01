import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin, ChevronRight, Shield, CheckCircle, Award, Users, Globe, Anchor, Container, ClipboardCheck } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Customers', id: 'customers' },
    { name: 'Contact', id: 'contact' },
  ];

  const services = [
    {
      category: 'ISO Tank Container',
      items: [
        { title: 'Cleanliness Certification', desc: 'Thorough internal inspections to certify ISO tank containers meet cleanliness standards prior to cargo loading.' },
        { title: 'On/Off Hire Inspection', desc: 'Comprehensive condition assessment at commencement and termination of lease agreements.' },
        { title: 'Condition Survey', desc: 'Detailed structural and technical inspection evaluating overall condition and safety compliance.' },
        { title: 'Periodical Testing', desc: 'Mandatory periodic inspections, pressure testing, and regulatory examinations.' },
      ]
    },
    {
      category: 'ISO Container',
      items: [
        { title: 'On/Off Hire', desc: 'Independent inspection services to document container condition before and after lease periods.' },
        { title: 'Inservice Survey', desc: 'Operational condition monitoring conducted while containers remain in active service.' },
        { title: 'Post Survey', desc: 'Inspection following cargo discharge to verify container condition.' },
        { title: 'Condition Survey', desc: 'Comprehensive evaluation of structural integrity and seaworthiness.' },
        { title: 'CSC Certification', desc: 'Certification in accordance with Convention for Safe Containers.' },
      ]
    },
    {
      category: 'Specialized Services',
      items: [
        { title: 'Offshore Inspection', desc: 'Independent inspection services for offshore containers and equipment in oil & gas environments.' },
        { title: 'Cargo Survey', desc: 'Independent verification of cargo quantity, condition, loading, and discharge processes.' },
        { title: 'Depo Audit', desc: 'Operational and compliance audit of container depots.' },
        { title: 'Insurance Coverage Inspection', desc: 'Risk assessment inspection prior to insurance underwriting.' },
        { title: 'Consultancy & Training', desc: 'Professional advisory and technical training on inspection standards.' },
      ]
    }
  ];

  const customers = [
    { name: 'Bertschi', img: '/images/customer-1.png' },
    { name: 'DJD International Logistics', img: '/images/customer-2.png' },
    { name: 'Ebest', img: '/images/customer-3.png' },
    { name: 'S', img: '/images/customer-4.png' },
    { name: 'Manta Logistics', img: '/images/customer-5.png' },
    { name: 'MBS Logistics', img: '/images/customer-6.png' },
    { name: 'Crossover Group', img: '/images/customer-7.png' },
    { name: 'INC Line', img: '/images/customer-8.png' },
    { name: 'Deccan Transcon', img: '/images/customer-9.png' },
    { name: 'BWL', img: '/images/customer-10.png' },
    { name: 'Customer 11', img: '/images/customer-11.png' },
    { name: 'UCL', img: '/images/customer-12.png' },
    { name: 'Customer 13', img: '/images/customer-13.png' },
    { name: 'BOLT', img: '/images/customer-14.png' },
    { name: 'SHAL', img: '/images/customer-15.png' },
    { name: 'Tradecorp', img: '/images/customer-16.png' },
  ];

  const branches = [
    { name: 'Head Office', address: 'Jl. Rumah Sakit Haji, Komplek Mutiara Residence No. 63, Kel. Kenangan Baru, Kec. Percut Sei Tuan, Kab. Deli Serdang, Sumatera Utara 20371', phone: '085179791668' },
    { name: 'Operational Office', address: 'Komplek Samudera Logistic Centre, Jl. Raya Pelabuhan I Gabion, Belawan', phone: '082166633134' },
    { name: 'Jakarta', address: 'Jl. Kebon Bawang VII No. 25B, Tanjung Priok, Jakarta Utara, 14320', phone: '082166633134' },
    { name: 'Surabaya', address: 'Jl. GRESIK Kompleks Ruko Harbour Nine. Ruko Blok C-8, Kelurahan Perak Barat, Kecamatan Krembangan, Surabaya - 60177, Jawa Timur', phone: '082166633134' },
    { name: 'Semarang', address: 'Jl. Madukoro Raya Blok E Tawang Mas, Semarang 50144', phone: '082166633134' },
    { name: 'Kuala Tanjung', address: 'Access Road Kuala Tanjung KM 5 No. 93, Lalang, Kec. Medang Deras, Kabupaten Batu Bara, Sumatera Utara 21258', phone: '082166633134' },
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('home')}>
              <img src="/images/tcse-logo.png" alt="TCSE Logo" className="h-12 w-auto" />
              <span className={`ml-3 font-bold text-xl ${isScrolled ? 'text-slate-800' : 'text-white'}`}>TCSE</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`font-medium transition-colors hover:text-blue-500 ${isScrolled ? 'text-slate-700' : 'text-white'}`}
                >
                  {link.name}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className={`h-6 w-6 ${isScrolled ? 'text-slate-800' : 'text-white'}`} />
              ) : (
                <Menu className={`h-6 w-6 ${isScrolled ? 'text-slate-800' : 'text-white'}`} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white shadow-lg">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="block w-full text-left px-4 py-3 text-slate-700 hover:bg-slate-100 font-medium"
              >
                {link.name}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <img src="/images/tcse-logo.png" alt="TCSE Logo" className="h-32 w-auto mx-auto mb-6" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Your Quality Assurance Tank & Container Inspection
          </h1>
          <p className="text-xl md:text-2xl text-blue-200 mb-4">
            Professionalism, Quality, Integrity
          </p>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto mb-10">
            Independent inspection and certification company delivering reliable, accurate, and internationally compliant services across ISO tank containers, ISO containers, offshore equipment, and cargo operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection('services')}
              className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
            >
              Our Services <ChevronRight className="ml-2 h-5 w-5" />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 bg-white text-slate-800 font-semibold rounded-lg hover:bg-slate-100 transition-colors"
            >
              Contact Us
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-white/50 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-6">
                About Us
              </div>
              <h2 className="text-4xl font-bold text-slate-800 mb-6">
                Welcome to PT. Tank Container Survey Eropa
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                We are an independent inspection and certification company delivering reliable, accurate, and internationally compliant services across ISO tank containers, ISO containers, offshore equipment, cargo operations, and risk assessment sectors.
              </p>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                TCSE has been operating in Indonesia for several years with five offices across Belawan, Jakarta, Surabaya, Semarang, and Kuala Tanjung. We have a strong team and logistics infrastructure to provide efficient and reliable services.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start">
                  <Shield className="h-6 w-6 text-blue-600 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-800">Integrity</h4>
                    <p className="text-slate-600 text-sm">Objective reporting</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Award className="h-6 w-6 text-blue-600 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-800">Quality</h4>
                    <p className="text-slate-600 text-sm">International standards</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Users className="h-6 w-6 text-blue-600 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-800">Professionalism</h4>
                    <p className="text-slate-600 text-sm">Expert team</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Globe className="h-6 w-6 text-blue-600 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-slate-800">Global Reach</h4>
                    <p className="text-slate-600 text-sm">5 locations</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-slate-600 rounded-2xl opacity-10"></div>
              <img
                src="/images/tcse-logo.png"
                alt="TCSE Company Logo"
                className="relative w-full max-w-md mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Vision */}
            <div className="bg-white rounded-2xl p-10 shadow-lg border border-slate-100">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Anchor className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Our Vision</h3>
              <p className="text-slate-600 text-lg leading-relaxed italic">
                "To become a trusted global partner in inspection, certification, and risk management services, recognized for professionalism, quality, integrity in the logistics and offshore industries."
              </p>
            </div>

            {/* Mission */}
            <div className="bg-white rounded-2xl p-10 shadow-lg border border-slate-100">
              <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center mb-6">
                <CheckCircle className="h-8 w-8 text-slate-700" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Our Mission</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-600">Deliver accurate, independent, and timely inspection services that meet international standards.</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-600">Enhance safety, compliance, and operational efficiency for our clients.</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-600">Protect client assets through professional risk assessment and technical expertise.</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-600">Continuously develop our team through training, innovation, and industry best practices.</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-600">Build long-term partnerships based on trust, transparency, and performance excellence.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-6">
              Our Services
            </div>
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Comprehensive Inspection Solutions
            </h2>
            <p className="text-slate-600 text-lg max-w-3xl mx-auto">
              We provide a wide range of inspection and certification services to meet your operational needs and ensure compliance with international standards.
            </p>
          </div>

          <div className="space-y-16">
            {services.map((serviceCategory, idx) => (
              <div key={idx}>
                <h3 className="text-2xl font-bold text-slate-800 mb-8 flex items-center">
                  {serviceCategory.category === 'ISO Tank Container' && <Container className="h-7 w-7 mr-3 text-blue-600" />}
                  {serviceCategory.category === 'ISO Container' && <Container className="h-7 w-7 mr-3 text-slate-600" />}
                  {serviceCategory.category === 'Specialized Services' && <ClipboardCheck className="h-7 w-7 mr-3 text-blue-600" />}
                  {serviceCategory.category}
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {serviceCategory.items.map((service, sIdx) => (
                    <div key={sIdx} className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow border border-slate-100">
                      <h4 className="font-bold text-slate-800 mb-3">{service.title}</h4>
                      <p className="text-slate-600 text-sm leading-relaxed">{service.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customers Section */}
      <section id="customers" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-6">
              Our Clients
            </div>
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-slate-600 text-lg max-w-3xl mx-auto">
              We proudly serve leading logistics providers, shipping lines, leasing companies, offshore operators, insurers, and industrial corporations.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {customers.map((customer, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 flex items-center justify-center hover:shadow-lg transition-shadow border border-slate-100">
                <img
                  src={customer.img}
                  alt={customer.name}
                  className="max-h-16 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-6">
              Contact Us
            </div>
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Get in Touch
            </h2>
            <p className="text-slate-600 text-lg max-w-3xl mx-auto">
              Reach out to us for professional inspection and certification services. We are ready to assist you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {branches.map((branch, idx) => (
              <div key={idx} className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                <h4 className="font-bold text-slate-800 mb-4 text-lg">{branch.name}</h4>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-600 text-sm">{branch.address}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-5 w-5 text-blue-600 mr-3 flex-shrink-0" />
                    <span className="text-slate-600 text-sm">{branch.phone}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-slate-900 rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">General Inquiries</h3>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a href="mailto:dir@tcse.co.id" className="flex items-center text-blue-300 hover:text-blue-200 transition-colors">
                <Mail className="h-5 w-5 mr-2" />
                dir@tcse.co.id
              </a>
              <a href="tel:085179791668" className="flex items-center text-blue-300 hover:text-blue-200 transition-colors">
                <Phone className="h-5 w-5 mr-2" />
                085179791668
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <img src="/images/tcse-logo.png" alt="TCSE Logo" className="h-16 w-auto mb-4" />
              <p className="text-slate-400 mb-4 max-w-md">
                PT. Tank Container Survey Eropa - Your trusted partner in inspection, certification, and risk management services.
              </p>
              <p className="text-sm">Professionalism, Quality, Integrity</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-white transition-colors">Home</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors">About</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors">Services</button></li>
                <li><button onClick={() => scrollToSection('customers')} className="hover:text-white transition-colors">Customers</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors">Contact</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2">
                <li>ISO Tank Inspection</li>
                <li>ISO Container Survey</li>
                <li>Offshore Inspection</li>
                <li>Cargo Survey</li>
                <li>Depo Audit</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} PT. Tank Container Survey Eropa. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
