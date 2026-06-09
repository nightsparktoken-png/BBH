
export default function Home() {
  return (
    <main style={{fontFamily:'Arial',background:'#000',color:'#fff',minHeight:'100vh',padding:'40px'}}>
      <h1 style={{fontSize:'4rem',color:'#1e5eff'}}>BLUE BUTTHOLE ($BBH)</h1>
      <p>The only meme coin backed by premium blue butthole technology.</p>

      <section>
        <h2>About</h2>
        <p>Built for memes, chaos, and community.</p>
      </section>

      <section>
        <h2>Mini Game: Dodge The Nuggets</h2>
        <iframe
          srcDoc={`
          <html>
          <body style="margin:0;background:black;color:white;text-align:center">
          <canvas id="c" width="500" height="500"></canvas>
          <script>
          const c=document.getElementById('c');
          const x=c.getContext('2d');
          let p=220,s=0;
          let rocks=[];
          document.onkeydown=e=>{
            if(e.key==='ArrowLeft')p-=20;
            if(e.key==='ArrowRight')p+=20;
          };
          setInterval(()=>rocks.push({x:Math.random()*480,y:0}),700);
          function loop(){
            x.fillStyle='black';x.fillRect(0,0,500,500);
            x.fillStyle='blue';x.fillRect(p,460,40,40);
            x.fillStyle='brown';
            rocks.forEach(r=>{
              r.y+=4;
              x.fillRect(r.x,r.y,20,20);
              if(r.y>460 && Math.abs(r.x-p)<30){alert('Game Over Score:'+s);location.reload();}
            });
            s++;
            x.fillStyle='white';
            x.fillText('Score '+s,10,20);
            requestAnimationFrame(loop);
          }
          loop();
          </script>
          </body></html>`}
          style={{width:'520px',height:'520px',border:'1px solid #1e5eff'}}
        />
      </section>
    </main>
  )
}
