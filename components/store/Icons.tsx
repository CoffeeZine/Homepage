import React from "react";
import { ProductItem } from "../../data/storeData";

export const BrandLeafIcon = ({
  className = "w-6 h-6",
  cutoutColor = "#13462E",
}: {
  className?: string;
  cutoutColor?: string;
}) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 3.5C16.8 6.2 17.9 8.6 19.3 9.7L23 8.1C22.4 10.4 22.4 12 23.2 13L27.2 13.9C25.5 16.2 23.6 17.8 21.8 18.8L22.7 21.7C20.5 21.2 18.5 21.2 17 21.8V28.5H15V21.8C13.5 21.2 11.5 21.2 9.3 21.7L10.2 18.8C8.4 17.8 6.5 16.2 4.8 13.9L8.8 13C9.6 12 9.6 10.4 9 8.1L12.7 9.7C14.1 8.6 15.2 6.2 16 3.5Z"
      fill="currentColor"
    />
    <path
      d="M16 11.2V19.6M13.3 15.4H18.7"
      stroke={cutoutColor}
      strokeWidth="1.9"
      strokeLinecap="round"
    />
  </svg>
);

export const SearchIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
  </svg>
);

export const BagIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 8h12l1 12H5L6 8z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 8V6a3 3 0 016 0v2" />
  </svg>
);

export const UserIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden="true">
    <circle cx="12" cy="8" r="4" />
    <path strokeLinecap="round" d="M5 20a7 7 0 0114 0" />
  </svg>
);

export const MenuIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden="true">
    <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

export const CloseIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden="true">
    <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const StarIcon = ({
  className = "w-4 h-4",
  filled = true,
}: {
  className?: string;
  filled?: boolean;
}) => (
  <svg
    viewBox="0 0 20 20"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth={1.4}
    className={className}
    aria-hidden="true"
  >
    <path d="M10 1.7l2.45 4.96 5.48.8-3.96 3.86.93 5.45L10 14.2l-4.9 2.57.93-5.45L2.07 7.46l5.48-.8L10 1.7z" />
  </svg>
);

export const ArrowRightIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
  </svg>
);

export const ChevronIcon = ({
  direction = "right",
  className = "w-4 h-4",
}: {
  direction?: "left" | "right";
  className?: string;
}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
    {direction === "left" ? (
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
    ) : (
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
    )}
  </svg>
);

export const PlusIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
    <path strokeLinecap="round" d="M12 5v14M5 12h14" />
  </svg>
);

export const MinusIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
    <path strokeLinecap="round" d="M5 12h14" />
  </svg>
);

export const TrashIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M9 7V4h6v3" />
  </svg>
);

export const CheckIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className={className} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

export const TrustFeatureIcon = ({
  type,
  className = "w-6 h-6",
}: {
  type: string;
  className?: string;
}) => {
  switch (type) {
    case "shield":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 12l1.8 1.8 3.5-3.8" />
        </svg>
      );
    case "truck":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h11v9H3zM14 9h4l3 3v3h-7V9z" />
          <circle cx="7.5" cy="17.5" r="2" />
          <circle cx="17.5" cy="17.5" r="2" />
        </svg>
      );
    case "leaf":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 5c-7 0-12 4-13 11 0 1.5.5 2.5 2 3 7-1 11-6 11-14z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 19c2-4 5-7 10-9" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 20s-7-4.5-8.5-9A5 5 0 0112 6.5 5 5 0 0120.5 11C19 15.5 12 20 12 20z" />
        </svg>
      );
  }
};

