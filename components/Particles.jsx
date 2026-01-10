import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTexture, QuadraticBezierLine, Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// =============================================================================
// 1. SHADERS (Clean Rotation, No Breathing)
// =============================================================================

const vertexShader = `
  varying vec2 vUv;
  varying vec3 vNormal;

  void main() {
    vUv = uv;
    vNormal = normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D uEarthMap; 
  uniform vec3 uColorOcean;
  uniform vec3 uColorLand;
  varying vec2 vUv;
  
  void main() {
    vec4 mapColor = texture2D(uEarthMap, vUv);
    
    // Use the Red channel to determine land vs ocean
    float isLand = step(0.1, mapColor.r); 

    // Mix based on land factor
    vec3 finalColor = mix(uColorOcean, uColorLand, isLand);

    // Alpha: Transparent oceans, visible land
    // Dark mode needs slightly more opaque lines to be visible against black
    float alpha = isLand > 0.5 ? 0.8 : 0.15;

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

// =============================================================================
// 2. INDIA MARKER (Pulsating Fix + Smaller Box)
// =============================================================================

function IndiaMarker({ radius, isDarkMode }) {
  const ringRef = useRef();
  
  // INDIA COORDINATES
  const lat = 20.5937;
  const lng = 78.9629;

  // Convert Lat/Lng to Vector3
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  
  const x = -(radius) * Math.sin(phi) * Math.cos(theta);
  const z = (radius) * Math.sin(phi) * Math.sin(theta);
  const y = (radius) * Math.cos(phi);
  
  const surfacePos = new THREE.Vector3(x, y, z);
  const startPos = surfacePos.clone().normalize().multiplyScalar(radius + 0.4).add(new THREE.Vector3(0.2, 0.2, 0));
  const midPos = surfacePos.clone().normalize().multiplyScalar(radius + 0.3);

  const markerColor = isDarkMode ? "#ff3b3b" : "#cc0000"; 
  const labelBg = isDarkMode ? 'rgba(0,0,0,0.85)' : 'rgba(255,255,255,0.9)';
  const labelText = isDarkMode ? '#ff3b3b' : '#cc0000';
  const labelBorder = isDarkMode ? 'rgba(255, 59, 59, 0.5)' : 'rgba(204, 0, 0, 0.3)';

  useFrame(({ clock }) => {
    if (ringRef.current) {
      const t = clock.getElapsedTime();
      const scale = 1 + Math.sin(t * 3) * 0.4; 
      ringRef.current.scale.set(scale, scale, scale);
      if (ringRef.current.material) {
        ringRef.current.material.opacity = 0.6 + Math.sin(t * 3) * 0.3;
      }
    }
  });

  return (
    <group>
      <mesh position={surfacePos}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial color={markerColor} toneMapped={false} />
      </mesh>
      
      <mesh ref={ringRef} position={surfacePos} lookAt={new THREE.Vector3(0,0,0)}>
        <ringGeometry args={[0.07, 0.18, 32]} />
        <meshBasicMaterial 
          color={markerColor} 
          transparent 
          opacity={0.5} 
          side={THREE.DoubleSide} 
          depthWrite={false} 
          toneMapped={false}
        />
      </mesh>

      <QuadraticBezierLine 
        start={startPos} 
        mid={midPos} 
        end={surfacePos} 
        color={markerColor} 
        lineWidth={1.5} 
        transparent
        opacity={0.8}
      />

      <Html position={startPos} center style={{ pointerEvents: 'none' }}>
        <div style={{ 
          background: labelBg,
          // CHANGED: Reduced padding from '6px 12px' to '4px 8px'
          padding: '4px 8px', 
          border: `1px solid ${labelBorder}`, 
          color: labelText,
          borderRadius: '6px',
          fontFamily: 'monospace',
          fontWeight: 'bold',
          whiteSpace: 'nowrap',
          // CHANGED: Reduced font size from '13px' to '11px'
          fontSize: '11px',
          boxShadow: `0 0 15px ${isDarkMode ? 'rgba(255, 59, 59, 0.2)' : 'rgba(0,0,0,0.1)'}`,
          transition: 'all 0.3s ease',
          transform: 'translate3d(0,0,0)'
        }}>
          hi, that's me
        </div>
      </Html>
    </group>
  );
}

// =============================================================================
// 3. SPHERE CONTENT
// =============================================================================

function SphereContent({ isDarkMode }) {
  const meshRef = useRef();
  
  const texture = useTexture("https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg");

  // Initialize global control object for Layout.jsx
  useEffect(() => {
    window.sphereState = {
      rotationSpeed: 0.0015, // Default speed
      distortion: 0.0
    };
  }, []);

  const colors = useMemo(() => {
    return {
      ocean: isDarkMode ? new THREE.Color(0.08, 0.08, 0.08) : new THREE.Color(0.95, 0.95, 0.95),
      land:  isDarkMode ? new THREE.Color(0.6, 0.6, 0.6)   : new THREE.Color(0.2, 0.2, 0.2),
    };
  }, [isDarkMode]);

  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.material.uniforms.uColorOcean.value = colors.ocean;
      meshRef.current.material.uniforms.uColorLand.value = colors.land;
    }
  }, [colors]);

  const uniforms = useMemo(() => ({
    uEarthMap: { value: texture },
    uColorOcean: { value: colors.ocean },
    uColorLand: { value: colors.land }
  }), [texture]); 

  // ✅ ROTATION LOGIC: Reads from window.sphereState
  useFrame(() => {
    if (meshRef.current && window.sphereState) {
      meshRef.current.rotation.y += window.sphereState.rotationSpeed;
    } else if (meshRef.current) {
      meshRef.current.rotation.y += 0.0015; // Fallback
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.2, 128, 128]} />
        <shaderMaterial 
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          wireframe={true}
          transparent={true}
        />
        <IndiaMarker radius={1.2} isDarkMode={isDarkMode} />
      </mesh>
    </group>
  );
}

// =============================================================================
// 4. MAIN COMPONENT (With Fixed Theme Sync)
// =============================================================================

export default function EarthScene() {
  // Default to true (Dark) to prevent flashbang, but effect will correct it immediately
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    // 1. Check DOM immediately
    const checkTheme = () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      // If theme is 'light', we are NOT in dark mode
      setIsDarkMode(currentTheme !== 'light');
    };

    checkTheme();

    // 2. Listen for window updates (from ThemeToggle.jsx)
    window.updateSphereTheme = (isLight) => {
      setIsDarkMode(!isLight);
    };

    // 3. Observer fallback (in case attribute changes without window event)
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    return () => {
      window.updateSphereTheme = null;
      observer.disconnect();
    };
  }, []);

  return (
    <div style={{ 
      width: '100%', 
      height: '100%', 
      position: 'relative',
      background: 'transparent' 
    }}>
      <Canvas camera={{ position: [0, 0, 4.8], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <SphereContent isDarkMode={isDarkMode} />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}