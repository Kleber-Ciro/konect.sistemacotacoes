import { Injectable } from '@nestjs/common'

const AUDIT: any[] = [];

const DB = {
  quotations: {
    'demo': {
      id: 'demo',
      items: [
        { sku: 'arroz-5kg', name: 'Arroz 5kg', qty: 10 },
        { sku: 'feijao-1kg', name: 'Feijão 1kg', qty: 20 },
      ],
      suppliers: [
        { id: 'A', name: 'Forn A', freight: 120, leadTime: 7, loyalty: 0.7, prices: {'arroz-5kg': 12.0, 'feijao-1kg': 7.2} },
        { id: 'B', name: 'Forn B', freight: 90,  leadTime: 6, loyalty: 0.6, prices: {'arroz-5kg': 11.5, 'feijao-1kg': 7.2} },
        { id: 'C', name: 'Forn C', freight: 95,  leadTime: 5, loyalty: 0.8, prices: {'arroz-5kg': 11.8, 'feijao-1kg': 7.5} },
      ]
    }
  }
}

@Injectable()
export class QuotationsService {
  getQuotation(id: string){
    return (DB as any).quotations[id] ?? null
  }

  evaluate(id: string, body: any){
    const pesos = body?.weights ?? { price: 0.6, freight: 0.15, leadTime: 0.15, loyalty: 0.1 }
    const q = (DB as any).quotations[id]
    if(!q) return { error: 'not_found' }

    const totals = q.suppliers.map((s:any)=>{
      const itemsTotal = q.items.reduce((acc:number, it:any)=> acc + (s.prices[it.sku] * it.qty), 0)
      return { id: s.id, name: s.name, total: itemsTotal, freight: s.freight, leadTime: s.leadTime, loyalty: s.loyalty }
    })
    const minPreco = Math.min(...totals.map(t=>t.total))
    const minFrete = Math.min(...totals.map(t=>t.freight))
    const minPrazo = Math.min(...totals.map(t=>t.leadTime))
    const ranking = totals.map(t=>{
      const sPreco = minPreco / t.total
      const sFrete = minFrete / t.freight
      const sPrazo = minPrazo / t.leadTime
      const sFid   = t.loyalty
      const score  = (sPreco*pesos.price + sFrete*pesos.freight + sPrazo*pesos.leadTime + sFid*pesos.loyalty) * 100
      return { ...t, score: Number(score.toFixed(2)) }
    }).sort((a,b)=> b.score - a.score)

    return { quotationId: id, ranking }
  }
}
// Export audit accessor for controller (demo only)
export const __audit = { get: () => AUDIT }
