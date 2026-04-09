"use client"

import type React from "react"

import { Canvas, useFrame } from "@react-three/fiber"
import {
  OrbitControls,
  Text3D,
  Environment,
  Float,
  PerspectiveCamera,
  Sphere,
  Box,
  RoundedBox,
  Cylinder,
  Stars,
} from "@react-three/drei"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, Suspense, useState } from "react"
import { Github, Linkedin, Mail, Download, ExternalLink, Send, User, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import Image from "next/image"
import type * as THREE from "three"

// Animated Space Planet
function SpacePlanet({
  position,
  color,
  size,
  speed,
}: { position: [number, number, number]; color: string; size: number; speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += speed * 0.5
      meshRef.current.rotation.y += speed
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.3
    }
  })

  return (
    <Float speed={speed} rotationIntensity={0.3} floatIntensity={0.5}>
      <Sphere ref={meshRef} position={position} args={[size, 32, 32]}>
        <meshStandardMaterial color={color} metalness={0.3} roughness={0.7} emissive={color} emissiveIntensity={0.2} />
      </Sphere>
    </Float>
  )
}

// Animated Space Asteroids
function SpaceAsteroid({ position, speed }: { position: [number, number, number]; speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += speed
      meshRef.current.rotation.z += speed * 0.7
      meshRef.current.position.x = position[0] + Math.cos(state.clock.elapsedTime * speed) * 0.5
    }
  })

  return (
    <Float speed={speed} rotationIntensity={1} floatIntensity={0.8}>
      <Box ref={meshRef} position={position} args={[0.3, 0.5, 0.4]}>
        <meshStandardMaterial color="#4b5563" metalness={0.8} roughness={0.4} />
      </Box>
    </Float>
  )
}

// Space Nebula Effect
function SpaceNebula() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z += 0.001
      meshRef.current.material.opacity = 0.08 + Math.sin(state.clock.elapsedTime * 0.5) * 0.03
    }
  })

  return (
    <Sphere ref={meshRef} position={[0, 0, -20]} args={[15, 32, 32]}>
      <meshBasicMaterial color="#1e1b4b" transparent opacity={0.08} />
    </Sphere>
  )
}

// 3D Space Background
function SpaceBackground3D() {
  return (
    <>
      {/* Planets */}
      <SpacePlanet position={[-12, 3, -8]} color="#374151" size={1.2} speed={0.008} />
      <SpacePlanet position={[15, -4, -12]} color="#4b5563" size={0.8} speed={0.012} />
      <SpacePlanet position={[-8, -6, -15]} color="#6b7280" size={1.0} speed={0.006} />
      <SpacePlanet position={[10, 8, -10]} color="#9ca3af" size={0.6} speed={0.015} />
      <SpacePlanet position={[0, 12, -18]} color="#374151" size={1.5} speed={0.004} />

      {/* Asteroids */}
      <SpaceAsteroid position={[8, 2, -6]} speed={0.02} />
      <SpaceAsteroid position={[-10, -3, -8]} speed={0.015} />
      <SpaceAsteroid position={[12, -5, -12]} speed={0.025} />
      <SpaceAsteroid position={[-6, 6, -10]} speed={0.018} />
      <SpaceAsteroid position={[0, -8, -14]} speed={0.012} />

      {/* Floating Tech Elements */}
      {Array.from({ length: 6 }, (_, i) => (
        <Float key={i} speed={1 + i * 0.2} rotationIntensity={0.5} floatIntensity={0.8}>
          <RoundedBox
            position={[Math.cos((i * Math.PI) / 3) * 8, Math.sin((i * Math.PI) / 3) * 4, -8 - i * 2]}
            args={[0.2, 0.2, 0.2]}
            radius={0.02}
            smoothness={4}
          >
            <meshStandardMaterial color="#6b7280" emissive="#6b7280" emissiveIntensity={0.2} />
          </RoundedBox>
        </Float>
      ))}

      {/* Nebula Effect */}
      <SpaceNebula />
    </>
  )
}

