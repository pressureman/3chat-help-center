import {
  Alignment,
  Fit,
  Layout,
  useRive,
  useViewModel,
  useViewModelInstance,
} from '@rive-app/react-webgl2'
import bannerAnimationUrl from '../assets/banner_animation.riv?url'
import type { HeroData } from '../types/helpCentre'

// ── HeroTag 标签 ──
function HeroTag({ label }: { label: string }) {
  return (
    <div className="bg-[#f4f4f5] flex items-center justify-center px-3 py-2 rounded-[100px] shrink-0 w-[108px] h-8">
      <span className="text-sm text-base-700 leading-5 text-center font-normal whitespace-nowrap">
        {label}
      </span>
    </div>
  )
}

// ── HeroAnimation — Rive 状态机负责自动播放和指针交互 ──
function HeroAnimation() {
  const { rive, RiveComponent } = useRive({
    src: bannerAnimationUrl,
    artboard: 'HelpCenterHero-0731',
    stateMachines: 'HeroCardsHover-0731',
    autoplay: true,
    autoBind: false,
    layout: new Layout({
      fit: Fit.Contain,
      alignment: Alignment.Center,
    }),
  })
  const viewModel = useViewModel(rive, { name: 'ViewModel5' })
  useViewModelInstance(viewModel, {
    name: 'Instance',
    rive,
  })

  return (
    <div className="relative w-[584px] h-[285px] bg-white rounded-[10px] overflow-hidden shrink-0">
      <div className="absolute left-1/2 top-1/2 w-[584px] h-[390px] -translate-x-1/2 -translate-y-1/2">
        <RiveComponent
          className="block size-full"
          aria-label="3Chat Agent Builder 交互动画"
          role="img"
        />
      </div>
    </div>
  )
}

// ── HeroSection ──
//
// 明确的四段 viewport 响应 Grid：
//   ≤1069px     grid-cols-1          Hero hidden (display: none)
//   1070–1139   grid-cols-[288px_584px]       gap clamp(10px, calc(100vw-1060px), 80px)
//   1140–1188   grid-cols-[minmax(288px,1fr)_584px]  gap 80px
//   ≥1189px     grid-cols-[minmax(0,1fr)_584px]      gap 80px
//
interface HeroSectionProps {
  hero: HeroData
}

export default function HeroSection({ hero }: HeroSectionProps) {
  return (
    <div className="grid grid-cols-1 items-start w-full

        min-[1070px]:grid-cols-[288px_584px]
        min-[1070px]:gap-x-[clamp(10px,calc(100vw-1060px),80px)]

        min-[1140px]:grid-cols-[minmax(288px,1fr)_584px]
        min-[1140px]:gap-x-[80px]

        min-[1189px]:grid-cols-[minmax(0,1fr)_584px]
      ">
      {/* ──── 左侧文字列 — 纵向 Auto Layout ──── */}
      <div className="flex flex-col items-start w-full min-w-0 pt-[var(--spacing-hero-left-top)]">
        {/* 主标题 */}
        <h1 className="flex flex-col text-[32px] font-semibold leading-[44px] min-[1189px]:flex-row min-[1189px]:gap-[0.35em] font-[Inter] text-[#18181b] m-0">
          <span>3Chat</span>
          <span>帮助中心</span>
        </h1>

        {/* 中文详情文字 — 净距 16px */}
        <p className="text-base leading-6 font-normal text-base-600 mt-[16px] w-full min-w-0 max-w-[500px] m-0">
          {hero.description}
        </p>

        {/* 标签行 — 净距 32px */}
        <div className="flex flex-wrap gap-3 items-center mt-[32px] max-w-none">
          {hero.tags.map((tag) => (
            <HeroTag key={tag.id} label={tag.label} />
          ))}
        </div>
      </div>

      {/* ──── 右侧 Hero Rive 动画 — ≤1069px hidden ──── */}
      <div
        className="
          hidden
          min-[1070px]:block
          justify-self-end
          self-start
        "
      >
        <HeroAnimation />
      </div>
    </div>
  )
}
