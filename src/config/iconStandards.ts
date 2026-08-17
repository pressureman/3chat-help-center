/**
 * 教程卡片图标统一标准
 *
 * 所有数值来自 Figma MCP 参考卡片 (node-id=24882:10077, "指导"):
 *   - 图标外层 Frame: 36×36px
 *   - 图标实例: 31.5×31.5px (源自 24×24 组件缩放)
 *   - 原始 SVG strokeWidth: 1.5
 *   - strokeLinecap: round
 *   - strokeLinejoin: round
 *   - 图标颜色: #3f3f46 (--colors/base/default-700, 与卡片标题一致)
 *
 * 与 Figma 组件库 icon (node-id=10567:15369 icon/statistics, 10657 wand-sparkles) 交叉验证:
 *   - 三者 strokeWidth 在 1.5~1.69 范围, 原始组件中的设计描边均为 1.5
 *   - 微小浮动来自 Figma 导出时各独立矢量的裁剪 viewBox 差异
 */

/** 图标外层容器尺寸 (px) — Figma Frame 55 */
export const TUTORIAL_ICON_FRAME_SIZE = 36

/** 图标实际图形显示尺寸 (px) — Figma icon instance */
export const TUTORIAL_ICON_GLYPH_SIZE = 31

/** 统一描边宽度 */
export const TUTORIAL_ICON_STROKE_WIDTH = 1.5

/** 图标颜色 (CSS 变量, 对应 --color-base-700) */
export const TUTORIAL_ICON_COLOR_CLASS = 'text-base-700'

/** 描边端点样式 */
export const TUTORIAL_ICON_STROKE_LINECAP = 'round' as const

/** 描边连接样式 */
export const TUTORIAL_ICON_STROKE_LINEJOIN = 'round' as const
