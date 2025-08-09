import { Module } from '@nestjs/common'
import { QuotationsModule } from './quotations/quotations.module'
import { AuthModule } from './auth/auth.module'

@Module({
  imports: [AuthModule, QuotationsModule],
})
export class AppModule {}
