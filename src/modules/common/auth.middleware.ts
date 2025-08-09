import { Injectable, NestMiddleware } from '@nestjs/common'
import { AuthService } from '../auth/auth.service'

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly auth: AuthService){}
  use(req: any, res: any, next: () => void) {
    if (req.method === 'GET' && /\/quotations\/.+\/report\.pdf$/.test(req.url)) return next() // allow report for demo
    if (req.method === 'GET' && /\/quotations\/.+$/.test(req.url)) return next() // allow read quotation for demo
    const auth = req.headers['authorization'] || ''
    const token = (auth.startsWith('Bearer ') ? auth.slice(7) : null)
    if(!token) return res.status(401).json({ error: 'unauthorized' })
    const payload = this.auth.verify(token)
    if(!payload) return res.status(401).json({ error: 'invalid_token' })
    req.user = payload
    next()
  }
}
