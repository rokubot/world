import { ARCHETYPE_DEFINITIONS } from './characterDefinitions.js'

const ARCHETYPE_ICONS = {
  warrior: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14.5 17.5 3 6V3h3l11.5 11.5" />
      <path d="M13 19l6-6" />
      <path d="M16 16l4 4" />
      <path d="M19 21l2-2" />
      <path d="M9.5 17.5 21 6V3h-3L6.5 14.5" />
      <path d="M11 19l-6-6" />
      <path d="M8 16l-4 4" />
      <path d="M5 21l-2-2" />
    </svg>
  `,
  mage: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 2l3.5 5.5L12 13 8.5 7.5 12 2z" />
      <path d="M12 13v9" />
      <path d="M8 18h8" />
      <ellipse cx="12" cy="7.5" rx="7" ry="2.2" transform="rotate(-18 12 7.5)" />
    </svg>
  `
}

export function getArchetypeIconMarkup(id) {
  return ARCHETYPE_ICONS[id] ?? ''
}

export function createArchetypeSelector({ onSelect, onPreview }) {
  const element = document.createElement('div')
  element.className = 'character-selection__choices'
  element.setAttribute('role', 'radiogroup')
  element.setAttribute('aria-label', 'Choose an archetype')

  const buttons = new Map()
  let currentPreviewed = null

  for (const archetype of ARCHETYPE_DEFINITIONS) {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'character-selection__choice'
    button.dataset.archetype = archetype.id
    button.setAttribute('role', 'radio')
    button.setAttribute('aria-checked', 'false')

    const topRow = document.createElement('div')
    topRow.className = 'character-selection__choice-top'

    const icon = document.createElement('span')
    icon.className = 'character-selection__choice-icon'
    icon.innerHTML = getArchetypeIconMarkup(archetype.id)

    const heading = document.createElement('div')
    heading.className = 'character-selection__choice-heading'

    const titleLine = document.createElement('div')
    titleLine.className = 'character-selection__choice-title-line'

    const title = document.createElement('span')
    title.className = 'character-selection__choice-name'
    title.textContent = archetype.name

    const role = document.createElement('span')
    role.className = 'character-selection__choice-role'
    role.textContent = archetype.title

    titleLine.append(title, role)

    const weapon = document.createElement('span')
    weapon.className = 'character-selection__choice-weapon'
    weapon.textContent = archetype.weapon

    heading.append(titleLine, weapon)
    topRow.append(icon, heading)

    const descriptionEl = document.createElement('p')
    descriptionEl.className = 'character-selection__choice-description'
    descriptionEl.textContent = archetype.description

    const abilities = document.createElement('div')
    abilities.className = 'character-selection__abilities'
    for (const abilityName of archetype.abilities) {
      const pill = document.createElement('span')
      pill.className = 'character-selection__ability'
      pill.textContent = abilityName
      abilities.appendChild(pill)
    }

    const stats = document.createElement('div')
    stats.className = 'character-selection__stats'
    for (const stat of archetype.stats) {
      const row = document.createElement('div')
      row.className = 'character-selection__stat'

      const label = document.createElement('span')
      label.className = 'character-selection__stat-label'
      label.textContent = stat.label

      const track = document.createElement('div')
      track.className = 'character-selection__stat-track'
      const fill = document.createElement('div')
      fill.className = 'character-selection__stat-fill'
      fill.style.setProperty('--stat-value', `${stat.value}%`)
      track.appendChild(fill)

      const value = document.createElement('span')
      value.className = 'character-selection__stat-value'
      value.textContent = String(stat.value)

      row.append(label, track, value)
      stats.appendChild(row)
    }

    button.append(topRow, descriptionEl, abilities, stats)

    button.addEventListener('pointerenter', () => onPreview(archetype.id))
    button.addEventListener('focus', () => onPreview(archetype.id))
    button.addEventListener('click', () => {
      if (currentPreviewed === archetype.id) {
        onSelect(archetype.id)
      } else {
        onPreview(archetype.id)
      }
    })

    element.appendChild(button)
    buttons.set(archetype.id, button)
  }

  function setPreviewed(id) {
    currentPreviewed = id
    buttons.forEach((button, buttonId) => {
      const active = buttonId === id
      button.classList.toggle('is-previewed', active)
      button.setAttribute('aria-checked', String(active))
    })
  }

  return { element, setPreviewed }
}
