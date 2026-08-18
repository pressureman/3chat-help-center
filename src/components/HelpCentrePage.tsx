import { ToastProvider } from '@heroui/react'
import { MOCK_HELP_CENTRE } from '../data/mockHelpCentre'
import HeroSection from './HeroSection'
import CategorySection from './CategorySection'

/**
 * HelpCentrePage — 帮助中心内容区（可独立嵌入产品框架）
 *
 * 布局：
 * ┌──────────────────────────────────────┐
 * │ Main Container (白色内容卡)          │
 * │ ┌────────────────────────────────┐   │
 * │ │ HeroSection                    │   │
 * │ │ CategorySection × N            │   │
 * │ └────────────────────────────────┘   │
 * └──────────────────────────────────────┘
 *
 * 数据来源：MOCK_HELP_CENTRE / HelpCentrePageData
 * TODO: 后续替换为 API fetch → HelpCentrePageData
 */
export default function HelpCentrePage() {
  const { hero, categories } = MOCK_HELP_CENTRE

  return (
    <div className="bg-white min-h-screen flex flex-col items-center pb-16">
      <ToastProvider placement="top-center" toastOffset={16} />
      <div className="w-full px-4 min-[640px]:px-6 min-[1024px]:px-8">
        <div className="mx-auto w-full max-w-[1400px] flex flex-col gap-[64px] items-center">
          {/* Hero */}
          <HeroSection hero={hero} />

          {/* 分类区 — 64px 间距 */}
          <div className="flex flex-col gap-16 items-center w-full">
            {categories.map((category) => (
              <CategorySection key={category.id} category={category} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
