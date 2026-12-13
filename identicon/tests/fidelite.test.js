const Core = require('./core.js');
const Identicon = require('./identicon.js');
const crypto = require('crypto'), zlib = require('zlib');
function decodePng(str){ // PNGlib: palette, 8 bits, uncompressed deflate
  const b = Buffer.from(str,'binary'); let o=8, W,H, plte, trns, idat=[];
  while(o<b.length){ const len=b.readUInt32BE(o), type=b.toString('ascii',o+4,o+8), d=b.slice(o+8,o+8+len);
    if(type==='IHDR'){W=d.readUInt32BE(0);H=d.readUInt32BE(4);} if(type==='PLTE')plte=d; if(type==='tRNS')trns=d; if(type==='IDAT')idat.push(d); o+=12+len;}
  const raw=zlib.inflateSync(Buffer.concat(idat),{finishFlush:zlib.constants.Z_SYNC_FLUSH}); const out=new Uint8Array(W*H*4);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=raw[y*(W+1)+1+x]; out.set([plte[p*3],plte[p*3+1],plte[p*3+2],trns[p]],(y*W+x)*4);} return out;}
let n=0, fails=0;
const words=['Papa','Maman','Léa','Hugo','stewartlord','Noël 2023','😀','a',''];
for(let i=0;i<300;i++) words.push(crypto.randomBytes(1+i%20).toString('base64'));
for(const w of words){
  for(const algo of ['md5','sha1','sha256']){
    const ref = crypto.createHash(algo).update(w,'utf8').digest('hex');
    const mine = Core.hashText(w, algo);
    n++; if(ref!==mine){fails++; console.log('HASH',algo,w,ref,mine);}
    for(const [size,margin] of [[64,0.08],[420,0.2],[100,0],[1000,0.08],[37,0.13]]){
      for (const opt of [{size,margin},{size,margin,background:[255,255,255,0],saturation:0.4,brightness:0.6},{size,margin,foreground:[10,200,30,255],background:[0,0,0,255]}]){
        const o1=Object.assign({format:'svg'},opt), o2=Object.assign({format:'png'},opt);
        const libSvg = new Identicon(mine, o1).toString(true);
        const m = Core.model(mine, opt);
        n++; if(libSvg!==Core.svgLikeLibrary(m)){fails++; if(fails<5)console.log('SVG',w,size,margin,'\n',libSvg,'\n',Core.svgLikeLibrary(m));}
        if (size<=420){ const libPx=decodePng(new Identicon(mine,o2).toString(true)); const myPx=Core.rasterize(m);
          n++; if(Buffer.compare(Buffer.from(libPx),Buffer.from(myPx))!==0){fails++; if(fails<5)console.log('PNG',w,size,margin);} }
      }
    }
  }
}
console.log('comparaisons',n,'échecs',fails);
