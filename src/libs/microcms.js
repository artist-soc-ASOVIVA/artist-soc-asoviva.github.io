const serviceDomain = import.meta.env.VITE_MICROCMS_SERVICE_DOMAIN
const apiKey = import.meta.env.VITE_MICROCMS_API_KEY

function assertMicrocmsConfig() {
  if (!serviceDomain || !apiKey) {
    throw new Error(
      'microCMSの接続設定がありません'
    )
  }
}

export async function fetchMicrocmsList(endpoint, params = {}) {
  assertMicrocmsConfig()

  const query = new URLSearchParams({ limit: '100', ...params })
  const response = await fetch(
    `https://${serviceDomain}.microcms.io/api/v1/${endpoint}?${query}`,
    { headers: { 'X-API-KEY': apiKey } },
  )

  if (!response.ok) {
    throw new Error(`microCMS request failed: ${response.status}`)
  }

  const data = await response.json()
  return data.contents ?? []
}

export async function fetchMicrocmsDetail(endpoint, id) {
  assertMicrocmsConfig()

  const response = await fetch(
    `https://${serviceDomain}.microcms.io/api/v1/${endpoint}/${id}`,
    { headers: { 'X-API-KEY': apiKey } },
  )

  if (!response.ok) {
    throw new Error(`microCMS request failed: ${response.status}`)
  }
  return response.json()
}
