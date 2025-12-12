
import { 
  Building2, 
  Users, 
  Lightbulb, 
  Briefcase, 
  TrendingUp, 
  Cpu, 
  ShieldCheck, 
  Globe2,
  Home,
  Landmark,
  Key,
  PieChart,
  Hammer
} from 'lucide-react';
import { ListItem, Topic, WhyAttendReason, Speaker, TimelineItem } from './types';

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Why Attend', href: '#why-attend' },
  { label: 'Speakers', href: '#speakers' },
  { label: 'Agenda', href: '#agenda' },
  { label: 'Topics', href: '#topics' },
  { label: 'Sponsorship', href: '#sponsorship' },
];

export const HERO_CONTENT = {
  title: "Middle East Proptech Innovation Summit 2023",
  tagline: "Embracing Proptech to Drive Innovation in Real Estate",
  date: "23rd – 24th May 2023",
  location: "Dubai, UAE",
};

export const ABOUT_PARAGRAPHS = [
  "Despite global headwinds, the real estate market in Dubai continues to leap over other metropolises amid global economic challenges. The influx of HNWIs and overseas buyers investing in Dubai’s high-end developments with residents eyeing for stability and benefits from the new freehold and visa-related reforms, a rush of first-time home buyers has proven the resiliency of the Emirate that holds an abundance of safe and unmatched opportunities as a global hub for business, tourism and innovation.",
  "Dubai Real Estate had over 84,196 real estate transactions in 2021 worth almost AED 300 billion. The value of these transactions is the highest it’s ever been in the recorded history of Dubai Real Estate. Q2 2022 when compared to Q2 2021 showed an increase of 45.86 percent for volume and an increase of 61.56 percent for value.",
  "Proptech, a combination of property and technology cites to the management, handling, and monetization of real estate assets using technologies such as AI, blockchain and automation. The rising digital transformation throughout the property sector such as predictive analytics, asset digitization, IoT in workplace management, data analytics on market performance, and predictive analytics in asset performance is revolutionizing the industry and cannot be ignored.",
  "Taking a view of this euphoria that looks at modifying the paradigm of the industry, we bring to you The Middle East Proptech Innovation Summit 2023. This forum aims at providing a platform for the regional Real Estate fraternity to gather and discuss the new era of Proptech with topics such as including transparency of Information, virtual viewings, valuations powered by AI, data-driven online listings and blockchain transactions, among others. This is an invaluable two-day opportunity to network with industry leaders and discuss all of the latest technological advances in Proptech imperative in driving your business forward."
];

export const WHO_WILL_MEET: ListItem[] = [
  { id: 1, text: "CEOs / Managing Directors", icon: Briefcase },
  { id: 2, text: "CTOs / CIOs / Tech Heads", icon: Cpu },
  { id: 3, text: "Heads of Property Management", icon: Building2 },
  { id: 4, text: "Heads of Sales & Marketing", icon: TrendingUp },
  { id: 5, text: "Heads of Investments", icon: Lightbulb },
  { id: 6, text: "Heads of Facility Management", icon: ShieldCheck },
];

export const INDUSTRIES: ListItem[] = [
  { id: 1, text: "Property Developers", icon: Hammer },
  { id: 2, text: "Property Management Companies", icon: Building2 },
  { id: 3, text: "Real-Estate Consultants", icon: Users },
  { id: 4, text: "Community Management Companies", icon: Home },
  { id: 5, text: "Real-Estate Brokers", icon: Key },
  { id: 6, text: "Investors & VCs", icon: PieChart },
];

export const WHY_ATTEND: WhyAttendReason[] = [
  { 
    id: 1, 
    title: "Expert Insights", 
    description: "Gain Knowledge and Insights from Top Industry Leaders and Experts from across the globe." 
  },
  { 
    id: 2, 
    title: "Strategic Networking", 
    description: "Network with Industry Peers in a solution-oriented environment." 
  },
  { 
    id: 3, 
    title: "Partnerships", 
    description: "Discuss Significant Partnerships and Collaborations with Industry leaders." 
  },
  { 
    id: 4, 
    title: "Real-time Case Studies", 
    description: "Deep Dive into Insights derived from real-time case studies." 
  },
  { 
    id: 5, 
    title: "Ecosystem Collaboration", 
    description: "Build Industry Ecosystem Collaboration to address latest challenges." 
  },
];

