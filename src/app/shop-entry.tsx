import App from '../App'
import { startSmoothScroll } from '../lib/smooth-scroll'

// Same as the old main.tsx: smooth scrolling starts once, before React renders the page.
startSmoothScroll()

export default App
