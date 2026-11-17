import React from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Search, 
  QrCode, 
  FlaskConical,
  X
} from 'lucide-react';

interface AuthenticityGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthenticityGuideModal: React.FC<AuthenticityGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl p-6 sm:p-8 space-y-6 my-8 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/30">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
                Anti-Counterfeit Defense Guide
              </h2>
              <p className="text-xs text-slate-400">
                How to verify authenticity, detect amino spiking, and test your protein at home
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section 1: What is "Trustified" & Why it matters */}
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <ShieldCheck className="w-5 h-5" />
            <span>1. What is "Trustified" Certification?</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            In India, supplement brands frequently send "golden batches" to NABL labs for marketing certificates, while selling watered-down batches to customers. 
            <strong> Trustified (founded by Arpit Mangal)</strong> solves this by conducting <strong>blind testing</strong>:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <strong className="text-white block mb-1">Blind Retail Sampling:</strong>
              <span className="text-slate-400">Products are bought anonymously off Amazon, Blinkit, and retail shelves without brand knowledge.</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <strong className="text-white block mb-1">Eurofins Lab Analysis:</strong>
              <span className="text-slate-400">Sent under secret code to world-class NABL labs (Eurofins) for Kjeldahl protein assay.</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <strong className="text-white block mb-1">Heavy Metal &amp; Spiking Check:</strong>
              <span className="text-slate-400">Screened for Lead, Arsenic, Mercury, and free non-protein nitrogen (Glycine/Taurine spiking).</span>
            </div>
          </div>
        </div>

        {/* Section 2: What is Amino Spiking? */}
        <div className="p-4 sm:p-5 rounded-2xl bg-rose-950/20 border border-rose-900/40 space-y-2">
          <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
            <AlertTriangle className="w-5 h-5" />
            <span>2. The Dark Art of "Amino Spiking" (Nitrogen Spiking)</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Standard laboratory tests measure total <strong>nitrogen</strong> content and multiply by 6.25 to calculate protein grams. Corrupt manufacturers exploit this by dumping cheap synthetic amino acids (like glycine and taurine, costing ₹200/kg) into the powder. 
            The lab test will read "24g protein", but your muscles only get 12g of actual whey protein! 
            <br />
            <span className="text-white font-semibold">Always check if the lab report specifies a "Free Amino Acid Profile" to ensure zero added glycine.</span>
          </p>
        </div>

        {/* Section 3: Official Verification Guide by Brand */}
        <div className="space-y-3">
          <h3 className="font-bold text-white text-sm flex items-center gap-2">
            <QrCode className="w-4 h-4 text-cyan-400" />
            <span>3. How to Verify Your Tub Direct with Manufacturers</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <strong className="text-emerald-400 font-mono text-sm block">MuscleBlaze</strong>
              <p className="text-slate-300">
                Scratch the holographic strip on the lid to reveal the unique 8-digit code. Send SMS: <code>MB &lt;Code&gt;</code> to <strong>8527732662</strong> or scan with the MB Authenticate App.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <strong className="text-emerald-400 font-mono text-sm block">NAKPRO</strong>
              <p className="text-slate-300">
                Locate the scratch sticker on the front collar. Go to <code>nakpro.com/verify</code> and input the scratch PIN and batch number for instant batch confirmation.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <strong className="text-emerald-400 font-mono text-sm block">Amul (GCMMF)</strong>
              <p className="text-slate-300">
                Purchase directly from <code>shop.amul.com</code> or verified Amul parlours. Each carton carries an official GCMMF QR code verifying dairy origin at Anand, Gujarat.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <strong className="text-emerald-400 font-mono text-sm block">AS-IT-IS Nutrition</strong>
              <p className="text-slate-300">
                Download the AS-IT-IS app or visit <code>asitisnutrition.com/verify</code>. Scratch the silver foil to scan the holographic QR code. Each code works only ONCE.
              </p>
            </div>
          </div>
        </div>

        {/* Section 4: Quick 30-Second Home Tests */}
        <div className="p-4 sm:p-5 rounded-2xl bg-cyan-950/20 border border-cyan-900/40 space-y-3">
          <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm">
            <FlaskConical className="w-5 h-5" />
            <span>4. Quick 30-Second At-Home Authenticity Tests</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <strong className="text-white block mb-1">1. The Boiling Water Test:</strong>
              <p className="text-slate-300">
                Add 1 scoop of whey into a bowl of boiling water. Genuine whey is a milk protein that <strong>coagulates and clumps like boiled egg white</strong>. Fake whey made of starch or maltodextrin will dissolve completely or form a thick sugary syrup.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <strong className="text-white block mb-1">2. The Iodine Starch Test:</strong>
              <p className="text-slate-300">
                Mix 1 tsp of powder in water and add a few drops of medical Iodine (Betadine). If the mixture turns <strong>dark purple or blue-black</strong>, the product has been fraudulently adulterated with cheap starch or maida.
              </p>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all shadow-md shadow-emerald-500/20"
          >
            Got It, Thanks!
          </button>
        </div>
      </div>
    </div>
  );
};
