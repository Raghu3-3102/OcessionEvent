import React from 'react'
import { SpotLight, useDepthBuffer } from '@react-three/drei'

const Lights = () => {
    const depthBuffer = useDepthBuffer()

    return (
        <>
            <ambientLight intensity={0.2} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#C5A021" />
            <pointLight position={[-10, 5, 5]} intensity={0.5} color="#fff" />

            {/* Main Dramatic Spotlight */}
            <SpotLight
                penumbra={0.5}
                depthBuffer={depthBuffer}
                position={[3, 10, 5]}
                angle={0.5}
                attenuation={5}
                anglePower={4}
                intensity={2}
                color="#C5A021"
                castShadow
            />

            {/* Backlight for Silhouette */}
            <rectAreaLight
                width={15}
                height={15}
                intensity={10}
                color="#C5A021"
                position={[0, 5, -8]}
                lookAt={[0, 0, 0]}
            />

            {/* Floating Spark Point Lights */}
            <pointLight position={[2, 4, 3]} intensity={0.5} color="#C5A021" />
            <pointLight position={[-3, 2, 4]} intensity={0.8} color="#fff" />
        </>
    )
}

export default Lights
