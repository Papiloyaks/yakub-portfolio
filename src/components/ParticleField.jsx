import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ParticleField() {
  const mountRef = useRef(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !mountRef.current) return

    const container = mountRef.current
    let width = container.clientWidth
    let height = container.clientHeight

    // Fewer particles on smaller screens so it stays smooth on phones/tablets
    const getParticleCount = (w) => {
      if (w < 480) return 120
      if (w < 900) return 220
      return 400
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100)
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    // Cap pixel ratio harder on small screens — biggest perf win on mobile GPUs
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 900 ? 1.5 : 2))
    container.appendChild(renderer.domElement)

    let count = getParticleCount(width)
    let geometry = new THREE.BufferGeometry()
    let points

    const buildPoints = (n) => {
      if (points) {
        scene.remove(points)
        geometry.dispose()
      }
      const positions = new Float32Array(n * 3)
      for (let i = 0; i < n * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 10
      }
      geometry = new THREE.BufferGeometry()
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      const material = new THREE.PointsMaterial({
        color: 0xf2b84b,
        size: width < 480 ? 0.028 : 0.02, // slightly bigger dots read better on small screens
        transparent: true,
        opacity: 0.6,
      })
      points = new THREE.Points(geometry, material)
      scene.add(points)
    }
    buildPoints(count)

    // Pause rendering when the tab/window isn't visible — saves battery on mobile
    let isVisible = true
    const handleVisibility = () => {
      isVisible = document.visibilityState === 'visible'
    }
    document.addEventListener('visibilitychange', handleVisibility)

    let frameId
    const animate = () => {
      if (isVisible && points) {
        points.rotation.y += 0.0006
        points.rotation.x += 0.0002
        renderer.render(scene, camera)
      }
      frameId = requestAnimationFrame(animate)
    }
    animate()

    const handleResize = () => {
      width = container.clientWidth
      height = container.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 900 ? 1.5 : 2))

      const newCount = getParticleCount(width)
      if (newCount !== count) {
        count = newCount
        buildPoints(count)
      }
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibility)
      geometry.dispose()
      if (points) points.material.dispose()
      renderer.dispose()
      container.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className="pointer-events-none absolute inset-0 -z-10" />
}