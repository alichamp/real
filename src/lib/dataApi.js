const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.replace(/\/+$/, '')
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
  || import.meta.env.VITE_SUPABASE_ANON_KEY

const hasSupabase = Boolean(supabaseUrl && supabaseKey)
const localApi = 'http://localhost:3001'

function requireSupabase() {
  if (!hasSupabase) {
    throw new Error('Онлайн-база не настроена. Добавьте URL и publishable key Supabase в переменные Vercel.')
  }
}

async function supabaseRequest(table, { method = 'GET', body, query = '' } = {}) {
  requireSupabase()
  const response = await fetch(`${supabaseUrl}/rest/v1/${table}${query}`, {
    method,
    headers: {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
      'Content-Type': 'application/json',
      ...(method === 'POST' ? { Prefer: 'return=minimal' } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  })

  if (!response.ok) {
    const details = await response.text()
    throw new Error(`Supabase: ${details || response.statusText}`)
  }
  return response.status === 204 ? null : response.json()
}

async function localRequest(path, options) {
  const response = await fetch(`${localApi}${path}`, options)
  if (!response.ok) throw new Error(`json-server: ${response.statusText}`)
  return response.json()
}

export async function getReviews() {
  if (hasSupabase) {
    return supabaseRequest('reviews', { query: '?select=id,name,text,date&order=date.desc' })
  }
  if (import.meta.env.DEV) return localRequest('/reviews')
  requireSupabase()
}

export async function createReview(review) {
  const record = { name: review.name, text: review.text, date: new Date().toISOString() }
  if (hasSupabase) {
    await supabaseRequest('reviews', { method: 'POST', body: record })
    return { ...record, id: crypto.randomUUID() }
  }
  if (import.meta.env.DEV) return localRequest('/reviews', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(record),
  })
  requireSupabase()
}

export async function createInquiry(inquiry) {
  const record = { name: inquiry.name, contact: inquiry.contact, text: inquiry.text, date: new Date().toISOString() }
  if (hasSupabase) {
    await supabaseRequest('inquiries', { method: 'POST', body: record })
    return record
  }
  if (import.meta.env.DEV) return localRequest('/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(record),
  })
  requireSupabase()
}
