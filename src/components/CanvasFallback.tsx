import { useTranslation } from 'react-i18next'

/**
 * Shown in place of the 3D scene when the browser cannot create a WebGL
 * context (old GPU, blocked drivers, remote desktop). Without this the route
 * renders a blank box and the lesson stops.
 */
export default function CanvasFallback() {
  const { t } = useTranslation()
  return (
    <div className="canvas-fallback" role="status">
      <p>{t('common.webgl_unsupported')}</p>
    </div>
  )
}
