import { useEffect, useMemo, useState } from 'react'
import {
  Alignment,
  Fit,
  Layout,
  useRive,
  useViewModel,
  useViewModelInstance,
  useViewModelInstanceBoolean,
} from '@rive-app/react-webgl2'
import type { TutorialCardData, TitlePart } from '../types/helpCentre'
import itemCardUrl from '../assets/itemCard.riv?url'
import TutorialIcon from './TutorialIcon'

// ── 渲染标题 (支持富文本混排) ──
function CardTitle({ title, titleParts }: { title: string; titleParts?: TitlePart[] }) {
  if (titleParts && titleParts.length > 0) {
    return (
      <p className="leading-7 overflow-hidden text-ellipsis">
        {titleParts.map((part, i) => (
          <span
            key={i}
            className={
              part.weight === 'semibold'
                ? 'font-[PingFang_SC:Semibold] font-semibold break-words'
                : 'break-words'
            }
          >
            {part.text}
          </span>
        ))}
      </p>
    )
  }
  return <p className="leading-7 overflow-hidden text-ellipsis">{title}</p>
}

// ── TutorialCard ──
// Figma 精确值来源 (node-id=24882:10065):
//   卡片: 自适应宽度 × 220px, p-[22px], rounded-[14.642px]
//   bg: #fafafa, border: 1px solid #d4d4d8
//   图标容器: 36×36px, 图标图形: ≈31px
//   图标→文字: gap-[40px]
//   标题: PingFang SC Medium 20px/28px, color #3f3f46
//   标题→描述: gap-[10px]
//   描述: PingFang SC Regular 14px/20px, color #71717a, 最大 3 行
interface TutorialCardProps {
  data: TutorialCardData
}

function RiveCardBackground({ isHovered }: { isHovered: boolean }) {
  const riveLayout = useMemo(
    () =>
      new Layout({
        fit: Fit.Layout,
        alignment: Alignment.Center,
      }),
    [],
  )

  const { rive, RiveComponent } = useRive({
    src: itemCardUrl,
    artboard: 'itemCard 2',
    stateMachines: 'itemCard02',
    autoplay: true,
    layout: riveLayout,
  })

  const viewModel = useViewModel(rive, { useDefault: true })
  const viewModelInstance = useViewModelInstance(viewModel, {
    useDefault: true,
    rive,
  })
  const { setValue: setIsNewCardHovered } = useViewModelInstanceBoolean(
    'isNewCardHover',
    viewModelInstance,
  )

  useEffect(() => {
    setIsNewCardHovered(isHovered)
  }, [isHovered, setIsNewCardHovered])

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <RiveComponent className="block size-full" />
    </div>
  )
}

export default function TutorialCard({ data }: TutorialCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const iconKey = useMemo(
    () => data.iconKey ?? null,
    [data.iconKey],
  )

  return (
    <a
      href={data.href}
      className="group relative block w-full min-w-0 h-[220px] text-inherit no-underline isolate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-2 rounded-card"
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      aria-label={`${data.title}，了解更多`}
    >
      <RiveCardBackground isHovered={isHovered} />

      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-start p-[22px] box-border overflow-hidden rounded-card transition-[padding] duration-300 ease-out group-hover:pt-[50px] group-focus-visible:pt-[50px]">
        <TutorialIcon
          iconKey={iconKey}
          className="text-base-600 transition-[color,transform] duration-200 group-hover:text-[#006FEE] group-hover:translate-x-[-2px] group-focus-visible:text-[#006FEE]"
        />

        <div className="mt-10 flex flex-col items-start w-full min-h-0 flex-1 transition-[margin] duration-300 ease-out group-hover:mt-[37px] group-focus-visible:mt-[37px]">
          <div className="flex flex-col justify-center overflow-hidden shrink-0 w-full text-xl text-base-700 whitespace-nowrap font-medium text-ellipsis">
            <CardTitle title={data.title} titleParts={data.titleParts} />
          </div>

          <div className="relative mt-[10px] flex-1 min-h-0 w-full overflow-hidden">
            <p className="text-sm text-base-500 leading-5 line-clamp-3 transition-[opacity,transform] duration-200 group-hover:opacity-0 group-hover:-translate-y-1 group-focus-visible:opacity-0">
              {data.description}
            </p>
            <span className="absolute left-0 top-0 flex items-center gap-1 text-sm leading-5 text-base-500 opacity-0 translate-y-1 transition-[opacity,transform] duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0">
              了解更多
              <span aria-hidden="true">›</span>
            </span>
          </div>
        </div>
      </div>
    </a>
  )
}
