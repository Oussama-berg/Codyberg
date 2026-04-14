
// FIX: Added KpiData interface to resolve an import error in the Dashboard component.
export interface KpiData {
  name: string;
  b2b: number;
  b2c: number;
  a11yScore: number;
  npsDelta: number;
}

export interface TimelineEvent {
  year: number;
  company: string;
  title: string;
  achievement: string;
  industry: 'automotive' | 'commerce' | 'fintech';
  description: string;
}

export interface GalleryProject {
  id: string;
  title: string;
  client: string;
  thumbImageUrl: string;
  lightboxImageUrl: string;
  mediaType: 'image' | 'video' | 'embed';
  role: string;
  kpi: string;
  tech: string[];
  pdfUrl: string;
}

export interface ProcessStep {
  id: number;
  name: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  title: string;
  quote: string;
  kpi: string;
  imageUrl: string;
}

export interface TechTool {
  id: string;
  name: string;
  description: string;
  Icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

export interface ProjectShowcaseSlide {
  id: number;
  period: string;
  company: string;
  projects: string[];
}

export interface MicroInteraction {
  id: string;
  name: string;
  description: string;
  Component: React.FC<{ duration: number }>;
  cssSnippet: string;
}

export interface LayerStackFrame {
  id: string;
  step: number;
  tool: string;
  description: string;
  imageUrl: string;
}

export interface Hotspot {
    id: number;
    position: { top: string; left: string };
    rationale: string;
    kpi: string;
}

export interface UsabilityClinicData {
    videoUrl: string;
    figmaEmbedUrl: string;
    finalKpis: { label: string; value: number; prefix?: string; suffix?: string }[];
    hotspots: Hotspot[];
    audioClipUrl: string;
    audioTranscription: string;
    pdfUrl: string;
}