import { useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent, MouseEvent, PointerEvent } from 'react'
import { addToast, Button } from '@heroui/react'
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

const COMMUNITY_URL = 'https://group.3chatai.cn/'

function showUnavailableDocumentToast() {
  addToast({
    title: '文档整理中',
    description: '如需帮助可直接在社区向我们提问',
    classNames: {
      base: 'mx-auto w-fit max-w-[min(800px,calc(100vw-32px))] sm:mx-auto sm:w-fit',
      content: 'min-w-0',
      wrapper: 'min-w-0',
      title: 'whitespace-normal break-words',
      description: 'whitespace-normal break-words',
    },
    endContent: (
      <Button
        as="a"
        href={COMMUNITY_URL}
        target="_blank"
        rel="noopener noreferrer"
        color="default"
        size="sm"
        variant="flat"
      >
        立即前往
      </Button>
    ),
  })
}

function RiveCardBackground({ isActive }: { isActive: boolean }) {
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
    shouldDisableRiveListeners: true,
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
    setIsNewCardHovered(isActive)
  }, [isActive, setIsNewCardHovered])

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <RiveComponent className="block size-full" />
    </div>
  )
}

export default function TutorialCard({ data }: TutorialCardProps) {
  const [isActive, setIsActive] = useState(false)
  const touchGestureRef = useRef<{
    pointerId: number
    startX: number
    startY: number
    moved: boolean
  } | null>(null)
  const navigationTimerRef = useRef<number | null>(null)
  const iconKey = useMemo(
    () => data.iconKey ?? null,
    [data.iconKey],
  )

  useEffect(
    () => () => {
      if (navigationTimerRef.current !== null) {
        window.clearTimeout(navigationTimerRef.current)
      }
    },
    [],
  )

  const handlePointerEnter = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType === 'mouse') setIsActive(true)
  }

  const handlePointerLeave = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType === 'mouse') setIsActive(false)
  }

  const handlePointerDown = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType === 'mouse') return

    touchGestureRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
    }
    setIsActive(true)
  }

  const handlePointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    const gesture = touchGestureRef.current
    if (!gesture || gesture.pointerId !== event.pointerId || gesture.moved) return

    const distance = Math.hypot(
      event.clientX - gesture.startX,
      event.clientY - gesture.startY,
    )

    if (distance > 10) {
      gesture.moved = true
      setIsActive(false)
    }
  }

  const handlePointerUp = (event: PointerEvent<HTMLAnchorElement>) => {
    const gesture = touchGestureRef.current
    if (!gesture || gesture.pointerId !== event.pointerId) return
    if (gesture.moved) setIsActive(false)
  }

  const handlePointerCancel = (event: PointerEvent<HTMLAnchorElement>) => {
    if (touchGestureRef.current?.pointerId !== event.pointerId) return
    touchGestureRef.current = null
    setIsActive(false)
  }

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!data.href) {
      event.preventDefault()
      const wasTouchGesture = touchGestureRef.current !== null
      touchGestureRef.current = null
      showUnavailableDocumentToast()
      if (wasTouchGesture) {
        navigationTimerRef.current = window.setTimeout(() => {
          setIsActive(false)
        }, 480)
      }
      return
    }

    const gesture = touchGestureRef.current
    if (!gesture) return

    touchGestureRef.current = null
    if (gesture.moved) {
      event.preventDefault()
      setIsActive(false)
      return
    }

    event.preventDefault()
    const destination = event.currentTarget.href
    navigationTimerRef.current = window.setTimeout(() => {
      window.location.assign(destination)
    }, 240)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLAnchorElement>) => {
    if (data.href || (event.key !== 'Enter' && event.key !== ' ')) return
    event.preventDefault()
    showUnavailableDocumentToast()
  }

  return (
    <a
      href={data.href}
      role={data.href ? undefined : 'button'}
      tabIndex={data.href ? undefined : 0}
      className="relative block h-[220px] w-full min-w-0 cursor-pointer touch-pan-y isolate rounded-card text-inherit no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-2"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onFocus={() => setIsActive(true)}
      onBlur={() => setIsActive(false)}
      aria-label={data.href ? `${data.title}，了解更多` : `${data.title}，帮助文档正在整理中`}
    >
      <RiveCardBackground isActive={isActive} />

      <div
        className="pointer-events-none absolute inset-0 z-10 flex flex-col items-start overflow-hidden rounded-card p-[22px] box-border transition-[padding] duration-300 ease-out"
        style={{ paddingTop: isActive ? 50 : 22 }}
      >
        <TutorialIcon
          iconKey={iconKey}
          className={`transition-[color,transform] duration-200 ${
            isActive
              ? '-translate-x-0.5 text-[#006FEE]'
              : 'translate-x-0 text-base-600'
          }`}
        />

        <div
          className={`flex min-h-0 w-full flex-1 flex-col items-start transition-[margin] duration-300 ease-out ${
            isActive ? 'mt-[37px]' : 'mt-10'
          }`}
        >
          <div className="flex flex-col justify-center overflow-hidden shrink-0 w-full text-xl text-base-700 whitespace-nowrap font-medium text-ellipsis">
            <CardTitle title={data.title} titleParts={data.titleParts} />
          </div>

          <div className="relative mt-[10px] flex-1 min-h-0 w-full overflow-hidden">
            <p
              className={`line-clamp-3 text-sm leading-5 text-base-500 transition-[opacity,transform] duration-200 ${
                isActive ? '-translate-y-1 opacity-0' : 'translate-y-0 opacity-100'
              }`}
            >
              {data.description}
            </p>
            <span
              className={`absolute left-0 top-0 flex items-center gap-1 text-sm leading-5 text-base-500 transition-[opacity,transform] duration-200 ${
                isActive ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
              }`}
            >
              了解更多
              <span aria-hidden="true">›</span>
            </span>
          </div>
        </div>
      </div>
    </a>
  )
}
