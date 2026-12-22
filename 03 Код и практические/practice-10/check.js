const {spawn}=require('node:child_process');
require('./routes');
setTimeout(()=>{
 console.log('curl.exe -i -s -X PATCH http://127.0.0.1:3184/api/tasks/4 --json @patch.json');
 console.log('PATCH body:',require('./patch.json'));
 const c=spawn('curl.exe',['-i','-s','-X','PATCH','http://127.0.0.1:3184/api/tasks/4','--json','@patch.json'],{stdio:'inherit'});
 c.on('exit',async()=>{const rows=await (await fetch('http://127.0.0.1:3184/api/tasks')).json();process.exit(rows.find(t=>t.id===4).completed===1?0:1)});
},200)

