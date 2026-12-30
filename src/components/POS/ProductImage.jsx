import techProducts from "../../assets/images/tech-products.jpg";
import laptopGallery from "../../assets/images/laptop-gallery.jpg";

const catalogPosition = {
  laptop: "left-0 top-0",
  monitor: "-left-full top-0",
  headphones: "left-0 -top-full",
  mouse: "-left-full -top-full",
};

const galleryPosition = [
  "left-0 top-0",
  "-left-full top-0",
  "left-0 -top-full",
  "-left-full -top-full",
];

export default function ProductImage({ type, alt, className = "", gallery = false, index = 0, loading = "lazy" }) {
  return (
    <div
      className={`relative overflow-hidden bg-slate-100 ${className}`}
      role="img"
      aria-label={alt}
    >
      <img
        src={gallery ? laptopGallery : techProducts}
        alt=""
        loading={loading}
        decoding="async"
        className={`absolute h-[200%] w-[200%] max-w-none object-fill ${gallery ? galleryPosition[index] : catalogPosition[type]}`}
      />
    </div>
  );
}
