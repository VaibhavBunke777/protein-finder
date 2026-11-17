import React from 'react';
import { 
  X, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  QrCode, 
  ExternalLink,
  Award
} from 'lucide-react';
import { ProteinSource } from '../types/protein';

interface LabReportModalProps {
  product: ProteinSource | null;
  onClose: () => void;
}

export const LabReportModal: React.FC<LabReportModalProps> = ({
  product,
  onClose,
}) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl p-6 sm:p-8 space-y-6 my-8 max-h-[90vh] overflow-y-auto">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-emerald-400 uppercase font-bold">
                  {product.brand}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                  {product.category}
                </span>
              </div>
              <h2 className="text-xl font-bold font-display text-white mt-0.5">
                {product.name}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Price & True Value Ribbon */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">
              Tested True Cost
            </span>
            <div className="text-2xl font-black font-display text-emerald-400">
              ₹{product.price_per_gram_protein.toFixed(2)}
              <span className="text-xs font-mono text-slate-400 font-normal"> / g Protein</span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">
              Retail Price
            </span>
            <span className="text-base font-bold font-mono text-white">
              ₹{product.price_inr.toLocaleString()}
            </span>
            <span className="text-[10px] text-slate-400 block font-mono">
              Net Weight: {product.net_weight_g >= 1000 ? `${product.net_weight_g/1000}kg` : `${product.net_weight_g}g`}
            </span>
          </div>
        </div>

        {/* Lab Testing Breakdown */}
        {product.lab_details ? (
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Third-Party Laboratory Test Certificate</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="text-slate-400 block text-[11px] mb-1">Testing Laboratory:</span>
                <span className="font-semibold text-white">{product.lab_details.tested_by}</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="text-slate-400 block text-[11px] mb-1">Assayed vs Claimed Protein:</span>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400">Claim: {product.lab_details.protein_claimed}</span>
                  <span className="text-emerald-400 font-bold font-mono">Found: {product.lab_details.protein_found}</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="text-slate-400 block text-[11px] mb-1">Heavy Metals Contaminants:</span>
                <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{product.lab_details.heavy_metals}</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="text-slate-400 block text-[11px] mb-1">Amino Spiking (Free Glycine/Taurine):</span>
                <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{product.lab_details.amino_spiking}</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300">
            <span className="font-semibold text-white block mb-1">Authenticity &amp; Testing Profile:</span>
            {product.trustified_status} &bull; {product.authenticity_guarantee}
          </div>
        )}

        {/* How to Verify Authenticity Step-by-Step */}
        <div className="p-4 rounded-2xl bg-indigo-950/20 border border-indigo-900/40 space-y-2">
          <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs">
            <QrCode className="w-4 h-4" />
            <span>Anti-Counterfeit Protection: How to verify your tub</span>
          </div>
          <p className="text-xs text-slate-300">
            <strong>Method:</strong> {product.verification_method}
          </p>
          <p className="text-[11px] text-slate-400">
            Never accept a package if the holographic seal or induction foil is broken. Match the batch number printed on the bottom of the tub with the official test certificate on the manufacturer or Trustified database.
          </p>
        </div>

        {/* Pros & Cons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-900/30 space-y-1.5">
            <span className="font-bold text-emerald-400 block">Why it excels:</span>
            <ul className="space-y-1 text-slate-300">
              {product.pros.map((pro, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-emerald-400">&bull;</span>
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
            <span className="font-bold text-slate-400 block">Considerations:</span>
            <ul className="space-y-1 text-slate-400">
              {product.cons.map((con, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-slate-500">&bull;</span>
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
          >
            Close
          </button>
          <a
            href={product.buy_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-all shadow-md shadow-emerald-500/20"
          >
            <span>Check Latest Price</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
