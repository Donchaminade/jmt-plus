import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'
import { allPaths, getSeo, headHtml } from './content/seo'
import { SITE_URL } from './content/site'

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
export { allPaths, getSeo, headHtml, SITE_URL }