export const ProductPackagingArtwork = ({
  packagingType,
  accentColor,
  brand,
  className = "w-32 h-32",
}: {
  packagingType: ProductItem["packagingType"];
  accentColor: string;
  brand: string;
  className?: string;
}) => {
  const shortTag = brand.split(" ")[0].toUpperCase();

  if (packagingType === "tub") {
    return (
      <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
        <ellipse cx="70" cy="116" rx="38" ry="8" fill="#000000" fillOpacity="0.08" />
        <rect x="34" y="34" width="72" height="80" rx="10" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.5" />
        <rect x="30" y="24" width="80" height="16" rx="6" fill={accentColor} />
        <rect x="34" y="54" width="72" height="40" fill={accentColor} fillOpacity="0.12" />
        <circle cx="70" cy="70" r="11" fill={accentColor} />
        <path d="M70 63l2.2 4.5 4.8.7-3.5 3.4.8 4.8L70 74l-4.3 2.4.8-4.8-3.5-3.4 4.8-.7L70 63z" fill="#FFFFFF" />
        <text x="70" y="106" textAnchor="middle" fill={accentColor} fontSize="8" fontWeight="700" letterSpacing="1.2">
          {shortTag}
        </text>
      </svg>
    );
  }

  if (packagingType === "bottle") {
    return (
      <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
        <ellipse cx="70" cy="118" rx="28" ry="7" fill="#000000" fillOpacity="0.08" />
        <rect x="54" y="18" width="32" height="14" rx="4" fill={accentColor} />
        <path d="M56 32h28l8 14v64a8 8 0 01-8 8H56a8 8 0 01-8-8V46l8-14z" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.5" />
        <rect x="48" y="58" width="44" height="40" fill={accentColor} fillOpacity="0.14" />
        <circle cx="70" cy="76" r="9" fill={accentColor} />
        <path d="M66.5 76l2.5 2.5 4.5-4.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="70" y="109" textAnchor="middle" fill={accentColor} fontSize="7.5" fontWeight="700" letterSpacing="1">
          {shortTag}
        </text>
      </svg>
    );
  }

  if (packagingType === "jar") {
    return (
      <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
        <ellipse cx="70" cy="116" rx="34" ry="7" fill="#000000" fillOpacity="0.08" />
        <rect x="42" y="34" width="56" height="12" rx="4" fill={accentColor} />
        <rect x="38" y="46" width="64" height="66" rx="14" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.5" />
        <rect x="42" y="64" width="56" height="30" rx="6" fill={accentColor} fillOpacity="0.14" />
        <circle cx="70" cy="79" r="8" fill={accentColor} />
        <text x="70" y="104" textAnchor="middle" fill={accentColor} fontSize="7.5" fontWeight="700" letterSpacing="1">
          {shortTag}
        </text>
      </svg>
    );
  }

  if (packagingType === "bar") {
    return (
      <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
        <ellipse cx="70" cy="116" rx="40" ry="7" fill="#000000" fillOpacity="0.08" />
        <rect x="32" y="46" width="76" height="58" rx="12" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.5" />
        <rect x="52" y="46" width="36" height="58" fill={accentColor} fillOpacity="0.16" />
        <circle cx="70" cy="75" r="12" fill={accentColor} />
        <path d="M70 67c3 2.5 4.5 5 4.5 8a4.5 4.5 0 11-9 0c0-3 1.5-5.5 4.5-8z" fill="#FFFFFF" />
      </svg>
    );
  }

  // pouch
  return (
    <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
      <ellipse cx="70" cy="118" rx="36" ry="7" fill="#000000" fillOpacity="0.08" />
      <path d="M40 28h60l6 82a6 6 0 01-6 6H40a6 6 0 01-6-6l6-82z" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.5" />
      <path d="M40 40h60" stroke={accentColor} strokeWidth="2" strokeDasharray="3 3" />
      <rect x="44" y="54" width="52" height="40" rx="8" fill={accentColor} fillOpacity="0.14" />
      <circle cx="70" cy="73" r="10" fill={accentColor} />
      <path d="M70 66v14M63 73h14" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <text x="70" y="106" textAnchor="middle" fill={accentColor} fontSize="7.5" fontWeight="700" letterSpacing="1">
        {shortTag}
      </text>
    </svg>
  );
};
