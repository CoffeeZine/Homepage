export const NavLinks = [
  { href: "/", key: "Home", text: "Home" },
  { href: "/#catalog", key: "Catalog", text: "Catalog" },
  { href: "/#collections", key: "Collections", text: "Collections" },
  { href: "/#our-story", key: "Our Story", text: "Our Story" },
  { href: "/#reviews", key: "Reviews", text: "Reviews" },
  { href: "/#newsletter", key: "Contact", text: "Contact" },
];

export const categoryFilters = [
  "All",
  "Sports Nutrition",
  "Daily Vitamins",
  "Eco Personal Care",
  "Bath & Recovery",
];

export const footerLinks = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/#catalog" },
      { label: "Sports Nutrition", href: "/#collections" },
      { label: "Daily Vitamins", href: "/#collections" },
      { label: "Eco Personal Care", href: "/#collections" },
      { label: "Bath & Recovery", href: "/#collections" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our Story", href: "/#our-story" },
      { label: "Customer Reviews", href: "/#reviews" },
      { label: "Quality Standards", href: "/#our-story" },
      { label: "Newsletter", href: "/#newsletter" },
      { label: "Member Login", href: "/login" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { label: "Shipping Policy", href: "/#trust" },
      { label: "Returns & Refunds", href: "/#trust" },
      { label: "Privacy Policy", href: "/#newsletter" },
      { label: "Terms of Service", href: "/#newsletter" },
      { label: "Contact Support", href: "/#newsletter" },
    ],
  },
];

export interface Notes {
  notes: {
    id: string;
    title: string;
    content: string;
  }[];
}
export interface Comments {
  comments: {
    id: string;
    title: string;
    comment: string;
  }[];
}
export interface CommentFormData {
  comment: string;
  id: string;
}
export interface Author {
  id: string;
  email: string;
  password: string;
  name?: string;
  address?: string;
}
export interface Posts {
  posts: {
    id: string;
    title: string;
    body: string;
    slug: string;
  }[];
}

export interface PostFormData {
  title: string;
  body: string;
  slug: string;
  id: string;
}
export interface LoginFormData {
  email: string;
  password: string;
}
export interface NoteFormData {
  title: string;
  content: string;
  id: string;
}
export interface RegisterFormData {
  email: string;
  password: string;
  name: string;
}
export interface Logins {
  login: {
    id: string;
    name: string;
    password: string;
  }[];
}
