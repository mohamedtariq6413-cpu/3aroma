import React from 'react'
import { CHARACTERS } from '../../utils/constants'

export default function CharacterSelector({ selected, onSelect }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {Object.values(CHARACTERS).map(char => (
        <button
          key={char.id}
          type="button"
          onClick={() => onSelect(char.id)}
          className={`p-4 rounded-lg border-2 text-left transition-all duration-200 relative overflow-hidden
            ${selected === char.id
              ? 'bg-opacity-20 scale-[1.02]'
              : 'border-gray-800 bg-dark-800 hover:border-gray-600'}`}
          style={selected === char.id
            ? { borderColor: char.color, boxShadow: `0 0 15px ${char.color}44`, background: `${char.color}11` }
            : {}}
        >
          {selected === char.id && (
            <div className="absolute top-2 right-2 text-xs font-cyber" style={{ color: char.color }}>✓</div>
          )}
          <div className="text-3xl mb-2">{char.emoji}</div>
          <h3 className="font-cyber font-bold text-sm" style={{ color: char.color }}>{char.name}</h3>
          <p className="text-xs text-gray-500 mb-2">{char.title}</p>
          <p className="text-xs text-gray-400 leading-relaxed mb-3">{char.description}</p>
          {/* Stats mini bars */}
          <div className="space-y-1">
            {Object.entries(char.stats).map(([stat, val]) => (
              <div key={stat} className="flex items-center gap-2">
                <span className="text-xs text-gray-600 w-14 capitalize">{stat}</span>
                <div className="flex-1 h-1 bg-dark-700 rounded overflow-hidden">
                  <div
                    className="h-full rounded"
                    style={{ width: `${(val / 20) * 100}%`, background: char.color, boxShadow: `0 0 4px ${char.color}` }}
                  />
                </div>
                <span className="text-xs text-gray-500 w-4">{val}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-600 mt-2 italic">⚡ {char.special}</p>
        </button>
      ))}
    </div>
  )
}
