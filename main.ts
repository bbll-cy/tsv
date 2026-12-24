import{readFileSync,readdirSync,writeFileSync,mkdirSync,existsSync}from"node:fs";
const I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output";
let t="",o="";
const f=existsSync(I)?readdirSync(I).sort():[];
if(f.length){t=readFileSync(I+"/"+f[0],"utf8");o=O+"/"+f[0].replace(/\.in$/,".out");mkdirSync(O,{recursive:true});}
else t=readFileSync(0,"utf8");
const r=t.split("\n");if(r[r.length-1]==="")r.pop();
const m=r.map(x=>[((x.split("\t")[1]||"").replace(/\d+/g,d=>{const z=d.replace(/^0+/,"");return("00"+z.length).slice(-3)+z;})),x]);
m.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
const s=m.length?m.map(x=>x[1]).join("\n")+"\n":"";
if(o)writeFileSync(o,s);else process.stdout.write(s);