// Static 3D Name Component (No Mouse Interaction)
function StaticName3D() {
  const textRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (textRef.current) {
      // Only subtle floating animation
      textRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1

      // Subtle breathing effect
      const scale = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.01
      textRef.current.scale.setScalar(scale)
    }
  })

  return (
    <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
      <Text3D
        ref={textRef}
        font="/fonts/Geist_Bold.json"
        size={2.5}
        height={0.4}
        curveSegments={12}
        bevelEnabled
        bevelThickness={0.03}
        bevelSize={0.03}
        bevelOffset={0}
        bevelSegments={8}
        position={[-5, 0, 0]}
      >
        Your Name
        <meshStandardMaterial
          color="#f8fafc"
          metalness={0.8}
          roughness={0.2}
          emissive="#64748b"
          emissiveIntensity={0.1}
        />
      </Text3D>
    </Float>
  )
}

// High-Quality 3D Computer Model
function DetailedComputer3D() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.05
    }
  })

  return (
    <group ref={groupRef} position={[0, -1.5, 0]} scale={1.2}>
      {/* Monitor Frame */}
      <RoundedBox position={[0, 1.5, 0]} args={[4, 2.8, 0.3]} radius={0.1} smoothness={4}>
        <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.1} />
      </RoundedBox>

      {/* Screen */}
      <RoundedBox position={[0, 1.5, 0.16]} args={[3.6, 2.4, 0.02]} radius={0.05} smoothness={4}>
        <meshStandardMaterial color="#000" emissive="#1e293b" emissiveIntensity={0.3} />
      </RoundedBox>

      {/* Screen Glow Effect */}
      <RoundedBox position={[0, 1.5, 0.18]} args={[3.8, 2.6, 0.01]} radius={0.05} smoothness={4}>
        <meshStandardMaterial color="#475569" transparent opacity={0.2} emissive="#475569" emissiveIntensity={0.4} />
      </RoundedBox>

      {/* Monitor Stand */}
      <Cylinder position={[0, 0.3, 0]} args={[0.2, 0.3, 1.2, 16]}>
        <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
      </Cylinder>

      {/* Monitor Base */}
      <RoundedBox position={[0, -0.2, 0]} args={[2, 0.3, 1.5]} radius={0.1} smoothness={4}>
        <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.1} />
      </RoundedBox>

      {/* Keyboard */}
      <RoundedBox position={[0, -0.05, 1.8]} args={[3, 0.2, 1.2]} radius={0.05} smoothness={4}>
        <meshStandardMaterial color="#020617" metalness={0.7} roughness={0.3} />
      </RoundedBox>

      {/* Keyboard Keys */}
      {Array.from({ length: 15 }, (_, i) => (
        <RoundedBox
          key={i}
          position={[-1.2 + (i % 5) * 0.6, 0.05, 1.4 + Math.floor(i / 5) * 0.4]}
          args={[0.4, 0.1, 0.3]}
          radius={0.02}
          smoothness={4}
        >
          <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.5} />
        </RoundedBox>
      ))}

      {/* Mouse */}
      <RoundedBox position={[2.5, -0.05, 1.5]} args={[0.8, 0.15, 1.2]} radius={0.1} smoothness={4}>
        <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
      </RoundedBox>

      {/* Mouse Scroll Wheel */}
      <Cylinder position={[2.5, 0.03, 1.3]} args={[0.05, 0.05, 0.3, 8]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.1} />
      </Cylinder>

      {/* Laptop (Closed) */}
      <RoundedBox position={[-3, -0.05, 0.5]} args={[2.5, 0.2, 1.8]} radius={0.1} smoothness={4}>
        <meshStandardMaterial color="#020617" metalness={0.8} roughness={0.2} />
      </RoundedBox>

      {/* Coffee Cup */}
      <Cylinder position={[3.5, 0.2, -0.5]} args={[0.3, 0.25, 0.6, 16]}>
        <meshStandardMaterial color="#374151" metalness={0.3} roughness={0.7} />
      </Cylinder>

      {/* Coffee */}
      <Cylinder position={[3.5, 0.4, -0.5]} args={[0.28, 0.28, 0.1, 16]}>
        <meshStandardMaterial color="#1f2937" emissive="#374151" emissiveIntensity={0.1} />
      </Cylinder>

      {/* Desk Surface */}
      <RoundedBox position={[0, -0.4, 0]} args={[12, 0.2, 6]} radius={0.1} smoothness={4}>
        <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.4} />
      </RoundedBox>

      {/* Floating Particles around computer */}
      {Array.from({ length: 8 }, (_, i) => (
        <Float key={i} speed={2 + i * 0.2} rotationIntensity={0.5} floatIntensity={0.8}>
          <Sphere
            position={[
              Math.cos((i * Math.PI) / 4) * 4,
              1 + Math.sin((i * Math.PI) / 4) * 0.5,
              Math.sin((i * Math.PI) / 4) * 4,
            ]}
            args={[0.1, 8, 8]}
          >
            <meshStandardMaterial color="#64748b" emissive="#64748b" emissiveIntensity={0.3} />
          </Sphere>
        </Float>
      ))}
    </group>
  )
}

