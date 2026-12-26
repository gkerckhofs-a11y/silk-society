const assert = require('node:assert/strict')
const dance = require('../public/src/dance.js')
const s = {}
for (let id=0; id<4; id++) {
  for (const first of [true,false]) {
    const b=dance.start(id,()=>.5)
    assert.equal(new Set(b.code).size,3)
    assert(b.code.includes(dance.guests[id][3]))
    b.pick=[1,1,1]
    assert(!dance.submit(s,b))
    b.pick=b.code.slice()
    assert(dance.submit(s,b))
    assert.equal(b.fresh,first)
    assert(dance.done(b))
  }
}
assert.equal(dance.stats(s).reward,240)
assert.equal(dance.stats(s).fame,60)
assert.deepEqual(dance.score([0,1,2],[0,2,4]),['hit','move','miss'])
const b=dance.start(0,()=>0)
for (let i=0;i<4;i++) {
  b.pick=[4,3,2]
  assert(dance.submit(s,b))
}
assert(dance.done(b)&&!dance.won(b))
b.pick=b.code.slice()
assert(!dance.submit(s,b))
console.log('OK · bal, quatre cœurs, rejouabilité et plafond de gains')
