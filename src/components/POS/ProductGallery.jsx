import { useState } from "react";
import ProductImage from "./ProductImage.jsx";

export default function ProductGallery({ product, preferredImage = 0 }) {
  const [selection, setSelection] = useState({ preferredImage, selected: preferredImage });
  const selected = selection.preferredImage === preferredImage
    ? selection.selected
    : preferredImage;
  const hasLaptopGallery = product.id === 1;

  return (
    <div>
      <ProductImage
        type={product.image}
        alt={`${product.name} view ${selected + 1}`}
        gallery={hasLaptopGallery}
        index={selected}
        loading="eager"
        className="aspect-square w-full rounded-xl border border-slate-200"
      />
      <div className="mt-3 grid grid-cols-4 gap-3">
        {[0, 1, 2, 3].map((index) => (
          <button
            key={index}
            onClick={() => setSelection({ preferredImage, selected: index })}
            className={`overflow-hidden rounded-lg border-2 transition ${selected === index ? "border-blue-600 ring-2 ring-blue-100" : "border-transparent hover:border-slate-300"}`}
          >
            <ProductImage
              type={product.image}
              alt={`${product.name} thumbnail ${index + 1}`}
              gallery={hasLaptopGallery}
              index={index}
              className="aspect-square w-full"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