// Space Scene Component
function SpaceScene3D() {
  return (
    <Canvas className="absolute inset-0">
      <PerspectiveCamera makeDefault position={[0, 0, 10]} />

      {/* Dark Space Lighting */}
      <ambientLight intensity={0.05} />
      <pointLight position={[20, 20, 20]} intensity={0.8} color="#64748b" />
      <pointLight position={[-20, -20, -20]} intensity={0.6} color="#475569" />
      <pointLight position={[0, 30, 0]} intensity={0.4} color="#6b7280" />
      <spotLight position={[10, 10, 15]} angle={0.3} penumbra={1} intensity={0.7} color="#9ca3af" />

      <Suspense fallback={null}>
        {/* Stars Background */}
        <Stars radius={300} depth={60} count={2000} factor={4} saturation={0} fade speed={0.5} />

        {/* Space Elements */}
        <SpaceBackground3D />

        {/* Static Name */}
        <StaticName3D />

        {/* Dark Space Environment */}
        <Environment preset="night" />
      </Suspense>

      <OrbitControls
        enableZoom={true}
        enablePan={true}
        maxPolarAngle={Math.PI / 2}
        minDistance={5}
        maxDistance={25}
        autoRotate={false}
        enableDamping={true}
        dampingFactor={0.05}
      />
    </Canvas>
  )
}

// Contact 3D Scene with Enhanced Computer
function ContactScene3D() {
  return (
    <Canvas className="w-full h-full">
      <PerspectiveCamera makeDefault position={[0, 2, 12]} />
      <ambientLight intensity={0.2} />
      <pointLight position={[8, 8, 8]} intensity={1} color="#64748b" />
      <pointLight position={[-8, -8, 8]} intensity={0.8} color="#475569" />
      <spotLight position={[0, 15, 5]} angle={0.4} penumbra={1} intensity={0.6} color="#6b7280" />
      <Suspense fallback={null}>
        <DetailedComputer3D />
        <Environment preset="night" />
      </Suspense>
      <OrbitControls
        enableZoom={true}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2}
        minDistance={8}
        maxDistance={20}
        enableDamping={true}
        dampingFactor={0.05}
      />
    </Canvas>
  )
}

// Navigation Component
function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/20 backdrop-blur-xl border-b border-gray-700/20">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold text-white"
        >
          Portfolio
        </motion.div>
        <div className="flex items-center space-x-8">
          <a href="#about" className="text-gray-300 hover:text-white transition-colors font-medium">
            About
          </a>
          <a href="#projects" className="text-gray-300 hover:text-white transition-colors font-medium">
            Projects
          </a>
          <a href="#contact" className="text-gray-300 hover:text-white transition-colors font-medium">
            Contact
          </a>
          <Button className="bg-gray-800 hover:bg-gray-700 border border-gray-600 text-white shadow-lg">
            <Download className="w-4 h-4 mr-2" />
            Resume
          </Button>
        </div>
      </div>
    </nav>
  )
}

