import { useState, useMemo } from 'react'
import { Image as ImageIcon, Calendar, ArrowLeft, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageLayout from '../components/PageLayout'
import { useTranslation } from '../i18n'

export default function PosterArchivePage({ theme }) {
  const t = useTranslation()
  const posters = t.posters || []
  const [selectedYear, setSelectedYear] = useState('All')
  const [lightboxPoster, setLightboxPoster] = useState(null)

  const years = useMemo(() => {
    const uniqueYears = Array.from(
      new Set(posters.map((p) => p.year).filter(Boolean))
    ).sort((a, b) => b.localeCompare(a))
    return ['All', ...uniqueYears]
  }, [posters])

  const filteredPosters = useMemo(() => {
    if (selectedYear === 'All') return posters
    return posters.filter((p) => p.year === selectedYear)
  }, [posters, selectedYear])

  return (
    <PageLayout theme={theme} accentColor="cyan">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <Link
          to="/"
          className={`inline-flex items-center gap-2 text-sm font-medium mb-8 transition-colors ${
            theme === 'light'
              ? 'text-slate-600 hover:text-slate-900'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="mb-10">
          <h1
            className={`text-3xl sm:text-4xl font-bold tracking-tight mb-3 ${
              theme === 'light' ? 'text-slate-900' : 'text-white'
            }`}
          >
            Poster Archive
          </h1>
          <p
            className={`text-base sm:text-lg max-w-2xl ${
              theme === 'light' ? 'text-slate-600' : 'text-slate-300'
            }`}
          >
            Collection of posters from previous years.
          </p>
        </div>

        {/* Year Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {years.map((year) => {
            const active = selectedYear === year
            return (
              <button
                key={year}
                type="button"
                onClick={() => setSelectedYear(year)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  active
                    ? 'bg-cyan-500 text-white shadow-sm'
                    : theme === 'light'
                    ? 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20 border border-white/10'
                }`}
              >
                {year !== 'All' && <Calendar className="w-3.5 h-3.5" />}
                {year}
              </button>
            )
          })}
        </div>

        {/* Poster Grid or Empty State */}
        {filteredPosters.length === 0 ? (
          <div
            className={`rounded-2xl border p-12 text-center ${
              theme === 'light'
                ? 'bg-white/80 border-slate-200 text-slate-600'
                : 'bg-white/5 border-white/10 text-slate-300'
            }`}
          >
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mx-auto mb-4">
              <ImageIcon className="w-7 h-7" />
            </div>
            <h2
              className={`text-lg font-semibold mb-2 ${
                theme === 'light' ? 'text-slate-900' : 'text-white'
              }`}
            >
              No posters yet{selectedYear !== 'All' ? ` for ${selectedYear}` : ''}
            </h2>
            <p className="text-sm max-w-md mx-auto">
              Poster images uploaded from the Admin page will appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPosters.map((poster, idx) => (
              <button
                key={poster.id || idx}
                type="button"
                onClick={() => poster.image && setLightboxPoster(poster)}
                className={`group text-left rounded-2xl border overflow-hidden transition-all hover:-translate-y-1 ${
                  theme === 'light'
                    ? 'bg-white border-slate-200 shadow-sm hover:shadow-md'
                    : 'bg-white/5 border-white/10 hover:border-cyan-400/40'
                }`}
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-slate-900/40 flex items-center justify-center">
                  {poster.image ? (
                    <img
                      src={poster.image}
                      alt={poster.title || 'Poster'}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <ImageIcon className="w-10 h-10 text-slate-400" />
                  )}
                </div>
                <div className="p-4">
                  {poster.year && (
                    <span className="inline-block text-xs font-semibold text-cyan-400 mb-1">
                      {poster.year}
                    </span>
                  )}
                  <h3
                    className={`font-semibold text-base line-clamp-2 ${
                      theme === 'light' ? 'text-slate-900' : 'text-white'
                    }`}
                  >
                    {poster.title || 'Untitled Poster'}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxPoster && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setLightboxPoster(null)}
        >
          <div
            className="relative max-w-3xl w-full max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPoster(null)}
              className="absolute -top-10 right-0 text-white/80 hover:text-white p-1"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={lightboxPoster.image}
              alt={lightboxPoster.title || 'Poster'}
              className="max-h-[80vh] w-auto rounded-xl object-contain shadow-2xl"
            />
            {(lightboxPoster.title || lightboxPoster.year) && (
              <p className="mt-3 text-sm text-white/90 font-medium text-center">
                {lightboxPoster.year ? `[${lightboxPoster.year}] ` : ''}
                {lightboxPoster.title}
              </p>
            )}
          </div>
        </div>
      )}
    </PageLayout>
  )
}
