import * as THREE from 'three'
import { PALETTE } from '../../palette.js'
import { getToonMaterial, applyOutlinesToGroup } from '../../materials.js'

/**
 * Builds the Mage (Conjurer) character model.
 * Faceless with eyewear, grand conjurer hat, arcane shoulder mantle,
 * layered robes, orbiting mana shards, and crystal staff.
 */
export function createMage(playerName, createNameTag) {
  const group = new THREE.Group()
  group.name = `Mage_${playerName}`

  const visualGroup = new THREE.Group()
  visualGroup.name = 'CharacterVisuals'
  visualGroup.position.y = 0.25
  group.add(visualGroup)

  // --- MATERIALS (all sourced from PALETTE) ---
  const matHood = getToonMaterial(PALETTE.hoodCharcoal)
  const matRobeP = getToonMaterial(PALETTE.robePurple)
  const matRobeDeep = getToonMaterial(PALETTE.robeDeepPurple)
  const matRobeB = getToonMaterial(PALETTE.robeBlue)
  const matGold = getToonMaterial(PALETTE.trimGold)
  const matSash = getToonMaterial(PALETTE.sashPurple)
  const matStaff = getToonMaterial(PALETTE.staffBrown)
  const matBelt = getToonMaterial(PALETTE.leatherBrown)
  const matSkin = getToonMaterial(PALETTE.skinTone)
  const matSilver = getToonMaterial(PALETTE.plateGrey)
  const matHair = getToonMaterial(PALETTE.hairDark)
  const matFrame = getToonMaterial(PALETTE.shadesFrame)
  const matLens = getToonMaterial(PALETTE.shadesLens)

  const matCrystal = getToonMaterial(PALETTE.crystalGlow, {
    emissive: PALETTE.crystalBlue,
    emissiveIntensity: 0.85
  })

  // --- RIGGING GROUPS ---
  const torso = new THREE.Group()
  const head = new THREE.Group()
  const leftArmGroup = new THREE.Group()
  const rightArmGroup = new THREE.Group()
  const leftLegGroup = new THREE.Group()
  const rightLegGroup = new THREE.Group()

  // --- 1. HEAD (Faceless, Designer Shades, Hair, Grand Conjurer Hat) ---
  head.position.y = 1.88
  head.scale.setScalar(0.45)

  const headCylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.40, 0.65, 24), matSkin)
  const topDome = new THREE.Mesh(new THREE.SphereGeometry(0.38, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), matSkin)
  topDome.scale.set(1, 0.32, 1)
  topDome.position.y = 0.325
  const bottomDome = new THREE.Mesh(new THREE.SphereGeometry(0.40, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), matSkin)
  bottomDome.scale.set(1, 0.22, 1)
  bottomDome.position.y = -0.325
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.20, 0.14, 16), matSkin)
  neck.position.y = -0.42

  const hairWrap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.41, 0.44, 0.46, 16, 1, true, Math.PI / 3, Math.PI * 1.33),
    matHair
  )
  hairWrap.position.set(0, 0.1, 0)

  const glassesGroup = new THREE.Group()
  glassesGroup.position.set(0, 0.02, 0)
  const lensL = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.16, 0.08), matLens)
  lensL.position.set(-0.16, 0.06, 0.38)
  const lensR = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.16, 0.08), matLens)
  lensR.position.set(0.16, 0.06, 0.38)
  const frameOuter = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.20, 0.06), matFrame)
  frameOuter.position.set(0, 0.06, 0.36)
  const templeL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.58), matFrame)
  templeL.position.set(-0.34, 0.08, 0.13)
  const templeR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.58), matFrame)
  templeR.position.set(0.34, 0.08, 0.13)
  glassesGroup.add(lensL, lensR, frameOuter, templeL, templeR)

  // Grand Conjurer Hat (gold-rimmed brim, mana-gem band, curved spire)
  const hatGroup = new THREE.Group()
  hatGroup.position.set(0, 0.42, 0)

  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.90, 0.06, 10), matHood)
  const brimGold = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.035, 6, 10), matGold)
  brimGold.rotation.x = Math.PI / 2
  brimGold.position.y = 0.01

  const hatBand = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.44, 0.14, 10), matGold)
  hatBand.position.y = 0.09
  const hatGem = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.10), matCrystal)
  hatGem.position.set(0, 0.10, 0.42)
  hatGem.rotation.z = Math.PI / 4
  hatGem.userData.skipOutline = true

  const coneLower = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.43, 0.52, 10), matHood)
  coneLower.position.set(0, 0.38, -0.02)
  coneLower.rotation.x = -0.10

  const coneTip = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.62, 10), matHood)
  coneTip.position.set(0.04, 0.84, -0.14)
  coneTip.rotation.x = -0.34
  coneTip.rotation.z = -0.12

  hatGroup.add(brim, brimGold, hatBand, hatGem, coneLower, coneTip)
  head.add(headCylinder, topDome, bottomDome, neck, hairWrap, glassesGroup, hatGroup)

  // --- 2. TORSO (Arcane Mantle, Layered Robe, Mana Sigil Core) ---
  torso.position.y = 1.15

  const robeCore = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.74, 0.36), matRobeP)
  const robeFront = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.74, 0.38), matRobeB)

  // High arcane collar & shoulder mantle
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.34, 0.22, 8, 1, true, Math.PI * 0.6, Math.PI * 1.8), matRobeDeep)
  collar.position.set(0, 0.42, -0.04)
  const mantle = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.64, 0.22, 8), matRobeB)
  mantle.position.set(0, 0.30, 0)
  const mantleTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.65, 0.05, 8), matGold)
  mantleTrim.position.set(0, 0.20, 0)

  // Arcane chest focus crystal
  const chestFrame = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.05), matGold)
  chestFrame.position.set(0, 0.16, 0.20)
  chestFrame.rotation.z = Math.PI / 4
  const chestGem = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.10, 0.07), matCrystal)
  chestGem.position.set(0, 0.16, 0.21)
  chestGem.rotation.z = Math.PI / 4
  chestGem.userData.skipOutline = true

  // Gold V-neck trim
  const trimL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.46, 0.40), matGold)
  trimL.position.set(-0.16, 0.12, 0)
  trimL.rotation.z = -0.3
  const trimR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.46, 0.40), matGold)
  trimR.position.set(0.16, 0.12, 0)
  trimR.rotation.z = 0.3

  // Waist Sash & Belt
  const sash = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.20, 0.40), matSash)
  sash.position.y = -0.20
  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.08, 0.42), matBelt)
  belt.position.y = -0.20
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.44), matGold)
  buckle.position.y = -0.20
  const pouchL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.16), matBelt)
  pouchL.position.set(-0.39, -0.25, 0)
  const pouchR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.16), matBelt)
  pouchR.position.set(0.39, -0.25, 0)

  // Flowing back robe tail
  const backTail = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.96, 0.06), matRobeDeep)
  backTail.position.set(0, -0.18, -0.24)
  backTail.rotation.x = 0.10

  // Lower Robe (Skirt)
  const skirtGroup = new THREE.Group()
  skirtGroup.position.set(0, -0.35, 0)

  const skirtP = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.68, 0.90, 4), matRobeP)
  skirtP.position.y = -0.45
  skirtP.rotation.y = Math.PI / 4

  const skirtB = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.90, 0.40), matRobeB)
  skirtB.position.set(0, -0.45, 0.28)

  const frontTrimL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.90, 0.42), matGold)
  frontTrimL.position.set(-0.16, -0.45, 0.28)
  frontTrimL.rotation.z = -0.12
  const frontTrimR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.90, 0.42), matGold)
  frontTrimR.position.set(0.16, -0.45, 0.28)
  frontTrimR.rotation.z = 0.12

  const hemTrim = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.08, 0.98), matGold)
  hemTrim.position.y = -0.86

  skirtGroup.add(skirtP, skirtB, hemTrim, frontTrimL, frontTrimR)
  torso.add(
    robeCore, robeFront, collar, mantle, mantleTrim,
    chestFrame, chestGem, trimL, trimR,
    sash, belt, buckle, pouchL, pouchR, backTail, skirtGroup
  )

  // --- 3. ARMS (Arcane Epaulettes + Flared Sleeves) ---
  const armHeight = 0.68
  leftArmGroup.position.set(-0.55, 1.45, 0)
  rightArmGroup.position.set(0.55, 1.45, 0)

  const buildSleeve = isRight => {
    const arm = new THREE.Group()
    const dir = isRight ? 1 : -1

    const epaulette = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.14, 6), matRobeB)
    epaulette.position.set(dir * 0.04, 0.05, 0)
    epaulette.rotation.z = dir * -0.25
    const epauletteRim = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.30, 0.04, 6), matGold)
    epauletteRim.position.set(dir * 0.05, -0.01, 0)
    epauletteRim.rotation.z = dir * -0.25

    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.50, 8), matRobeP)
    sleeve.position.y = -0.20

    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.29, 0.30, 8), matRobeP)
    cuff.position.y = -0.55

    const cuffTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.30, 0.08, 8), matGold)
    cuffTrim.position.y = -0.66

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), matSkin)
    hand.position.y = -armHeight

    arm.add(epaulette, epauletteRim, sleeve, cuff, cuffTrim, hand)
    return arm
  }

  leftArmGroup.add(buildSleeve(false))
  rightArmGroup.add(buildSleeve(true))

  // --- 4. LEGS (Boots under robe) ---
  leftLegGroup.position.set(-0.20, 0.62, 0)
  rightLegGroup.position.set(0.20, 0.62, 0)

  const buildLeg = () => {
    const leg = new THREE.Group()
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.36), matBelt)
    boot.position.set(0, -0.77, 0.02)
    const bootTrim = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.05, 0.37), matSilver)
    bootTrim.position.set(0, -0.70, 0.02)
    leg.add(boot, bootTrim)
    return leg
  }

  leftLegGroup.add(buildLeg())
  rightLegGroup.add(buildLeg())

  // --- 5. WEAPON: CONJURER STAFF + ORBITING MANA CRYSTAL ---
  const staff = new THREE.Group()
  staff.position.set(0, -armHeight, 0.22)

  const s1 = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.035, 0.65, 8), matStaff)
  s1.position.set(0, 0.32, 0)
  s1.rotation.z = 0.04
  const s2 = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.65, 8), matStaff)
  s2.position.set(-0.02, -0.30, 0)
  s2.rotation.z = -0.04
  const s3 = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, 0.65, 8), matStaff)
  s3.position.set(0.02, -0.82, 0)
  s3.rotation.z = 0.04

  const ferrule = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.12, 8), matGold)
  ferrule.position.set(-0.01, 0.64, 0)

  const forkL = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.035, 0.36, 6), matGold)
  forkL.position.set(-0.11, 0.78, 0)
  forkL.rotation.z = 0.42
  const forkR = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.035, 0.42, 6), matGold)
  forkR.position.set(0.12, 0.82, 0)
  forkR.rotation.z = -0.32

  // Faceted Mana Crystal + Orbiting Mana Ring
  const crystalGroup = new THREE.Group()
  crystalGroup.position.set(0, 0.92, 0)

  const cryTop = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.34, 4), matCrystal)
  cryTop.position.y = 0.17
  cryTop.rotation.y = Math.PI / 4
  cryTop.userData.skipOutline = true

  const cryBot = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.34, 4), matCrystal)
  cryBot.position.y = -0.17
  cryBot.rotation.x = Math.PI
  cryBot.rotation.y = Math.PI / 4
  cryBot.userData.skipOutline = true

  const manaRing = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.022, 6, 16), matCrystal)
  manaRing.rotation.x = Math.PI / 2.6
  manaRing.userData.skipOutline = true

  const staffLight = new THREE.PointLight(PALETTE.crystalBlue, 1.4, 4)
  crystalGroup.add(cryTop, cryBot, manaRing, staffLight)

  staff.add(s1, s2, s3, ferrule, forkL, forkR, crystalGroup)
  staff.rotation.x = 0.22
  rightArmGroup.add(staff)

  // --- 6. FLOATING MANA ORBITALS (Mechanical Mana) ---
  const orbitals = new THREE.Group()
  orbitals.position.set(0, 1.55, 0)
  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2
    const shard = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.18, 4), matCrystal)
    shard.position.set(Math.cos(angle) * 0.85, (i % 2 === 0 ? 0.12 : -0.08), Math.sin(angle) * 0.85)
    shard.userData.skipOutline = true
    orbitals.add(shard)
  }
  visualGroup.add(orbitals)

  // --- ASSEMBLY ---
  visualGroup.add(torso, head, leftArmGroup, rightArmGroup, leftLegGroup, rightLegGroup)

  visualGroup.traverse(child => {
    if (child.isMesh && !child.userData.skipOutline) {
      child.castShadow = true
      child.receiveShadow = true
    }
  })

  const nameTag = createNameTag ? createNameTag(playerName) : new THREE.Group()
  if (createNameTag) {
    nameTag.position.y = 3.0
    visualGroup.add(nameTag)
  }

  applyOutlinesToGroup(visualGroup, 0.015, PALETTE.outline)

  return {
    group,
    leftArmGroup,
    rightArmGroup,
    leftLegGroup,
    rightLegGroup,
    torso,
    head,
    nameTag,
    crystalGroup,
    orbitals
  }
}
