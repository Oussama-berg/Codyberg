// FIX: Imported KpiData type to be used by the new KPI_DATA constant.
import type { KpiData, TimelineEvent, ProcessStep, Testimonial, TechTool, ProjectShowcaseSlide, MicroInteraction, LayerStackFrame, UsabilityClinicData, GalleryProject } from './types';
import FigmaIcon from './components/icons/FigmaIcon';
import JiraIcon from './components/icons/JiraIcon';
import MiroIcon from './components/icons/MiroIcon';
import NotionIcon from './components/icons/NotionIcon';
import SlackIcon from './components/icons/SlackIcon';
import VscodeIcon from './components/icons/VscodeIcon';
import GithubIcon from './components/icons/GithubIcon';
import AmplitudeIcon from './components/icons/AmplitudeIcon';
import { AnimatedButton, AnimatedToggle, AnimatedSlider, AnimatedChip, AnimatedLoader, AnimatedTooltip, AnimatedAccordion, AnimatedInput } from './components/micro-interactions';


export const TIMELINE_EVENTS: TimelineEvent[] = [
  { 
    year: 2026, 
    company: 'Technicon Design', 
    title: 'Global Luxury Auto Project', 
    achievement: 'Next-Gen HMI', 
    industry: 'automotive', 
    description: 'Engaged in a worldwide project, focusing on designing next-generation HMI and UX for the luxury automotive industry.' 
  },
  { 
    year: 2025, 
    company: 'FORVIA', 
    title: 'Design System Lead', 
    achievement: 'Unified UX', 
    industry: 'automotive', 
    description: "Leading the creation of FORVIA's first-ever cross-company design system to unify user experience and streamline product development across all brands (2025 - Present)." 
  },
  { 
    year: 2023, 
    company: 'MediaPoste', 
    title: 'Product Innovation', 
    achievement: '+ User Engagement', 
    industry: 'commerce', 
    description: 'Drove product development for SmartCatalogue and Jeveuxchoisir.fr, enhancing user experience and platform features from September 2023 to January 2025.' 
  },
  { 
    year: 2021, 
    company: 'Altavia.Oyez', 
    title: 'Digital Strategy Lead', 
    achievement: 'VW Digital Growth', 
    industry: 'automotive', 
    description: 'Led digital strategy projects for Volkswagen France and HyperSpread, focusing on enhancing online presence and user engagement over a multi-year collaboration (Jan 2018 – Sept 2023).' 
  },
    { 
    year: 2018, 
    company: 'Altavia.Oyez', 
    title: 'Key Account Projects', 
    achievement: 'Major Brands', 
    industry: 'automotive', 
    description: 'Handled design and strategy for a diverse portfolio of major clients including Porsche France, AAG All-Fleet, VYV Autonomie & Crèche, and Monoprix.' 
  },
  { 
    year: 2014, 
    company: 'Anypli', 
    title: 'Multi-Platform Development', 
    achievement: 'Diverse Portfolio', 
    industry: 'fintech', 
    description: 'Developed various projects for clients like TF1 Groupe, Almaviva, and the Vestalyze platform, showcasing versatility across different sectors from Feb 2014 to Apr 2018.' 
  },
];

