/* Retratos em pixel 16x16, gerados por parâmetros (originais). */
(function(){
  function blank(){return Array.from({length:16},()=>Array(16).fill(0))}
  // 0 vazio, 1 claro (pele), 2 médio (cabelo/roupa), 3 escuro (olhos), 4 branco (colarinho)
  function set(g,r,c0,c1,v){for(let c=c0;c<=c1;c++)if(g[r]&&c>=0&&c<16)g[r][c]=v}
  function retrato(o){
    const g=blank();
    for(let r=3;r<=10;r++){const w=(r===3||r===10)?[6,9]:(r===4||r===9)?[5,10]:[4,11];set(g,r,w[0],w[1],1)}
    set(g,11,7,8,1);                       // pescoço
    for(let r=12;r<=15;r++)set(g,r,2+(r-12),13-(r-12)+ (r===15?0:0),2); // ombros
    set(g,12,6,9,2);
    // cabelo
    const h=o.cabelo;
    if(h==="cheio"||h==="ruivo"||h==="grisalho"){set(g,2,5,10,2);set(g,3,4,11,2);set(g,4,4,4,2);set(g,4,11,11,2)}
    if(h==="ralo"){set(g,3,6,9,2);set(g,4,4,4,2);set(g,4,11,11,2)}
    if(h==="coque"){set(g,1,6,9,2);set(g,2,5,10,2);set(g,3,4,11,2);for(let r=4;r<=8;r++){set(g,r,3,3,2);set(g,r,12,12,2)}}
    if(h==="touca"){set(g,1,5,10,4);set(g,2,4,11,4);set(g,3,4,11,2);set(g,4,4,4,2);set(g,4,11,11,2)}
    // chapéu-coco
    if(o.chapeu){set(g,0,5,10,2);set(g,1,4,11,2);set(g,2,4,11,2);set(g,3,2,13,2)}
    // olhos, nariz, boca
    set(g,6,6,6,3);set(g,6,9,9,3);set(g,7,7,8,0);set(g,9,7,8,3);
    if(o.oculos){set(g,6,5,7,4);set(g,6,8,10,4);set(g,5,5,7,4);set(g,5,8,10,4);set(g,7,5,7,4);set(g,7,8,10,4);set(g,6,6,6,3);set(g,6,9,9,3)}
    // barba
    if(o.barba==="bigode"){set(g,8,5,10,2)}
    if(o.barba==="costeletas"){for(let r=5;r<=9;r++){set(g,r,4,4,2);set(g,r,11,11,2)}}
    if(o.barba==="barba"){for(let r=8;r<=12;r++){set(g,r,5,10,2)}set(g,9,7,8,3);set(g,8,5,10,2)}
    if(o.colarinho){set(g,12,7,8,4);set(g,13,7,8,4)}
    return g;
  }
  const COR={0:"#0b2a14",1:"#3dff7a",2:"#1fa84e",3:"#02140a",4:"#c9ffd9"};
  window.desenharRetrato=function(canvas,ret){
    canvas.width=16;canvas.height=16;const x=canvas.getContext("2d");
    const g=retrato(ret);
    for(let r=0;r<16;r++)for(let c=0;c<16;c++){x.fillStyle=COR[g[r][c]];x.fillRect(c,r,1,1)}
  };
})();
