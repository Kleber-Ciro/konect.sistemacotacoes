import { Controller, Get } from '@nestjs/common'
import { __audit } from './quotations.service'

@Controller('audit')
export class AuditController {
  @Get()
  list(){
    return { events: __audit.get().slice(-100) }
  }
}