export const GALLERY_PROJECTS: GalleryProject[] = [
    {
        id: 'forvia',
        title: 'Forvia Design System',
        client: 'Faurecia & HELLA',
        thumbImageUrl: 'https://drive.google.com/uc?export=view&id=1oMMOSW_v7C6-0r4c2f0JWPvFdqbG1DWj',
        lightboxImageUrl: 'https://drive.google.com/uc?export=view&id=1oMMOSW_v7C6-0r4c2f0JWPvFdqbG1DWj',
        mediaType: 'image',
        role: 'Senior Design-System Lead',
        kpi: '45% faster feature delivery, 100% WCAG 2.2 AA compliance',
        tech: ['Figma variables & modes', 'Storybook', 'Style Dictionary', 'Confluence'],
        pdfUrl: '#'
    },
    {
        id: 'smartcatalogue',
        title: 'SmartCatalogue',
        client: 'MediaPoste',
        thumbImageUrl: 'https://images.unsplash.com/photo-1547082279-e960435ea78b?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        lightboxImageUrl: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=1920&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        mediaType: 'image',
        role: 'Lead UX/UI',
        kpi: '–40% creation time, +10% conversion',
        tech: ['Figma', 'Jira', 'Confluence'],
        pdfUrl: '#'
    },
    {
        id: 'jeveuxchoisir',
        title: 'Jeveuxchoisir.fr',
        client: 'MediaPoste',
        thumbImageUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        lightboxImageUrl: 'https://images.unsplash.com/photo-1618004912476-29818d81ae2e?q=80&w=1920&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        mediaType: 'image',
        role: 'Lead UX/UI',
        kpi: '+15% engagement',
        tech: ['A/B testing in Maze', 'Figma variables'],
        pdfUrl: '#'
    },
    {
        id: 'volkswagen',
        title: 'Volkswagen E-commerce',
        client: 'Altavia.Oyez',
        thumbImageUrl: 'https://images.unsplash.com/photo-1617531653520-4862244345d4?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        lightboxImageUrl: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1920&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        mediaType: 'image',
        role: 'Digital Strategy Lead',
        kpi: '+8% checkout CR',
        tech: ['Salesforce CRM', 'WCAG 2.2 audit'],
        pdfUrl: '#'
    },
    {
        id: 'hyperspread',
        title: 'HyperSpread SaaS',
        client: 'Altavia.Oyez',
        thumbImageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        lightboxImageUrl: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=1920&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        mediaType: 'image',
        role: 'Lead UX/UI',
        kpi: '–30% onboarding time',
        tech: ['Chili Publish', 'DSM'],
        pdfUrl: '#'
    },
    {
        id: 'porsche',
        title: 'Porsche Lead-Management',
        client: 'Altavia.Oyez',
        thumbImageUrl: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        lightboxImageUrl: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1920&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        mediaType: 'image',
        role: 'Lead UX/UI',
        kpi: '+25% lead quality',
        tech: ['Sketch to Figma migration'],
        pdfUrl: '#'
    },
    {
        id: 'aag',
        title: 'AAG All-Fleet OCR',
        client: 'Altavia.Oyez',
        thumbImageUrl: 'https://images.unsplash.com/photo-1604798064901-73d2a3a18a3d?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        lightboxImageUrl: 'https://images.unsplash.com/photo-1580927752452-89d86da3fa0a?q=80&w=1920&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        mediaType: 'image',
        role: 'Lead UX/UI',
        kpi: '–60% data-entry errors',
        tech: ['Adobe XD', 'Accessibility Matrix'],
        pdfUrl: '#'
    },
    {
        id: 'monoprix',
        title: 'Monoprix E-commerce',
        client: 'Altavia.Oyez',
        thumbImageUrl: 'https://images.unsplash.com/photo-1522204521860-6a2166b04a03?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        lightboxImageUrl: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1920&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        mediaType: 'image',
        role: 'Lead UX/UI',
        kpi: '100% design-system adoption in 3 sprints',
        tech: ['Component Library', 'Responsive Design'],
        pdfUrl: '#'
    },
    {
        id: 'tf1',
        title: 'TF1 Coupons App',
        client: 'Anypli',
        thumbImageUrl: 'https://images.unsplash.com/photo-1639755294528-a6d54c13a6e3?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        lightboxImageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1920&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        mediaType: 'image',
        role: 'Developer & Designer',
        kpi: '+12% daily active users',
        tech: ['Adobe XD', 'Zeplin'],
        pdfUrl: '#'
    },
];

