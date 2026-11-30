import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Ambient wireframe icosahedron behind the hero. Slow rotation, emerald
 * hairlines, no interaction. Rendered only when the visitor welcomes motion;
 * otherwise it never creates a WebGL context at all.
 */
export function HeroMesh() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    } catch {
      // WebGL unavailable (headless, blocked, software-less). The grid and the
      // CSS orbs already carry the backdrop, so degrade to nothing.
      return
    }

    const width = mount.clientWidth
    const height = mount.clientHeight
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    renderer.setClearAlpha(0)
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100)
    camera.position.z = 3.4

    const geometry = new THREE.IcosahedronGeometry(1.45, 1)
    const edges = new THREE.EdgesGeometry(geometry)
    const material = new THREE.LineBasicMaterial({
      color: 0x059669,
      transparent: true,
      opacity: 0.22,
    })
    const mesh = new THREE.LineSegments(edges, material)
    scene.add(mesh)

    let frame = 0
    const tick = () => {
      mesh.rotation.x += 0.0012
      mesh.rotation.y += 0.0018
      renderer.render(scene, camera)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    const onResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      if (!w || !h) return
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', onResize)
      scene.remove(mesh)
      edges.dispose()
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-[6%] right-[-8%] hidden h-[520px] w-[520px] opacity-70 md:block"
    />
  )
}
