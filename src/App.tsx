import { Suspense, useMemo, useState, lazy } from 'react'
import { Link, Route, Routes} from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import './App.css'
import logo from './assets/logo.svg'
import BrowserMenu from './components/BrowserMenu'
import LanguageSwitcher from './components/LanguageSwitcher'
import {
  EXPERIMENTS,
  PLAYABLE_EXPERIMENTS,
  experimentPath,
  type ExperimentLevel,
} from './experiments/registry'

const AboutPage = lazy(() => import('./pages/About'))
const CreatorsPage = lazy(() => import('./pages/Creators'))
const NotFound = lazy(() => import('./pages/NotFound'))


function HomePage() {
  const { t } = useTranslation();
  return (
    <div className="hero-stage page-enter">
      <div
        style={{
          textAlign: 'center',
          color: '#fff',
          pointerEvents: 'auto',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2.8vw',
        }}
      >
        <div className="hero-lede">
          <p className="hero-lede__eyebrow">{t('home.welcome')}</p>
          <h1>
            {t('home.title')}
            <br />
            {t('home.subtitle')}
          </h1>
          <p className="hero-lede__description">
            {t('home.description')}
          </p>
          <div className="hero-lede__actions">
            <Link to="/experiments" className="gradient-button">
              <span>{t('home.start_experiment')}</span>
            </Link>
            <Link to="/about" className="ghost-button">
              <span>{t('home.learn_more')}</span>
            </Link>
          </div>
        </div>

  <BrowserMenu />
      </div>
    </div>
  )
}



function ExperimentsPage() {
  const { t } = useTranslation();
  const levels: Array<'All' | ExperimentLevel> = ['All', 'Beginner', 'Intermediate', 'Advanced']
  const [activeLevel, setActiveLevel] = useState<'All' | ExperimentLevel>('All')
  const [query, setQuery] = useState('')
  const [focusFilter, setFocusFilter] = useState<'All' | string>('All')

  const focusAreas = useMemo(() => {
    const unique = new Set(EXPERIMENTS.map((experiment) => experiment.focus))
    return ['All', ...Array.from(unique)]
  }, [])

  const visibleExperiments = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return EXPERIMENTS.filter((experiment) => {
      const matchesLevel = activeLevel === 'All' || experiment.level === activeLevel
      const matchesFocus = focusFilter === 'All' || experiment.focus === focusFilter
      if (!normalizedQuery) {
        return matchesLevel && matchesFocus
      }
      // Search in translated content if possible, but for now search in original English data
      // Ideally we should search in translated data
      const title = t(`experiments.${experiment.id}.title`, experiment.title)
      const summary = t(`experiments.${experiment.id}.summary`, experiment.summary)
      const haystack = [title, summary, experiment.focus, experiment.tags.join(' ')].join(' ').toLowerCase()
      return matchesLevel && matchesFocus && haystack.includes(normalizedQuery)
    })
  }, [activeLevel, focusFilter, query, t])

  return (
    <div className="experiments-page page-enter">
      <header className="experiments-page__hero">
        <p className="experiments-page__eyebrow">{t('experiments_page.eyebrow')}</p>
        <h1>{t('experiments_page.title')}</h1>
        <p className="experiments-page__lede">
          {t('experiments_page.lede')}
        </p>
        <div className="experiments-page__filters" role="group" aria-label={t('experiments_page.level_filter')}>
          {levels.map((level) => (
            <button
              key={level}
              type="button"
              aria-pressed={activeLevel === level}
              className={`experiments-page__filter ${activeLevel === level ? 'is-active' : ''}`}
              onClick={() => setActiveLevel(level)}
            >
              {level === 'All' ? t('experiments_page.all') : t(`common.${level.toLowerCase()}`)}
            </button>
          ))}
        </div>

        <div className="experiments-search">
          <label className="experiments-search__label">
            <span className="experiments-search__label-text">{t('experiments_page.search_label')}</span>
            <div className="experiments-search__input">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.7"
                />
                <path
                  d="M20 20l-4-4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.7"
                />
              </svg>
              <input
                type="search"
                placeholder={t('experiments_page.search_placeholder')}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
          </label>
          <div className="experiments-search__chips" role="group" aria-label={t('experiments_page.focus_filter')}>
            {focusAreas.map((area) => (
              <button
                key={area}
                type="button"
                aria-pressed={focusFilter === area}
                className={`experiments-search__chip ${focusFilter === area ? 'is-active' : ''}`}
                onClick={() => setFocusFilter(area)}
              >
                {area === 'All' ? t('experiments_page.all') : area}
              </button>
            ))}
          </div>
        </div>
      </header>

      <p className="experiments-page__count">{visibleExperiments.length} {t('experiments_page.matches')}</p>

      {visibleExperiments.length === 0 ? (
        <div className="experiments-page__empty">{t('experiments_page.empty')}</div>
      ) : (
        <div className="experiments-page__grid">
          {visibleExperiments.map((experiment) => (
            <article key={experiment.id} className="experiment-card">
              <div className="experiment-card__meta">
                <span className={`experiment-card__level level-${experiment.level.toLowerCase()}`}>{t(`common.${experiment.level.toLowerCase()}`)}</span>
                <span className="experiment-card__duration">{experiment.duration}</span>
                {experiment.status !== 'live' && (
                  <span className="experiment-card__status">{t('experiments_page.coming_soon')}</span>
                )}
              </div>
              <h2>{t(`experiments.${experiment.id}.title`, experiment.title)}</h2>
              <p>{t(`experiments.${experiment.id}.summary`, experiment.summary)}</p>
              <div className="experiment-card__footer">
                <span className="experiment-card__focus">{experiment.focus}</span>
                <div className="experiment-card__tags">
                  {experiment.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
              {experiment.status === 'live' && experiment.component ? (
                <Link to={experimentPath(experiment.id)} className="experiment-card__cta">
                  {t('experiments_page.launch')}
                  <span aria-hidden="true">↗</span>
                </Link>
              ) : (
                <span className="experiment-card__cta experiment-card__cta--disabled" aria-disabled="true">
                  {t('experiments_page.coming_soon')}
                </span>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

function App() {
  const { t } = useTranslation()
  return (
    <>
      <div
        style={{ position: 'absolute', top: '1vw', left: 0, right: 0, zIndex: 40, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}
      >
        <div className="nav-shell">
          <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
            <img src={logo} alt="logo" className="nav-logo" />
          </Link>
          <div className="nav-links">
            <Link to="/experiments" className="nav-link nav-link--icon">
              <span>{t('nav.browse')}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21 21l-4.35-4.35"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
        <div style={{ position: 'absolute', right: '2rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'auto' }}>
          <LanguageSwitcher />
        </div>
      </div>

      <Suspense fallback={<div className="page-enter" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Loading...</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/experiments" element={<ExperimentsPage />} />
          {PLAYABLE_EXPERIMENTS.map((experiment) => {
            const ExperimentPage = experiment.component
            return (
              <Route
                key={experiment.id}
                path={experimentPath(experiment.id)}
                element={<ExperimentPage />}
              />
            )
          })}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/creators" element={<CreatorsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default App
