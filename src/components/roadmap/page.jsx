// import { Suspense, useEffect, useRef, useState } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";
// import {
//     Float,
//     MeshDistortMaterial,
//     Sphere,
//     OrbitControls,
//     Stars,
//     Text,
//     PerspectiveCamera,
//     Environment,
//     Bloom,
//     EffectComposer
// } from "@react-three/drei";
// import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from "framer-motion";

// // Utility function for classnames
// const cn = (...classes) => classes.filter(Boolean).join(" ");

// // --- 3D Components ---

// function CyberCore() {
//     const meshRef = useRef();

//     useFrame((state) => {
//         const time = state.clock.getElapsedTime();
//         if (meshRef.current) {
//             meshRef.current.rotation.x = Math.cos(time / 4) * 0.2;
//             meshRef.current.rotation.y = Math.sin(time / 2) * 0.2;
//         }
//     });

//     return (
//         <group>
//             <Float speed={2} rotationIntensity={1} floatIntensity={2}>
//                 <Sphere ref={meshRef} args={[1, 128, 128]} scale={2.5}>
//                     <MeshDistortMaterial
//                         color="#ff1111"
//                         attach="material"
//                         distort={0.4}
//                         speed={2}
//                         roughness={0.1}
//                         metalness={0.9}
//                         emissive="#330000"
//                     />
//                 </Sphere>
//             </Float>

//             {/* Tech Rings */}
//             <mesh rotation={[Math.PI / 2, 0, 0]}>
//                 <torusGeometry args={[3.2, 0.01, 16, 100]} />
//                 <meshBasicMaterial color="#ff4444" transparent opacity={0.3} />
//             </mesh>
//             <mesh rotation={[Math.PI / 2, Math.PI / 4, 0]}>
//                 <torusGeometry args={[3.5, 0.005, 16, 100]} />
//                 <meshBasicMaterial color="#ffffff" transparent opacity={0.1} />
//             </mesh>

//             <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
//         </group>
//     );
// }

// function TechLabel({ position, title, subtitle }) {
//     return (
//         <Float speed={3} rotationIntensity={0.2} floatIntensity={0.5}>
//             <group position={position}>
//                 <Text
//                     fontSize={0.15}
//                     color="white"
//                     anchorX="center"
//                     anchorY="middle"
//                     font="https://fonts.gstatic.com/s/montserrat/v25/JTUSjIg1_i6t8kCHKm459Wlhyw.woff"
//                 >
//                     {title}
//                 </Text>
//                 <Text
//                     position={[0, -0.15, 0]}
//                     fontSize={0.08}
//                     color="#ff4444"
//                     anchorX="center"
//                     anchorY="middle"
//                 >
//                     {subtitle}
//                 </Text>
//             </group>
//         </Float>
//     );
// }

// // --- Main Page Component ---

// const roadmapData = [
//     {
//         id: 0,
//         phase: "Q4",
//         year: "Q4 2024 - Q1 2025",
//         title: "Strategic Foundation",
//         points: ["Maintest launch", "Testnet launch", "Bridgekey launch"]
//     },
//     {
//         id: 1,
//         phase: "Q2",
//         year: "Q2 2026 - Q3 2026",
//         title: "Network Optimization",
//         points: ["Network optimization", "SARAL Launch", "WASMify launch"]
//     },
//     {
//         id: 2,
//         phase: "Q4",
//         year: "Q4 2026 - Q1 2027",
//         title: "Chain Evolution",
//         points: ["Sharding + Interop"]
//     },
// ];

// export default function RoadmapPage() {
//     const canvasRef = useRef(null);
//     const containerRef = useRef(null);
//     const [images, setImages] = useState([]);
//     const [activeIndex, setActiveIndex] = useState(0);
//     const [scrollProgress, setScrollProgress] = useState(0);
//     const frameIndexRef = useRef(0);
//     const activeIndexRef = useRef(0);
//     const frameCount = 151;

//     // 🧠 1. Framer Motion "Brains": useScroll & useSpring
//     const { scrollYProgress } = useScroll({
//         target: containerRef,
//         offset: ["start start", "end end"]
//     });

