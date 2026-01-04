import { useState } from 'react'
import GradientGenerator from './components/GradientGenerator'
import ColorPaletteGenerator from './components/ColorPaletteGenerator'
import ColorTools from './components/ColorTools'
import { Palette, GemIcon, Wrench } from 'lucide-react'

function App() {
  const [activeTab, setActiveTab] = useState('gradients')

  const tabs = [
    { id: 'gradients', label: 'Gradient Generator', icon: GemIcon },
    { id: 'palettes', label: 'Color Palettes', icon: Palette },
    { id: 'tools', label: 'Color Tools', icon: Wrench }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-50 to-slate-200">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Gradient & Color Studio
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Create beautiful gradients, generate harmonious color palettes, and explore powerful color manipulation tools
          </p>
          
          <nav className="bg-white/80 backdrop-blur-sm rounded-xl p-2 border border-gray-200/50 shadow-sm inline-flex">
            {tabs.map((tab) => {
              const IconComponent = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md shadow-blue-500/25'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                  }`}
                >
                  <IconComponent size={18} />
                  {tab.label}
                </button>
              )
            })}
          </nav>
        </header>
        
        <div className="animate-fade-in">
          {activeTab === 'gradients' && <GradientGenerator />}
          {activeTab === 'palettes' && <ColorPaletteGenerator />}
          {activeTab === 'tools' && <ColorTools />}
        </div>
      </div>
    </div>
  )
}

export default App