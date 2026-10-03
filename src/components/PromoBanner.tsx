import banner from "@/assets/website-promo-banner.png.asset.json";

const PromoBanner = () => (
  <section className="px-4">
    <a
      href="tel:+2348165211547"
      className="block max-w-5xl mx-auto rounded-2xl overflow-hidden hover:scale-[1.01] transition-transform"
      aria-label="Website design promo — call to order"
    >
      <img
        src={banner.url}
        alt="Website design promo: 30% discount on broker, courier, banking and any kind of websites"
        className="w-full h-auto"
        loading="lazy"
      />
    </a>
  </section>
);

export default PromoBanner;
