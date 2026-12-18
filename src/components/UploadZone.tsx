import { UploadCloud, AlertCircle, HardDrive, CheckCircle2 } from 'lucide-react'
import { useRef, useState } from 'react'
import { useAudioStore } from '../store/audioStore'
import { PLAN_LIMITS } from '../utils/planLimits'

type UploadZoneProps = {
  onUpload: (file: File, metadata?: { title?: string; artist?: string; album?: string; coverUrl?: string }) => Promise<void | string>
  isUploading: boolean
  progress: { [fileId: string]: number }
  userTracksCount?: number
  onUpgradeClick?: () => void
}

const SUPPORTED_EXTENSIONS = ['mp3', 'wav', 'ogg', 'm4a', 'flac', 'aac']

const isSupportedAudio = (file: File): boolean => {
  if (file.type && (file.type.startsWith('audio/') || file.type === 'video/mp4' || file.type === 'audio/x-m4a')) {
    return true
  }
  const extension = file.name.split('.').pop()?.toLowerCase() || ''
  return SUPPORTED_EXTENSIONS.includes(extension)
}

export function UploadZone({
  onUpload,
  isUploading,
  progress,
  userTracksCount = 0,
  onUpgradeClick,
}: UploadZoneProps) {
  const { userPlan } = useAudioStore()
  const [isDragOver, setIsDragOver] = useState(false)
  const [error, setError] = useState<{ message: string; showUpgrade?: boolean } | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const currentPlanConfig = PLAN_LIMITS[userPlan] || PLAN_LIMITS.free
  const isFreePlan = userPlan === 'free'
  const isQuotaFull = isFreePlan && userTracksCount >= currentPlanConfig.maxTracks
  const currentProgress = Object.values(progress)[0] ?? 0

  const handleFile = async (file: File) => {
    // 1. Format validation
    if (!isSupportedAudio(file)) {
      setError({
        message: `Unsupported audio format: "${file.name}". Please upload ${SUPPORTED_EXTENSIONS.join(', ')} files.`,
      })
      setTimeout(() => setError(null), 6000)
      return
    }

    // 2. Storage track count quota check
    if (isFreePlan && userTracksCount >= currentPlanConfig.maxTracks) {
      setError({
        message: `Your free plan includes ${currentPlanConfig.maxTracks} tracks. The Pro plan allows unlimited tracks.`,
        showUpgrade: true,
      })
      return
    }

    // 3. File size limit validation
    if (file.size > currentPlanConfig.maxFileSizeBytes) {
      const fileSizeMB = (file.size / (1024 * 1024)).toFixed(1)
      if (isFreePlan) {
        setError({
          message: `This file is ${fileSizeMB} MB. The free plan limit is ${currentPlanConfig.formattedFileSize} per file.`,
          showUpgrade: true,
        })
      } else {
        setError({
          message: `File is ${fileSizeMB} MB. Maximum upload limit is 100 MB.`,
          showUpgrade: false,
        })
      }
      return
    }

    setError(null)
    setSuccess(null)

    try {
      await onUpload(file)
      setSuccess(`Uploaded "${file.name}".`)
      setTimeout(() => setSuccess(null), 5000)
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : ''
      const isLimitError = errorMsg.toLowerCase().includes('limit') || errorMsg.toLowerCase().includes('quota')
      setError({
        message: isLimitError
          ? 'Your plan’s upload limit has been reached.'
          : 'Couldn’t upload this file. Check your connection and try again.',
        showUpgrade: isLimitError && isFreePlan,
      })
    }
  }

  // Quota percentage for progress bar
  const quotaPercent = isFreePlan
    ? Math.min(100, Math.round((userTracksCount / currentPlanConfig.maxTracks) * 100))
    : 100

  return (
    <section className="surface-panel p-5 space-y-4">
      {/* Header & Storage Quota Pill */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2">
          <HardDrive className="size-4 text-emerald-400" />
          <h2 className="text-sm font-semibold text-slate-300">
            Cloud storage
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {isFreePlan ? (
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full text-[0.65rem] font-bold bg-white/10 text-slate-300 font-mono border border-white/10">
                Free plan · 15 MB per file
              </span>
              {onUpgradeClick && (
                <button
                  type="button"
                  onClick={onUpgradeClick}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500 text-black text-[0.65rem] font-bold hover:bg-emerald-400 transition cursor-pointer"
                >
                  <span>Pro plan · Coming soon</span>
                </button>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[0.65rem] font-bold font-mono">
              <span>Pro plan · 100 MB per file · Unlimited storage</span>
            </div>
          )}
        </div>
      </div>

      {/* Storage Capacity Gauge */}
      <div className="space-y-1.5 px-1">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400 font-medium">
            Your storage
          </span>
          <span className="font-mono text-[0.7rem] text-slate-300">
            {isFreePlan ? (
              <>
                <strong className={userTracksCount >= currentPlanConfig.maxTracks ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
                  {userTracksCount}
                </strong>
                {` / ${currentPlanConfig.maxTracks} tracks used`}
              </>
            ) : (
              <span className="text-emerald-400 font-semibold">{userTracksCount} tracks stored · Unlimited</span>
            )}
          </span>
        </div>

        {isFreePlan && (
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className={`h-full transition-all duration-500 ${
                userTracksCount >= currentPlanConfig.maxTracks
                  ? 'bg-rose-500'
                  : userTracksCount >= currentPlanConfig.maxTracks - 1
                    ? 'bg-amber-400'
                    : 'bg-emerald-400'
              }`}
              style={{ width: `${quotaPercent}%` }}
            />
          </div>
        )}
      </div>

      {/* Dropzone Container */}
      <div
        className={`rounded-2xl border-2 border-dashed p-6 text-center transition-all ${
          isDragOver
            ? 'border-emerald-400 bg-emerald-500/10'
            : isQuotaFull
            ? 'border-rose-500/30 bg-rose-500/[0.03]'
            : 'border-white/15 hover:border-white/25 bg-white/[0.01]'
        } ${isUploading ? 'opacity-75' : ''}`}
        onDragOver={(event) => {
          event.preventDefault()
          event.stopPropagation()
          if (!isQuotaFull) setIsDragOver(true)
        }}
        onDragLeave={(event) => {
          event.preventDefault()
          event.stopPropagation()
          setIsDragOver(false)
        }}
        onDrop={async (event) => {
          event.preventDefault()
          event.stopPropagation()
          setIsDragOver(false)
          const file = event.dataTransfer.files[0]
          if (file) await handleFile(file)
        }}
      >
        <UploadCloud className={`mx-auto mb-2 size-8 ${isQuotaFull ? 'text-rose-400' : 'text-slate-300'}`} />

        {isQuotaFull ? (
          <div className="space-y-2">
            <p className="text-sm font-semibold text-rose-300">Track limit reached</p>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Your free plan includes {currentPlanConfig.maxTracks} tracks. The Pro plan allows unlimited tracks and files up to 100 MB.
            </p>
            {onUpgradeClick && (
              <button
                type="button"
                onClick={onUpgradeClick}
                className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-black hover:bg-emerald-400 active:scale-98 transition cursor-pointer"
              >
                <span>Pro plan · Coming soon</span>
              </button>
            )}
          </div>
        ) : (
          <>
            <p className="text-sm font-medium text-slate-200">Drag and drop audio files here</p>
            <p className="mt-1 text-xs text-slate-400">
              Supported: {SUPPORTED_EXTENSIONS.join(', ')} • Max {currentPlanConfig.formattedFileSize} per track
            </p>

            {isUploading && currentProgress > 0 && (
              <div className="mt-4 space-y-2 max-w-xs mx-auto">
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${currentProgress}%` }}
                  />
                </div>
                <p className="text-xs text-slate-400">Upload progress: {currentProgress}%</p>
              </div>
            )}

            <button
              type="button"
              className="mt-4 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/10 px-4 py-2 text-xs font-semibold text-white transition active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              onClick={() => !isUploading && inputRef.current?.click()}
              disabled={isUploading}
            >
              {isUploading ? `Uploading (${currentProgress}%)` : 'Choose audio file'}
            </button>

          </>
        )}

        <input
          ref={inputRef}
          className="hidden"
          type="file"
          accept="audio/*,.mp3,.wav,.ogg,.m4a,.flac,.aac"
          disabled={isUploading || isQuotaFull}
          onChange={async (event) => {
            const file = event.target.files?.[0]
            if (file) await handleFile(file)
            if (event.currentTarget) {
              event.currentTarget.value = ''
            }
          }}
        />

        {/* Error notification banner with direct upgrade action */}
        {error && (
          <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-xl bg-rose-500/15 border border-rose-500/30 p-3 text-left animate-in fade-in">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 flex-shrink-0 size-4 text-rose-400" />
              <p className="text-xs text-rose-200">{error.message}</p>
            </div>
            {error.showUpgrade && onUpgradeClick && (
              <button
                type="button"
                onClick={onUpgradeClick}
                className="shrink-0 flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-black hover:bg-emerald-400 transition cursor-pointer"
              >
                <span>Pro plan · Coming soon</span>
              </button>
            )}
          </div>
        )}

        {/* Success notification banner */}
        {success && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 p-3 text-xs text-emerald-300 animate-in fade-in">
            <CheckCircle2 className="size-4 shrink-0 text-emerald-400" />
            <span>{success}</span>
          </div>
        )}
      </div>

      <p className="border-t border-white/[0.08] pt-3 text-xs text-slate-400">
        Only upload audio you have the right to store. Copyright reports:{' '}
        <a className="text-slate-300 underline underline-offset-2" href="mailto:legal@musicforall.app">
          legal@musicforall.app
        </a>
      </p>
    </section>
  )
}
