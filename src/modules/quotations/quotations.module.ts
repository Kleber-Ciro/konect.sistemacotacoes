import { Module, MiddlewareConsumer } from '@nestjs/common'
import { QuotationsController } from './quotations.controller'
import { AuditController } from './audit.controller'
import { QuotationsService } from './quotations.service'
import { AuthMiddleware } from '../common/auth.middleware'
import { AuthModule } from '../auth/auth.module'

@Module({
  imports: [AuthModule],
  controllers: [QuotationsController, AuditController],
  providers: [QuotationsService],
})
export class QuotationsModule {
  configure(consumer: MiddlewareConsumer){
    consumer.apply(AuthMiddleware).forRoutes(QuotationsController as any)
  }
}
