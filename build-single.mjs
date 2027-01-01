import fs from 'node:fs';
const dir='/Users/a1234/Desktop/games/potato-survivors/';
let html=fs.readFileSync(dir+'index.html','utf8');
html=html.replace(/<script src="vendor\/three\.min\.js"><\/script>/,()=>'<script>\n'+fs.readFileSync(dir+'vendor/three.min.js','utf8')+'\n<\/script>');
html=html.replace(/<script src="js\/([^"]+)"><\/script>/g,(m,f)=>'<script>\n'+fs.readFileSync(dir+'js/'+f,'utf8')+'\n<\/script>');
fs.mkdirSync(dir+'dist',{recursive:true});
fs.writeFileSync(dir+'dist/game.html',html);
console.log('built dist/game.html',html.length,'bytes; remaining src refs:',(html.match(/script src/g)||[]).length);
