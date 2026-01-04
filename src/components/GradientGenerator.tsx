import { useState } from 'react'
import { Copy, RefreshCw, Download, Eye } from 'lucide-react'

const GradientGenerator = () => {
  const [colors, setColors] = useState(['#3B82F6', '#8B5CF6'])
  const [direction, setDirection] = useState('to right')
  const [gradientType, setGradientType] = useState('linear')

  const directions = [
    { value: 'to right', label: 'Right' },
    { value: 'to left', label: 'Left' },
    { value: 'to bottom', label: 'Bottom' },
    { value: 'to top', label: 'Top' },
    { value: 'to bottom right', label: 'Bottom Right' },
    { value: 'to bottom left', label: 'Bottom Left' },
    { value: 'to top right', label: 'Top Right' },
    { value: 'to top left', label: 'Top Left' }
  ]

  const presetGradients = [
    { name: 'Ocean Blue', colors: ['#667eea', '#764ba2'] },
    { name: 'Sunset', colors: ['#ff9a9e', '#fecfef', '#fecfef'] },
    { name: 'Forest', colors: ['#134e5e', '#71b280'] },
    { name: 'Purple Rain', colors: ['#667eea', '#764ba2'] },
    { name: 'Fire', colors: ['#f093fb', '#f5576c'] },
    { name: 'Cool Sky', colors: ['#a8edea', '#fed6e3'] },
    { name: 'Warm Flame', colors: ['#ff9a9e', '#fad0c4'] },
    { name: 'Night Fade', colors: ['#a18cd1', '#fbc2eb'] }
  ]

  const generateRandomGradient = () => {
    const randomColor = () => {
      const letters = '0123456789ABCDEF'
      let color = '#'
      for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)]
      }
      return color
    }
    
    const numColors = Math.floor(Math.random() * 3) + 2
    const newColors = Array.from({ length: numColors }, () => randomColor())
    setColors(newColors)
  }

  const addColor = () => {
    if (colors.length < 5) {
      setColors([...colors, '#FF6B6B'])
    }
  }

  const removeColor = (index: number) => {
    if (colors.length > 2) {
      setColors(colors.filter((_, i) => i !== index))
    }
  }

  const updateColor = (index: number, color: string) => {
    const newColors = [...colors]
    newColors[index] = color
    setColors(newColors)
  }

  const getGradientCSS = () => {
    const colorString = colors.join(', ')
    if (gradientType === 'radial') {
      return `radial-gradient(circle, ${colorString})`
    }
    return `linear-gradient(${direction}, ${colorString})`
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Eye className="w-6 h-6 text-blue-600" />
            Gradient Preview
          </h2>
          
          <div 
            className="w-full h-64 rounded-lg border border-gray-200/50 shadow-inner animate-gradient-shift bg-400%"
            style={{ background: getGradientCSS() }}
          ></div>
          
          <div className="mt-4 space-y-3">
            <div className="flex gap-2">
              <button
                onClick={() => copyToClipboard(`background: ${getGradientCSS()};`)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Copy size={16} />
                Copy CSS
              </button>
              
              <button
                onClick={generateRandomGradient}
                className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <RefreshCw size={16} />
                Random
              </button>
              
              <button className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors">
                <Download size={16} />
                Export
              </button>
            </div>
            
            <div className="bg-gray-100 rounded-lg p-3 font-mono text-sm text-gray-700">
              background: {getGradientCSS()};
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Preset Gradients</h3>
          <div className="grid grid-cols-2 gap-3">
            {presetGradients.map((preset, index) => (
              <button
                key={index}
                onClick={() => setColors(preset.colors)}
                className="group relative h-16 rounded-lg overflow-hidden border border-gray-200/50 hover:scale-105 transition-transform"
                style={{ background: `linear-gradient(to right, ${preset.colors.join(', ')})` }}
              >
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-medium text-sm">{preset.name}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Gradient Settings</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setGradientType('linear')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    gradientType === 'linear'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Linear
                </button>
                <button
                  onClick={() => setGradientType('radial')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    gradientType === 'radial'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Radial
                </button>
              </div>
            </div>

            {gradientType === 'linear' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Direction</label>
                <select
                  value={direction}
                  onChange={(e) => setDirection(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 outline-none"
                >
                  {directions.map((dir) => (
                    <option key={dir.value} value={dir.value}>
                      {dir.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">Colors</label>
                <button
                  onClick={addColor}
                  disabled={colors.length >= 5}
                  className="text-sm text-blue-600 hover:text-blue-700 disabled:text-gray-400"
                >
                  Add Color
                </button>
              </div>
              
              <div className="space-y-3">
                {colors.map((color, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <input
                      type="color"
                      value={color}
                      onChange={(e) => updateColor(index, e.target.value)}
                      className="w-12 h-10 rounded-lg border border-gray-200 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={color}
                      onChange={(e) => updateColor(index, e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 outline-none font-mono text-sm"
                    />
                    {colors.length > 2 && (
                      <button
                        onClick={() => removeColor(index)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GradientGenerator