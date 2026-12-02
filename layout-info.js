
const ws=new WebSocket('ws://127.0.0.1:9222/devtools/page/A975D46F7F885EB0FEDD8010BB5E96C2');
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id===1){console.log('LAYOUT',JSON.stringify(m.result?.result?.value));ws.close();}};
ws.onopen=()=>ws.send(JSON.stringify({id:1,method:'Runtime.evaluate',params:{returnByValue:true,expression:`({sections:[...document.querySelectorAll('main > section')].map((e,i)=>({i,top:e.getBoundingClientRect().top+scrollY,height:e.offsetHeight,cls:e.className.slice(0,80),text:e.innerText.slice(0,80)})),bodyHeight:document.documentElement.scrollHeight})`}}));
