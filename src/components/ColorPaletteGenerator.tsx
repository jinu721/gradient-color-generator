import { useState } from 'react'
import { Copy, RefreshCw, Heart, Palette } from 'lucide-react'

const ColorPaletteGenerator = () => {
  const [baseColor, setBaseColor] = useState('#3B82F6')
  const [paletteType, setPaletteType] = useState('complementary')
  const [savedPalettes, setSavedPalettes] = useState<Array<{name: string, colors: string[]}>>([])

  const paletteTypes = [
    { value: 'complementary', label: 'Complementary' },
    { value: 'triadic', label: 'Triadic' },
    { value: 'analogous', label: 'Analogous' },
    { value: 'monochromatic', label: 'Monochromatic' },
    { value: 'tetradic', label: 'Tetradic' },
    { value: 'split-complementary', label: 'Split Complementary' }
  ]

  const hexToHsl = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16) / 255
    const g = parseInt(hex.slice(3, 5), 16) / 255
    const b = parseInt(hex.slice(5, 7), 16) / 255

    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    let h = 0, s = 0, l = (max + min) / 2

    if (max !== min) {
      const d = max - min
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
      
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break
        case g: h = (b - r) / d + 2; break
        case b: h = (r - g) / d + 4; break
      }
      h /= 6
    }

    return [h * 360, s * 100, l * 100]
  }

  const hslToHex = (h: number, s: number, l: number) => {
    h /= 360
    s /= 100
    l /= 100

    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1
      if (t > 1) t -= 1
      if (t < 1/6) return p + (q - p) * 6 * t
      if (t < 1/2) return q
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6
      return p
    }

    let r, g, b

    if (s === 0) {
      r = g = b = l
    } else {
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s
      const p = 2 * l - q
      r = hue2rgb(p, q, h + 1/3)
      g = hue2rgb(p, q, h)
      b = hue2rgb(p, q, h - 1/3)
    }

    const toHex = (c: number) => {
      const hex = Math.round(c * 255).toString(16)
      return hex.length === 1 ? '0' + hex : hex
    }

    return `#${toHex(r)}${toHex(g)}${toHex(b)}`
  }

  const generatePalette = () => {
    const [h, s, l] = hexToHsl(baseColor)
    
    switch (paletteType) {
      case 'complementary':
        return [
          baseColor,
          hslToHex((h + 180) % 360, s, l),
          hslToHex(h, s * 0.7, l * 1.2),
          hslToHex((h + 180) % 360, s * 0.7, l * 1.2),
          hslToHex(h, s * 0.5, l * 0.8)
        ]
      
      case 'triadic':
        return [
          baseColor,
          hslToHex((h + 120) % 360, s, l),
          hslToHex((h + 240) % 360, s, l),
          hslToHex(h, s * 0.6, l * 1.1),
          hslToHex((h + 120) % 360, s * 0.6, l * 1.1)
        ]
      
      case 'analogous':
        return [
          hslToHex((h - 30) % 360, s, l),
          hslToHex((h - 15) % 360, s, l),
          baseColor,
          hslToHex((h + 15) % 360, s, l),
          hslToHex((h + 30) % 360, s, l)
        ]
      
      case 'monochromatic':
        return [
          hslToHex(h, s, Math.max(l * 0.3, 10)),
          hslToHex(h, s, Math.max(l * 0.6, 20)),
          baseColor,
          hslToHex(h, s, Math.min(l * 1.3, 90)),
          hslToHex(h, s, Math.min(l * 1.6, 95))
        ]
      
      case 'tetradic':
        return [
          baseColor,
          hslToHex((h + 90) % 360, s, l),
          hslToHex((h + 180) % 360, s, l),
          hslToHex((h + 270) % 360, s, l),
          hslToHex(h, s * 0.7, l * 1.1)
        ]
      
      case 'split-complementary':
        return [
          baseColor,
          hslToHex((h + 150) % 360, s, l),
          hslToHex((h + 210) % 360, s, l),
          hslToHex(h, s * 0.6, l * 1.2),
          hslToHex((h + 180) % 360, s * 0.5, l * 0.8)
        ]
      
      default:
        return [baseColor]
    }
  }

  const palette = generatePalette()

  const generateRandomColor = () => {
    const letters = '0123456789ABCDEF'
    let color = '#'
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)]
    }
    setBaseColor(color)
  }

  const savePalette = () => {
    const name = `Palette ${savedPalettes.length + 1}`
    setSavedPalettes([...savedPalettes, { name, colors: palette }])
  }

  const copyPalette = () => {
    navigator.clipboard.writeText(palette.join(', '))
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Palette className="w-6 h-6 text-purple-600" />
            Color Palette
          </h2>
          
          <div className="grid grid-cols-5 gap-4 mb-6">
            {palette.map((color, index) => (
              <div key={index} className="space-y-2">
                <div 
                  className="w-full h-24 rounded-lg border border-gray-200/50 shadow-sm cursor-pointer hover:scale-105 transition-transform"
                  style={{ backgroundColor: color }}
                  onClick={() => navigator.clipboard.writeText(color)}
                ></div>
                <div className="text-center">
                  <div className="font-mono text-xs text-gray-600">{color}</div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={copyPalette}
              className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <Copy size={16} />
              Copy Palette
            </button>
            
            <button
              onClick={generateRandomColor}
              className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              <RefreshCw size={16} />
              Random Base
            </button>
            
            <button
              onClick={savePalette}
              className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
            >
              <Heart size={16} />
              Save Palette
            </button>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Palette Preview</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium text-gray-700">UI Elements</h4>
              <div className="space-y-2">
                <button 
                  className="w-full py-2 px-4 rounded-lg font-medium transition-colors"
                  style={{ backgroundColor: palette[0], color: 'white' }}
                >
                  Primary Button
                </button>
                <button 
                  className="w-full py-2 px-4 rounded-lg font-medium transition-colors border-2"
                  style={{ borderColor: palette[1], color: palette[1] }}
                >
                  Secondary Button
                </button>
                <div 
                  className="w-full h-8 rounded-lg"
                  style={{ backgroundColor: palette[2] }}
                ></div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-gray-700">Color Harmony</h4>
              <div 
                className="h-20 rounded-lg"
                style={{ 
                  background: `linear-gradient(to right, ${palette.join(', ')})` 
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Settings</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Base Color</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={baseColor}
                  onChange={(e) => setBaseColor(e.target.value)}
                  className="w-12 h-10 rounded-lg border border-gray-200 cursor-pointer"
                />
                <input
                  type="text"
                  value={baseColor}
                  onChange={(e) => setBaseColor(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 outline-none font-mono text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Palette Type</label>
              <select
                value={paletteType}
                onChange={(e) => setPaletteType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 outline-none"
              >
                {paletteTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {savedPalettes.length > 0 && (
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Saved Palettes</h3>
            <div className="space-y-3">
              {savedPalettes.map((saved, index) => (
                <div key={index} className="space-y-2">
                  <div className="text-sm font-medium text-gray-700">{saved.name}</div>
                  <div className="flex gap-1">
                    {saved.colors.map((color, colorIndex) => (
                      <div
                        key={colorIndex}
                        className="w-8 h-8 rounded border border-gray-200/50"
                        style={{ backgroundColor: color }}
                      ></div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ColorPaletteGenerator