//     // Add "Spring" physics for that heavy, premium momentum feel
//     const smoothProgress = useSpring(scrollYProgress, {
//         stiffness: 35,
//         damping: 25,
//         restDelta: 0.0001
//     });

//     useEffect(() => {
//         const loadedImages = [];
//         for (let i = 1; i <= frameCount; i++) {
//             const img = new window.Image();
//             const frameNum = i.toString().padStart(3, "0");
//             img.src = `/frames/ezgif-frame-${frameNum}.jpg`;
//             loadedImages.push(img);
//         }
//         setImages(loadedImages);
//         loadedImages[0].onload = () => {
//             renderFrame(0, loadedImages);
//         };
//     }, []);

//     const renderFrame = (index, imgs = images) => {
//         if (!canvasRef.current || !imgs[index]) return;
//         const canvas = canvasRef.current;
//         const ctx = canvas.getContext("2d");

//         // Ensure canvas matches window size
//         if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
//             canvas.width = window.innerWidth;
//             canvas.height = window.innerHeight;
//         }

//         const img = imgs[index];
//         if (img.complete && img.naturalHeight !== 0) {
//             frameIndexRef.current = index;

//             // Cover logic
//             const canvasAspect = canvas.width / canvas.height;
//             const imgAspect = img.width / img.height;
//             let drawW, drawH, offsetX, offsetY;

//             if (canvasAspect > imgAspect) {
//                 drawW = canvas.width;
//                 drawH = canvas.width / imgAspect;
//                 offsetX = 0;
//                 offsetY = (canvas.height - drawH) / 2;
//             } else {
//                 drawW = canvas.height * imgAspect;
//                 drawH = canvas.height;
//                 offsetX = (canvas.width - drawW) / 2;
//                 offsetY = 0;
//             }

//             ctx.clearRect(0, 0, canvas.width, canvas.height);
//             ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
//         }
//     };

//     // 🎨 2. The Animation Loop: Connect Spring Progress to Frames
//     useMotionValueEvent(smoothProgress, "change", (latest) => {
//         if (images.length === 0) return;

//         // Calculate frame index from smooth momentum progress
//         const frameIndex = Math.min(frameCount - 1, Math.max(0, Math.floor(latest * (frameCount - 1))));
//         renderFrame(frameIndex);

//         // Update active index for cards (using raw scrollYProgress for immediate logic)
//         const currentProgress = scrollYProgress.get();
//         const newActiveIndex = Math.min(roadmapData.length - 1, Math.floor(currentProgress * roadmapData.length));
//         if (newActiveIndex !== activeIndexRef.current) {
//             activeIndexRef.current = newActiveIndex;
//             setActiveIndex(newActiveIndex);
//         }
//     });

//     // Handle initial resize and first frame
//     useEffect(() => {
//         const handleResize = () => {
//             if (canvasRef.current) {
//                 canvasRef.current.width = window.innerWidth;
//                 canvasRef.current.height = window.innerHeight;
//                 renderFrame(frameIndexRef.current);
//             }
//         };

//         window.addEventListener("resize", handleResize);
//         handleResize();
//         return () => window.removeEventListener("resize", handleResize);
//     }, [images]);

//     return (
//         <div className="!bg-white text-black relative">
//             <div ref={containerRef} className="relative w-full" style={{ height: "400vh" }}>
//                 <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-black">
//                     <canvas ref={canvasRef} className="block w-full h-full object-cover" />
//                     <div className="absolute inset-0 bg-black/40 pointer-events-none" />
//                     <div className="absolute inset-0 flex items-center justify-end px-6 md:px-24 pointer-events-none">
//                         <div className="w-full md:w-[550px] xl:w-[600px] relative h-screen pb-32">
//                             {roadmapData.map((item, index) => (
//                                 <motion.div
//                                     key={item.id}
//                                     initial={{ opacity: 0, y: 20, scale: 0.95 }}
//                                     animate={{
//                                         opacity: index === activeIndex ? 1 : 0,
//                                         y: index === activeIndex ? 0 : index < activeIndex ? -40 : 40,
//                                         scale: index === activeIndex ? 1 : 0.95,
//                                         filter: index === activeIndex ? "blur(0px)" : "blur(10px)"
//                                     }}
//                                     transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
//                                     className="absolute inset-0 flex flex-col justify-center pointer-events-auto"
//                                 >
//                                     <div className="relative group p-[1px] rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(220,38,38,0.1)] transition-all duration-500 hover:shadow-[0_30px_70px_rgba(220,38,38,0.2)]">
//                                         <div className="absolute inset-0 bg-gradient-to-br from-red-600/30 via-white/5 to-red-600/30 opacity-40" />

