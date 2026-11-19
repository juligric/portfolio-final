import { useState } from 'react'

const DESKTOP_BUTTONS = [
  { id: 'about', icon: 'sobre-mi', label: 'sobre_mi.txt', x: -170.77375725618302, y: 27.53844907262656, width: 96, height: 104, iconWidth: 48, iconHeight: 60, labelWidth: 88, fontSize: 14, color: '#2A1F33' },
  { id: 'terminal', icon: 'terminal', label: 'Terminal', x: -44.892035571260095, y: 38.23297951138399, width: 96, height: 104, iconWidth: 64, iconHeight: 48, labelWidth: 88, fontSize: 14, color: '#2A1F33' },
  { id: 'projects', icon: 'proyectos', label: 'Proyectos', x: -175.78411033537637, y: 143.19818109917904, width: 96, height: 104, iconWidth: 64, iconHeight: 56, labelWidth: 88, fontSize: 14, color: '#2A1F33' },
  { id: 'control', icon: 'panel-control', label: 'Panel de control', x: -42.71058321612176, y: 145.22601507295596, width: 96, height: 104, iconWidth: 64, iconHeight: 60, labelWidth: 88, fontSize: 14, color: '#2A1F33' },
  { id: 'titles', icon: 'titulos', label: 'Títulos', x: -173.5690688217747, y: 255.97863857228793, width: 96, height: 104, iconWidth: 64, iconHeight: 56, labelWidth: 88, fontSize: 14, color: '#2A1F33' },
  { id: 'photo', icon: 'photobooth', label: 'Photobooth', x: -41.1477262418631, y: 268.6797397594351, width: 96, height: 104, iconWidth: 64, iconHeight: 44, labelWidth: 88, fontSize: 14, color: '#2A1F33' },
  { id: 'hobbies', icon: 'hobbies', label: 'Hobbies', x: -175.31104815789175, y: 365.2592048165818, width: 96, height: 104, iconWidth: 64, iconHeight: 56, labelWidth: 88, fontSize: 14, color: '#2A1F33' },
  { id: 'skate', icon: 'patin-run', label: 'Patín Run', x: -35.45039065149098, y: 373.2221142828456, width: 96, height: 104, iconWidth: 64, iconHeight: 48, labelWidth: 88, fontSize: 14, color: '#2A1F33' },
  { id: 'contact', icon: 'contacto', label: 'Contacto', x: -173.51409753824828, y: 486.0580979046354, width: 96, height: 104, iconWidth: 64, iconHeight: 44, labelWidth: 76, fontSize: 14, color: '#2A1F33' },
  { id: 'bugs', icon: 'buscabugs', label: 'Buscabugs', x: -42.122287436003354, y: 494.65323658129086, width: 96, height: 104, iconWidth: 64, iconHeight: 36, labelWidth: 88, fontSize: 14, color: '#2A1F33' },
  { id: 'cv', icon: 'cv-pdf', label: 'CV.pdf', x: -169.0341955468108, y: 582.1930367065319, width: 96, height: 104, iconWidth: 48, iconHeight: 60, labelWidth: 88, fontSize: 14, color: '#2A1F33' },
  { id: 'trash', icon: 'papelera', label: 'Papelera', x: 1495.7242091189887, y: 740.1125354607275, width: 96, height: 90, iconWidth: 64, iconHeight: 56, labelWidth: 76, fontSize: 14, color: '#2A1F33' },
]

export default function DesktopIcons({ onOpen }) {
  const [selected, setSelected] = useState('contact')

  return (
    <>
      <nav className="desktop-icons" aria-label="Accesos del escritorio">
        {DESKTOP_BUTTONS.map((button) => (
          <button
            key={button.id}
            className={`desktop-shortcut${selected === button.id ? ' is-selected' : ''}`}
            style={{ left: button.x, top: button.y, width: button.width, height: button.height, '--label-width': `${button.labelWidth}px`, '--label-color': selected === button.id ? '#FFFFFF' : button.color, '--label-size': `${button.fontSize}px` }}
            type="button"
            aria-pressed={selected === button.id}
            onClick={() => setSelected(button.id)}
            onDoubleClick={() => onOpen({ id: button.id, title: button.label })}
            title={button.label}
          >
            <img className="desktop-shortcut-icon" src={`/icons/${button.icon}.svg`} alt="" width={button.iconWidth} height={button.iconHeight} draggable="false" />
            <span className="desktop-shortcut-label">{button.label}</span>
          </button>
        ))}
      </nav>
    </>
  )
}
