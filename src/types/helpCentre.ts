// ── Figma 设计分析提取的类型定义 ──
// 基于 node-id=24882:10035 "帮助中心-标准"
// MCP 工具：get_design_context / get_variable_defs / get_metadata

/** 图标来源 */
export type CardIcon =
  | { type: 'lucide'; name: string }        // 已废弃
  | { type: 'custom'; src: string }         // 自定义 SVG 路径或资源

/** 标题片段（富文本混排，如 "3Chat " Semibold + "搭建助手" Medium） */
export interface TitlePart {
  text: string
  weight?: 'medium' | 'semibold'
}

/** 单个 Hero 标签 */
export interface HeroTag {
  id: string
  label: string
}

/** Hero 区域整体数据 */
export interface HeroData {
  mainTitle: string        // "3Chat 帮助中心"
  subtitle: string         // "Hello, how can we help?"
  description: string
  tags: HeroTag[]
  /** Rive hero 动画标题行（静态版留空） */
  rivePlaceholderText?: string
}

/** 教程卡片数据 */
export interface TutorialCardData {
  id: string
  /** 所属分类 key */
  categoryId: string
  /** 卡片标题（简单字符串） */
  title: string
  /** 富文本标题（与 title 互斥，优先使用） */
  titleParts?: TitlePart[]
  /** 描述，上限 3 行 */
  description: string
  /** 图标（旧字段，兼容保留） */
  icon: CardIcon
  /** 稳定的图标标识 — 对应 ICON_MAP 中的 key */
  iconKey?: string
  /** 跳转链接 */
  href?: string
  /** 是否后续替换为 Rive 文件夹动效 — 本轮不实现，仅标记 */
  useRiveAnimation?: boolean
}

/** 帮助分类 */
export interface HelpCategory {
  id: string
  title: string
  cards: TutorialCardData[]
}

/** 整页数据 */
export interface HelpCentrePageData {
  hero: HeroData
  categories: HelpCategory[]
}