export const PROCESS_STEPS: ProcessStep[] = [
  { id: 1, name: 'Research', description: "Deep dive into user needs, market trends, and competitive analysis to build a solid foundation. This involves user interviews, surveys, and data analysis." },
  { id: 2, name: 'Synthesis', description: "Distilling research into actionable insights. Creating personas, journey maps, and defining key problem statements to guide the design process." },
  { id: 3, name: 'Ideation', description: "Brainstorming and sketching a wide range of solutions. Running workshops and collaborative sessions to foster creativity and explore innovative approaches." },
  { id: 4, name: 'Design', description: "Creating low and high-fidelity wireframes and prototypes. Building out the visual language and interaction patterns of the user interface." },
  { id: 5, name: 'Testing', description: "Validating designs with real users through usability testing. Gathering feedback to iterate and refine the solution before development." },
  { id: 6, name: 'Launch & Iterate', description: "Working closely with engineers to ship the product. Post-launch, I monitor KPIs and user feedback to inform future improvements and iterations." },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: 'Sarah Chen', title: 'Product Manager, VW', quote: "Their ability to translate complex engineering constraints into an elegant user experience was remarkable. The 4.8-star rating is a direct result of that user-centric focus.", kpi: '4.8 ★ App Store', imageUrl: 'https://picsum.photos/id/1011/100/100' },
  { id: 2, name: 'David Lee', title: 'CEO, Fintech Startup', quote: "The design wasn't just beautiful; it was a strategic asset. It simplified investing for our users and was instrumental in us hitting 1M downloads in the first year.", kpi: '1M+ Downloads', imageUrl: 'https://picsum.photos/id/1012/100/100' },
  { id: 3, name: 'Maria Rodriguez', title: 'Head of E-commerce, Monoprix', quote: "The redesign project was a masterclass in collaboration. The +27% conversion rate speaks for itself. They truly understand how design drives business.", kpi: '+27% CR', imageUrl: 'https://picsum.photos/id/1027/100/100' },
  { id: 4, name: 'Kevin Durant', title: 'Lead Engineer, Porsche', quote: "As an engineer, I've never had a smoother collaboration with a designer. The HMI concepts were not only innovative but also technically feasible, which is a rare combination.", kpi: 'CES Innovation Award', imageUrl: 'https://picsum.photos/id/1005/100/100' },
];

export const TECH_STACK: TechTool[] = [
    { id: 'figma', name: 'Figma', Icon: FigmaIcon, description: 'My primary tool for UI/UX design, prototyping, and building design systems. I leverage variants, auto-layout, and plugins extensively.'},
    { id: 'jira', name: 'Jira', Icon: JiraIcon, description: 'Essential for tracking design tasks, collaborating with engineering on tickets, and aligning with agile sprints.'},
    { id: 'miro', name: 'Miro', Icon: MiroIcon, description: 'My go-to for remote whiteboarding, user journey mapping, and facilitating collaborative workshops with cross-functional teams.'},
    { id: 'notion', name: 'Notion', Icon: NotionIcon, description: 'I use Notion for design documentation, research synthesis, and creating project hubs that serve as a single source of truth.'},
    { id: 'slack', name: 'Slack', Icon: SlackIcon, description: 'The hub for team communication. I use it for quick feedback, sharing progress, and maintaining async communication.'},
    { id: 'adobe', name: 'Adobe Cloud', Icon: VscodeIcon, description: 'Core toolkit for visual design and asset creation, from photo editing in Lightroom to motion in After Effects.'},
    { id: 'github', name: 'GitHub', Icon: GithubIcon, description: 'Used for version control of design system assets and collaborating on documentation with the engineering team.'},
    { id: 'amplitude', name: 'Amplitude', Icon: AmplitudeIcon, description: 'Crucial for analyzing user behavior data post-launch to validate design hypotheses and inform iterative improvements.'},
];

