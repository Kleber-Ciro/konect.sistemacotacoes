import http from 'k6/http'
import { sleep, check } from 'k6'

export const options = {
  vus: 20,
  duration: '1m',
}

const BASE = __ENV.BASE || 'http://localhost:3333'

export default function () {
  // login
  const resLogin = http.post(`${BASE}/api/auth/login`, JSON.stringify({ email:'admin@demo.com', password:'demo123' }), { headers: { 'Content-Type':'application/json' } })
  check(resLogin, { 'login 200': r => r.status === 200 })
  const token = resLogin.json('access_token')

  // evaluate
  const resEval = http.post(`${BASE}/api/quotations/demo/evaluations`, JSON.stringify({ weights:{ price:0.6, freight:0.15, leadTime:0.15, loyalty:0.1 } }), { headers: { 'Content-Type':'application/json', 'Authorization': `Bearer ${token}` } })
  check(resEval, { 'eval 200': r => r.status === 200 })

  sleep(1)
}
