import Experience from "@/components/Experience";
import BookingForm from "@/components/BookingForm";
export default function Home() {
  return <main>
    <Experience />
    <section className="intro section-pad" id="about">
      <p className="eyebrow">A PLACE ABOVE THE ORDINARY</p>
      <h2>Designed around<br/><em>the art of living.</em></h2>
      <p className="intro-copy">Aurelia brings architecture, nature and thoughtful details together. Discover considered spaces, generous light and a new perspective on city living.</p>
      <div className="stats">
        <div><strong>24</strong><span>Residential levels</span></div>
        <div><strong>180</strong><span>Private residences</span></div>
        <div><strong>3.2</strong><span>Acres of landscaped space</span></div>
      </div>
    </section>
    <section className="tour-section section-pad" id="tour">
      <div className="section-heading"><div><p className="eyebrow">STEP INSIDE</p><h2>A feeling of <em>coming home.</em></h2></div><p>Explore a sample interior in an immersive panoramic view. Drag to look around.</p></div>
      <div className="tour-frame"><div className="tour-label">PANORAMIC ROOM VIEW</div><iframe title="Aurelia living room panorama" src="/tour.html"/></div>
      <p className="small-note">Demo panorama image is served from an external image provider. Replace it with licensed 360° photography before final submission.</p>
    </section>
    <section className="residences section-pad" id="residences">
      <p className="eyebrow">THE RESIDENCES</p><h2>Space to make<br/><em>your own.</em></h2>
      <div className="residence-grid">
        <article><span>01 / ONE BEDROOM</span><h3>Thoughtful beginnings</h3><p>Efficiently planned spaces with generous daylight and considered details.</p><b>780–920 SQ. FT.</b></article>
        <article><span>02 / TWO BEDROOM</span><h3>Room to grow</h3><p>Flexible living with a private balcony and open views across the city.</p><b>1,180–1,420 SQ. FT.</b></article>
        <article><span>03 / THREE BEDROOM</span><h3>Elevated everyday</h3><p>Corner residences with room for every occasion and quiet retreat.</p><b>1,640–1,980 SQ. FT.</b></article>
      </div>
    </section>
    <BookingForm/>
    <footer><a className="brand" href="#top">AURELIA<span> RESIDENCES</span></a><span>© 2026 AURELIA. A PLACE TO BELONG.</span><a href="#top">BACK TO TOP ↑</a></footer>
  </main>;
}
<section className="tour-link-section">
  <p>EXPERIENCE AURELIA</p>
  <h2>Explore Every Corner</h2>
  <a href="/tour.html" target="_blank">
    EXPLORE 360° VIRTUAL TOUR →
  </a>
</section>