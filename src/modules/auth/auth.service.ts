import { Injectable } from '@nestjs/common'
import * as jwt from 'jsonwebtoken'

// Demo user store (in-memory). In production, use a database and hashed passwords.
const USERS = [{ id: 'u1', email: 'admin@demo.com', password: 'demo123', role: 'admin' }]
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me'
const JWT_EXPIRES = '2h'

@Injectable()
export class AuthService {
  validate(email: string, password: string){
    const u = USERS.find(x => x.email === email && x.password === password)
    if(!u) return null
    return { id: u.id, email: u.email, role: u.role }
  }
  issueToken(payload: any){
    return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES })
  }
  verify(token: string){
    try { return jwt.verify(token, JWT_SECRET) } catch { return null }
  }
}
