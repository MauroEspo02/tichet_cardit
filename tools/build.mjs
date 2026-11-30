import fs from 'node:fs';import path from 'node:path';
const types={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.svg':'image/svg+xml'};
const assets={};for(const name of fs.readdirSync('public')){if(!types[path.extname(name)])continue;assets['/'+name]={type:types[path.extname(name)],body:fs.readFileSync('public/'+name,'utf8')}}
fs.mkdirSync('dist/server',{recursive:true});fs.mkdirSync('dist/.openai',{recursive:true});
for(const name of ['data.mjs','engine.mjs','api.mjs'])fs.copyFileSync('server/'+name,'dist/server/'+name);
fs.writeFileSync('dist/server/assets.mjs','export const ASSETS='+JSON.stringify(assets)+';\n');
fs.copyFileSync('server/worker.mjs','dist/server/index.js');fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json');
console.log('Worker built with '+Object.keys(assets).length+' assets.');
