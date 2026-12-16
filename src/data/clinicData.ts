export type ServiceIconKey =
  | 'stethoscope'
  | 'sparkles'
  | 'shield-check'
  | 'scan'
  | 'sun'
  | 'align-center'
  | 'smile'
  | 'heart-handshake';

export interface DentalService {
  id: string;
  title: string;
  category: string;
  description: string;
  focusNote: string;
  icon: ServiceIconKey;
}

export interface DentistProfile {
  id: string;
  name: string;
  qualification: string;
  specialization: string;
  experienceNote: string;
  bio: string;
  imageSrc: string;
  imageAlt: string;
}

export interface SampleTestimonial {
  id: string;
  patientName: string;
  area: string;
  treatment: string;
  quote: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
  spanWide?: boolean;
}

export const CLINIC_IMAGES = {
  hero: '/src/assets/images/hero_dental_clinic_1797426047414.jpg',
  treatmentSuite: '/src/assets/images/clinic_treatment_suite_1797426048107.jpg',
  receptionLounge: '/src/assets/images/clinic_reception_lounge_1797426048078.jpg',
  drPriya: '/src/assets/images/dentist_dr_ananya_1797426048369.jpg',
  drRohan: '/src/assets/images/dentist_dr_rohan_1797426049072.jpg',
  drPooja: '/src/assets/images/dentist_dr_meera_1797426049318.jpg',
} as const;

export const HERO_HIGHLIGHTS = [
  {
    label: '01 · Gentle Care Approach',
    detail: 'Calm consultations designed to ease dental anxiety for adults and children.',
  },
  {
    label: '02 · Modern Clinical Setup',
    detail: 'Digital diagnostics and structured sterilization protocols in every bay.',
  },
  {
    label: '03 · Clear Treatment Guidance',
    detail: 'Step-by-step explanations and transparent estimates before any procedure.',
  },
  {
    label: '04 · Nagpur Neighbourhood Access',
    detail: 'Direct phone and WhatsApp enquiry desk for quick appointment scheduling.',
  },
];

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'general-dentistry',
    title: 'General Dentistry',
    category: 'Preventive Care',
    description:
      'Routine oral examinations, digital check-ups, tooth-coloured fillings, and early cavity detection for lasting dental wellness.',
    focusNote: 'Check-ups & Restorations',
    icon: 'stethoscope',
  },
  {
    id: 'teeth-cleaning',
    title: 'Teeth Cleaning',
    category: 'Oral Hygiene',
    description:
      'Ultrasonic scaling and gentle polishing to clear plaque, tartar buildup, and surface stains while supporting healthy gums.',
    focusNote: 'Scaling & Polishing',
    icon: 'sparkles',
  },
  {
    id: 'root-canal-treatment',
    title: 'Root Canal Treatment',
    category: 'Endodontics',
    description:
      'Careful, comfort-focused endodontic care aimed at relieving toothache and preserving your natural tooth structure.',
    focusNote: 'Natural Tooth Preservation',
    icon: 'shield-check',
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    category: 'Restorative',
    description:
      'Structured consultation and planning for single or multiple missing teeth using modern biocompatible implant restorations.',
    focusNote: 'Fixed Tooth Replacement',
    icon: 'scan',
  },
  {
    id: 'teeth-whitening',
    title: 'Teeth Whitening',
    category: 'Aesthetic Care',
    description:
      'Clinically supervised shade brightening options designed to lift deep stains safely with balanced enamel sensitivity care.',
    focusNote: 'In-Clinic Brightening',
    icon: 'sun',
  },
  {
    id: 'braces-orthodontics',
    title: 'Braces and Orthodontics',
    category: 'Alignment',
    description:
      'Traditional metal, ceramic, and clear aligner consultations tailored for teens and adults seeking balanced bite alignment.',
    focusNote: 'Braces & Clear Aligners',
    icon: 'align-center',
  },
  {
    id: 'cosmetic-dentistry',
    title: 'Cosmetic Dentistry',
    category: 'Smile Design',
    description:
      'Custom veneers, composite bonding, and conservative smile enhancements planned around natural facial proportions.',
    focusNote: 'Veneers & Bonding',
    icon: 'smile',
  },
  {
    id: 'pediatric-dentistry',
    title: 'Pediatric Dentistry',
    category: 'Children’s Care',
    description:
      'Friendly, unhurried dental visits for kids covering fluoride protection, pit-and-fissure sealants, and habit guidance.',
    focusNote: 'Gentle Kids Visits',
    icon: 'heart-handshake',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    index: '01',
    title: 'Unhurried One-on-One Consultations',
    description:
      'Every visit begins with listening to your concerns and reviewing imaging clearly before recommending treatment options.',
  },
  {
    index: '02',
    title: 'Strict Instrument Sterilization',
    description:
      'Dedicated sterilization zones, sealed instrument pouches, and clean clinical surfaces maintained across all treatment bays.',
  },
  {
    index: '03',
    title: 'Comfort-First Clinical Techniques',
    description:
      'Topical numbing, quiet equipment, and patient-paced appointments designed to make routine and restorative care calm.',
  },
  {
    index: '04',
    title: 'Fast WhatsApp & Phone Coordination',
    description:
      'Reach the clinic desk directly in Nagpur to request convenient morning or evening slots without complicated portals.',
  },
];