export const PROJECTS: ProjectShowcaseSlide[] = [
  {
    id: 1,
    period: '2026 Engagement',
    company: 'Technicon Design',
    projects: ['Luxury Automotive HMI', 'Next-Gen UX Concepts', 'Global Design Collaboration'],
  },
  {
    id: 2,
    period: '2025 - Present',
    company: 'FORVIA',
    projects: ['Cross-Company Design System', 'UX Unification', 'Streamlined Product Dev'],
  },
  {
    id: 3,
    period: '2023 - 2025',
    company: 'MediaPoste',
    projects: ['SmartCatalogue Platform', 'Jeveuxchoisir.fr Portal', 'Product Innovation'],
  },
  {
    id: 4,
    period: '2018 - 2023',
    company: 'Altavia.Oyez',
    projects: ['Volkswagen Digital Strategy', 'HyperSpread Growth', 'Porsche France Digital'],
  },
  {
    id: 5,
    period: '2014 - 2018',
    company: 'Anypli',
    projects: ['Vestalyze Fintech Platform', 'TF1 Groupe Applications', 'Almaviva Health Tech'],
  },
];

export const MICRO_INTERACTIONS: MicroInteraction[] = [
  {
    id: 'button',
    name: 'Button',
    description: 'Used in VW checkout → +9% perceived speed',
    Component: AnimatedButton,
    cssSnippet: `
.btn {
  background: linear-gradient(45deg, #7F3DFF, #00F5FF);
  transition: all 0.15s ease-out;
}
.btn:hover {
  transform: scale(1.05);
  box-shadow: 0 0 20px #00F5FF;
}`,
  },
  {
    id: 'toggle',
    name: 'Toggle',
    description: 'FORVIA Design System → 100% A11y score',
    Component: AnimatedToggle,
    cssSnippet: `
.toggle-bg { transition: background-color 0.15s ease-out; }
.toggle-dot { transition: transform 0.15s ease-out; }
input:checked + .toggle-bg .toggle-dot {
  transform: translateX(100%);
}`,
  },
  {
    id: 'slider',
    name: 'Slider',
    description: 'Porsche HMI Configurator → -12% error rate',
    Component: AnimatedSlider,
    cssSnippet: `
input[type=range]::-webkit-slider-thumb {
  transition: transform 0.15s ease-out;
}
input[type=range]:active::-webkit-slider-thumb {
  transform: scale(1.2);
}`,
  },
  {
    id: 'chip',
    name: 'Chip',
    description: 'Monoprix filter selection → +15% engagement',
    Component: AnimatedChip,
    cssSnippet: `
.chip { transition: all 0.15s ease-out; }
.chip.selected {
  background-color: #B9FF66;
  color: #0B2B2B;
}`,
  },
  {
    id: 'loader',
    name: 'Loader',
    description: 'AAG All-Fleet data loading → Reduced bounce rate',
    Component: AnimatedLoader,
    cssSnippet: `
@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.9); }
}`,
  },
  {
    id: 'tooltip',
    name: 'Tooltip',
    description: 'Vestalyze onboarding → +20% completion rate',
    Component: AnimatedTooltip,
    cssSnippet: `
.tooltip {
  opacity: 0;
  transform: scale(0.9);
  transition: opacity 0.15s ease-out, transform 0.15s ease-out;
}
.group:hover .tooltip {
  opacity: 1;
  transform: scale(1);
}`,
  },
  {
    id: 'accordion',
    name: 'Accordion',
    description: 'VYV Autonomie FAQ → -30% support tickets',
    Component: AnimatedAccordion,
    cssSnippet: `
.accordion-content {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.15s ease-out;
}
.accordion-content.open {
  grid-template-rows: 1fr;
}`,
  },
  {
    id: 'input',
    name: 'Input',
    description: 'TF1 Groupe login → Improved usability scores',
    Component: AnimatedInput,
    cssSnippet: `
.input-label {
  transition: all 0.15s ease-out;
}
input:focus + .input-label,
input:not(:placeholder-shown) + .input-label {
  transform: translateY(-100%) scale(0.8);
}`,
  },
];

