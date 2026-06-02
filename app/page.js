// app/page.js
"use client";

import { useState, useEffect, useRef } from "react";
import { 
  Zap, 
  ArrowRight, 
  Thermometer, 
  Cpu, 
  Leaf, 
  Compass, 
  Navigation, 
  Home, 
  Check, 
  Heart, 
  ShoppingBag, 
  Sun, 
  Moon 
} from "lucide-react";

export default function HomeLayout() {
  // 1. Theme State
  const [theme, setTheme] = useState("dark");
  
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  // 2. Scroll Trigger observer
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

    return () => revealObserver.disconnect();
  }, []);

  // 3. Live Simulator State
  const [targetLoc, setTargetLoc] = useState("Indiranagar");
  const [targetLabel, setTargetLabel] = useState("Indiranagar");
  const [simStatus, setSimStatus] = useState("SYSTEM IDLE - WAITING TO FLY");
  const [simStatusColor, setSimStatusColor] = useState("var(--text-muted)");
  const [isSimulating, setIsSimulating] = useState(false);

  const simDroneRef = useRef(null);
  const pathLineRef = useRef(null);
  const targetLabelRef = useRef(null);

  // Initialize drone position
  const initializeDronePosition = () => {
    if (pathLineRef.current && simDroneRef.current) {
      const pathLength = pathLineRef.current.getTotalLength();
      if (pathLength > 0) {
        const startPoint = pathLineRef.current.getPointAtLength(0);
        simDroneRef.current.style.left = `${startPoint.x - 24}px`;
        simDroneRef.current.style.top = `${startPoint.y - 45}px`;
      }
    }
  };

  useEffect(() => {
    // Slight delay to ensure SVG has rendered and path geometry is available
    const timer = setTimeout(initializeDronePosition, 100);
    window.addEventListener("resize", initializeDronePosition);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", initializeDronePosition);
    };
  }, []);

  const runSimulation = () => {
    if (isSimulating || !pathLineRef.current || !simDroneRef.current) return;

    const destinationName = targetLoc.trim() || "Your Sill";
    setTargetLabel(destinationName);

    setSimStatus("CALCULATING ROUTE AND WIND SHEAR...");
    setSimStatusColor("var(--primary-dosa)");
    setIsSimulating(true);

    const pathLength = pathLineRef.current.getTotalLength();
    const flightDuration = 3500; // ms
    const startTime = performance.now();

    const animateDrone = (time) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / flightDuration, 1);

      const currentPoint = pathLineRef.current.getPointAtLength(progress * pathLength);

      simDroneRef.current.style.left = `${currentPoint.x - 24}px`;
      simDroneRef.current.style.top = `${currentPoint.y - 45}px`;

      if (progress < 1) {
        setSimStatus(`IN FLIGHT - PROP THRUST 94% (${Math.round(progress * 100)}%)`);
        setSimStatusColor("var(--secondary-drone)");
        requestAnimationFrame(animateDrone);
      } else {
        setSimStatus(`PAYLOAD DROPPED! HOT DOSA AT ${destinationName.toUpperCase()}`);
        setSimStatusColor("#2ecc71");
        setIsSimulating(false);

        if (targetLabelRef.current) {
          targetLabelRef.current.style.transform = "scale(1.2)";
          targetLabelRef.current.style.color = "var(--primary-dosa)";
          setTimeout(() => {
            if (targetLabelRef.current) {
              targetLabelRef.current.style.transform = "scale(1)";
              targetLabelRef.current.style.color = "";
            }
          }, 500);
        }
      }
    };

    requestAnimationFrame(animateDrone);
  };

  return (
    <>
      {/* Header Navigation */}
      <header>
        <div className="container nav-wrapper">
          <a href="#" className="logo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
            AirDosa
          </a>
          <nav class="nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#pricing">Pricing</a>
          </nav>
          <div className="nav-actions">
            <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle Theme">
              <Sun className="sun-icon" width="20" height="20" />
              <Moon className="moon-icon" width="20" height="20" />
            </button>
            <a href="#pricing" className="btn btn-secondary" style={{ padding: "0.5rem 1.25rem", fontSize: "0.9rem" }}>
              Launch Order
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <Zap style={{ width: "14px", height: "14px" }} /> AI-Powered Aerial Logistics
            </div>
            <h1 className="hero-title">
              Your Crispy Dosa,<br />Delivered from the <span>Clouds.</span>
            </h1>
            <p className="hero-tagline">
              Experience India's first autonomous aerial food delivery fleet. Perfect golden dosas, griddle-hot and crispy, dropped directly to your window sill or balcony in under 5 minutes.
            </p>
            <div className="hero-buttons">
              <a href="#estimator" className="btn btn-primary">
                Launch Flight Tracker <ArrowRight style={{ width: "18px", height: "18px" }} />
              </a>
              <a href="#features" className="btn btn-secondary">Explore Tech</a>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="drone-glow-glow"></div>
            <div className="drone-svg-container">
              {/* Custom Inline SVG Drone Illustration */}
              <svg width="100%" height="100%" viewBox="0 0 480 360" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                  <linearGradient id="dosa-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="hsl(38, 92%, 42%)" />
                    <stop offset="35%" stopColor="hsl(42, 95%, 58%)" />
                    <stop offset="65%" stopColor="hsl(38, 92%, 52%)" />
                    <stop offset="100%" stopColor="hsl(32, 95%, 45%)" />
                  </linearGradient>
                </defs>

                {/* Drone Arm Connections */}
                <path d="M 125 145 L 240 180" stroke="var(--secondary-drone)" strokeWidth="8" strokeLinecap="round" />
                <path d="M 355 145 L 240 180" stroke="var(--secondary-drone)" strokeWidth="8" strokeLinecap="round" />
                <path d="M 185 105 L 240 180" stroke="var(--secondary-drone)" strokeWidth="6" strokeLinecap="round" />
                <path d="M 295 105 L 240 180" stroke="var(--secondary-drone)" strokeWidth="6" strokeLinecap="round" />

                {/* Rotor Bases (Motors) */}
                <circle cx="105" cy="125" r="14" fill="hsl(224, 71%, 10%)" stroke="var(--secondary-drone)" strokeWidth="4" />
                <circle cx="375" cy="125" r="14" fill="hsl(224, 71%, 10%)" stroke="var(--secondary-drone)" strokeWidth="4" />
                <circle cx="185" cy="85" r="10" fill="hsl(224, 71%, 10%)" stroke="var(--secondary-drone)" strokeWidth="3" />
                <circle cx="295" cy="85" r="10" fill="hsl(224, 71%, 10%)" stroke="var(--secondary-drone)" strokeWidth="3" />

                {/* Spinning Propellers */}
                <g className="propeller-cw prop-1">
                  <line x1="75" y1="125" x2="135" y2="125" stroke="var(--text-primary)" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
                  <ellipse cx="105" cy="125" rx="30" ry="4" fill="var(--text-muted)" opacity="0.15" />
                </g>
                <g className="propeller-cw prop-2">
                  <line x1="345" y1="125" x2="405" y2="125" stroke="var(--text-primary)" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
                  <ellipse cx="375" cy="125" rx="30" ry="4" fill="var(--text-muted)" opacity="0.15" />
                </g>
                <g className="propeller-ccw prop-3">
                  <line x1="165" y1="85" x2="205" y2="85" stroke="var(--text-primary)" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
                  <ellipse cx="185" cy="85" rx="20" ry="3" fill="var(--text-muted)" opacity="0.15" />
                </g>
                <g className="propeller-ccw prop-4">
                  <line x1="275" y1="85" x2="315" y2="85" stroke="var(--text-primary)" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
                  <ellipse cx="295" cy="85" rx="20" ry="3" fill="var(--text-muted)" opacity="0.15" />
                </g>

                {/* Main Core Chassis */}
                <rect x="200" y="150" width="80" height="60" rx="30" fill="hsl(224, 71%, 12%)" stroke="var(--secondary-drone)" strokeWidth="4" filter="url(#neon-glow)" />
                {/* AI Sensor Eye */}
                <circle className="pulse-light" cx="240" cy="180" r="10" fill="var(--secondary-drone)" />
                <circle cx="240" cy="180" r="4" fill="white" />

                {/* Thermal Delivery Box Suspenders */}
                <line x1="220" y1="210" x2="220" y2="245" stroke="var(--text-muted)" strokeWidth="3" />
                <line x1="260" y1="210" x2="260" y2="245" stroke="var(--text-muted)" strokeWidth="3" />

                {/* Heat/Steam Waves */}
                <path className="steam-line steam-1" d="M 215 235 Q 210 220 220 210 T 215 190" stroke="var(--primary-dosa)" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5" />
                <path className="steam-line steam-2" d="M 240 235 Q 235 220 245 210 T 240 190" stroke="var(--primary-dosa)" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5" />
                <path className="steam-line steam-3" d="M 265 235 Q 260 220 270 210 T 265 190" stroke="var(--primary-dosa)" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5" />

                {/* Thermal Container (Glassmorphic Window) */}
                <rect x="190" y="245" width="100" height="65" rx="12" fill="rgba(249, 115, 22, 0.12)" stroke="var(--primary-dosa)" strokeWidth="3" filter="url(#neon-glow)" />
                
                {/* Crispy Rolled Dosa Inside Container */}
                <rect x="200" y="260" width="80" height="24" rx="12" fill="url(#dosa-gradient)" stroke="hsl(32, 95%, 35%)" strokeWidth="1.5" />
                <ellipse cx="200" cy="272" rx="4" ry="12" fill="hsl(32, 95%, 30%)" />
                <ellipse cx="200" cy="272" rx="2" ry="7" fill="hsl(24, 95%, 15%)" />
                <ellipse cx="280" cy="272" rx="4" ry="12" fill="hsl(38, 92%, 48%)" />
                <ellipse cx="218" cy="268" rx="6" ry="2" fill="hsl(24, 95%, 22%)" opacity="0.6" />
                <ellipse cx="245" cy="274" rx="10" ry="3" fill="hsl(24, 95%, 22%)" opacity="0.6" />
                <ellipse cx="262" cy="265" rx="7" ry="2.5" fill="hsl(24, 95%, 22%)" opacity="0.6" />

                {/* Crisp Indicator */}
                <rect x="210" y="295" width="60" height="4" rx="2" fill="var(--primary-dosa)" />
                {/* Neon logo inside box */}
                <circle cx="240" cy="272" r="10" fill="var(--primary-dosa)" opacity="0.15" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="reveal">
        <div className="container">
          <div className="section-header">
            <h2>Engineered for Ultimate Crispiness</h2>
            <p>We solved the age-old problem of soggy delivery. Our thermal payload technology and wind-vector AI guarantee griddle-fresh texture every single time.</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card reveal reveal-delay-1">
              <div className="feature-icon">
                <Thermometer />
              </div>
              <h3>Crisp-Lock™ Chambers</h3>
              <p>Each drone payload capsule runs active humidity extractors and carbon-fiber heating grids locked at exactly 72°C. Your dosa lands exactly as if it just rolled off the cast-iron griddle.</p>
            </div>

            <div className="feature-card reveal reveal-delay-2">
              <div className="feature-icon">
                <Cpu />
              </div>
              <h3>DosaNav™ AI Autopilot</h3>
              <p>Our autonomous guidance system computes low-altitude micro-corridors, dynamically steering clear of buildings, power lines, birds, and wind shear. The shortest distance, optimized in real time.</p>
            </div>

            <div className="feature-card reveal reveal-delay-3">
              <div className="feature-icon">
                <Leaf />
              </div>
              <h3>Zero Emission Deliveries</h3>
              <p>Custom silent quadcopters run entirely on clean solar electricity generated at local drone hubs. Enjoy your traditional breakfast with absolute zero environmental footprint.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="how-it-works reveal">
        <div className="container">
          <div className="section-header">
            <h2>Griddle to Sill in Four Steps</h2>
            <p>Our autonomous workflow links local chef kitchens directly to your elevated drop-points.</p>
          </div>
          
          <div className="steps-container">
            <div className="steps-connector-line"></div>
            
            <div className="step-item reveal reveal-delay-1">
              <div className="step-number">1</div>
              <h3 className="step-title">Select & Order</h3>
              <p class="step-desc">Pick your custom batter, ghee ratios, and fillings on our quick web app.</p>
            </div>

            <div className="step-item reveal reveal-delay-2">
              <div className="step-number">2</div>
              <h3 className="step-title">AI Griddle Prep</h3>
              <p class="step-desc">Your order is cooked fresh by local master chefs and instantly hot-packed.</p>
            </div>

            <div className="step-item reveal reveal-delay-3">
              <div className="step-number">3</div>
              <h3 className="step-title">Launch Lift-off</h3>
              <p class="step-desc">Drones launch instantly, taking off along dynamically assigned air corridors.</p>
            </div>

            <div className="step-item reveal reveal-delay-4">
              <div className="step-number">4</div>
              <h3 className="step-title">Precision Drop</h3>
              <p class="step-desc">Sonar-guided sensors lower the payload to your window sill, porch, or balcony.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Route Simulator Section */}
      <section id="estimator" className="simulator-section reveal">
        <div className="container">
          <div className="simulator-wrapper">
            <div className="simulator-info">
              <div className="hero-badge" style={{ background: "rgba(0, 242, 254, 0.1)", color: "var(--secondary-drone)", borderColor: "rgba(0, 242, 254, 0.2)" }}>
                <Compass style={{ width: "14px", height: "14px" }} /> LIVE SIMULATION
              </div>
              <h3>Estimate Your Flight Route</h3>
              <p>Enter your location or neighborhood to test our routing engine. Watch a virtual AirDosa drone calculate and fly the optimal wind-drift path to your location.</p>
              <div className="input-group">
                <input 
                  type="text" 
                  id="target-loc" 
                  placeholder="Enter neighborhood (e.g. Indiranagar, Koramangala)..." 
                  value={targetLoc}
                  onChange={(e) => setTargetLoc(e.target.value)}
                />
                <button className="btn btn-primary" onClick={runSimulation} disabled={isSimulating} style={{ opacity: isSimulating ? 0.5 : 1 }}>
                  Fly Drone
                </button>
              </div>
            </div>
            <div className="simulator-display">
              <div className="grid-overlay"></div>
              <svg className="flight-path-svg">
                <path ref={pathLineRef} id="path-line" className="flight-path" d="M 50 250 Q 180 100 240 180 T 400 80" />
              </svg>
              
              {/* Simulated Drone */}
              <div ref={simDroneRef} className="sim-drone" id="sim-drone">
                <div className="sim-drone-icon">
                  <Navigation style={{ transform: "rotate(45deg)", width: "1.25rem", height: "1.25rem" }} />
                </div>
                <span style={{ fontSize: "0.7rem", marginTop: "4px", fontWeight: 700, color: "var(--secondary-drone)", whiteSpace: "nowrap" }}>
                  Drone-A34
                </span>
              </div>

              {/* Target Destination */}
              <div className="sim-home">
                <div className="sim-home-icon">
                  <Home style={{ width: "1.5rem", height: "1.5rem" }} />
                </div>
                <span ref={targetLabelRef} style={{ fontSize: "0.75rem", fontWeight: 700, transition: "all 0.5s ease" }}>
                  {targetLabel}
                </span>
              </div>
              <div className="sim-status-box" style={{ color: simStatusColor }}>
                {simStatus}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing reveal">
        <div className="container">
          <div className="section-header">
            <h2>Flexible Pricing for All Cravings</h2>
            <p>Choose the model that fits your lifestyle. Pay per craving or subscribe for unlimited crispy delivery.</p>
          </div>
          
          <div className="pricing-grid">
            <div className="pricing-card reveal reveal-delay-1">
              <h3 className="tier-name">Casual Flyer</h3>
              <p className="tier-desc">Perfect for weekend family breakfasts and occasional street food cravings.</p>
              <div className="tier-price">₹99 <span>/ flight</span></div>
              <ul className="pricing-features">
                <li><Check style={{ width: "18px", height: "18px" }} /> Standard 8-minute air delivery</li>
                <li><Check style={{ width: "18px", height: "18px" }} /> Classic Masala & Plain Dosa access</li>
                <li><Check style={{ width: "18px", height: "18px" }} /> In-app live drone map tracking</li>
                <li><Check style={{ width: "18px", height: "18px" }} /> Delivery to porch or open terrace</li>
              </ul>
              <a href="#estimator" className="btn btn-secondary">Launch Order</a>
            </div>

            <div className="pricing-card premium-tier reveal reveal-delay-2">
              <h3 className="tier-name">Ghee-Pass Pro</h3>
              <p className="tier-desc">For the dedicated dosa enthusiast. Hot breakfast on auto-pilot.</p>
              <div className="tier-price">₹499 <span>/ month</span></div>
              <ul class="pricing-features">
                <li><Check style={{ width: "18px", height: "18px" }} /> <strong>Unlimited</strong> free deliveries</li>
                <li><Check style={{ width: "18px", height: "18px" }} /> Priority express flight pathways (Sub-5 mins)</li>
                <li><Check style={{ width: "18px", height: "18px" }} /> Access to premium ghee roast & special cheese menus</li>
                <li><Check style={{ width: "18px", height: "18px" }} /> Sonar-guided window-sill delivery drop</li>
                <li><Check style={{ width: "18px", height: "18px" }} /> Exclusive priority customer support</li>
              </ul>
              <a href="#estimator" className="btn btn-primary">Subscribe Now</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container footer-grid">
          <div className="footer-logo-area">
            <a href="#" className="logo">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                <line x1="12" y1="22.08" x2="12" y2="12" />
              </svg>
              AirDosa
            </a>
            <p>Autonomous drone delivery bringing you Bangalore's finest, crispiest South Indian breakfast directly to your sill.</p>
          </div>
          <div className="footer-links-area">
            <h4>Startup</h4>
            <ul>
              <li><a href="#features">Technology</a></li>
              <li><a href="#how-it-works">Operations</a></li>
              <li><a href="#pricing">Pricing</a></li>
            </ul>
          </div>
          <div className="footer-links-area">
            <h4>Legal & Info</h4>
            <ul>
              <li><a href="#">DGCA Rules</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Flight</a></li>
            </ul>
          </div>
        </div>
        <div class="container footer-bottom">
          <p>&copy; 2026 AirDosa Technologies Pvt Ltd. All rights reserved.</p>
          <p style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
            Crafted with <Heart style={{ width: "14px", height: "14px", fill: "#ff4757", stroke: "#ff4757" }} /> for Crispy Food & Tech.
          </p>
        </div>
      </footer>

      {/* Floating Action Button */}
      <a href="#pricing" className="fab-order-btn" aria-label="Order Now">
        <ShoppingBag style={{ width: "1.2rem", height: "1.2rem" }} /> Order Now
      </a>
    </>
  );
}