//                                         <div className="relative bg-white/80 backdrop-blur-3xl p-10 md:p-14 rounded-[2.4rem] border border-white/50 overflow-hidden min-h-[480px] flex flex-col">
//                                             {/* Surgical Glassmorphism Accents */}
//                                             <div className="absolute -top-24 -right-24 w-80 h-80 bg-red-500/10 rounded-full blur-[80px]" />
//                                             <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-slate-100 rounded-full blur-[80px]" />

//                                             <div className="flex items-center space-x-5 mb-10">
//                                                 <div className="relative flex items-center justify-center px-6 h-12 rounded-full bg-red-600/10 border border-red-500/20 text-red-600 font-black text-lg tracking-wider">
//                                                     <span className="relative z-10 whitespace-nowrap uppercase">{item.year}</span>
//                                                     <motion.div
//                                                         animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
//                                                         transition={{ duration: 3, repeat: Infinity }}
//                                                         className="absolute inset-0 rounded-full bg-red-500/20 blur-md"
//                                                     />
//                                                 </div>
//                                                 <div className="h-[1px] flex-grow bg-gradient-to-r from-red-600/20 via-slate-200 to-transparent" />
//                                             </div>

//                                             <h3 className="relative text-5xl md:text-6xl font-black text-slate-900 mb-8 tracking-tight leading-tight">
//                                                 {item.title}
//                                             </h3>

//                                             <ul className="relative space-y-5">
//                                                 {item.points.map((point, idx) => (
//                                                     <li key={idx} className="flex items-start space-x-4 text-slate-600 text-xl md:text-2xl font-light">
//                                                         <span className="mt-3 w-2 h-2 rounded-full bg-red-600 shrink-0 shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
//                                                         <span className="leading-tight">{point}</span>
//                                                     </li>
//                                                 ))}
//                                             </ul>
//                                         </div>
//                                     </div>
//                                 </motion.div>
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* --- Horizontal Scroll Timeline --- */}
//             <motion.div
//                 className="fixed bottom-0 left-0 w-full z-40"
//                 initial={{ opacity: 0 }}
//                 animate={{
//                     opacity: 1, // Keep visible or adjust as needed
//                 }}
//                 transition={{ duration: 0.5 }}
//             >
//                 <div className="pt-48 pb-4 pointer-events-none">
//                     <div className="max-w-7xl mx-auto px-6 lg:px-24 pointer-events-auto">
//                         {/* Timeline Container */}
//                         <div className="relative">
//                             {/* Background Progress Line */}
//                             <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-200 -translate-y-1/2" />

//                             {/* Animated Progress Line */}
//                             <motion.div
//                                 className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-red-500 via-red-600 to-red-700 -translate-y-1/2"
//                                 style={{
//                                     width: useTransform(smoothProgress, [0, 1], ["0%", "100%"]),
//                                 }}
//                             />

//                             {/* Timeline Dots */}
//                             <div className="relative flex justify-between items-center">
//                                 {roadmapData.map((item, index) => {
//                                     const isActive = index <= activeIndex;
//                                     return (
//                                         <motion.div
//                                             key={item.id}
//                                             className="relative flex flex-col items-center"
//                                             initial={{ opacity: 0 }}
//                                             animate={{ opacity: 1 }}
//                                             transition={{ delay: index * 0.1 }}
//                                         >
//                                             {/* Dot */}
//                                             <motion.div
//                                                 className={cn(
//                                                     "w-4 h-4 rounded-full border-2 transition-all duration-300",
//                                                     isActive
//                                                         ? "bg-red-600 border-red-700 shadow-[0_0_12px_rgba(220,38,38,0.6)]"
//                                                         : "bg-white border-slate-300 hover:border-red-400"
//                                                 )}
//                                                 animate={
//                                                     isActive
//                                                         ? {
//                                                             scale: [1, 1.4, 1],
//                                                             boxShadow: [
//                                                                 "0 0 0px rgba(220,38,38,0)",
//                                                                 "0 0 16px rgba(220,38,38,0.8)",
//                                                                 "0 0 0px rgba(220,38,38,0)",
//                                                             ],
//                                                         }
//                                                         : {}
//                                                 }
//                                                 transition={{
//                                                     duration: 0.8,
//                                                     repeat: Infinity,
//                                                     repeatDelay: 2,
//                                                     ease: "easeInOut",
//                                                 }}
//                                             />

