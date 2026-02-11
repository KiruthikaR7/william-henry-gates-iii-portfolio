import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

// Serve static files
app.use('/static/*', serveStatic({ root: './public' }))

// Main portfolio page
app.get('/', (c) => {
  return c.html(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bill Gates - Portfolio</title>
    <meta name="description" content="Official portfolio of Bill Gates - Co-founder of Microsoft, Philanthropist, Technologist, Author">
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <link href="/static/styles.css" rel="stylesheet">
    <script>
      tailwind.config = {
        theme: {
          extend: {
            colors: {
              primary: '#1e3a8a',
              secondary: '#3b82f6',
              accent: '#60a5fa',
            }
          }
        }
      }
    </script>
</head>
<body class="bg-gray-50 text-gray-800">
    
    <!-- Navigation -->
    <nav id="navbar" class="fixed top-0 w-full bg-white shadow-md z-50 transition-all duration-300">
        <div class="max-w-7xl mx-auto px-6 py-4">
            <div class="flex justify-between items-center">
                <div class="text-2xl font-bold text-primary">
                    <span class="text-secondary">Bill</span> Gates
                </div>
                <div class="hidden md:flex space-x-8">
                    <a href="#home" class="nav-link text-gray-700 hover:text-secondary transition-colors">Home</a>
                    <a href="#about" class="nav-link text-gray-700 hover:text-secondary transition-colors">About</a>
                    <a href="#experience" class="nav-link text-gray-700 hover:text-secondary transition-colors">Experience</a>
                    <a href="#initiatives" class="nav-link text-gray-700 hover:text-secondary transition-colors">Initiatives</a>
                    <a href="#books" class="nav-link text-gray-700 hover:text-secondary transition-colors">Books</a>
                    <a href="#contact" class="nav-link text-gray-700 hover:text-secondary transition-colors">Contact</a>
                </div>
                <button id="mobile-menu-btn" class="md:hidden text-gray-700">
                    <i class="fas fa-bars text-2xl"></i>
                </button>
            </div>
            <!-- Mobile Menu -->
            <div id="mobile-menu" class="hidden md:hidden mt-4 pb-4 space-y-3">
                <a href="#home" class="block text-gray-700 hover:text-secondary transition-colors">Home</a>
                <a href="#about" class="block text-gray-700 hover:text-secondary transition-colors">About</a>
                <a href="#experience" class="block text-gray-700 hover:text-secondary transition-colors">Experience</a>
                <a href="#initiatives" class="block text-gray-700 hover:text-secondary transition-colors">Initiatives</a>
                <a href="#books" class="block text-gray-700 hover:text-secondary transition-colors">Books</a>
                <a href="#contact" class="block text-gray-700 hover:text-secondary transition-colors">Contact</a>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section id="home" class="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-blue-800 to-secondary overflow-hidden pt-20">
        <div class="absolute inset-0 bg-black opacity-20"></div>
        <div class="hero-particles"></div>
        
        <div class="relative z-10 max-w-7xl mx-auto px-6 py-16 text-center text-white">
            <div class="mb-10 animate-fadeIn">
                <div class="w-56 h-56 md:w-64 md:h-64 mx-auto mb-8 rounded-full border-8 border-white shadow-2xl overflow-hidden bg-gray-100 p-2">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/a/a8/Bill_Gates_2017_%28cropped%29.jpg" 
                         alt="Bill Gates" 
                         class="w-full h-full object-cover object-top rounded-full"
                         loading="eager"
                         crossorigin="anonymous">
                </div>
            </div>
            
            <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slideUp">
                William Henry Gates III
            </h1>
            
            <div class="text-lg md:text-xl lg:text-2xl mb-8 text-blue-200 animate-slideUp flex flex-wrap justify-center gap-4" style="animation-delay: 0.2s">
                <span class="inline-flex items-center px-4 py-2 bg-white bg-opacity-10 rounded-full">
                    <i class="fas fa-laptop-code mr-2"></i>Technologist
                </span>
                <span class="inline-flex items-center px-4 py-2 bg-white bg-opacity-10 rounded-full">
                    <i class="fas fa-heart mr-2"></i>Philanthropist
                </span>
                <span class="inline-flex items-center px-4 py-2 bg-white bg-opacity-10 rounded-full">
                    <i class="fas fa-book mr-2"></i>Author
                </span>
            </div>
            
            <p class="text-base md:text-lg lg:text-xl max-w-4xl mx-auto mb-10 leading-relaxed animate-slideUp px-4" style="animation-delay: 0.4s">
                Co-founder of Microsoft Corporation and Co-chair of the Bill & Melinda Gates Foundation, 
                dedicated to improving global health, education, and fighting climate change.
            </p>
            
            <div class="flex flex-col sm:flex-row justify-center gap-4 animate-slideUp" style="animation-delay: 0.6s">
                <a href="#contact" class="btn-primary">
                    Get In Touch
                </a>
                <a href="#about" class="btn-secondary">
                    Learn More
                </a>
            </div>
            
            <div class="mt-12 flex justify-center space-x-6 animate-slideUp" style="animation-delay: 0.8s">
                <a href="https://twitter.com/BillGates" target="_blank" class="social-icon" rel="noopener noreferrer">
                    <i class="fab fa-twitter"></i>
                </a>
                <a href="https://www.linkedin.com/in/williamhgates/" target="_blank" class="social-icon" rel="noopener noreferrer">
                    <i class="fab fa-linkedin"></i>
                </a>
                <a href="https://www.gatesnotes.com/" target="_blank" class="social-icon" rel="noopener noreferrer">
                    <i class="fas fa-blog"></i>
                </a>
                <a href="https://github.com/billgates" target="_blank" class="social-icon" rel="noopener noreferrer">
                    <i class="fab fa-github"></i>
                </a>
            </div>
        </div>
        
        <div class="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <a href="#about" class="text-white text-4xl hover:text-blue-200 transition-colors">
                <i class="fas fa-chevron-down"></i>
            </a>
        </div>
    </section>

    <!-- About Section -->
    <section id="about" class="section-padding bg-white">
        <div class="max-w-7xl mx-auto px-6">
            <div class="text-center mb-16">
                <h2 class="section-title">About Me</h2>
                <div class="section-divider"></div>
                <p class="text-gray-600 text-lg max-w-2xl mx-auto">
                    Learn more about my journey from founding Microsoft to leading global philanthropic efforts
                </p>
            </div>
            
            <div class="grid lg:grid-cols-2 gap-12 items-start mb-16">
                <div class="space-y-6 fade-in">
                    <div class="bg-gradient-to-r from-blue-50 to-blue-100 p-8 rounded-2xl border-l-4 border-secondary">
                        <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                            <i class="fas fa-user-circle text-secondary mr-3"></i>
                            My Story
                        </h3>
                        <p class="text-lg leading-relaxed text-gray-700 mb-4">
                            Born on October 28, 1955, in Seattle, Washington, I developed a passion for computer programming at an early age. 
                            This passion led me to co-found Microsoft in 1975 with Paul Allen, transforming the personal computing landscape.
                        </p>
                        <p class="text-lg leading-relaxed text-gray-700">
                            After stepping down from day-to-day operations at Microsoft, I devoted my energy to the Bill & Melinda Gates Foundation, 
                            focusing on global health initiatives, education reform, and climate change solutions.
                        </p>
                    </div>
                    
                    <div class="bg-gradient-to-r from-green-50 to-emerald-100 p-8 rounded-2xl border-l-4 border-green-500">
                        <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                            <i class="fas fa-globe text-green-600 mr-3"></i>
                            My Mission
                        </h3>
                        <p class="text-lg leading-relaxed text-gray-700">
                            Through strategic philanthropy and innovation, I work to ensure that advances in health and technology 
                            benefit people around the world, especially those in developing countries. My focus areas include eradicating 
                            diseases, improving education, and combating climate change.
                        </p>
                    </div>
                </div>
                
                <div class="grid grid-cols-2 gap-6 fade-in">
                    <div class="stat-card">
                        <div class="text-5xl font-bold text-secondary mb-3">
                            <i class="fas fa-calendar-alt"></i>
                        </div>
                        <div class="text-4xl font-bold text-primary mb-2">1975</div>
                        <div class="text-gray-600 font-medium">Microsoft Founded</div>
                    </div>
                    <div class="stat-card">
                        <div class="text-5xl font-bold text-green-500 mb-3">
                            <i class="fas fa-hand-holding-usd"></i>
                        </div>
                        <div class="text-4xl font-bold text-primary mb-2">$50B+</div>
                        <div class="text-gray-600 font-medium">Donated to Charity</div>
                    </div>
                    <div class="stat-card">
                        <div class="text-5xl font-bold text-purple-500 mb-3">
                            <i class="fas fa-globe-americas"></i>
                        </div>
                        <div class="text-4xl font-bold text-primary mb-2">178+</div>
                        <div class="text-gray-600 font-medium">Countries Impacted</div>
                    </div>
                    <div class="stat-card">
                        <div class="text-5xl font-bold text-orange-500 mb-3">
                            <i class="fas fa-book-open"></i>
                        </div>
                        <div class="text-4xl font-bold text-primary mb-2">5</div>
                        <div class="text-gray-600 font-medium">Published Books</div>
                    </div>
                </div>
            </div>
            
            <!-- Additional Info Cards -->
            <div class="grid md:grid-cols-3 gap-8 fade-in">
                <div class="bg-white p-6 rounded-xl shadow-lg border-2 border-blue-100 hover:border-secondary transition-all hover:shadow-xl">
                    <div class="text-4xl text-secondary mb-4">
                        <i class="fas fa-award"></i>
                    </div>
                    <h4 class="text-xl font-bold text-gray-800 mb-2">Recognition</h4>
                    <p class="text-gray-600">
                        Presidential Medal of Freedom, Knight Commander of the Order of the British Empire, and numerous honorary degrees
                    </p>
                </div>
                
                <div class="bg-white p-6 rounded-xl shadow-lg border-2 border-blue-100 hover:border-secondary transition-all hover:shadow-xl">
                    <div class="text-4xl text-secondary mb-4">
                        <i class="fas fa-lightbulb"></i>
                    </div>
                    <h4 class="text-xl font-bold text-gray-800 mb-2">Innovation</h4>
                    <p class="text-gray-600">
                        Led Microsoft's evolution from software startup to global technology giant, shaping the digital revolution
                    </p>
                </div>
                
                <div class="bg-white p-6 rounded-xl shadow-lg border-2 border-blue-100 hover:border-secondary transition-all hover:shadow-xl">
                    <div class="text-4xl text-secondary mb-4">
                        <i class="fas fa-users"></i>
                    </div>
                    <h4 class="text-xl font-bold text-gray-800 mb-2">Impact</h4>
                    <p class="text-gray-600">
                        Foundation work has saved millions of lives through vaccine programs, disease prevention, and healthcare access
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- Skills Section -->
    <section class="section-padding bg-gray-50">
        <div class="max-w-7xl mx-auto px-6">
            <div class="text-center mb-16">
                <h2 class="section-title">Areas of Expertise</h2>
                <div class="section-divider"></div>
            </div>
            
            <div class="grid md:grid-cols-3 gap-8">
                <div class="expertise-card fade-in">
                    <div class="text-5xl text-secondary mb-4">
                        <i class="fas fa-laptop-code"></i>
                    </div>
                    <h3 class="text-2xl font-bold mb-4 text-gray-800">Technology & Innovation</h3>
                    <ul class="space-y-2 text-gray-700">
                        <li><i class="fas fa-check text-green-500 mr-2"></i>Software Development</li>
                        <li><i class="fas fa-check text-green-500 mr-2"></i>Product Strategy</li>
                        <li><i class="fas fa-check text-green-500 mr-2"></i>Digital Transformation</li>
                        <li><i class="fas fa-check text-green-500 mr-2"></i>AI & Machine Learning</li>
                    </ul>
                </div>
                
                <div class="expertise-card fade-in" style="animation-delay: 0.2s">
                    <div class="text-5xl text-secondary mb-4">
                        <i class="fas fa-hand-holding-heart"></i>
                    </div>
                    <h3 class="text-2xl font-bold mb-4 text-gray-800">Global Health</h3>
                    <ul class="space-y-2 text-gray-700">
                        <li><i class="fas fa-check text-green-500 mr-2"></i>Vaccine Development</li>
                        <li><i class="fas fa-check text-green-500 mr-2"></i>Disease Eradication</li>
                        <li><i class="fas fa-check text-green-500 mr-2"></i>Healthcare Systems</li>
                        <li><i class="fas fa-check text-green-500 mr-2"></i>Pandemic Response</li>
                    </ul>
                </div>
                
                <div class="expertise-card fade-in" style="animation-delay: 0.4s">
                    <div class="text-5xl text-secondary mb-4">
                        <i class="fas fa-leaf"></i>
                    </div>
                    <h3 class="text-2xl font-bold mb-4 text-gray-800">Climate & Energy</h3>
                    <ul class="space-y-2 text-gray-700">
                        <li><i class="fas fa-check text-green-500 mr-2"></i>Clean Energy Innovation</li>
                        <li><i class="fas fa-check text-green-500 mr-2"></i>Carbon Reduction</li>
                        <li><i class="fas fa-check text-green-500 mr-2"></i>Sustainable Agriculture</li>
                        <li><i class="fas fa-check text-green-500 mr-2"></i>Climate Adaptation</li>
                    </ul>
                </div>
            </div>
        </div>
    </section>

    <!-- Experience Timeline Section -->
    <section id="experience" class="section-padding bg-white">
        <div class="max-w-7xl mx-auto px-6">
            <div class="text-center mb-16">
                <h2 class="section-title">Career Timeline</h2>
                <div class="section-divider"></div>
            </div>
            
            <div class="relative">
                <div class="timeline-line"></div>
                
                <div class="timeline-item fade-in">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                        <span class="timeline-year">1975</span>
                        <h3 class="text-2xl font-bold text-gray-800 mb-2">Co-founded Microsoft</h3>
                        <p class="text-gray-700">Started Microsoft with Paul Allen in Albuquerque, New Mexico. Our vision was "a computer on every desk and in every home."</p>
                    </div>
                </div>
                
                <div class="timeline-item fade-in">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                        <span class="timeline-year">1980</span>
                        <h3 class="text-2xl font-bold text-gray-800 mb-2">MS-DOS Partnership with IBM</h3>
                        <p class="text-gray-700">Secured a pivotal deal with IBM to provide the operating system for their personal computers, establishing Microsoft as a major player.</p>
                    </div>
                </div>
                
                <div class="timeline-item fade-in">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                        <span class="timeline-year">1985</span>
                        <h3 class="text-2xl font-bold text-gray-800 mb-2">Launched Windows 1.0</h3>
                        <p class="text-gray-700">Released the first version of Microsoft Windows, revolutionizing user interface with graphical capabilities.</p>
                    </div>
                </div>
                
                <div class="timeline-item fade-in">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                        <span class="timeline-year">1995</span>
                        <h3 class="text-2xl font-bold text-gray-800 mb-2">Windows 95 Launch</h3>
                        <p class="text-gray-700">Led the launch of Windows 95, which became one of the most successful operating systems in history.</p>
                    </div>
                </div>
                
                <div class="timeline-item fade-in">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                        <span class="timeline-year">2000</span>
                        <h3 class="text-2xl font-bold text-gray-800 mb-2">Bill & Melinda Gates Foundation</h3>
                        <p class="text-gray-700">Co-founded the foundation to enhance healthcare, reduce extreme poverty, and expand educational opportunities globally.</p>
                    </div>
                </div>
                
                <div class="timeline-item fade-in">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                        <span class="timeline-year">2008</span>
                        <h3 class="text-2xl font-bold text-gray-800 mb-2">Transition to Full-time Philanthropy</h3>
                        <p class="text-gray-700">Stepped down from day-to-day operations at Microsoft to focus entirely on philanthropic work.</p>
                    </div>
                </div>
                
                <div class="timeline-item fade-in">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                        <span class="timeline-year">2015</span>
                        <h3 class="text-2xl font-bold text-gray-800 mb-2">Breakthrough Energy Coalition</h3>
                        <p class="text-gray-700">Launched initiative to accelerate clean energy innovation and combat climate change.</p>
                    </div>
                </div>
                
                <div class="timeline-item fade-in">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                        <span class="timeline-year">2020-Present</span>
                        <h3 class="text-2xl font-bold text-gray-800 mb-2">COVID-19 Response & Climate Action</h3>
                        <p class="text-gray-700">Leading efforts in vaccine development, pandemic response, and advocating for sustainable solutions to climate challenges.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Initiatives Section -->
    <section id="initiatives" class="section-padding bg-gray-50">
        <div class="max-w-7xl mx-auto px-6">
            <div class="text-center mb-16">
                <h2 class="section-title">Key Initiatives</h2>
                <div class="section-divider"></div>
            </div>
            
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div class="initiative-card fade-in">
                    <div class="initiative-icon bg-blue-100">
                        <i class="fas fa-heartbeat text-secondary"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-3 text-gray-800">Global Health</h3>
                    <p class="text-gray-700 mb-4">Working to eradicate diseases like polio and malaria, and improving healthcare access in developing countries.</p>
                    <div class="text-sm text-secondary font-semibold">$10B+ Invested</div>
                </div>
                
                <div class="initiative-card fade-in" style="animation-delay: 0.1s">
                    <div class="initiative-icon bg-green-100">
                        <i class="fas fa-graduation-cap text-green-600"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-3 text-gray-800">Education Reform</h3>
                    <p class="text-gray-700 mb-4">Supporting innovative education models and providing resources for underserved communities worldwide.</p>
                    <div class="text-sm text-green-600 font-semibold">5M+ Students Impacted</div>
                </div>
                
                <div class="initiative-card fade-in" style="animation-delay: 0.2s">
                    <div class="initiative-icon bg-emerald-100">
                        <i class="fas fa-seedling text-emerald-600"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-3 text-gray-800">Climate Innovation</h3>
                    <p class="text-gray-700 mb-4">Investing in breakthrough energy technologies to achieve zero carbon emissions by 2050.</p>
                    <div class="text-sm text-emerald-600 font-semibold">$2B+ Climate Fund</div>
                </div>
                
                <div class="initiative-card fade-in" style="animation-delay: 0.3s">
                    <div class="initiative-icon bg-purple-100">
                        <i class="fas fa-syringe text-purple-600"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-3 text-gray-800">Vaccine Development</h3>
                    <p class="text-gray-700 mb-4">Accelerating vaccine research and distribution for preventable diseases in vulnerable populations.</p>
                    <div class="text-sm text-purple-600 font-semibold">750M+ Vaccines Delivered</div>
                </div>
                
                <div class="initiative-card fade-in" style="animation-delay: 0.4s">
                    <div class="initiative-icon bg-orange-100">
                        <i class="fas fa-tractor text-orange-600"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-3 text-gray-800">Agricultural Development</h3>
                    <p class="text-gray-700 mb-4">Supporting smallholder farmers with improved seeds, techniques, and market access.</p>
                    <div class="text-sm text-orange-600 font-semibold">100M+ Farmers Helped</div>
                </div>
                
                <div class="initiative-card fade-in" style="animation-delay: 0.5s">
                    <div class="initiative-icon bg-red-100">
                        <i class="fas fa-hands-helping text-red-600"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-3 text-gray-800">Poverty Alleviation</h3>
                    <p class="text-gray-700 mb-4">Creating pathways out of poverty through financial inclusion and economic opportunities.</p>
                    <div class="text-sm text-red-600 font-semibold">50+ Countries Engaged</div>
                </div>
            </div>
        </div>
    </section>

    <!-- Books Section -->
    <section id="books" class="section-padding bg-white">
        <div class="max-w-7xl mx-auto px-6">
            <div class="text-center mb-16">
                <h2 class="section-title">Published Works</h2>
                <div class="section-divider"></div>
            </div>
            
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div class="book-card fade-in">
                    <div class="book-cover bg-gradient-to-br from-green-500 to-green-700">
                        <div class="text-white text-center p-8">
                            <i class="fas fa-book text-6xl mb-4"></i>
                            <h4 class="text-2xl font-bold">How to Avoid a Climate Disaster</h4>
                        </div>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-bold mb-2 text-gray-800">How to Avoid a Climate Disaster</h3>
                        <p class="text-gray-600 text-sm mb-3">Published: 2021</p>
                        <p class="text-gray-700">A comprehensive plan for eliminating greenhouse gas emissions and preventing climate catastrophe.</p>
                    </div>
                </div>
                
                <div class="book-card fade-in" style="animation-delay: 0.2s">
                    <div class="book-cover bg-gradient-to-br from-blue-500 to-blue-700">
                        <div class="text-white text-center p-8">
                            <i class="fas fa-book text-6xl mb-4"></i>
                            <h4 class="text-2xl font-bold">How to Prevent the Next Pandemic</h4>
                        </div>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-bold mb-2 text-gray-800">How to Prevent the Next Pandemic</h3>
                        <p class="text-gray-600 text-sm mb-3">Published: 2022</p>
                        <p class="text-gray-700">Lessons from COVID-19 and strategies to prepare for future global health crises.</p>
                    </div>
                </div>
                
                <div class="book-card fade-in" style="animation-delay: 0.4s">
                    <div class="book-cover bg-gradient-to-br from-purple-500 to-purple-700">
                        <div class="text-white text-center p-8">
                            <i class="fas fa-book text-6xl mb-4"></i>
                            <h4 class="text-2xl font-bold">The Road Ahead</h4>
                        </div>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-bold mb-2 text-gray-800">The Road Ahead</h3>
                        <p class="text-gray-600 text-sm mb-3">Published: 1995</p>
                        <p class="text-gray-700">Visionary insights into the future of technology and the information highway.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="section-padding bg-gradient-to-br from-primary to-secondary text-white">
        <div class="max-w-4xl mx-auto px-6 text-center">
            <h2 class="text-4xl md:text-5xl font-bold mb-6">Let's Connect</h2>
            <div class="w-24 h-1 bg-white mx-auto mb-8"></div>
            
            <p class="text-xl mb-12 text-blue-100">
                Interested in collaboration, philanthropy, or innovation? I'd love to hear from you.
            </p>
            
            <div class="grid md:grid-cols-3 gap-8 mb-12">
                <div class="contact-card">
                    <div class="text-4xl mb-4">
                        <i class="fas fa-blog"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-2">Read My Blog</h3>
                    <a href="https://www.gatesnotes.com/" target="_blank" class="text-blue-200 hover:text-white transition-colors">
                        GatesNotes.com
                    </a>
                </div>
                
                <div class="contact-card">
                    <div class="text-4xl mb-4">
                        <i class="fas fa-envelope"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-2">Foundation</h3>
                    <a href="https://www.gatesfoundation.org/" target="_blank" class="text-blue-200 hover:text-white transition-colors">
                        Gates Foundation
                    </a>
                </div>
                
                <div class="contact-card">
                    <div class="text-4xl mb-4">
                        <i class="fab fa-twitter"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-2">Social Media</h3>
                    <a href="https://twitter.com/BillGates" target="_blank" class="text-blue-200 hover:text-white transition-colors">
                        @BillGates
                    </a>
                </div>
            </div>
            
            <div class="flex justify-center space-x-6">
                <a href="https://twitter.com/BillGates" target="_blank" class="social-icon-large">
                    <i class="fab fa-twitter"></i>
                </a>
                <a href="https://www.linkedin.com/in/williamhgates/" target="_blank" class="social-icon-large">
                    <i class="fab fa-linkedin"></i>
                </a>
                <a href="https://www.instagram.com/thisisbillgates/" target="_blank" class="social-icon-large">
                    <i class="fab fa-instagram"></i>
                </a>
                <a href="https://github.com/billgates" target="_blank" class="social-icon-large">
                    <i class="fab fa-github"></i>
                </a>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-900 text-gray-400 py-8">
        <div class="max-w-7xl mx-auto px-6 text-center">
            <p class="mb-2">© 2026 Bill Gates. All rights reserved.</p>
            <p class="text-sm">Built with passion for innovation and positive global impact.</p>
        </div>
    </footer>

    <script src="/static/app.js"></script>
</body>
</html>
  `)
})

export default app
