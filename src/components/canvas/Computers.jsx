// src/components/canvas/Computers.jsx
import { Suspense, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Preload, useGLTF } from '@react-three/drei'
import Loader from '../Loader'

const Computers = ({ isMobile }) => {
  const computer = useGLTF('./desktop_pc/scene.gltf')
  
  return (
    <primitive 
      object={computer.scene} 
      scale={isMobile ? 0.5 : 0.75}
      position={[0, isMobile ? -2.5 : -3.5, -2]}
      rotation={[-0.01, -0.2, -0.1]}
    />
  )
}

const ComputersCanvas = () => {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 500px)')
    setIsMobile(mediaQuery.matches)
    
    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches)
    }
    
    mediaQuery.addEventListener('change', handleMediaQueryChange)
    
    return () => {
      mediaQuery.removeEventListener('change', handleMediaQueryChange)
    }
  }, []) // ✅ FIXED: Empty array instead of [third]

  return (
    <Canvas
      camera={{ 
        position: [0, 1, 8],
        fov: 45 
      }}
      style={{ 
        width: '100%', 
        height: '100%',
        position: 'absolute',
        top: 0,
        left: 0
      }}
    >
      <ambientLight intensity={0.8} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />
      
      <Suspense fallback={<Loader />}>
        <OrbitControls
          enableZoom={true}
          enablePan={true}
          enableRotate={true}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 3}
        />
        <Computers isMobile={isMobile} /> {/* ✅ isMobile passed as prop */}
      </Suspense>
      
      <Preload all />
    </Canvas>
  )
}

export default ComputersCanvas