import { useState } from 'react'
import { Copy, Eye, Pipette, Shuffle } from 'lucide-react'

const ColorTools = () => {
  const [inputColor, setInputColor] = useState('#3B82F6')
  const [contrastColor, setContrastColor] = useState('#FFFFFF')

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null
  }

  const rgbToHex = (r: number, g: number, b: number) => {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)
  }

  const hexToHsl = (hex: string) => {
    const rgb = hexToRgb(hex)
    if (!rgb) return null

    const r = rgb.r / 255
    const g = rgb.g / 255
    const b = rgb.b / 255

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

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    }
  }

  const getContrastRatio = (color1: string, color2: string) => {
    const getLuminance = (hex: string) => {
      const rgb = hexToRgb(hex)
      if (!rgb) return 0

      const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(c => {
        c = c / 255
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
      })

      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }

    const lum1 = getLuminance(color1)
    const lum2 = getLuminance(color2)
    const brightest = Math.max(lum1, lum2)
    const darkest = Math.min(lum1, lum2)

    return (brightest + 0.05) / (darkest + 0.05)
  }

  const generateShades = (baseColor: string) => {
    const hsl = hexToHsl(baseColor)
    if (!hsl) return []

    const shades = []
    for (let i = 0; i <= 10; i++) {
      const lightness = Math.max(5, Math.min(95, hsl.l + (i - 5) * 15))
      const rgb = hslToRgb(hsl.h, hsl.s, lightness)
      shades.push(rgbToHex(rgb.r, rgb.g, rgb.b))
    }
    return shades
  }

  const hslToRgb = (h: number, s: number, l: number) => {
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

    return {
      r: Math.round(r * 255),
      g: Math.round(g * 255),
      b: Math.round(b * 255)
    }
  }

  const rgb = hexToRgb(inputColor)
  const hsl = hexToHsl(inputColor)
  const contrastRatio = getContrastRatio(inputColor, contrastColor)
  const shades = generateShades(inputColor)

  const getContrastLevel = (ratio: number) => {
    if (ratio >= 7) return { level: 'AAA', color: 'text-green-600' }
    if (ratio >= 4.5) return { level: 'AA', color: 'text-yellow-600' }
    if (ratio >= 3) return { level: 'AA Large', color: 'text-orange-600' }
    return { level: 'Fail', color: 'text-red-600' }
  }

  const contrastLevel = getContrastLevel(contrastRatio)

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Pipette className="w-6 h-6 text-green-600" />
            Color Analyzer
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Input Color</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={inputColor}
                  onChange={(e) => setInputColor(e.target.value)}
                  className="w-12 h-10 rounded-lg border border-gray-200 cursor-pointer"
                />
                <input
                  type="text"
                  value={inputColor}
                  onChange={(e) => setInputColor(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 outline-none font-mono text-sm"
                />
              </div>
            </div>

            <div 
              className="w-full h-32 rounded-lg border border-gray-200/50"
              style={{ backgroundColor: inputColor }}
            ></div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-medium text-gray-700">RGB</h4>
                <div className="space-y-1 text-sm font-mono">
                  <div className="flex justify-between">
                    <span>R:</span>
                    <span>{rgb?.r}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>G:</span>
                    <span>{rgb?.g}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>B:</span>
                    <span>{rgb?.b}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium text-gray-700">HSL</h4>
                <div className="space-y-1 text-sm font-mono">
                  <div className="flex justify-between">
                    <span>H:</span>
                    <span>{hsl?.h}°</span>
                  </div>
                  <div className="flex justify-between">
                    <span>S:</span>
                    <span>{hsl?.s}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>L:</span>
                    <span>{hsl?.l}%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium text-gray-700">Format Conversions</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between bg-gray-50 rounded-lg p-2">
                  <span className="font-mono text-sm">HEX: {inputColor}</span>
                  <button 
                    onClick={() => navigator.clipboard.writeText(inputColor)}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    <Copy size={14} />
                  </button>
                </div>
                <div className="flex items-center justify-between bg-gray-50 rounded-lg p-2">
                  <span className="font-mono text-sm">RGB: rgb({rgb?.r}, {rgb?.g}, {rgb?.b})</span>
                  <button 
                    onClick={() => navigator.clipboard.writeText(`rgb(${rgb?.r}, ${rgb?.g}, ${rgb?.b})`)}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    <Copy size={14} />
                  </button>
                </div>
                <div className="flex items-center justify-between bg-gray-50 rounded-lg p-2">
                  <span className="font-mono text-sm">HSL: hsl({hsl?.h}, {hsl?.s}%, {hsl?.l}%)</span>
                  <button 
                    onClick={() => navigator.clipboard.writeText(`hsl(${hsl?.h}, ${hsl?.s}%, ${hsl?.l}%)`)}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    <Copy size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Eye className="w-5 h-5 text-blue-600" />
            Contrast Checker
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Background Color</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={contrastColor}
                  onChange={(e) => setContrastColor(e.target.value)}
                  className="w-12 h-10 rounded-lg border border-gray-200 cursor-pointer"
                />
                <input
                  type="text"
                  value={contrastColor}
                  onChange={(e) => setContrastColor(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 outline-none font-mono text-sm"
                />
              </div>
            </div>

            <div 
              className="w-full h-20 rounded-lg border border-gray-200/50 flex items-center justify-center text-lg font-semibold"
              style={{ 
                backgroundColor: contrastColor,
                color: inputColor
              }}
            >
              Sample Text
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Contrast Ratio:</span>
                <span className="font-mono">{contrastRatio.toFixed(2)}:1</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium">WCAG Level:</span>
                <span className={`font-semibold ${contrastLevel.color}`}>
                  {contrastLevel.level}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Shuffle className="w-5 h-5 text-purple-600" />
            Color Shades
          </h3>
          
          <div className="grid grid-cols-6 gap-2">
            {shades.map((shade, index) => (
              <div key={index} className="space-y-1">
                <div 
                  className="w-full h-16 rounded-lg border border-gray-200/50 cursor-pointer hover:scale-105 transition-transform"
                  style={{ backgroundColor: shade }}
                  onClick={() => navigator.clipboard.writeText(shade)}
                ></div>
                <div className="text-xs font-mono text-center text-gray-600">
                  {shade.slice(1)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Color Accessibility</h3>
          
          <div className="space-y-3">
            <div className="bg-gray-50 rounded-lg p-3">
              <h4 className="font-medium text-gray-700 mb-2">WCAG Guidelines</h4>
              <div className="space-y-1 text-sm text-gray-600">
                <div>• AAA: 7:1 (Enhanced)</div>
                <div>• AA: 4.5:1 (Standard)</div>
                <div>• AA Large: 3:1 (Large text)</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-3">
              <h4 className="font-medium text-gray-700 mb-2">Color Blindness</h4>
              <div className="grid grid-cols-3 gap-2">
                <div className="text-center">
                  <div 
                    className="w-full h-8 rounded mb-1"
                    style={{ backgroundColor: inputColor, filter: 'grayscale(100%)' }}
                  ></div>
                  <div className="text-xs text-gray-600">Grayscale</div>
                </div>
                <div className="text-center">
                  <div 
                    className="w-full h-8 rounded mb-1"
                    style={{ backgroundColor: inputColor, filter: 'hue-rotate(180deg)' }}
                  ></div>
                  <div className="text-xs text-gray-600">Protanopia</div>
                </div>
                <div className="text-center">
                  <div 
                    className="w-full h-8 rounded mb-1"
                    style={{ backgroundColor: inputColor, filter: 'sepia(100%)' }}
                  ></div>
                  <div className="text-xs text-gray-600">Deuteranopia</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ColorTools