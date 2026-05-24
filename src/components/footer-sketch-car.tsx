import Image from "next/image";

/** Animated car + MAGPIE EV watermark — sits inside the merged blueprint footer */
export function FooterSketchCar() {
  return (
    <div className="site-footer__car-sketch" aria-hidden>
      <div className="site-footer__sketch-brand-slot">
        <p className="site-footer__sketch-brand">
          <span className="site-footer__sketch-brand-magpie">Magpie</span>{" "}
          <span className="site-footer__sketch-brand-ev">EV</span>
        </p>
      </div>

      <div className="site-footer__car-sketch-track">
        <div className="site-footer__car-sketch-car">
          <Image
            src="/images/footer-car-sketch-lines.png"
            alt=""
            width={1024}
            height={576}
            className="site-footer__car-sketch-img"
            sizes="(max-width: 768px) 94vw, 1320px"
          />
        </div>
      </div>

      <div className="site-footer__car-sketch-ground" />
    </div>
  );
}