// Hero Section with 2D Hover Name
function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0])

  return (
    <motion.section
      ref={ref}
      style={{ y, opacity }}
      className="relative h-screen flex flex-col items-center justify-center bg-black overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <SpaceScene3D />
      </div>

      {/* Space dust particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gray-400 rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* 2D Hover Name */}
      <div className="relative z-10 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-8xl font-bold text-white mb-8 cursor-pointer select-none"
          whileHover={{
            scale: 1.1,
            textShadow: "0 0 30px rgba(255,255,255,0.8), 0 0 60px rgba(255,255,255,0.4)",
            transition: { duration: 0.3 },
          }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent hover:from-gray-100 hover:via-white hover:to-gray-300 transition-all duration-300">
            Your Name
          </span>
        </motion.h1>
      </div>

      <div className="relative z-10 text-center mt-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex space-x-6"
        >
          <Button size="lg" className="bg-gray-800 hover:bg-gray-700 border border-gray-600 text-white shadow-lg">
            <Linkedin className="w-5 h-5 mr-2" />
            LinkedIn
          </Button>
          <Button size="lg" className="bg-gray-800 hover:bg-gray-700 border border-gray-600 text-white shadow-lg">
            <Github className="w-5 h-5 mr-2" />
            GitHub
          </Button>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
          className="w-8 h-12 border-2 border-gray-400/50 rounded-full flex justify-center bg-gray-900/20 backdrop-blur-sm"
        >
          <div className="w-2 h-4 bg-gradient-to-b from-gray-300 to-gray-500 rounded-full mt-2"></div>
        </motion.div>
      </div>
    </motion.section>
  )
}

