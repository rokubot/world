import * as THREE from 'three'
import { PALETTE } from '../palette.js'
import { getToonMaterial } from '../materials.js'
import { animateCharacter } from '../player/animation.js'
import { createMage } from '../player/characters/mage.js'
import { createWarrior } from '../player/characters/warrior.js'

export function createSelectionScene(canvas) {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(PALETTE.deepShadow)

  const camera = new THREE.PerspectiveCamera(29, 1, 0.1, 40)
  camera.position.set(0, 1.65, 6.2)
  camera.lookAt(0, 1.32, 0)

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap

  // --- 3-POINT STYLIZED LIGHTING ---
  const keyLight = new THREE.DirectionalLight(PALETTE.atmosphere.sunLight, 1.9)
  keyLight.position.set(-3.2, 5.5, 5.2)
  keyLight.castShadow = true
  keyLight.shadow.mapSize.set(1024, 1024)
  keyLight.shadow.camera.near = 1
  keyLight.shadow.camera.far = 16
  keyLight.shadow.camera.left = -2.5
  keyLight.shadow.camera.right = 2.5
  keyLight.shadow.camera.top = 3.5
  keyLight.shadow.camera.bottom = -1
  keyLight.shadow.camera.updateProjectionMatrix()
  scene.add(keyLight)

  const hemiLight = new THREE.HemisphereLight(
    PALETTE.atmosphere.hemiSky,
    PALETTE.dark.base,
    1.05
  )
  scene.add(hemiLight)

  const rimLight = new THREE.DirectionalLight(PALETTE.manaEmber, 1.8)
  rimLight.position.set(3.5, 3.2, -4.5)
  scene.add(rimLight)

  // --- STYLIZED CEL-SHADED PEDESTAL ---
  const pedestalGroup = new THREE.Group()
  const baseDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(1.38, 1.55, 0.22, 12),
    getToonMaterial(PALETTE.dark.base)
  )
  baseDisc.position.y = -0.11
  baseDisc.receiveShadow = true

  const innerDeck = new THREE.Mesh(
    new THREE.CylinderGeometry(1.18, 1.24, 0.08, 12),
    getToonMaterial(PALETTE.slate.shadow)
  )
  innerDeck.position.y = 0.04
  innerDeck.receiveShadow = true

  const rimRingMat = new THREE.MeshBasicMaterial({ color: PALETTE.manaEmber })
  const rimRing = new THREE.Mesh(new THREE.TorusGeometry(1.26, 0.025, 8, 24), rimRingMat)
  rimRing.rotation.x = Math.PI / 2
  rimRing.position.y = 0.02

  pedestalGroup.add(baseDisc, innerDeck, rimRing)
  scene.add(pedestalGroup)

  // --- AMBIENT MANA MOTES ---
  const motes = []
  const moteGeo = new THREE.OctahedronGeometry(0.035, 0)
  const moteMat = new THREE.MeshBasicMaterial({
    color: PALETTE.manaEmber,
    transparent: true,
    opacity: 0.72
  })
  const moteGroup = new THREE.Group()
  for (let i = 0; i < 16; i++) {
    const mote = new THREE.Mesh(moteGeo, moteMat)
    const angle = (i / 16) * Math.PI * 2
    const radius = 0.95 + (i % 3) * 0.28
    mote.userData = {
      angle,
      radius,
      speed: 0.35 + (i % 4) * 0.14,
      yOffset: (i / 16) * 2.6,
      riseSpeed: 0.28 + (i % 3) * 0.12
    }
    moteGroup.add(mote)
    motes.push(mote)
  }
  scene.add(moteGroup)

  let characterParts = null
  let characterGroup = null
  let transitionProgress = 1
  const startTime = performance.now()

  const resize = () => {
    const width = Math.max(canvas.clientWidth, 1)
    const height = Math.max(canvas.clientHeight, 1)
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.render(scene, camera)
  }

  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas)
  resize()

  renderer.setAnimationLoop(() => {
    const elapsed = (performance.now() - startTime) / 1000

    if (characterParts) {
      animateCharacter(characterParts, 'idle', elapsed)

      if (transitionProgress < 1) {
        transitionProgress = Math.min(1, transitionProgress + 0.08)
        const ease = 1 - Math.pow(1 - transitionProgress, 3)
        characterGroup.scale.setScalar(0.92 + 0.08 * ease)
      }
    }

    motes.forEach(mote => {
      const d = mote.userData
      const y = ((d.yOffset + elapsed * d.riseSpeed) % 2.8) + 0.15
      const a = d.angle + elapsed * d.speed
      mote.position.set(Math.cos(a) * d.radius, y, Math.sin(a) * d.radius)
      mote.rotation.y = elapsed * 1.6
    })

    renderer.render(scene, camera)
  })

  function setArchetype(id) {
    if (characterGroup) {
      scene.remove(characterGroup)
      characterGroup.traverse(child => child.geometry?.dispose())
    }

    const isWarrior = id === 'warrior'
    const accentColor = isWarrior ? PALETTE.manaEmber : PALETTE.crystalBlue
    rimLight.color.setHex(accentColor)
    rimRingMat.color.setHex(accentColor)
    moteMat.color.setHex(accentColor)

    characterParts = isWarrior
      ? createWarrior('Preview')
      : createMage('Preview')

    characterGroup = characterParts.group
    characterGroup.position.set(0, 0.08, 0)
    characterGroup.rotation.set(0, -0.28, 0)
    characterParts.animationBaseY = 0.08
    transitionProgress = 0
    scene.add(characterGroup)
    renderer.render(scene, camera)
    return characterGroup
  }

  function resetRotation() {
    if (characterGroup) {
      characterGroup.rotation.set(0, -0.28, 0)
    }
  }

  function destroy() {
    resizeObserver.disconnect()
    renderer.setAnimationLoop(null)
    if (characterGroup) {
      scene.remove(characterGroup)
      characterGroup.traverse(child => child.geometry?.dispose())
    }
    scene.remove(pedestalGroup)
    pedestalGroup.traverse(child => child.geometry?.dispose())
    scene.remove(moteGroup)
    moteGeo.dispose()
    moteMat.dispose()
    rimRingMat.dispose()
    renderer.dispose()
  }

  return { setArchetype, resetRotation, destroy }
}
