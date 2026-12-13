function parseLogs(text){
  const rows=[]
  text.split(/\r\n?|\n/).forEach((raw,index)=>{
    if(!raw.trim())return
    let level
    if(raw.trimStart().startsWith('{')){
      try{const data=JSON.parse(raw);level=data.level??data.severity}catch{}
    }
    if(level!=null && typeof level!=='string')level='OTHER'
    level=String(level??raw.match(/\b(trace|debug|info|warn(?:ing)?|error|fatal)\b/i)?.[0]).trim().toUpperCase()
    if(level==='WARNING')level='WARN'
    if(!['TRACE','DEBUG','INFO','WARN','ERROR','FATAL'].includes(level))level='OTHER'
    rows.push({raw,level,line:index+1})
  })
  return rows
}
function filterLogs(rows,query,level){
  const needle=query.toLowerCase()
  if(!needle && level==='ALL')return rows
  return rows.filter(r=>(level==='ALL'||r.level===level)&&r.raw.toLowerCase().includes(needle))
}
if(typeof module!=='undefined')module.exports={parseLogs,filterLogs}
