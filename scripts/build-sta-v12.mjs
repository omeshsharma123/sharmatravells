import {rmSync,cpSync,mkdirSync,existsSync,readdirSync} from 'node:fs';
rmSync('dist',{recursive:true,force:true});mkdirSync('dist',{recursive:true});
if(existsSync('public'))cpSync('public','dist',{recursive:true});
for(const entry of readdirSync('web'))cpSync('web/'+entry,'dist/'+entry,{recursive:true});
console.log('STA v12 WhatsApp production build written to dist');
