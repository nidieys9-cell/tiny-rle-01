f=require('fs'),[n]=f.readdirSync('/input'),s=f.readFileSync('/input/'+n)+''
f.writeFileSync('/output/'+n.slice(0,-2)+'out',s.replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))