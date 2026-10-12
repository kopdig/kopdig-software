export const CONFIG = {
  /** Web admin/POS dashboard. Replace with the real URL before shipping. */
  WEB_URL: '',
  /** Desktop installer/download URL. Replace when ready. */
  DESKTOP_URL: '',
  /** Mobile store/APK download URL. Replace when ready. */
  MOBILE_URL: '',
  /** Backend health endpoint. Relative path; same origin or CORS-enabled. */
  BACKEND_HEALTH_URL: '/api/health',
  /** When true, the health widget performs a live fetch. False = static stub. */
  ENABLE_HEALTH_FETCH: false,
}
