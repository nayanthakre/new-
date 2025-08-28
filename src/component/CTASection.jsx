import React from "react";
import "./CTASection.css";

function CTASection() {
  const ctas = [
    { src: "caymasimg1.jpg", label: "In Stock", span: "caymas" },
    { src: "xpressimg2.jpg", label: "Shop Now", span: "boats" },
    { src: "avalonimg3.jpeg", label: "Explore", span: "fishing" },
    { src: "phoeniximg4.jpg", label: "Discover", span: "outdoors" },
    { src: "used-imageimg5.jpg", label: "Hot Deals", span: "marine" },
    { src: "skeeterimg6.jpeg", label: "Save Big", span: "gear" },
    { src: "lund-imageimg7.jpg", label: "New", span: "launch" },
    { src: "ikon-image-new-2img8.jpg", label: "Shop", span: "accessories" },
    { src: "basscatimg9.jpg", label: "Check", span: "specials" },
  ];

  return (
    <div className="cta-sec">
      {ctas.map((cta, i) => (
        <div className="img-sec" key={i}>
          <img src={cta.src} alt={cta.span} />
          <a href="#">
            {cta.label} <span>{cta.span}</span>
          </a>
        </div>
      ))}
    </div>
  );
}

export default CTASection;
