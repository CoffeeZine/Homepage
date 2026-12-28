"use client";

import React, { useEffect, useState } from "react";
import { ProductItem } from "../../data/storeData";
import { resolveStorageImageUrl } from "../../lib/storageImages";
import { ProductPackagingArtwork } from "./Icons";

interface ProductVisualProps {
  packagingType: ProductItem["packagingType"];
  accentColor: string;
  brand: string;
  alt: string;
  imageUrl?: string;
  imagePath?: string;
  className?: string;
}

const ProductVisual = ({
  packagingType,
  accentColor,
  brand,
  alt,
  imageUrl,
  imagePath,
  className = "w-32 h-32",
}: ProductVisualProps) => {
  const [resolvedUrl, setResolvedUrl] = useState<string | null>(
    imageUrl || null
  );
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setImgFailed(false);

    if (imageUrl) {
      setResolvedUrl(imageUrl);
      return;
    }

    if (!imagePath) {
      setResolvedUrl(null);
      return;
    }

    resolveStorageImageUrl(imageUrl, imagePath).then((url) => {
      if (active) setResolvedUrl(url);
    });

    return () => {
      active = false;
    };
  }, [imageUrl, imagePath]);

  if (resolvedUrl && !imgFailed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={resolvedUrl}
        alt={alt}
        onError={() => setImgFailed(true)}
        className={`${className} object-contain rounded-xl`}
      />
    );
  }

  return (
    <ProductPackagingArtwork
      packagingType={packagingType}
      accentColor={accentColor}
      brand={brand}
      className={className}
    />
  );
};

export default ProductVisual;
