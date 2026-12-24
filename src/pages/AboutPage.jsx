import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../components/common/Container';
import { brandConfig } from '../config/brand.config';

export function AboutPage() {
  return (
    <div className="bg-[#F5F6FA] min-h-screen py-12 sm:py-16">
      <Container>
        <div className="max-w-3xl space-y-6">
          <p className="font-mono-spec text-xs uppercase tracking-widest text-[#6B35DB]">
            About {brandConfig.name}
          </p>
          <h1 className="font-display uppercase tracking-wide text-3xl sm:text-5xl text-[#101426]">
            Built for Individual Wardrobes &amp; Scalable B2B Programs
          </h1>
          <p className="text-base text-[#667085] leading-relaxed">
            {brandConfig.name} is an apparel studio specializing in combed cotton tees, piqué and zipper polos, heavyweight fleece hoodies, French terry sweatshirts, utility shorts, track pants, and performance activewear.
          </p>
        </div>

        <div id="policies" className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-white border border-[#E4E7EC] space-y-2">
            <h2 className="font-sans font-bold text-lg text-[#101426]">Fabric &amp; GSM Transparency</h2>
            <p className="text-sm text-[#667085] leading-relaxed">
              Every garment lists exact GSM weight, knit structure, fit block, and care instructions so retail and wholesale buyers know what they receive.
            </p>
          </div>
          <div className="p-6 rounded-3xl bg-white border border-[#E4E7EC] space-y-2">
            <h2 className="font-sans font-bold text-lg text-[#101426]">Retail Demo Policy</h2>
            <p className="text-sm text-[#667085] leading-relaxed">
              This storefront is an interactive retail and B2B demonstration. Cart, wishlist, and checkout flows operate locally without real payments.
            </p>
          </div>
          <div className="p-6 rounded-3xl bg-white border border-[#E4E7EC] space-y-2">
            <h2 className="font-sans font-bold text-lg text-[#101426]">Wholesale Standards</h2>
            <p className="text-sm text-[#667085] leading-relaxed">
              B2B enquiries are handled separately from retail orders, supporting size-wise breakdowns, sample MOQs, and custom branding requests.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/shop"
            className="btn-brand-primary px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2"
          >
            <span>Browse Shop</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/wholesale"
            className="btn-brand-secondary px-6 py-3 rounded-full text-sm font-semibold"
          >
            Open Wholesale Studio
          </Link>
        </div>
      </Container>
    </div>
  );
}
