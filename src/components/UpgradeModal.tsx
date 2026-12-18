import { useState } from 'react'
import {
  Check,
  X,
  Crown,
  HardDrive,
} from 'lucide-react'
import { useAudioStore } from '../store/audioStore'
import { PLAN_LIMITS } from '../utils/planLimits'

interface UpgradeModalProps {
  isOpen: boolean
  onClose: () => void
}

export function UpgradeModal({ isOpen, onClose }: UpgradeModalProps) {
  const { userPlan } = useAudioStore()
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly')

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 animate-in fade-in duration-200 overflow-y-auto">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-2xl my-8 rounded-3xl bg-[#0c0d12] border border-white/[0.12] p-6 sm:p-8 z-10 space-y-6 text-white max-h-[90vh] overflow-y-auto custom-scrollbar">
        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Close upgrade dialog"
        >
          <X className="size-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-2 max-w-lg mx-auto pt-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm font-medium">
            <HardDrive className="size-3.5 text-emerald-400" />
            <span>Storage plans</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Choose a storage plan
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            The Pro plan is not available yet. Compare the current upload limits below.
          </p>
        </div>

        {/* Billing Cycle Toggle */}
        <div className="flex items-center justify-center gap-3">
          <div className="inline-flex items-center rounded-xl bg-white/[0.06] p-1 border border-white/[0.08]">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-white text-black shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('yearly')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                billingCycle === 'yearly'
                  ? 'bg-emerald-500 text-black'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual</span>
              <span className="px-1.5 py-0.2 rounded-full bg-black/20 text-[0.65rem] font-bold">
                Save 35%
              </span>
            </button>
          </div>
        </div>

        {/* Tier Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Free Tier */}
          <div
            className={`rounded-2xl p-5 border flex flex-col justify-between transition-all ${
              userPlan === 'free'
                ? 'bg-white/[0.04] border-white/20 ring-1 ring-white/10'
                : 'bg-white/[0.02] border-white/[0.08] opacity-80 hover:opacity-100'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-base text-white">{PLAN_LIMITS.free.tierName}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">For a small personal library</p>
                </div>
                {userPlan === 'free' && (
                  <span className="px-2.5 py-1 rounded-full text-[0.65rem] font-bold bg-white/10 text-slate-300 font-mono border border-white/15">
                    Current plan
                  </span>
                )}
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-white">$0</span>
                <span className="text-xs text-slate-400">/ forever</span>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-white/[0.06]">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <HardDrive className="size-3.5 text-slate-400 shrink-0" />
                  <span>Max file size: <strong className="text-white">15 MB</strong></span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <HardDrive className="size-3.5 text-slate-400 shrink-0" />
                  <span>Storage capacity: <strong className="text-white">5 tracks</strong></span>
                </div>
              </div>
            </div>

            <div
              className={`mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-center ${
                userPlan === 'free'
                  ? 'bg-white/10 text-slate-300 border border-white/10'
                  : 'bg-white/[0.04] text-slate-500 border border-white/[0.06]'
              }`}
            >
              {userPlan === 'free' ? 'Current Free Plan' : 'Free Starter Tier'}
            </div>
          </div>

          {/* Pro Tier (Featured) */}
          <div
            className={`relative rounded-2xl p-5 border flex flex-col justify-between transition-all bg-[#101713] ${
              userPlan === 'pro'
                ? 'border-emerald-500/60'
                : 'border-emerald-500/30 hover:border-emerald-500/50'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between pt-1">
                <div>
                  <h3 className="font-bold text-base text-white flex items-center gap-1.5">
                    <span>{PLAN_LIMITS.pro.tierName}</span>
                  </h3>
                  <p className="text-xs text-emerald-300/80 mt-0.5">More room for your music</p>
                </div>
                {userPlan === 'pro' ? (
                  <span className="px-2.5 py-1 rounded-full text-[0.65rem] font-bold bg-emerald-500/20 text-emerald-300 font-mono border border-emerald-500/30">
                    Current plan
                  </span>
                ) : (
                  <span className="px-2.5 py-1 rounded-full text-[0.65rem] font-bold bg-amber-500/10 text-amber-300 font-mono border border-amber-500/20">
                    Coming soon
                  </span>
                )}
              </div>

              <div className="flex items-baseline gap-1">
                {billingCycle === 'yearly' ? (
                  <>
                    <span className="text-3xl font-extrabold text-white">$3.25</span>
                    <span className="text-xs text-slate-400">/ month ($39 billed annually)</span>
                  </>
                ) : (
                  <>
                    <span className="text-3xl font-extrabold text-white">$4.99</span>
                    <span className="text-xs text-slate-400">/ month</span>
                  </>
                )}
              </div>

              <div className="space-y-2.5 pt-2 border-t border-emerald-500/20">
                <div className="flex items-center gap-2 text-xs text-emerald-100">
                  <Check className="size-3.5 text-emerald-400 shrink-0 stroke-[2.5]" />
                  <span>Max file size: <strong className="text-white">100 MB</strong></span>
                </div>
                <div className="flex items-center gap-2 text-xs text-emerald-100">
                  <Check className="size-3.5 text-emerald-400 shrink-0 stroke-[2.5]" />
                  <span>Storage capacity: <strong className="text-white">Unlimited tracks</strong></span>
                </div>
              </div>
            </div>

            {userPlan === 'pro' ? (
              <div className="mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300">
                <Crown className="size-3.5 text-emerald-400 fill-emerald-400" />
                <span>Current plan: Pro</span>
              </div>
            ) : (
              <p className="mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-center bg-white/[0.04] text-slate-400 border border-white/[0.08]">
                Pro plan · Coming soon
              </p>
            )}
          </div>
        </div>

        <p className="text-xs text-slate-400 text-center">
          Only upload audio you have the right to store.
        </p>
      </div>
    </div>
  )
}
