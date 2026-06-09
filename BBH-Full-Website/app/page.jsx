
import "./globals.css";

export default function Home(){
return (
<main>
<section className="hero">
<h1>BLUE BUTTHOLE ($BBH)</h1>
<p>The only meme coin backed by premium blue butthole technology.</p>
<p>Add your banner image to /public/banner.png</p>
</section>

<section className="section">
<h2>About</h2>
<p>Built for memes, community, and chaos.</p>
</section>

<section className="section">
<h2>Tokenomics</h2>
<div className="grid">
<div className="card">Supply: 1,000,000,000</div>
<div className="card">Tax: 0%</div>
<div className="card">Utility: Memes</div>
<div className="card">Community Driven</div>
</div>
</section>

<section className="section">
<h2>Roadmap</h2>
<ul>
<li>Launch Coin</li>
<li>Launch NFTs</li>
<li>Grow Community</li>
<li>Release Mobile Game</li>
</ul>
</section>

<section className="section">
<h2>NFT Showcase</h2>
<p>Place NFT images in /public and update this section.</p>
</section>

<section className="section">
<h2>Mini Game</h2>
<p>Use the included game.html file in /public.</p>
<a href="/game.html">Play Game</a>
</section>
</main>
)}
