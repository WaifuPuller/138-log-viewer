const test=require('node:test'), assert=require('node:assert/strict')
const {parseLogs,filterLogs}=require('./logs.js')
test('normalizes levels and keeps line numbers',()=>{
 const rows=parseLogs('\n[WARNING] one\r\n{"level":"error","msg":"two"}')
 assert.deepEqual(rows.map(r=>[r.line,r.level]),[[2,'WARN'],[3,'ERROR']])
})
test('literal search and level',()=>{
 const data=parseLogs('INFO A+B\nWARN a+b')
 assert.equal(filterLogs(data,'a+b','INFO').length,1)
})
test('unknown levels remain visible',()=>assert.equal(parseLogs('{"level":"custom"}')[0].level,'OTHER'))
test('inline script parses',()=>new Function(require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]))
test('malformed structured levels cannot break parsing',()=>{
 const rows=parseLogs('{"level":{"toString":null}}\r{"severity":" WARNING "}\r\n\rINFO OK')
 assert.deepEqual(rows.map(r=>[r.level,r.line]),[['OTHER',1],['WARN',2],['INFO',4]])
})
test('literal markup and mixed case',()=>{
 const rows=parseLogs('DEBUG <tag>\nERROR <TAG>')
 assert.equal(filterLogs(rows,'<tag>','ALL').length,2)
 assert.equal(filterLogs(rows,'[','ALL').length,0)
})
