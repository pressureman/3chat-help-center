import type { HelpCategory } from '../types/helpCentre'
import TutorialCard from './TutorialCard'

interface CategorySectionProps {
  category: HelpCategory
}

export default function CategorySection({ category }: CategorySectionProps) {
  return (
    <div className="flex flex-col gap-6 items-start w-full">
      {/* 分类标题 */}
      <div className="flex items-center justify-center py-1 rounded-2xl shrink-0">
        <h2 className="text-xl font-bold text-layout-fg leading-8 whitespace-nowrap font-[PingFang_SC]">
          {category.title}
        </h2>
      </div>

      {/* 卡片网格 — <640: 1列 / 640: 2列 / 758: 3列 / 1024: 4列 / 1280: 5列 */}
      <div className="
        grid
        grid-cols-1
        gap-x-1 gap-y-4
        min-[640px]:grid-cols-2
        min-[758px]:grid-cols-3
        min-[1024px]:grid-cols-4
        min-[1280px]:grid-cols-5
        w-full [&>*:hover]:z-10 [&>*:focus-within]:z-10
      ">
        {category.cards.map((card) => (
          <TutorialCard key={card.id} data={card} />
        ))}
      </div>
    </div>
  )
}