//                                             {/* Year Label */}
//                                             <motion.span
//                                                 className={cn(
//                                                     "mt-4 md:mt-6 text-[10px] sm:text-sm md:text-xl font-black whitespace-nowrap transition-colors duration-300",
//                                                     isActive ? "text-red-600" : "text-slate-500"
//                                                 )}
//                                                 animate={{
//                                                     y: isActive ? -2 : 0,
//                                                 }}
//                                                 transition={{ duration: 0.3 }}
//                                             >
//                                                 {item.year}
//                                             </motion.span>
//                                         </motion.div>
//                                     );
//                                 })}
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </motion.div>

//             {/* --- PREMIUM SECTION: VERTICAL ROADMAP JOURNEY --- */}
//             <section className="relative z-50 bg-gradient-to-br from-white via-[#FAFAFA] to-[#FFF5F5] pt-32 pb-48 rounded-t-[60px] md:rounded-t-[100px] border-t border-red-200 font-sans overflow-hidden">

//                 {/* 🔴 Background Decorative Elements */}
//                 <div className="absolute inset-0 pointer-events-none z-0">
//                     <div className="absolute w-[600px] h-[600px] bg-red-500/5 blur-[120px] top-[-100px] right-[-100px]" />
//                     <div className="absolute w-[600px] h-[600px] bg-red-500/5 blur-[120px] bottom-[-100px] left-[-100px]" />

//                     {/* Large Orbital Ring */}
//                     <motion.div
//                         animate={{ rotate: [360, 0] }}
//                         transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
//                         className="absolute top-[0%] -left-[35%] w-[110%] h-[110%] border-[0.5px] border-red-300 rounded-full hidden lg:flex items-center justify-center"
//                     >
//                         <div className="absolute w-[6px] h-[6px] bg-red-600 rounded-full bottom-[18%] right-[8%] shadow-[0_0_10px_#FF2D2D]" />

//                         {/* Orbital Text Node */}
//                         <motion.div
//                             animate={{ rotate: [-360, 0] }}
//                             transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
//                             className="absolute top-[10%] left-[10%] flex items-center gap-2"
//                         >
//                             <span className="relative flex h-2 w-2">
//                                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
//                                 <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
//                             </span>
//                             <span className="text-[10px] font-bold text-red-600/40 uppercase tracking-[0.2em]">Live MST Network</span>
//                         </motion.div>
//                     </motion.div>
//                 </div>

//                 <div className="max-w-7xl mx-auto px-6 relative z-10">
//                     <div className="text-center mb-24">
//                         <h2 className="text-4xl sm:text-6xl font-black text-slate-950 mb-6">
//                             The Future <span className="text-red-600">Is Here</span>
//                         </h2>
//                         <p className="text-lg text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
//                             MST Blockchain is not just a platform; it&apos;s a paradigm shift. Experience the pinnacle of decentralized innovation through our strategic roadmap.
//                         </p>
//                     </div>

//                     <div className="relative">
//                         {/* Center Timeline Line */}
//                         <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-slate-100 -translate-x-1/2" />

//                         {/* Animated Progress Line with Glowing Comet */}
//                         <VerticalProgressLine eventsCount={roadmapData.length} />

//                         {/* Timeline Events */}
//                         <div className="space-y-32 relative">
//                             {roadmapData.map((item, index) => (
//                                 <TimelineItem key={item.id} item={item} index={index} />
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// }

// // --- Helper Components for the Vertical Timeline ---

