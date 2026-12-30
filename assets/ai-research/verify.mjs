// Node.js 18+ | offline | no dependencies
import {readFileSync} from 'node:fs'
import {deepStrictEqual as equal, ok} from 'node:assert'
import {createHash} from 'node:crypto'

function load(folder, header) {
  const bytes = readFileSync(new URL('./studies/'+folder+'/results.csv', import.meta.url))
  const text = bytes.toString('utf8').replaceAll('\r\n','\n')
  const [head,...lines] = text.trimEnd().split('\n')
  equal(head,header)
  const keys = head.split(',')
  const rows = lines.map(line=>{
    const values = line.split(',')
    equal(values.length,keys.length)
    return Object.fromEntries(keys.map((key,i)=>[key,values[i]]))
  })
  console.log(folder, rows.length, 'rows | SHA-256 (LF)',createHash('sha256').update(text).digest('hex'))
  return rows
}

const citations = load('01-citations','sample,item,method,success,tokens')
equal(citations.length,1164)
function compare(sample, methods, expected, loss) {
  const items = new Map()
  for (const row of citations.filter(r=>r.sample===sample)) {
    const {item,method,success,tokens} = row
    ok(methods.includes(method) && ['0','1'].includes(success))
    ok(Number.isInteger(+tokens) && +tokens>0 && +tokens<=128)
    if (!items.has(item)) items.set(item,{})
    const group=items.get(item)
    ok(!(method in group))
    group[method]={pass:success==='1',tokens:+tokens}
  }
  const all=[...items.values()]
  for(const group of all) equal(Object.keys(group).sort(),[...methods].sort())
  const matched=all.filter(g=>g.base.pass && g.trim.pass &&
    (sample==='first'||(g.guard.pass && g.aux.pass)))
  const counts=methods.map(m=>all.filter(g=>g[m].pass).length)
  const costs=(sample==='first'?['base','trim']:methods).map(m=>
    matched.reduce((n,g)=>n+g[m].tokens,0))
  const lost=[...items].filter(([,g])=>g.base.pass && !g[sample==='first'?'trim':'guard'].pass).map(([id])=>id)
  console.log(sample,all.length,methods,counts,'matched',matched.length,'tokens',costs,
    'savings %',costs.slice(1).map(t=>((1-t/costs[0])*100).toFixed(2)),'lost',lost)
  equal([all.length,counts,matched.length,costs],expected)
  equal(lost,[loss])
}
compare('first',['order','round','joint','base','trim'],[108,[11,90,88,90,89],89,[9258,8608]],'B032')
compare('follow',['base','trim','guard','aux'],[156,[126,124,125,124],124,[13045,11886,12692,12271]],'N137')

const trials=load('02-corrections','trial,cohort,condition,before,after')
equal(trials.length,4718)
trials.forEach((r,i)=>{
  equal(+r.trial,i+1)
  ok(['C','W','H'].includes(r.before) && ['C','W','H'].includes(r.after))
  ok((r.cohort==='prior'?['other','target']:['valid','rival']).includes(r.condition))
})
function check(name,rows,expected){
  const pre=rows.filter(r=>r.before==='C')
  const post=rows.filter(r=>r.after==='C')
  const lost=pre.filter(r=>r.after!=='C')
  const stats=[rows.length,pre.length,post.length,post.filter(r=>r.before!=='C').length,lost.length]
  console.log(name,'n / before / after / recovered / lost',stats,'loss IDs',lost.map(r=>r.trial))
  equal(stats,expected)
}
const fresh=trials.filter(r=>r.cohort!=='prior')
check('prior',trials.filter(r=>r.cohort==='prior'),[4414,1683,1703,27,7])
check('target subset',trials.filter(r=>r.condition==='target'),[28,0,2,2,0])
check('new',fresh,[304,150,165,16,1])
check('valid',fresh.filter(r=>r.cohort==='single'&&r.condition==='valid'),[100,94,93,0,1])
check('rival',fresh.filter(r=>r.cohort==='single'&&r.condition==='rival'),[100,5,18,13,0])
check('dual',fresh.filter(r=>r.cohort==='dual'),[8,4,4,0,0])
check('paired',fresh.filter(r=>r.cohort==='paired'),[96,47,50,3,0])
console.log('PASS | recorded outcomes only')