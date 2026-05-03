import React from 'react'
import { MeshDistortMaterial, Cylinder, Box, Torus, Sphere, Float } from '@react-three/drei'

const Stage = () => {
    return (
        <group position={[0, -2, 0]} scale={1.2}>
            {/* Premium Dark Base */}
            <Cylinder args={[5.5, 5.5, 0.4, 64]} position={[0, -0.2, 0]} receiveShadow>
                <meshStandardMaterial color="#050505" metalness={0.9} roughness={0.1} />
            </Cylinder>

            {/* Inner Glowing Ring */}
            <Torus args={[5, 0.05, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
                <meshStandardMaterial color="#C5A021" emissive="#C5A021" emissiveIntensity={2} />
            </Torus>

            {/* Abstract Luxury Arches (Curtain/Drapery Feel) */}
            {[...Array(5)].map((_, i) => (
                <group key={i} rotation={[0, (i * Math.PI) / 2.5 - 0.5, 0]}>
                    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
                        <Torus
                            args={[4, 0.03, 16, 100]}
                            position={[0, 3, -1]}
                            rotation={[0.2, 0, 0]}
                        >
                            <meshStandardMaterial color="#C5A021" metalness={1} roughness={0.1} />
                        </Torus>
                    </Float>
                </group>
            ))}

            {/* Elegant Vertical Columns */}
            {[...Array(12)].map((_, i) => (
                <group key={i} rotation={[0, (i * Math.PI) / 6, 0]}>
                    <Box args={[0.05, 6, 0.05]} position={[4.8, 3, 0]}>
                        <meshStandardMaterial color="#C5A021" metalness={1} roughness={0.1} />
                    </Box>
                    {/* Glowing Top Lights */}
                    <mesh position={[4.8, 6.1, 0]}>
                        <sphereGeometry args={[0.08, 16, 16]} />
                        <meshStandardMaterial color="#C5A021" emissive="#C5A021" emissiveIntensity={3} />
                    </mesh>
                </group>
            ))}

            {/* Centerpiece - Shimmering Event Essence */}
            <group position={[0, 3.5, 0]}>
                <mesh>
                    <sphereGeometry args={[1.2, 64, 64]} />
                    <MeshDistortMaterial
                        color="#C5A021"
                        speed={4}
                        distort={0.4}
                        radius={1}
                        emissive="#C5A021"
                        emissiveIntensity={0.5}
                        metalness={1}
                    />
                </mesh>
                {/* Orbiting Particles */}
                {[...Array(20)].map((_, i) => (
                    <Float key={i} speed={3} rotationIntensity={2} floatIntensity={2}>
                        <mesh position={[
                            Math.sin(i) * 2,
                            Math.cos(i) * 2,
                            Math.sin(i * 1.5) * 1
                        ]}>
                            <sphereGeometry args={[0.03, 8, 8]} />
                            <meshStandardMaterial color="#fff" emissive="#C5A021" emissiveIntensity={5} />
                        </mesh>
                    </Float>
                ))}
            </group>
        </group>
    )
}

export default Stage
