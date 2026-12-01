'use client'

import dynamic from 'next/dynamic'

// Step 2 shell: the whole page renders in the browser only, exactly as the old entry did.
const Shop = dynamic(() => import('./shop-entry'), { ssr: false })

export function ClientOnly() {
  return <Shop />
}