export const SAMPLE_DENTISTS: DentistProfile[] = [
  {
    id: 'dr-priya-sharma',
    name: 'Dr. Priya Sharma (Sample)',
    qualification: 'MDS — Conservative Dentistry & Endodontics',
    specialization: 'Root Canal & Restorative Care',
    experienceNote: 'Illustrative Sample Profile',
    bio: 'Focuses on gentle restorative treatments, tooth-coloured restorations, and pain-managed endodontic care in a calm clinical setting.',
    imageSrc: CLINIC_IMAGES.drPriya,
    imageAlt: 'Illustrative sample portrait of Dr. Priya Sharma in a modern dental clinic',
  },
  {
    id: 'dr-rohan-sharma',
    name: 'Dr. Rohan Sharma (Sample)',
    qualification: 'MDS — Prosthodontics & Implantology',
    specialization: 'Dental Implants & Crown Rehabilitation',
    experienceNote: 'Illustrative Sample Profile',
    bio: 'Specializes in structured implant consultations, ceramic crowns, and functional bite rehabilitation tailored to each patient.',
    imageSrc: CLINIC_IMAGES.drRohan,
    imageAlt: 'Illustrative sample portrait of Dr. Rohan Sharma in dental clinical coat',
  },
  {
    id: 'dr-pooja-deshmukh',
    name: 'Dr. Pooja Deshmukh (Sample)',
    qualification: 'MDS — Pedodontics & Preventive Care',
    specialization: 'Pediatric & Cosmetic Dentistry',
    experienceNote: 'Illustrative Sample Profile',
    bio: 'Dedicated to positive early dental visits for children alongside conservative cosmetic smile care for young adults and families.',
    imageSrc: CLINIC_IMAGES.drPooja,
    imageAlt: 'Illustrative sample portrait of Dr. Pooja Deshmukh in bright dental office',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-main-suite',
    title: 'Sunlit Primary Consultation Suite',
    caption: 'Ergonomic dental chair, natural daylight, and clutter-free cabinetry.',
    imageSrc: CLINIC_IMAGES.hero,
    imageAlt: 'Modern sunlit dental treatment suite at SmileCare Dental Clinic',
    spanWide: true,
  },
  {
    id: 'gallery-imaging-bay',
    title: 'Digital Radiography & Treatment Bay',
    caption: 'Chairside diagnostic display with neatly prepared sterile instruments.',
    imageSrc: CLINIC_IMAGES.treatmentSuite,
    imageAlt: 'Dental treatment room with digital imaging monitor and sterile instrument tray',
  },
  {
    id: 'gallery-reception',
    title: 'Patient Reception & Waiting Lounge',
    caption: 'Warm, quiet seating area designed for relaxed pre-visit check-ins.',
    imageSrc: CLINIC_IMAGES.receptionLounge,
    imageAlt: 'Contemporary reception desk and patient waiting lounge with natural greenery',
  },
];

export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'sample-review-1',
    patientName: 'Aarav Kulkarni (Sample)',
    area: 'Dharampeth, Nagpur',
    treatment: 'Teeth Cleaning & Check-up',
    quote:
      'Placeholder demo review: The clinic felt calm and well-organized from the moment I walked in. Everything was explained clearly before the cleaning began.',
  },
  {
    id: 'sample-review-2',
    patientName: 'Sneha Patil (Sample)',
    area: 'Civil Lines, Nagpur',
    treatment: 'Root Canal Enquiry & Care',
    quote:
      'Placeholder demo review: Scheduling via WhatsApp was quick and convenient. The treatment room was spotless and the doctor checked on my comfort throughout.',
  },
  {
    id: 'sample-review-3',
    patientName: 'Rajeshwari Joshi (Sample)',
    area: 'Ramdaspeth, Nagpur',
    treatment: 'Pediatric Consultation',
    quote:
      'Placeholder demo review: A welcoming atmosphere for children. The step-by-step explanation helped our family feel completely at ease during our visit.',
  },
];
