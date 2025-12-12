export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface QuoteFormData {
  name: string;
  company: string;
  serviceType: string;
  budget: string;
  details: string;
}