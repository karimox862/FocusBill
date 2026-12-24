// Run with node --experimental-strip-types --test scripts/calculators.test.mjs (Node 22.6+)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { calculate } from '../src/app/tools/math.ts'

test('weekly pay, including an explicit double-time rate',()=>{
 const pay = hours=>calculate('overtime-calculator',{hours,rate:'24',threshold:'40',multiplier:'2'})[0][1]
 assert.equal(pay('46'),'$1,248.00')
 assert.equal(pay('35'),'$840.00')
 assert.throws(()=>pay('169'))
})
test('duration carry and minute bounds',()=>{
 assert.equal(calculate('time-to-decimal-calculator',{mode:'1',decimal:'1.999999'})[0][1],'02:00:00')
 assert.throws(()=>calculate('time-to-decimal-calculator',{hours:'1',minutes:'60'}))
})
test('hourly pay and an offer below current pay',()=>{
 const result=calculate('pay-raise-calculator',{mode:'1',unit:'Hourly','current pay':'20','new pay':'18',hours:'40',weeks:'50'})
 assert.equal(result[0][1],'$36,000.00')
 assert.equal(result[1][1],'-10.00%')
})
test('leap day, weekends and repeated closures',()=>{
 const range={start:'2024-02-28',end:'2024-03-04',closures:'2024-03-02, 2024-03-01, 2024-03-01'}
 assert.equal(calculate('business-days-calculator',range)[0][1],'2')
 assert.equal(calculate('business-days-calculator',{...range,mode:'1',days:'2'})[0][1],range.end)
 assert.throws(()=>calculate('business-days-calculator',{...range,start:'2024-02-30'}))
})
test('quote rounds up, zero revenue and impossible margins',()=>{
 const price=target=>calculate('profit-margin-calculator',{mode:'1',target,cost:'600'})[0][1]
 assert.equal(price('30'),'$857.15')
 assert.throws(()=>price('100'))
 assert.equal(calculate('profit-margin-calculator',{cost:'12',price:'0'})[0][1],'Undefined')
})
