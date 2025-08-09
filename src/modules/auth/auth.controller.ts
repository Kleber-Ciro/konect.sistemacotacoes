import { Controller, Post, Body } from '@nestjs/common'
import { AuthService } from './auth.service'

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService){}

  @Post('login')
  login(@Body() body: any){
    const { email, password } = body || {}
    const user = this.auth.validate(email, password)
    if(!user) return { error: 'invalid_credentials' }
    const token = this.auth.issueToken({ sub: user.id, email: user.email, role: user.role })
    return { access_token: token, user }
  }
}