// function VerticalProgressLine({ eventsCount }) {
//     const scrollRef = useRef(null);
//     const { scrollYProgress } = useScroll({
//         offset: ["start center", "end center"]
//     });

//     const scaleY = useSpring(scrollYProgress, {
//         stiffness: 100,
//         damping: 30,
//         restDelta: 0.001
//     });

//     return (
//         <>
//             <motion.div
//                 className="absolute left-8 lg:left-1/2 top-0 w-[2px] lg:w-[3px] origin-top z-10"
//                 style={{
//                     scaleY,
//                     x: "-50%",
//                     background: "linear-gradient(to bottom, #ef4444, #dc2626, #b91c1c)",
//                     boxShadow: "0 0 15px rgba(239, 68, 68, 0.4)",
//                     height: "100%"
//                 }}
//             />
//             {/* Traveling Glow Comet */}
//             <motion.div
//                 className="absolute left-8 lg:left-1/2 z-20"
//                 style={{
//                     top: useTransform(scaleY, [0, 1], ["0%", "100%"]),
//                     x: "-50%",
//                     y: "-50%"
//                 }}
//             >
//                 <motion.div
//                     className="w-6 h-6 rounded-full"
//                     style={{
//                         background: "radial-gradient(circle, rgba(239,68,68,1) 0%, rgba(239,68,68,0.4) 40%, transparent 70%)",
//                         boxShadow: "0 0 20px 6px rgba(239, 68, 68, 0.6), 0 0 40px 12px rgba(239, 68, 68, 0.2)"
//                     }}
//                     animate={{ scale: [1, 1.2, 1] }}
//                     transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
//                 />
//             </motion.div>
//         </>
//     );
// }

// function TimelineItem({ item, index }) {
//     const isLeft = index % 2 === 0;

//     return (
//         <div className={cn(
//             "relative flex items-center w-full",
//             isLeft ? "lg:justify-start" : "lg:justify-end",
//             "justify-start pl-16 lg:pl-0"
//         )}>
//             {/* Center/Left Dot */}
//             <div className="absolute left-8 lg:left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
//                 <motion.div
//                     className="w-4 h-4 md:w-5 md:h-5 rounded-full border-4 border-white bg-red-600 shadow-xl"
//                     initial={{ scale: 0 }}
//                     whileInView={{ scale: 1 }}
//                     viewport={{ once: false, margin: "-100px" }}
//                 />
//             </div>

//             {/* Content Card */}
//             <motion.div
//                 initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 viewport={{ once: false, margin: "-100px" }}
//                 transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
//                 className={cn(
//                     "w-full lg:w-[500px] xl:w-[550px] p-1 rounded-[1.5rem] md:rounded-[2.5rem] bg-gradient-to-br from-slate-200 to-transparent",
//                     isLeft ? "lg:mr-auto" : "lg:ml-auto"
//                 )}
//             >
//                 <div className="bg-white/80 backdrop-blur-xl p-6 md:p-10 rounded-[1.4rem] md:rounded-[2.4rem] border border-white shadow-2xl shadow-slate-200/50 min-h-[380px] flex flex-col">
//                     <div className="flex items-center space-x-4 mb-4 md:mb-6">
//                         <div className="px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-red-50 border border-red-100 text-red-600 text-[10px] md:text-sm font-black tracking-wider uppercase">
//                             {item.year}
//                         </div>
//                         <div className="h-px flex-grow bg-slate-100" />
//                     </div>

//                     <h3 className="text-xl md:text-3xl font-black text-slate-900 mb-4 md:mb-6">
//                         {item.title}
//                     </h3>

//                     {item.points ? (
//                         <ul className="space-y-3 md:space-y-4">
//                             {item.points.map((point, idx) => (
//                                 <li key={idx} className="flex items-start space-x-3 text-slate-600 text-base md:text-lg font-light leading-relaxed">
//                                     <span className="mt-2 w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
//                                     <span>{point}</span>
//                                 </li>
//                             ))}
//                         </ul>
//                     ) : (
//                         <p className="text-slate-600 text-base md:text-lg font-light leading-relaxed">
//                             {item.description}
//                         </p>
//                     )}
//                 </div>
//             </motion.div>
//         </div>
//     );
// }