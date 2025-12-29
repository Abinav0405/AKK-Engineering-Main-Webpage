import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Logo from './components/Logo';
import MaterialTrackerSymbol from './components/MaterialTrackerSymbol';
import TimesheetManagerSymbol from './components/TimesheetManagerSymbol';

const App = () => {
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handlePrefersColorScheme = (e) => {
      document.documentElement.style.setProperty('--prefers-dark', e.matches ? '1' : '0');
    };

    document.addEventListener('mousemove', handleMouseMove);

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', handlePrefersColorScheme);
    handlePrefersColorScheme(mediaQuery);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      mediaQuery.removeEventListener('change', handlePrefersColorScheme);
    };
  }, []);

  const handleRedirect = (url) => {
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen">
      {/* Mouse Following Glow */}
      <motion.div
        className="fixed inset-0 pointer-events-none z-50"
        animate={{
          background: `radial-gradient(200px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255, 107, 53, 0.15), transparent 40%)`
        }}
        transition={{ type: 'tween', duration: 0.1 }}
      />

      {/* Hero Section */}
      <motion.section
        className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden pt-20 pb-32"
        style={{ y: backgroundY }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-akk-bg-primary via-akk-bg-secondary to-akk-bg-accent" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-akk-orange/15 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-akk-orange-light/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-akk-orange/10 via-akk-yellow/10 to-akk-orange-light/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        </div>

        {/* Diagonal Tool Patterns */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Hammer Pattern */}
          <div className="absolute top-20 left-20 transform -rotate-12 opacity-20">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor" className="text-akk-orange">
              <path d="M2 19.63c0 .5.4.87.87.87h7.26c.47 0 .87-.37.87-.87V9c0-.5-.4-.87-.87-.87H2.87C2.4 8.13 2 8.5 2 9v10.63z"/>
              <path d="M12.87 2c-.47 0-.87.37-.87.87v5.26c0 .5.4.87.87.87h7.26c.47 0 .87-.37.87-.87V2.87C21 2.4 20.6 2 20.13 2h-7.26z"/>
              <path d="M2.87 2C2.4 2 2 2.4 2 2.87v5.26c0 .5.4.87.87.87h7.26c.47 0 .87-.37.87-.87V2.87C11 2.4 10.6 2 10.13 2H2.87z"/>
              <path d="M12.87 10.13c-.47 0-.87.37-.87.87v7.26c0 .5.4.87.87.87h7.26c.47 0 .87-.37.87-.87v-7.26c0-.5-.4-.87-.87-.87h-7.26z"/>
            </svg>
          </div>

          {/* Screwdriver Pattern */}
          <div className="absolute top-40 right-32 transform rotate-15 opacity-15">
            <svg width="50" height="50" viewBox="0 0 24 24" fill="currentColor" className="text-akk-amber">
              <path d="M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-1 10h-2v2h-2v-2h-2v-2h2v-2h2v2h2v2z"/>
            </svg>
          </div>

          {/* Wrench Pattern */}
          <div className="absolute bottom-32 left-40 transform -rotate-25 opacity-25">
            <svg width="55" height="55" viewBox="0 0 24 24" fill="currentColor" className="text-akk-yellow">
              <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/>
            </svg>
          </div>

          {/* Hammer Pattern 2 */}
          <div className="absolute bottom-20 right-20 transform rotate-45 opacity-20">
            <svg width="45" height="45" viewBox="0 0 24 24" fill="currentColor" className="text-akk-orange">
              <path d="M2 19.63c0 .5.4.87.87.87h7.26c.47 0 .87-.37.87-.87V9c0-.5-.4-.87-.87-.87H2.87C2.4 8.13 2 8.5 2 9v10.63z"/>
              <path d="M12.87 2c-.47 0-.87.37-.87.87v5.26c0 .5.4.87.87.87h7.26c.47 0 .87-.37.87-.87V2.87C21 2.4 20.6 2 20.13 2h-7.26z"/>
            </svg>
          </div>

          {/* Screwdriver Pattern 2 */}
          <div className="absolute top-60 left-1/3 transform -rotate-30 opacity-18">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" className="text-akk-amber">
              <path d="M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2z"/>
            </svg>
          </div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 text-center px-4 mb-16">
          <Logo />
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-akk-text-primary mb-6 tracking-wide"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: 'easeInOut' }}
          >
            Welcome to AKK Engineering Pte. Ltd.
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-akk-text-secondary mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease: 'easeInOut' }}
          >
            Scroll for more information
          </motion.p>
        </div>

        {/* Two Feature Boxes */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Material Tracker Box */}
            <motion.div
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2, ease: 'easeInOut' }}
              onClick={() => handleRedirect('https://material-tracker.akk.sg')}
            >
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-akk-orange/30 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="flex items-center justify-center mb-4">
                  <motion.svg
                    width="64"
                    height="64"
                    viewBox="0 0 200 200"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="drop-shadow-lg"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    {/* Outer glow ring */}
                    <motion.circle
                      cx="100"
                      cy="100"
                      r="85"
                      stroke="url(#glowGradient)"
                      strokeWidth="2"
                      fill="none"
                      opacity="0.3"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1, delay: 0.1 }}
                    />

                    {/* Main hexagon */}
                    <motion.polygon
                      points="100,45 138,68 138,132 100,155 62,132 62,68"
                      stroke="url(#hexGradient)"
                      strokeWidth="4"
                      fill="url(#hexFill)"
                      initial={{ pathLength: 0, scale: 0.8 }}
                      animate={{ pathLength: 1, scale: 1 }}
                      transition={{ duration: 1.5, ease: 'easeInOut' }}
                    />

                    {/* Inner hexagon accent */}
                    <motion.polygon
                      points="100,70 115,79 115,121 100,130 85,121 85,79"
                      stroke="url(#innerHexGradient)"
                      strokeWidth="2"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />

                    {/* Flow arrows */}
                    <motion.path
                      d="M80,60 L100,35 L120,60"
                      stroke="url(#arrowGradient)"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, delay: 0.7 }}
                    />
                    <motion.path
                      d="M130,90 L155,70 L175,90"
                      stroke="url(#arrowGradient)"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, delay: 0.9 }}
                    />

                    {/* Material blocks with glow */}
                    <motion.g>
                      <motion.rect
                        x="88"
                        y="105"
                        width="10"
                        height="10"
                        fill="url(#blockGradient)"
                        stroke="url(#blockGlow)"
                        strokeWidth="1"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 0.5, delay: 1.1 }}
                      />
                      <motion.rect
                        x="102"
                        y="105"
                        width="10"
                        height="10"
                        fill="url(#blockGradient)"
                        stroke="url(#blockGlow)"
                        strokeWidth="1"
                        initial={{ scale: 0, rotate: 180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 0.5, delay: 1.3 }}
                      />
                      <motion.rect
                        x="95"
                        y="118"
                        width="10"
                        height="10"
                        fill="url(#blockGradient)"
                        stroke="url(#blockGlow)"
                        strokeWidth="1"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.5 }}
                      />
                    </motion.g>

                    {/* Data flow particles */}
                    <motion.circle
                      cx="75"
                      cy="85"
                      r="2"
                      fill="url(#particleGradient)"
                      animate={{
                        cx: [75, 95, 115, 135, 75],
                        cy: [85, 105, 105, 85, 85]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'easeInOut'
                      }}
                    />

                    <defs>
                      <linearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FF6B35" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#F7931E" stopOpacity="0.2" />
                      </linearGradient>
                      <linearGradient id="hexGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FF6B35" />
                        <stop offset="50%" stopColor="#FF8C42" />
                        <stop offset="100%" stopColor="#F7931E" />
                      </linearGradient>
                      <linearGradient id="hexFill" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FF6B35" stopOpacity="0.1" />
                        <stop offset="100%" stopColor="#F7931E" stopOpacity="0.05" />
                      </linearGradient>
                      <linearGradient id="innerHexGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FBBF24" />
                        <stop offset="100%" stopColor="#FF6B35" />
                      </linearGradient>
                      <linearGradient id="arrowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FF4500" />
                        <stop offset="50%" stopColor="#FF6B35" />
                        <stop offset="100%" stopColor="#F7931E" />
                      </linearGradient>
                      <linearGradient id="blockGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#F7931E" />
                        <stop offset="50%" stopColor="#FBBF24" />
                        <stop offset="100%" stopColor="#FF8C42" />
                      </linearGradient>
                      <linearGradient id="blockGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#FF6B35" stopOpacity="0.6" />
                      </linearGradient>
                      <linearGradient id="particleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FBBF24" />
                        <stop offset="100%" stopColor="#FF6B35" />
                      </linearGradient>
                    </defs>
                  </motion.svg>
                </div>
                <h3 className="text-xl font-heading font-bold text-akk-text-primary mb-2 text-center">
                  Material Tracker
                </h3>
                <p className="text-akk-text-secondary text-center text-sm">
                  Track and manage materials in real-time across projects
                </p>
              </div>
            </motion.div>

            {/* Timesheet Manager Box */}
            <motion.div
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.4, ease: 'easeInOut' }}
              onClick={() => handleRedirect('https://timesheet-manager.akk.sg')}
            >
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-akk-orange/30 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="flex items-center justify-center mb-4">
                  <motion.svg
                    width="72"
                    height="72"
                    viewBox="0 0 200 200"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="drop-shadow-lg"
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    {/* Outer glow ring */}
                    <motion.circle
                      cx="100"
                      cy="100"
                      r="85"
                      stroke="url(#clockGlowGradient)"
                      strokeWidth="2"
                      fill="none"
                      opacity="0.3"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1, delay: 0.1 }}
                    />

                    {/* Main clock face */}
                    <motion.circle
                      cx="100"
                      cy="100"
                      r="65"
                      stroke="url(#clockRingGradient)"
                      strokeWidth="4"
                      fill="url(#clockFaceFill)"
                      initial={{ pathLength: 0, scale: 0.8 }}
                      animate={{ pathLength: 1, scale: 1 }}
                      transition={{ duration: 2, ease: 'easeInOut' }}
                    />

                    {/* Hour markers */}
                    {[...Array(12)].map((_, i) => (
                      <motion.line
                        key={i}
                        x1="100"
                        y1="40"
                        x2="100"
                        y2={i % 3 === 0 ? "50" : "45"}
                        stroke="url(#markerGradient)"
                        strokeWidth={i % 3 === 0 ? "3" : "2"}
                        strokeLinecap="round"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.3, delay: 0.05 * i }}
                        transform={`rotate(${i * 30} 100 100)`}
                      />
                    ))}

                    {/* Progress arc with glow */}
                    <motion.path
                      d="M100,45 A50,50 0 0,1 150,95"
                      stroke="url(#progressGradient)"
                      strokeWidth="8"
                      fill="none"
                      strokeLinecap="round"
                      filter="url(#progressGlow)"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 2, delay: 0.8, ease: 'easeInOut' }}
                    />

                    {/* Workforce nodes with connections */}
                    <motion.g>
                      <motion.circle
                        cx="130"
                        cy="75"
                        r="5"
                        fill="url(#nodeGradient)"
                        stroke="url(#nodeGlow)"
                        strokeWidth="1"
                        initial={{ scale: 0, x: -20 }}
                        animate={{ scale: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 1.5 }}
                      />
                      <motion.circle
                        cx="150"
                        cy="95"
                        r="5"
                        fill="url(#nodeGradient)"
                        stroke="url(#nodeGlow)"
                        strokeWidth="1"
                        initial={{ scale: 0, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 1.7 }}
                      />
                      <motion.circle
                        cx="130"
                        cy="120"
                        r="5"
                        fill="url(#nodeGradient)"
                        stroke="url(#nodeGlow)"
                        strokeWidth="1"
                        initial={{ scale: 0, x: -20 }}
                        animate={{ scale: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 1.9 }}
                      />

                      {/* Connection lines */}
                      <motion.path
                        d="M130,80 L150,90 L130,110"
                        stroke="url(#connectionGradient)"
                        strokeWidth="2"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1, delay: 2.2 }}
                      />
                    </motion.g>

                    {/* Animated clock hands */}
                    <motion.g
                      animate={{ rotate: 360 }}
                      transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                    >
                      <line
                        x1="100"
                        y1="100"
                        x2="100"
                        y2="70"
                        stroke="url(#handGradient)"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </motion.g>

                    {/* Center hub */}
                    <motion.circle
                      cx="100"
                      cy="100"
                      r="4"
                      fill="url(#centerGradient)"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, delay: 2.5 }}
                    />

                    <defs>
                      <linearGradient id="clockGlowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FF6B35" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#F7931E" stopOpacity="0.1" />
                      </linearGradient>
                      <linearGradient id="clockRingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FF6B35" />
                        <stop offset="50%" stopColor="#FF8C42" />
                        <stop offset="100%" stopColor="#F7931E" />
                      </linearGradient>
                      <linearGradient id="clockFaceFill" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FF6B35" stopOpacity="0.08" />
                        <stop offset="100%" stopColor="#F7931E" stopOpacity="0.03" />
                      </linearGradient>
                      <linearGradient id="markerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FF4500" />
                        <stop offset="100%" stopColor="#FF6B35" />
                      </linearGradient>
                      <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#F7931E" />
                        <stop offset="50%" stopColor="#FBBF24" />
                        <stop offset="100%" stopColor="#FF8C42" />
                      </linearGradient>
                      <filter id="progressGlow">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                        <feMerge>
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                      <linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FBBF24" />
                        <stop offset="50%" stopColor="#FF6B35" />
                        <stop offset="100%" stopColor="#FF8C42" />
                      </linearGradient>
                      <linearGradient id="nodeGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#FF6B35" stopOpacity="0.6" />
                      </linearGradient>
                      <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FF6B35" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#F7931E" stopOpacity="0.4" />
                      </linearGradient>
                      <linearGradient id="handGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FF4500" />
                        <stop offset="100%" stopColor="#FF6B35" />
                      </linearGradient>
                      <linearGradient id="centerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FBBF24" />
                        <stop offset="100%" stopColor="#FF6B35" />
                      </linearGradient>
                    </defs>
                  </motion.svg>
                </div>
                <h3 className="text-xl font-heading font-bold text-akk-text-primary mb-2 text-center">
                  Timesheet Manager
                </h3>
                <p className="text-akk-text-secondary text-center text-sm">
                  Smart workforce management and payroll system
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="relative z-10 mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
        >
          <div className="w-6 h-10 border-2 border-akk-orange rounded-full flex justify-center mx-auto">
            <motion.div
              className="w-1 h-3 bg-akk-orange rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      </motion.section>

      {/* Section Divider */}
      <motion.div
        className="w-full h-px bg-gradient-to-r from-transparent via-akk-amber/30 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1, ease: 'easeInOut' }}
        viewport={{ once: true }}
      />

      {/* Material Tracker Section */}
      <section className="min-h-screen flex items-center py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Symbol */}
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeInOut' }}
              viewport={{ once: true }}
            >
              <div className="w-64 h-64 md:w-80 md:h-80">
                <MaterialTrackerSymbol />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              className="text-center lg:text-left"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeInOut' }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-akk-text-primary mb-6">
                Material Tracker System
              </h2>
              <p className="text-lg text-akk-text-secondary mb-8 leading-relaxed">
                A centralized platform to track, manage, and monitor materials in real time across projects.
              </p>
              <motion.button
                className="group relative px-8 py-4 bg-transparent border-2 border-akk-orange text-akk-text-primary font-semibold rounded-lg overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleRedirect('https://material-tracker.akk.sg')}
              >
                <span className="relative z-10">Visit Material Tracker here →</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-akk-orange via-akk-yellow to-akk-white opacity-0 group-hover:opacity-20"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '0%' }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section Divider 2 */}
      <motion.div
        className="w-full h-px bg-gradient-to-r from-transparent via-akk-amber/30 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1, ease: 'easeInOut' }}
        viewport={{ once: true }}
      />

      {/* Timesheet Manager Section */}
      <section className="min-h-screen flex items-center py-32 bg-gradient-to-b from-akk-bg-secondary to-akk-bg-accent">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              className="text-center lg:text-left"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeInOut' }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-akk-text-primary mb-6">
                Timesheet Manager
              </h2>
              <p className="text-lg text-akk-text-secondary mb-8 leading-relaxed">
                A smart workforce system for managing attendance, overtime, payroll calculations, and reporting.
              </p>
              <motion.button
                className="group relative px-8 py-4 bg-transparent border-2 border-akk-orange text-akk-text-primary font-semibold rounded-lg overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleRedirect('https://timesheet-manager.akk.sg')}
              >
                <span className="relative z-10">Visit Timesheet Manager here →</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-akk-orange via-akk-yellow to-akk-white opacity-0 group-hover:opacity-20"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '0%' }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </motion.div>

            {/* Symbol */}
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeInOut' }}
              viewport={{ once: true }}
            >
              <div className="w-64 h-64 md:w-80 md:h-80">
                <TimesheetManagerSymbol />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-akk-bg-secondary border-t border-akk-orange/20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            viewport={{ once: true }}
          >
            <div className="w-24 h-1 bg-gradient-to-r from-akk-orange via-akk-yellow to-akk-white mx-auto mb-6 rounded-full" />
            <p className="text-akk-text-secondary">
              © AKK Engineering Pte. Ltd.
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
};

export default App;
