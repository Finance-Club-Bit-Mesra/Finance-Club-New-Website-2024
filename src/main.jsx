import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import router from './router/Router.jsx'
import { createMissingAssetDataUri } from './utils/missingAsset.js'
import './index.css'

// Fallback for runtime-missing images (e.g. public/ paths or external URLs)
window.addEventListener(
  'error',
  (event) => {
    const target = event.target;
    if (target instanceof HTMLImageElement && !target.dataset.missingHandled) {
      target.dataset.missingHandled = 'true';
      const rawSrc = target.getAttribute('src') || '';
      const filename = rawSrc.split('?')[0].split('#')[0].split('/').pop() || 'image';
      target.src = createMissingAssetDataUri(filename);
      target.alt = `${filename} missing`;
    }
  },
  true
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
