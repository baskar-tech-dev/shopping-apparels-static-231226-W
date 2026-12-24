import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Building2, CheckCircle2, AlertCircle, Package, Send } from 'lucide-react';
import { Container } from '../components/common/Container';
import { useStore } from '../context/StoreContext';
import { WHOLESALE_CONFIG } from '../data/wholesale';

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'];

export function WholesalePage() {
  const { products, showToast } = useStore();
  const [searchParams] = useSearchParams();

  const wholesaleProducts = useMemo(
    () => products.filter((p) => p.wholesaleEligible),
    [products]
  );

  const initialProductId =
    searchParams.get('product') &&
    wholesaleProducts.some((p) => p.id === searchParams.get('product'))
      ? searchParams.get('product')
      : wholesaleProducts[0]?.id || '';

  const [selectedProductId, setSelectedProductId] = useState(initialProductId);
  const selectedProduct =
    wholesaleProducts.find((p) => p.id === selectedProductId) || wholesaleProducts[0];

  const [selectedColor, setSelectedColor] = useState(
    selectedProduct?.variants?.[0]?.colorName || ''
  );
  const [sizeQuantities, setSizeQuantities] = useState({
    XS: 0,
    S: 10,
    M: 15,
    L: 15,
    XL: 10,
    XXL: 0,
    '3XL': 0,
  });

  const [customRequirements, setCustomRequirements] = useState([]);
  const [businessForm, setBusinessForm] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    businessType: WHOLESALE_CONFIG.businessTypes[0],
    notes: '',
  });
  const [submittedQuote, setSubmittedQuote] = useState(null);

  const handleProductChange = (prodId) => {
    setSelectedProductId(prodId);
    const prod = wholesaleProducts.find((p) => p.id === prodId);
    setSelectedColor(prod?.variants?.[0]?.colorName || '');
  };

  const totalQuantity = Object.values(sizeQuantities).reduce(
    (sum, val) => sum + (Number(val) || 0),
    0
  );

  const requiredMoq = selectedProduct?.moq || WHOLESALE_CONFIG.defaultMoqPerStyle;
  const meetsMoq = totalQuantity >= requiredMoq;

  const toggleCustomOption = (opt) => {
    setCustomRequirements((prev) =>
      prev.includes(opt) ? prev.filter((o) => o !== opt) : [...prev, opt]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!meetsMoq) {
      showToast(`Total quantity must meet the sample MOQ of ${requiredMoq} pcs`, 'error');
      return;
    }
    setSubmittedQuote({
      referenceId: `B2B-${Math.floor(100000 + Math.random() * 900000)}`,
      productName: selectedProduct.name,
      color: selectedColor,
      totalQuantity,
      sizeQuantities: { ...sizeQuantities },
      customRequirements: [...customRequirements],
      companyName: businessForm.companyName,
      email: businessForm.email,
    });
    showToast('Wholesale enquiry submitted (Demo)');
  };

  return (
    <div className="bg-[#F5F6FA] min-h-screen pb-20">
      {/* Header Banner */}
      <div className="bg-[#101426] text-white py-12 sm:py-16 border-b border-white/10">
        <Container>
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-mono-spec uppercase tracking-widest text-[#00C6F7]">
              <Building2 className="w-3.5 h-3.5" />
              <span>B2B Wholesale Studio</span>
            </div>
            <h1 className="font-display uppercase tracking-wide text-3xl sm:text-5xl">
              Bulk Garment &amp; Custom Enquiry
            </h1>
            <p className="text-sm sm:text-base text-[#98A2B3] leading-relaxed">
              Configure garment style, colour, size-wise quantities, and custom branding requirements. Separate from retail checkout.
            </p>
            <p className="text-xs font-mono-spec text-white/75 bg-white/5 border border-white/10 px-3.5 py-2 rounded-xl inline-block">
              {WHOLESALE_CONFIG.sampleDisclaimer}
            </p>
          </div>
        </Container>
      </div>

      <Container className="pt-10" id="enquiry">
        {submittedQuote ? (
          <div className="max-w-2xl mx-auto rounded-3xl bg-white border border-[#DDD7CB] p-8 sm:p-10 text-center space-y-5 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div>
              <span className="font-mono-spec text-xs uppercase tracking-widest text-[#C85A32]">
                Enquiry Reference: {submittedQuote.referenceId}
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl mt-1">
                Wholesale Quote Request Received
              </h2>
              <p className="text-sm text-[#5C5A55] mt-2">
                Thank you, <strong>{submittedQuote.companyName}</strong>. Our B2B studio team will respond to{' '}
                <strong>{submittedQuote.email}</strong> with sample commercial terms (Demo).
              </p>
            </div>

            <div className="rounded-2xl bg-[#F7F5F0] p-5 text-left text-sm space-y-2 border border-[#DDD7CB]">
              <p>
                <strong>Garment:</strong> {submittedQuote.productName} ({submittedQuote.color})
              </p>
              <p>
                <strong>Total Units:</strong> {submittedQuote.totalQuantity} pcs
              </p>
              <p>
                <strong>Breakdown:</strong>{' '}
                {Object.entries(submittedQuote.sizeQuantities)
                  .filter(([, q]) => q > 0)
                  .map(([s, q]) => `${s}: ${q}`)
                  .join(' • ')}
              </p>
              {submittedQuote.customRequirements.length > 0 && (
                <p>
                  <strong>Customizations:</strong> {submittedQuote.customRequirements.join(', ')}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSubmittedQuote(null)}
              className="px-6 py-3 rounded-full bg-[#141413] text-[#F7F5F0] text-sm font-semibold hover:bg-[#C85A32] transition-colors"
            >
              Create Another Enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Configuration Form */}
            <div className="lg:col-span-8 space-y-6">
              {/* Step 1: Garment & Colour */}
              <div className="rounded-3xl bg-white border border-[#DDD7CB] p-6 sm:p-7 space-y-5">
                <h2 className="font-display font-bold text-xl">1. Select Garment & Colour</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                      Garment Style
                    </label>
                    <select
                      value={selectedProductId}
                      onChange={(e) => handleProductChange(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CB] text-sm font-medium focus:outline-none focus:border-[#141413]"
                    >
                      {wholesaleProducts.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.gsm} GSM • Sample MOQ {p.moq})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                      Colourway
                    </label>
                    <select
                      value={selectedColor}
                      onChange={(e) => setSelectedColor(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CB] text-sm font-medium focus:outline-none focus:border-[#141413]"
                    >
                      {selectedProduct?.variants?.map((v) => (
                        <option key={v.colorName} value={v.colorName}>
                          {v.colorName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Step 2: Size-wise Quantities */}
              <div className="rounded-3xl bg-white border border-[#DDD7CB] p-6 sm:p-7 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h2 className="font-display font-bold text-xl">2. Size-Wise Quantities</h2>
                  <span className="font-mono-spec text-xs text-[#C85A32]">
                    Sample MOQ: {requiredMoq} pcs
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
                  {SIZES.map((size) => (
                    <div key={size} className="p-3 rounded-2xl bg-[#F7F5F0] border border-[#DDD7CB]">
                      <label className="block font-mono-spec text-xs font-bold text-center mb-1.5">
                        {size}
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={5000}
                        value={sizeQuantities[size]}
                        onChange={(e) =>
                          setSizeQuantities((prev) => ({
                            ...prev,
                            [size]: Math.max(0, Number(e.target.value) || 0),
                          }))
                        }
                        className="w-full px-2 py-1.5 rounded-lg bg-white border border-[#DDD7CB] text-center text-sm font-semibold focus:outline-none focus:border-[#141413]"
                      />
                    </div>
                  ))}
                </div>

                <div
                  className={`p-3.5 rounded-xl flex items-center gap-2.5 text-xs font-medium ${
                    meetsMoq
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border border-amber-200'
                  }`}
                >
                  {meetsMoq ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  )}
                  <span>
                    {meetsMoq
                      ? `MOQ met (${totalQuantity} pcs selected ≥ ${requiredMoq} pcs sample MOQ).`
                      : `Add ${requiredMoq - totalQuantity} more piece(s) to meet the sample MOQ of ${requiredMoq} pcs.`}
                  </span>
                </div>
              </div>

              {/* Step 3: Custom Requirements */}
              <div className="rounded-3xl bg-white border border-[#DDD7CB] p-6 sm:p-7 space-y-4">
                <h2 className="font-display font-bold text-xl">3. Custom Branding (Optional)</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {WHOLESALE_CONFIG.customOptions.map((opt) => (
                    <label
                      key={opt}
                      className="flex items-center gap-3 p-3 rounded-xl border border-[#DDD7CB] bg-[#F7F5F0] cursor-pointer text-sm"
                    >
                      <input
                        type="checkbox"
                        checked={customRequirements.includes(opt)}
                        onChange={() => toggleCustomOption(opt)}
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Step 4: Business Details */}
              <div className="rounded-3xl bg-white border border-[#DDD7CB] p-6 sm:p-7 space-y-4">
                <h2 className="font-display font-bold text-xl">4. Business & Contact Details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Company / Brand Name *"
                    value={businessForm.companyName}
                    onChange={(e) =>
                      setBusinessForm((prev) => ({ ...prev, companyName: e.target.value }))
                    }
                    className="px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CB] text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Contact Person *"
                    value={businessForm.contactPerson}
                    onChange={(e) =>
                      setBusinessForm((prev) => ({ ...prev, contactPerson: e.target.value }))
                    }
                    className="px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CB] text-sm"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Business Email *"
                    value={businessForm.email}
                    onChange={(e) =>
                      setBusinessForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CB] text-sm"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone / WhatsApp *"
                    value={businessForm.phone}
                    onChange={(e) =>
                      setBusinessForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    className="px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CB] text-sm"
                  />
                </div>
                <select
                  value={businessForm.businessType}
                  onChange={(e) =>
                    setBusinessForm((prev) => ({ ...prev, businessType: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CB] text-sm"
                >
                  {WHOLESALE_CONFIG.businessTypes.map((bt) => (
                    <option key={bt} value={bt}>
                      {bt}
                    </option>
                  ))}
                </select>
                <textarea
                  rows={3}
                  placeholder="Additional notes, delivery timeline, or custom print specs..."
                  value={businessForm.notes}
                  onChange={(e) =>
                    setBusinessForm((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CB] text-sm"
                />
              </div>
            </div>

            {/* Right Quote Summary Sidebar */}
            <div className="lg:col-span-4 sticky top-24">
              <div className="rounded-3xl bg-[#101426] text-white p-6 sm:p-7 space-y-5 shadow-xl">
                <div className="flex items-center gap-2.5 pb-4 border-b border-white/10">
                  <Package className="w-5 h-5 text-[#00C6F7]" />
                  <h2 className="font-display uppercase tracking-wide text-lg">Quote Summary</h2>
                </div>

                {selectedProduct && (
                  <div className="flex items-center gap-3.5">
                    <img
                      src={selectedProduct.images[0]}
                      alt={selectedProduct.name}
                      className="w-16 h-20 rounded-xl object-cover shrink-0"
                    />
                    <div>
                      <p className="font-semibold text-sm">{selectedProduct.name}</p>
                      <p className="text-xs text-[#E6E1D6]/70 mt-0.5">
                        {selectedProduct.gsm} GSM • {selectedColor}
                      </p>
                    </div>
                  </div>
                )}

                <div className="space-y-2 text-sm pt-3 border-t border-white/10">
                  <div className="flex justify-between">
                    <span className="text-[#E6E1D6]/70">Total Quantity</span>
                    <span className="font-bold tabular-nums">{totalQuantity} pcs</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#E6E1D6]/70">Sample MOQ</span>
                    <span className="font-mono-spec text-xs">{requiredMoq} pcs</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#E6E1D6]/70">Custom Options</span>
                    <span>{customRequirements.length}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!meetsMoq}
                  className="btn-brand-primary w-full py-3.5 rounded-full disabled:opacity-40 disabled:cursor-not-allowed text-sm font-semibold inline-flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Wholesale Enquiry</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </Container>
    </div>
  );
}
