export interface ClinicConfig {
  brandName: string;
  tagline: string;
  city: string;
  state: string;
  country: string;
  sampleAddress: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  emailDisplay: string;
  portfolioAgency: string;
  hours: Array<{
    days: string;
    time: string;
  }>;
}

/**
 * Easy-to-edit clinic contact and configuration details.
 * Update these values to customize the website for a specific clinic.
 */
export const CLINIC_CONFIG: ClinicConfig = {
  brandName: 'SmileCare Dental Clinic',
  tagline: 'Your Smile, Our Priority.',
  city: 'Nagpur',
  state: 'Maharashtra',
  country: 'India',
  sampleAddress: 'Sample Address: Ground Floor, West High Court Road, Dharampeth, Nagpur, Maharashtra 440010',
  phoneDisplay: '7558470327',
  phoneHref: 'tel:+917558470327',
  whatsappNumber: '917558470327',
  emailDisplay: 'care@smilecaredemo.in',
  portfolioAgency: 'PixelNova',
  hours: [
    { days: 'Monday – Saturday', time: '10:00 AM – 2:00 PM & 5:00 PM – 8:30 PM' },
    { days: 'Sunday', time: 'By Prior Enquiry Only' },
  ],
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encoded}`;
}

export function triggerExternalAnchor(url: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