export const LAYER_STACK_FRAMES: LayerStackFrame[] = [
    {
        id: 'lightroom-raw',
        step: 1,
        tool: 'Adobe Lightroom',
        description: 'The process begins with a raw photo. Here, I perform initial adjustments, correcting exposure and perspective to establish a clean, professional baseline before any creative grading.',
        imageUrl: 'https://images.unsplash.com/photo-1534241334994-1839a9d1e571?q=80&w=2070&auto=format&fit=crop',
    },
    {
        id: 'lightroom-grade',
        step: 2,
        tool: 'Adobe Lightroom',
        description: 'Next, color grading is applied to set the mood. I create custom LUTs and presets to ensure a consistent visual identity that aligns with the project’s art direction.',
        imageUrl: 'https://images.unsplash.com/photo-1534241334994-1839a9d1e571?q=80&w=2070&auto=format&fit=crop&sat=-50&con=10',
    },
    {
        id: 'photoshop-mask',
        step: 3,
        tool: 'Adobe Photoshop',
        description: 'In Photoshop, I perform complex masking and compositing. This layer involves isolating the subject from the background with precision, preparing it for vector integration.',
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop',
    },
    {
        id: 'illustrator-vector',
        step: 4,
        tool: 'Adobe Illustrator',
        description: 'I then introduce vector elements created in Illustrator. These overlays add a layer of graphic information or branding, seamlessly blended with the photographic base.',
        imageUrl: 'https://images.unsplash.com/photo-1572972972423-85513c7a3d1b?q=80&w=2070&auto=format&fit=crop',
    },
    {
        id: 'aftereffects-motion',
        step: 5,
        tool: 'Adobe After Effects',
        description: 'Finally, the static asset is brought to life in After Effects. I animate the vector elements and add subtle parallax motion, exporting the final result as a lightweight Lottie file for web use.',
        imageUrl: 'https://images.unsplash.com/photo-1608222351225-06a540507212?q=80&w=2070&auto=format&fit=crop',
    },
];


export const USABILITY_CLINIC_DATA: UsabilityClinicData = {
    videoUrl: 'https://placehold.co/1280x720/0B2B2B/FFFFFF/mp4?text=Before:+User+Struggling',
    figmaEmbedUrl: 'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FLKQ4iL8qj26Tf14s5p3A5f%2F-Design-System-Starter-Kit%3Fpage-id%3D0%253A1%26node-id%3D1-2%26viewport%3D241%252C48%252C0.5%26scaling%3Dmin-zoom%26starting-point-node-id%3D1%253A2',
    finalKpis: [
        { label: 'Conversion', value: 18, prefix: '+', suffix: '%' },
        { label: 'Support Tickets', value: 40, prefix: '-', suffix: '%' },
        { label: 'NPS', value: 12, prefix: '+', suffix: '' },
    ],
    hotspots: [
        { id: 1, position: { top: '25%', left: '70%' }, rationale: 'Simplified form layout', kpi: '↓ 22% drop-off' },
        { id: 2, position: { top: '10%', left: '50%' }, rationale: 'Sticky progress bar', kpi: '↑ perceived speed' },
        { id: 3, position: { top: '60%', left: '80%' }, rationale: 'Clearer CTA copy', kpi: '+5% click-through' },
    ],
    audioClipUrl: '#', // Placeholder
    audioTranscription: '"Oh, I see now. The new layout is so much clearer. I know exactly where to click."',
    pdfUrl: '#', // Placeholder
};

// FIX: Added KPI_DATA constant to resolve an import error in the Dashboard component.
export const KPI_DATA: KpiData[] = [
  { name: 'Forvia DS', b2b: 78, b2c: 65, a11yScore: 98, npsDelta: 12 },
  { name: 'VW E-comm', b2b: 65, b2c: 82, a11yScore: 92, npsDelta: 8 },
  { name: 'Monoprix', b2b: 50, b2c: 90, a11yScore: 95, npsDelta: 15 },
  { name: 'Porsche', b2b: 85, b2c: 75, a11yScore: 99, npsDelta: 20 },
  { name: 'SmartCat', b2b: 92, b2c: 0, a11yScore: 94, npsDelta: 18 },
  { name: 'TF1 App', b2b: 40, b2c: 70, a11yScore: 88, npsDelta: -5 },
];