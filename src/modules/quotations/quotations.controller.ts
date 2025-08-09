import { Controller, Get, Param, Post, Body, Res, Header } from '@nestjs/common'
import { Response } from 'express'
import { QuotationsService } from './quotations.service'

@Controller('quotations')
export class QuotationsController {
  constructor(private readonly svc: QuotationsService){}

  @Get(':id')
  getOne(@Param('id') id: string){
    return this.svc.getQuotation(id)
  }

  @Post(':id/evaluations')
  evaluate(@Param('id') id: string, @Body() body: any){
    return this.svc.evaluate(id, body)
  }

  @Get(':id/report.pdf')
  @Header('Content-Type', 'application/pdf')
  async report(@Param('id') id: string, @Res() res: Response){
    const { ranking, quotation } = this.svc.evaluate(id, { weights: undefined, returnQuotation: true }) as any
    // Create PDF with pdfkit
    const PDFDocument = require('pdfkit')
    const doc = new PDFDocument({ size: 'A4', margin: 40 })
    res.setHeader('Content-Disposition', `attachment; filename="comparativo-${id}.pdf"`)
    doc.pipe(res)

    // Title
    doc.fontSize(18).text('Comparativo de Cotacoes', { align: 'left' })
    doc.moveDown(0.3)
    doc.fontSize(11).fillColor('#666').text('Relatorio gerado automaticamente', { align: 'left' })
    doc.moveDown()

    // Weights (default for now)
    doc.fillColor('#000')
    doc.fontSize(12).text('Pesos: Preco 60%  •  Frete 15%  •  Prazo 15%  •  Fidelidade 10%')
    doc.moveDown(0.5)

    // Table header
    const startX = 40, col = [0, 70, 260, 370, 440, 510].map(x=>x+startX)
    const rowH = 18
    doc.fontSize(12).text('Posicao', col[0], doc.y)
    doc.text('Fornecedor', col[1], doc.y)
    doc.text('Total (R$)', col[2], doc.y)
    doc.text('Frete', col[3], doc.y)
    doc.text('Prazo', col[4], doc.y)
    doc.text('Score', col[5], doc.y)
    doc.moveDown(0.3)
    const yLine = doc.y; doc.moveTo(startX, yLine).lineTo(555, yLine).strokeColor('#000').stroke()
    doc.moveDown(0.2)

    // Rows
    doc.fontSize(11).fillColor('#000')
    ranking.forEach((r:any, i:number)=>{
      const y = doc.y
      doc.text(String(i+1), col[0], y)
      doc.text(r.name, col[1], y)
      doc.text(r.total.toFixed(2), col[2], y)
      doc.text(r.freight.toFixed(2), col[3], y)
      doc.text(`${r.leadTime}d`, col[4], y)
      doc.text(r.score.toFixed(2), col[5], y)
      doc.moveDown(0.2)
      const y2 = doc.y; doc.moveTo(startX, y2).lineTo(555, y2).strokeColor('#ddd').stroke()
      doc.moveDown(0.2)
    })

    // Items
    doc.moveDown()
    doc.fontSize(12).text('Itens da cotacao:')
    doc.fontSize(11)
    quotation.items.forEach((it:any)=>{
      doc.text(`- ${it.name} x ${it.qty}`)
    })

    doc.end()
  }
}


// Minimal audit (for admins). For simplicity, expose via service property.
