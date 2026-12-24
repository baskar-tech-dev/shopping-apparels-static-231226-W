/**
 * Configurable Sample Wholesale (B2B) Parameters
 * All MOQ and tiered commercial figures are sample demo values.
 */
export const WHOLESALE_CONFIG = {
  sampleDisclaimer:
    'Sample B2B Demo Data: Minimum order quantities (MOQ) and bulk quotation workflows shown below are configurable placeholders.',
  defaultMoqPerStyle: 30,
  customOptions: [
    'Custom Woven Neck Labels',
    'Screen Print / Puff Print Branding',
    'HD Silicone / Chain-Stitch Embroidery',
    'Custom Pantone Dyeing (200+ pcs)',
    'Individual Polybag & Barcode Packaging',
  ],
  businessTypes: [
    'Retail Store / Multi-Brand Outlet',
    'Fashion / Streetwear Label',
    'Corporate Merchandising & Events',
    'Hospitality & Team Uniforms',
    'E-Commerce Reseller',
  ],
  sampleTiers: [
    { range: '30 – 99 pcs', label: 'Studio Starter Tier', note: 'Standard stock colours, custom neck label optional' },
    { range: '100 – 499 pcs', label: 'Growth Retail Tier', note: 'Multi-size assortment + custom screen/embroidery' },
    { range: '500+ pcs', label: 'Enterprise / Custom Mill Tier', note: 'Custom GSM, Pantone dyeing & private packaging' },
  ],
};
