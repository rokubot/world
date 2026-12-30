export function attachPreviewControls(element, character) {
  let pointerId = null
  let lastX = 0
  let lastY = 0
  let velocityY = 0
  let velocityX = 0
  let rafId = null

  const applyDamping = () => {
    if (pointerId === null) {
      if (Math.abs(velocityY) > 0.0002 || Math.abs(velocityX) > 0.0002) {
        character.rotation.y += velocityY
        character.rotation.x = Math.max(-0.18, Math.min(0.18, character.rotation.x + velocityX))
        velocityY *= 0.91
        velocityX *= 0.88
      } else {
        velocityY = 0
        velocityX = 0
        rafId = null
        return
      }
    }
    rafId = window.requestAnimationFrame(applyDamping)
  }

  const onPointerDown = event => {
    pointerId = event.pointerId
    lastX = event.clientX
    lastY = event.clientY
    velocityY = 0
    velocityX = 0
    element.setPointerCapture(pointerId)
    if (!rafId) rafId = window.requestAnimationFrame(applyDamping)
  }

  const onPointerMove = event => {
    if (event.pointerId !== pointerId) return
    const dx = (event.clientX - lastX) * 0.011
    const dy = (event.clientY - lastY) * 0.004
    character.rotation.y += dx
    character.rotation.x = Math.max(-0.18, Math.min(0.18, character.rotation.x + dy))
    velocityY = dx * 0.65
    velocityX = dy * 0.45
    lastX = event.clientX
    lastY = event.clientY
  }

  const stopDragging = event => {
    if (event.pointerId !== pointerId) return
    if (element.hasPointerCapture(pointerId)) element.releasePointerCapture(pointerId)
    pointerId = null
  }

  element.addEventListener('pointerdown', onPointerDown)
  element.addEventListener('pointermove', onPointerMove)
  element.addEventListener('pointerup', stopDragging)
  element.addEventListener('pointercancel', stopDragging)

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId)
    element.removeEventListener('pointerdown', onPointerDown)
    element.removeEventListener('pointermove', onPointerMove)
    element.removeEventListener('pointerup', stopDragging)
    element.removeEventListener('pointercancel', stopDragging)
  }
}
