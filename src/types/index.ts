export interface ContactFormData {
  name: string
  email: string
  phone?: string
  company?: string
  service?: string
  budget?: string
  message: string
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  content?: string
  excerpt?: string
  cover_image?: string
  category?: string
  tags?: string[]
  published: boolean
  author: string
  created_at: string
  updated_at: string
  meta_title?: string
  meta_description?: string
}

export interface Service {
  id: string
  title: string
  description: string
  icon: string
  slug: string
  color: string
  glowColor: string
  features: string[]
}

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  initials: string
  color: string
  content: string
  rating: number
}

export interface Project {
  id: string
  title: string
  description: string
  category: string
  tags: string[]
  color: string
  slug: string
  featured: boolean
  technologies: string[]
  link?: string
  challenge?: string
  solution?: string
  results?: string
}

export interface PricingPlan {
  id: string
  name: string
  price: string
  period?: string
  description: string
  features: string[]
  notIncluded?: string[]
  highlighted: boolean
  cta: string
  badge?: string
}

export interface TeamMember {
  name: string
  role: string
  bio: string
  image: string
  imageNoBg?: string
  socials: { platform: string; url: string }[]
}

export interface NavLink {
  label: string
  href: string
  hasDropdown?: boolean
}

export interface ServiceSlugData {
  slug: string
  title: string
  tagline: string
  description: string
  icon: string
  color: string
  benefits: { title: string; description: string }[]
  howItWorks: { step: number; title: string; description: string }[]
  technologies: string[]
  faq: { question: string; answer: string }[]
}