export const SPEAKERS: Speaker[] = [
  {
    id: 1,
    name: "Dr. Ahmed Al-Mansoori",
    role: "Chief Innovation Officer",
    company: "Dubai Future Foundation",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Head of Proptech Investments",
    company: "Global Real Estate Partners",
    image: "https://images.unsplash.com/photo-1573496359-136d47552640?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 3,
    name: "James Chen",
    role: "CEO & Founder",
    company: "BlockEstate Technologies",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 4,
    name: "Fatima Al-Sayed",
    role: "Director of Smart Cities",
    company: "Urban Planning Department",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400"
  }
];

export const TOPICS: Topic[] = [
  { id: 1, title: "Big Data collection and analysis of property data", category: "Data Analytics" },
  { id: 2, title: "AI and cloud-based software for administration", category: "Automation" },
  { id: 3, title: "Virtual Reality tools for property viewing", category: "Customer Experience" },
  { id: 4, title: "Automated Property Management", category: "Management" },
  { id: 5, title: "Blockchain powered Real Estate transactions", category: "Fintech" },
  { id: 6, title: "IoT 'smart' network devices and sensors", category: "IoT" },
  { id: 7, title: "Platforms and chatbots for customer experience", category: "CX" },
  { id: 8, title: "Crowdfunding as alternate property funding", category: "Investment" },
  { id: 9, title: "Mobile applications for tenants and landlords", category: "Mobile" },
  { id: 10, title: "Impact of Cryptocurrency on Real Estate", category: "Future Tech" },
];

export const SPONSOR_REASONS = [
  {
    title: "Thought Leadership",
    text: "Position your company as a thought leader by delivering a standalone presentation or moderating a panel discussion to a pre-qualified audience."
  },
  {
    title: "Network & Generate Leads",
    text: "Optimize your networking opportunities by getting right in front of key prequalified decision makers based on seniority, budget availability, and motivation."
  },
  {
    title: "Brand Positioning",
    text: "Establish, strengthen and re-position your brand in front of business owners & technology leaders who are looking to re-align their digital transformation strategies."
  }
];

export const TIMELINE_DATA: TimelineItem[] = [
  {
    id: 1,
    day: "Day 1",
    date: "May 23",
    time: "09:00 AM",
    title: "Registration & Welcome Networking",
    description: "Collect your badge, enjoy welcome refreshments, and connect with early arrivals in the main foyer.",
    category: "Networking"
  },
  {
    id: 2,
    day: "Day 1",
    date: "May 23",
    time: "10:30 AM",
    title: "Opening Keynote: Vision 2030",
    description: "The State of Proptech in the Middle East: Unveiling the strategic roadmap for digital transformation in real estate.",
    category: "Keynote"
  },
  {
    id: 3,
    day: "Day 1",
    date: "May 23",
    time: "02:00 PM",
    title: "Panel: Smart Cities & Sustainability",
    description: "Industry leaders discuss how IoT and AI are driving the sustainable smart cities of tomorrow.",
    category: "Panel"
  },
  {
    id: 4,
    day: "Day 2",
    date: "May 24",
    time: "10:00 AM",
    title: "Tech Showcase & Workshops",
    description: "Hands-on demonstrations of the latest blockchain property ledgers and VR viewing tools.",
    category: "Workshop"
  },
  {
    id: 5,
    day: "Day 2",
    date: "May 24",
    time: "03:00 PM",
    title: "Innovation Awards Ceremony",
    description: "Recognizing the most disruptive startups and visionary leaders in the regional ecosystem.",
    category: "Event"
  }
];