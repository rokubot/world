import * as THREE from 'three'
import { PALETTE } from '../../palette.js'
import { getToonMaterial, applyOutlinesToGroup } from '../../materials.js'

/**
 * Builds the Warrior (Augmenter) character model.
 * Faceless with eyewear, layered heavy armour, battle mantle, and mana-infused greatsword.
 */
export function createWarrior(playerName, createNameTag) {
  const group = new THREE.Group()
  group.name = `Warrior_${playerName}`

  const visualGroup = new THREE.Group()
  visualGroup.name = 'CharacterVisuals'
  visualGroup.position.y = 0.25
  group.add(visualGroup)

  // --- MATERIALS (all sourced from PALETTE) ---
  const matMaroon = getToonMaterial(PALETTE.armourMaroon)
  const matCrimson = getToonMaterial(PALETTE.armourCrimson)
  const matGrey = getToonMaterial(PALETTE.plateGrey)
  const matPlateLight = getToonMaterial(PALETTE.plateLight)
  const matDark = getToonMaterial(PALETTE.gauntletDark)
  const matTan = getToonMaterial(PALETTE.armourTrimTan)
  const matBrown = getToonMaterial(PALETTE.leatherBrown)
  const matHair = getToonMaterial(PALETTE.hairBrown)
  const matSkin = getToonMaterial(PALETTE.skinTone)
  const matFrame = getToonMaterial(PALETTE.shadesFrame)
  const matLens = getToonMaterial(PALETTE.shadesLens)
  const matBlade = getToonMaterial(PALETTE.bladeGrey)
  const matBladeEdge = getToonMaterial(PALETTE.bladeEdge)
  const matRed = getToonMaterial(PALETTE.gemRed)
  const matGold = getToonMaterial(PALETTE.pommelGold)
  const matManaCore = getToonMaterial(PALETTE.manaEmber, {
    emissive: PALETTE.manaEmber,
    emissiveIntensity: 0.75
  })

  // --- RIGGING GROUPS ---
  const torso = new THREE.Group()
  const head = new THREE.Group()
  const leftArmGroup = new THREE.Group()
  const rightArmGroup = new THREE.Group()
  const leftLegGroup = new THREE.Group()
  const rightLegGroup = new THREE.Group()

  // --- 1. HEAD (Faceless with Designer Shades + Dynamic Hair) ---
  head.position.y = 1.98

  const headBase = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.23, 0.44, 8), matSkin)
  headBase.position.y = -0.1

  const glassesGroup = new THREE.Group()
  glassesGroup.position.set(0, -0.05, 0)
  glassesGroup.scale.setScalar(0.52)

  const lensL = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.16, 0.08), matLens)
  lensL.position.set(-0.16, 0.06, 0.38)
  const lensR = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.16, 0.08), matLens)
  lensR.position.set(0.16, 0.06, 0.38)
  const frameOuter = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.20, 0.06), matFrame)
  frameOuter.position.set(0, 0.06, 0.36)
  const templeL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.58), matFrame)
  templeL.position.set(-0.34, 0.08, 0.13)
  const templeR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.58), matFrame)
  templeR.position.set(0.34, 0.08, 0.13)
  glassesGroup.add(lensL, lensR, frameOuter, templeL, templeR)

  // Swept-back anime warrior hair
  const hairBase = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.19, 0.50), matHair)
  hairBase.position.set(0, 0.17, -0.02)
  const hairLock1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.32), matHair)
  hairLock1.position.set(-0.09, 0.26, 0.12)
  hairLock1.rotation.set(0.25, 0, -0.35)
  const hairLock2 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.30), matHair)
  hairLock2.position.set(0.12, 0.21, 0.14)
  hairLock2.rotation.set(0.2, 0, 0.3)
  const hairSpikesBack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.22), matHair)
  hairSpikesBack.position.set(0, 0.12, -0.25)
  hairSpikesBack.rotation.x = -0.2
  const hairCrest = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.34), matHair)
  hairCrest.position.set(0, 0.28, -0.08)
  hairCrest.rotation.x = -0.25

  head.add(headBase, glassesGroup, hairBase, hairLock1, hairLock2, hairSpikesBack, hairCrest)

  // --- 2. TORSO (V-Tapered Heavy Breastplate, Gorget, Mana Core, Battle Mantle) ---
  torso.position.y = 1.16

  const tunic = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.74, 0.38), matMaroon)

  // Layered chest armour
  const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.44, 0.46), matGrey)
  chestPlate.position.set(0, 0.18, 0.02)
  const chestBevelL = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 0.08), matPlateLight)
  chestBevelL.position.set(-0.20, 0.19, 0.24)
  chestBevelL.rotation.y = -0.14
  const chestBevelR = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 0.08), matPlateLight)
  chestBevelR.position.set(0.20, 0.19, 0.24)
  chestBevelR.rotation.y = 0.14

  const chestLowerPlate = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.24, 0.46), matGrey)
  chestLowerPlate.position.set(0, -0.12, 0.02)
  const chestRidge = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.44, 0.06), matDark)
  chestRidge.position.set(0, 0.17, 0.26)

  // Augmenter Mana Core on sternum
  const coreHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 6), matGold)
  coreHousing.rotation.x = Math.PI / 2
  coreHousing.position.set(0, 0.20, 0.27)
  const manaCore = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.08, 6), matManaCore)
  manaCore.rotation.x = Math.PI / 2
  manaCore.position.set(0, 0.20, 0.28)
  manaCore.userData.skipOutline = true

  // Armoured high gorget collar
  const gorget = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.34, 0.14, 8), matDark)
  gorget.position.set(0, 0.42, 0.01)
  const gorgetRim = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.07, 0.48), matGold)
  gorgetRim.position.set(0, 0.39, 0.01)

  // Belt, buckle, pouches, and side hip tassets
  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.13, 0.43), matBrown)
  belt.position.y = -0.30
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.07), matGold)
  buckle.position.set(0, -0.30, 0.22)
  const beltStrap = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.09, 0.05), matTan)
  beltStrap.position.set(0, -0.18, 0.25)
  beltStrap.rotation.z = -0.18

  const tassetL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.34, 0.38), matGrey)
  tassetL.position.set(-0.44, -0.42, 0.02)
  tassetL.rotation.z = -0.16
  const tassetR = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.34, 0.38), matGrey)
  tassetR.position.set(0.44, -0.42, 0.02)
  tassetR.rotation.z = 0.16

  // Front tabard
  const tabardGroup = new THREE.Group()
  tabardGroup.position.set(0, -0.30, 0.23)
  const tabard = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.74, 0.05), matCrimson)
  tabard.position.y = -0.34
  const tabardTrim = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.07, 0.06), matGold)
  tabardTrim.position.y = -0.69
  const tabardSideL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.56, 0.06), matTan)
  tabardSideL.position.set(-0.18, -0.35, 0.01)
  const tabardSideR = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.56, 0.06), matTan)
  tabardSideR.position.set(0.18, -0.35, 0.01)
  tabardGroup.add(tabard, tabardTrim, tabardSideL, tabardSideR)

  // Battle half-cape / mantle on back
  const mantle = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.92, 0.06), matCrimson)
  mantle.position.set(0, -0.08, -0.28)
  mantle.rotation.x = 0.12
  const mantleTrim = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.08, 0.07), matGold)
  mantleTrim.position.set(0, -0.52, -0.33)
  mantleTrim.rotation.x = 0.12

  torso.add(
    tunic, chestPlate, chestBevelL, chestBevelR, chestLowerPlate, chestRidge,
    coreHousing, manaCore, gorget, gorgetRim,
    belt, beltStrap, buckle, tassetL, tassetR, tabardGroup, mantle, mantleTrim
  )

  // --- 3. ARMS (Layered Spiked Pauldrons + Vambraces + Gauntlets) ---
  const armHeight = 0.68
  leftArmGroup.position.set(-0.58, 1.46, 0)
  rightArmGroup.position.set(0.58, 1.46, 0)

  const buildArm = isRight => {
    const arm = new THREE.Group()
    const dir = isRight ? 1 : -1

    const sleeve = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.36, 0.25), matMaroon)
    sleeve.position.y = -0.15

    const bracer = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.32, 0.29), matGrey)
    bracer.position.y = -0.45
    const bracerRidge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.28, 0.32), matGold)
    bracerRidge.position.set(dir * 0.12, -0.45, 0)

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.24), matDark)
    hand.position.y = -armHeight

    // Dual-layer heroic pauldron
    const pauldron = new THREE.Mesh(
      new THREE.BoxGeometry(isRight ? 0.52 : 0.48, 0.34, 0.48),
      matGrey
    )
    pauldron.position.set(dir * 0.10, 0.14, 0)
    pauldron.rotation.z = dir * -0.26

    const pauldronUpper = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.18, 0.42), matPlateLight)
    pauldronUpper.position.set(dir * 0.08, 0.28, 0)
    pauldronUpper.rotation.z = dir * -0.32

    const pauldronRim = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.07, 0.50), matGold)
    pauldronRim.position.set(dir * 0.11, -0.02, 0.01)
    pauldronRim.rotation.z = dir * -0.26

    const pauldronSpike = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.24, 4), matGold)
    pauldronSpike.position.set(dir * 0.26, 0.36, 0)
    pauldronSpike.rotation.z = dir * -0.55

    arm.add(sleeve, bracer, bracerRidge, hand, pauldron, pauldronUpper, pauldronRim, pauldronSpike)
    return arm
  }

  leftArmGroup.add(buildArm(false))
  rightArmGroup.add(buildArm(true))

  // --- 4. LEGS (Heavy Greaves + Knee Crests + Sabatons) ---
  leftLegGroup.position.set(-0.21, 0.62, 0)
  rightLegGroup.position.set(0.21, 0.62, 0)

  const buildLeg = () => {
    const leg = new THREE.Group()

    const trouser = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.45, 0.31), matMaroon)
    trouser.position.y = -0.20

    const greave = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.36, 0.35), matGrey)
    greave.position.y = -0.55

    const kneePlate = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.38), matDark)
    kneePlate.position.set(0, -0.39, 0.04)
    const kneeCrest = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 0.08), matGold)
    kneeCrest.position.set(0, -0.38, 0.22)

    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.16, 0.40), matBrown)
    boot.position.set(0, -0.77, 0.03)

    const toeCap = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 0.17), matGrey)
    toeCap.position.set(0, -0.79, 0.17)

    leg.add(trouser, greave, kneePlate, kneeCrest, boot, toeCap)
    return leg
  }

  leftLegGroup.add(buildLeg())
  rightLegGroup.add(buildLeg())

  // --- 5. WEAPON: AUGMENTER GREATSWORD ---
  const sword = new THREE.Group()
  sword.position.set(0.02, -armHeight, 0.12)

  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.42, 8), matBrown)
  const pommel = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.16), matGold)
  pommel.position.y = 0.22

  // Winged crossguard
  const guard = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.11, 0.16), matDark)
  guard.position.y = -0.20
  const guardWingL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.12), matGold)
  guardWingL.position.set(-0.34, -0.24, 0)
  guardWingL.rotation.z = 0.4
  const guardWingR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.12), matGold)
  guardWingR.position.set(0.34, -0.24, 0)
  guardWingR.rotation.z = -0.4

  const gem = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.13, 0.18), matRed)
  gem.position.y = -0.20

  // Broad beveled blade with glowing mana fuller
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.30, 1.38, 0.06), matBlade)
  blade.position.y = -0.94
  const bladeEdge = new THREE.Mesh(new THREE.BoxGeometry(0.34, 1.26, 0.025), matBladeEdge)
  bladeEdge.position.y = -0.92
  const bladeTip = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.34, 4), matBladeEdge)
  bladeTip.rotation.x = Math.PI
  bladeTip.rotation.y = Math.PI / 4
  bladeTip.position.y = -1.76
  const bladeRunes = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.85, 0.075), matManaCore)
  bladeRunes.position.y = -0.74
  bladeRunes.userData.skipOutline = true

  sword.add(grip, pommel, guard, guardWingL, guardWingR, gem, blade, bladeEdge, bladeTip, bladeRunes)

  // Ready heroic angle
  sword.rotation.y = Math.PI / 2
  sword.rotation.x = -0.22
  rightArmGroup.add(sword)

  // --- ASSEMBLY ---
  visualGroup.add(torso, head, leftArmGroup, rightArmGroup, leftLegGroup, rightLegGroup)

  visualGroup.traverse(child => {
    if (child.isMesh && !child.userData.skipOutline) {
      child.castShadow = true
      child.receiveShadow = true
    }
  })

  if (createNameTag) {
    const nameTag = createNameTag(playerName)
    nameTag.position.y = 3.0
    visualGroup.add(nameTag)
  }

  applyOutlinesToGroup(visualGroup, 0.015, PALETTE.outline)

  return { group, leftArmGroup, rightArmGroup, leftLegGroup, rightLegGroup, torso, head, sword }
}
