import { useState } from 'react'
import { artworks } from './data/mockData'
import { generateProposalPDF } from './utils/exportPDF'
import { formatPriceFull } from './utils/formatters'

function App() {
  const [selectedIds, setSelectedIds] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)

  const toggleArtwork = (id) => {
    setSelectedIds(prev =>
      prev.includes(id)
        ? prev.filter(i => i !== id)
        : [...prev, id]
    )
  }

  const handleExport = async () => {
    if (selectedIds.length === 0) {
      alert('Please select at least one artwork')
      return
    }
    setIsGenerating(true)
    try {
      const filename = await generateProposalPDF(selectedIds)
      console.log('PDF generated:', filename)
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Error generating PDF')
    }
    setIsGenerating(false)
  }

  const total = artworks
    .filter(a => selectedIds.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0)

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Gallery Proposal Generator</h1>
          <p className="text-gray-600 mt-2">Select artworks to include in your proposal</p>
        </div>

        {/* Selection Summary */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8 flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-500">Selected Works</p>
            <p className="text-2xl font-bold text-gray-900">{selectedIds.length} of 8</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Value</p>
            <p className="text-2xl font-bold text-primary-500">{formatPriceFull(total)}</p>
          </div>
          <button
            onClick={handleExport}
            disabled={selectedIds.length === 0 || isGenerating}
            className="bg-primary-500 hover:bg-primary-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded-lg transition-colors"
          >
            {isGenerating ? 'Generating...' : 'Export PDF'}
          </button>
        </div>

        {/* Artwork Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {artworks.map(artwork => {
            const isSelected = selectedIds.includes(artwork.id)
            return (
              <div
                key={artwork.id}
                onClick={() => toggleArtwork(artwork.id)}
                className={`bg-white rounded-lg shadow-sm overflow-hidden cursor-pointer transition-all hover:shadow-md ${
                  isSelected ? 'ring-2 ring-primary-500' : ''
                }`}
              >
                {/* Image */}
                <div className="h-40 bg-gray-200 flex items-center justify-center relative overflow-hidden">
                  <img
                    src={artwork.imageUrl}
                    alt={artwork.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none'
                    }}
                  />
                  {isSelected && (
                    <div className="absolute top-2 right-2 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center shadow-md">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <p className="font-medium text-gray-900 truncate">{artwork.artist}</p>
                  <p className="text-sm text-gray-500 truncate italic">{artwork.title}</p>
                  <p className="text-sm font-medium text-primary-500 mt-2">{artwork.priceFormatted}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Instructions */}
        <p className="text-center text-gray-400 mt-8 text-sm">
          Click artworks to select/deselect, then click "Export PDF" to generate your proposal
        </p>
      </div>
    </div>
  )
}

export default App
