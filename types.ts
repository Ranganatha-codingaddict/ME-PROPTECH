import { LucideIcon } from 'lucide-react';

export interface NavLink {
  label: string;
  href: string;
}

export interface ListItem {
  id: number;
  text: string;
  icon?: LucideIcon;
}

export interface Topic {
  id: number;
  title: string;
  category: string;
}

export interface WhyAttendReason {
  id: number;
  title: string;
  description: string;
}

export interface Speaker {
  id: number;
  name: string;
  role: string;
  company: string;
  image: string;
}

export interface SectionProps {
  id?: string;
  className?: string;
}