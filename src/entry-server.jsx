import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import HeadContext from './components/headContext'
import { practices } from './content/practices'
import { CONTACT_PATH, APPROACH_PATH, PRACTICES_PATH, SECTORS_PATH, SITE_URL, practicePath } from './content/site'

export { SITE_URL }

export const pages = [
  '/',
  '/about',
  '/founder',
  PRACTICES_PATH,
  ...practices.map(({ slug }) => practicePath(slug)),
  '/allied-capabilities',
  '/careers',
  '/disclaimer',
  '/privacy-terms',
]

// Former pages that are now sections of the home page.
export const redirects = {
  '/our-approach': APPROACH_PATH,
  '/sectors': SECTORS_PATH,
  '/contact': CONTACT_PATH,
}

export const render = (url) => {
  let head
  const html = renderToString(
    <HeadContext value={(value) => { head = value }}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HeadContext>,
  )
  return { html, head }
}
