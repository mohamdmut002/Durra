import React from 'react'
import { createRoot } from 'react-dom/client'

// الخطوط مدمجة مع الموقع (لا حاجة لإنترنت ولا لخدمات خارجية)
import '@fontsource/amiri/arabic-400.css'
import '@fontsource/amiri/arabic-700.css'
import '@fontsource/amiri/latin-400.css'
import '@fontsource/amiri/latin-700.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-500.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css'
import '@fontsource/ibm-plex-sans-arabic/latin-400.css'
import '@fontsource/ibm-plex-sans-arabic/latin-500.css'
import '@fontsource/ibm-plex-sans-arabic/latin-600.css'
import '@fontsource/aref-ruqaa/arabic-700.css'
import '@fontsource/katibeh/arabic-400.css'
import '@fontsource/reem-kufi/arabic-500.css'
import '@fontsource/reem-kufi/arabic-700.css'

import './styles/tokens.css'
import './styles/base.css'
import './styles/hero.css'
import './styles/gallery.css'
import './styles/invitations.css'
import './styles/preview.css'
import './styles/sections.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(<App />)