// About Section
function AboutSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const x = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])

  return (
    <motion.section id="about" ref={ref} style={{ x }} className="min-h-screen bg-black py-20 relative overflow-hidden">
      {/* Dark background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-40 right-20 w-64 h-64 bg-gradient-to-r from-gray-800/10 to-gray-700/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-20 w-80 h-80 bg-gradient-to-r from-gray-700/10 to-gray-600/10 rounded-full blur-3xl"></div>

        {/* Floating stars */}
        {Array.from({ length: 15 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gray-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          <div className="relative">
            <motion.div whileHover={{ scale: 1.05 }} className="relative w-80 h-80 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-gray-600/40 to-gray-500/40 rounded-full blur-2xl animate-pulse"></div>
              <div className="absolute inset-2 bg-gradient-to-r from-gray-700/60 to-gray-600/60 rounded-full blur-xl"></div>
              <Image
                src="/placeholder.svg?height=320&width=320"
                alt="Profile"
                width={320}
                height={320}
                className="relative z-10 rounded-full border-4 border-gray-600/50 shadow-2xl backdrop-blur-sm"
              />
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-gray-400 to-gray-500 rounded-full animate-bounce"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-gradient-to-r from-gray-500 to-gray-600 rounded-full animate-bounce delay-500"></div>
            </motion.div>
          </div>

          <div className="text-white">
            <motion.h2
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-5xl font-bold mb-8 text-white"
            >
              About Me
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-gray-300 leading-relaxed mb-6 backdrop-blur-sm bg-gray-900/20 p-6 rounded-2xl border border-gray-700/30"
            >
              I'm a passionate full-stack developer with expertise in modern web technologies. I love creating
              innovative solutions and bringing ideas to life through code. With a strong foundation in both frontend
              and backend development, I enjoy tackling complex challenges and continuously learning new technologies.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-gray-300 leading-relaxed backdrop-blur-sm bg-gray-900/20 p-6 rounded-2xl border border-gray-700/30"
            >
              When I'm not coding, you can find me exploring new frameworks, contributing to open-source projects, or
              sharing knowledge with the developer community. I believe in writing clean, maintainable code and creating
              user experiences that make a difference.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}

// Projects Section
function ProjectsSection() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with React, Node.js, and MongoDB",
      image: "/placeholder.svg?height=200&width=300",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "#",
      gradient: "from-gray-600 to-gray-700",
    },
    {
      title: "Task Management App",
      description: "A collaborative task management tool with real-time updates",
      image: "/placeholder.svg?height=200&width=300",
      tech: ["Next.js", "Socket.io", "PostgreSQL", "Tailwind"],
      link: "#",
      gradient: "from-gray-700 to-gray-800",
    },
    {
      title: "Weather Dashboard",
      description: "A beautiful weather app with location-based forecasts",
      image: "/placeholder.svg?height=200&width=300",
      tech: ["React", "OpenWeather API", "Chart.js", "CSS3"],
      link: "#",
      gradient: "from-gray-500 to-gray-600",
    },
    {
      title: "Social Media Analytics",
      description: "Analytics dashboard for social media performance tracking",
      image: "/placeholder.svg?height=200&width=300",
      tech: ["Vue.js", "D3.js", "Express", "MySQL"],
      link: "#",
      gradient: "from-gray-800 to-gray-900",
    },
    {
      title: "Cryptocurrency Tracker",
      description: "Real-time cryptocurrency price tracking and portfolio management",
      image: "/placeholder.svg?height=200&width=300",
      tech: ["React Native", "Redux", "CoinGecko API", "Firebase"],
      link: "#",
      gradient: "from-gray-600 to-gray-800",
    },
    {
      title: "AI Chat Application",
      description: "Intelligent chatbot with natural language processing capabilities",
      image: "/placeholder.svg?height=200&width=300",
      tech: ["Python", "TensorFlow", "Flask", "WebSocket"],
      link: "#",
      gradient: "from-gray-700 to-gray-900",
    },
  ]

  return (
    <section id="projects" className="min-h-screen bg-black py-20 relative overflow-hidden">
      {/* Dark background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-gradient-to-r from-gray-800/10 to-gray-700/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-gradient-to-r from-gray-700/10 to-gray-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-center mb-20 text-white"
        >
          My Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -15, scale: 1.03 }}
              className="group"
            >
              <Card className="bg-gray-900/40 border-gray-700/30 hover:border-gray-600/50 transition-all duration-500 backdrop-blur-xl overflow-hidden">
                <div className="relative overflow-hidden">
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-20 group-hover:opacity-40 transition-opacity duration-500`}
                  ></div>
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-end p-4">
                    <Button
                      size="sm"
                      className={`bg-gradient-to-r ${project.gradient} hover:scale-110 transition-transform border-0 shadow-lg`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-white text-xl group-hover:text-gray-200 transition-all duration-300">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-gray-400">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gray-800/50 text-gray-300 text-xs rounded-full border border-gray-600/30 backdrop-blur-sm hover:bg-gray-700/50 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Contact Section with Form and 3D Computer
function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Handle form submission here
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="min-h-screen bg-black py-20 relative overflow-hidden">
      {/* Dark background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-gradient-to-r from-gray-800/15 to-gray-700/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-gradient-to-r from-gray-700/15 to-gray-600/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-center mb-16 text-white"
        >
          Get In Touch
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Contact Form - Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="backdrop-blur-xl bg-gray-900/20 p-8 rounded-3xl border border-gray-700/30 shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-6">Send me a message</h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-white flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="bg-gray-800/50 border-gray-600/50 text-white placeholder:text-gray-400 focus:border-gray-500 focus:ring-gray-500/20 backdrop-blur-sm"
                    placeholder="Your awesome name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="bg-gray-800/50 border-gray-600/50 text-white placeholder:text-gray-400 focus:border-gray-500 focus:ring-gray-500/20 backdrop-blur-sm"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-white flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="bg-gray-800/50 border-gray-600/50 text-white placeholder:text-gray-400 focus:border-gray-500 focus:ring-gray-500/20 backdrop-blur-sm resize-none"
                    placeholder="Tell me about your awesome project idea..."
                    required
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gray-800 hover:bg-gray-700 border border-gray-600 text-white font-semibold py-3 transition-all duration-300 hover:scale-105"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </div>

            {/* Social Links */}
            <div className="flex justify-center space-x-6">
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                className="p-4 bg-gray-800 hover:bg-gray-700 rounded-full text-white shadow-lg border border-gray-600 transition-all duration-300"
              >
                <Linkedin className="w-6 h-6" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                className="p-4 bg-gray-800 hover:bg-gray-700 rounded-full text-white shadow-lg border border-gray-600 transition-all duration-300"
              >
                <Github className="w-6 h-6" />
              </motion.a>
              <motion.a
                href="mailto:your.email@example.com"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                className="p-4 bg-gray-800 hover:bg-gray-700 rounded-full text-white shadow-lg border border-gray-600 transition-all duration-300"
              >
                <Mail className="w-6 h-6" />
              </motion.a>
            </div>
          </motion.div>

          {/* Enhanced 3D Computer - Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="h-96 lg:h-[600px] relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-gray-800/20 to-gray-700/20 rounded-3xl blur-xl"></div>
            <div className="relative h-full backdrop-blur-xl bg-gray-900/20 rounded-3xl border border-gray-700/30 overflow-hidden">
              <ContactScene3D />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Main Component
export default function Portfolio() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  )
}
