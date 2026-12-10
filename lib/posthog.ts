import posthog from 'posthog-js'

async function registerDeviceMetadata() {
  if (typeof window === 'undefined') return
  
  const metadata: Record<string, unknown> = {}

  try {
    // 1. High-entropy User-Agent Client Hints
    // @ts-expect-error userAgentData is not standard across all browsers yet
    const navUA = navigator.userAgentData
    if (navUA && typeof navUA.getHighEntropyValues === 'function') {
      const hints = await navUA.getHighEntropyValues([
        'model',
        'platform',
        'platformVersion',
        'architecture',
        'fullVersionList'
      ])
      
      if (hints.model) metadata.device_model = hints.model
      if (hints.platform) metadata.os_platform = hints.platform
      if (hints.platformVersion) metadata.os_version = hints.platformVersion
      if (hints.architecture) metadata.cpu_architecture = hints.architecture
      if (hints.fullVersionList) {
        metadata.browser_versions = hints.fullVersionList
          .map((v: { brand: string; version: string }) => `${v.brand} ${v.version}`)
          .join(', ')
      }
    }
  } catch {
    /* ignore */
  }

  try {
    // 2. Hardware specs
    if (navigator.hardwareConcurrency) metadata.cpu_cores = navigator.hardwareConcurrency
    // @ts-expect-error deviceMemory is not standard
    if (navigator.deviceMemory) metadata.device_memory_gb = navigator.deviceMemory
  } catch {}

  try {
    // 3. WebGL Unmasked Renderer
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
    if (gl) {
      const debugInfo = (gl as WebGLRenderingContext).getExtension('WEBGL_debug_renderer_info')
      if (debugInfo) {
        metadata.gpu_renderer = (gl as WebGLRenderingContext).getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)
        metadata.gpu_vendor = (gl as WebGLRenderingContext).getParameter(debugInfo.UNMASKED_VENDOR_WEBGL)
      }
    }
  } catch {}

  try {
    // 4. Display & Input
    metadata.screen_resolution = `${window.screen.width}x${window.screen.height}`
    metadata.viewport_size = `${window.innerWidth}x${window.innerHeight}`
    metadata.pixel_ratio = window.devicePixelRatio
    metadata.color_depth = window.screen.colorDepth
    metadata.max_touch_points = navigator.maxTouchPoints
  } catch {}

  try {
    // 5. Locale & Time
    metadata.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone
    metadata.primary_language = navigator.language
    metadata.languages = navigator.languages ? navigator.languages.join(',') : navigator.language
  } catch {}

  try {
    // 6. Network
    // @ts-expect-error connection is not standard
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection
    if (conn && conn.effectiveType) {
      metadata.connection_type = conn.effectiveType
    }
  } catch {}

  // Register as super properties so they are attached to every event
  posthog.register(metadata)
}

export const initPostHog = () => {
  const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY
  if (typeof window !== 'undefined' && posthogKey) {
    posthog.init(posthogKey, {
      api_host: '/ingest',
      ui_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com',
      person_profiles: 'identified_only',
      capture_pageview: true,
      capture_pageleave: true,
      persistence: 'cookie',
      cookie_expiration: 365,
      // Ensure IP address is collected
      ip: true,
    })
    
    // Collect and register device metadata non-blockingly
    registerDeviceMetadata()
  }
  return posthog
}

// Fire-and-forget product events. SSR + init-order safe.
export function track(event: string, props?: Record<string, unknown>) {
  if (typeof window === 'undefined') return
  try {
    posthog.capture(event, props)
  } catch {
    /* analytics must never break the product */
  }
}

// Tie anonymous device history to the account (person_profiles: identified_only).
export function identifyUser(id: string, email?: string) {
  if (typeof window === 'undefined' || !id) return
  try {
    posthog.identify(id, email ? { email } : undefined)
  } catch {
    /* noop */
  }
}

export { posthog }
