// @vitest-environment jsdom
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import App from './App'

it('keeps the workspace title out of navigation so a click cannot discard the scene', () => {
  const page = document.createElement('div')
  page.innerHTML = renderToStaticMarkup(<App />)
  const title = page.querySelector('header h1')
  expect(title?.textContent).toBe('Falling Sand')
  expect(title?.closest('a, button')).toBeNull()
  expect(title?.querySelector('a, button')).toBeNull()
  expect(page.querySelectorAll('h1')).toHaveLength(1)
})
