// ── Figma 导出的 SVG 图标 (src/assets/icons/) ──
// 批次 1 — 3Chat Agent 搭建 / 优化提升 / 扩展能力
import setupAssistantIcon from '../assets/icons/3Chat 搭建助手.svg'
import knowledgeIcon from '../assets/icons/知识库.svg'
import guidanceIcon from '../assets/icons/指导.svg'
import fixedScriptIcon from '../assets/icons/固定话术.svg'
import aiSkillIcon from '../assets/icons/ai技能.svg'
import basicConfigIcon from '../assets/icons/基础配置.svg'
import messageStatsIcon from '../assets/icons/消息统计.svg'
import userInsightIcon from '../assets/icons/用户洞察.svg'
import sandboxIcon from '../assets/icons/沙盒.svg'
import testSetIcon from '../assets/icons/测试集.svg'
import deployIcon from '../assets/icons/部署.svg'
import toolCallIcon from '../assets/icons/工具调用.svg'
import toolLogIcon from '../assets/icons/工具调用日志.svg'
import accessAuthIcon from '../assets/icons/访问授权.svg'

// 批次 2 — 管理客户对话 / 接入客户渠道 / 客户管理 / 工作空间管理
import inboxIcon from '../assets/icons/收件箱.svg'
import messageHistoryIcon from '../assets/icons/消息历史.svg'
import channelOverviewIcon from '../assets/icons/渠道总览.svg'
import websiteInstallIcon from '../assets/icons/官网安装.svg'
import emailIcon from '../assets/icons/邮箱.svg'
import ignoreEmailIcon from '../assets/icons/忽略邮件设置.svg'
import contactsIcon from '../assets/icons/联系人.svg'
import groupChatIcon from '../assets/icons/群聊群组.svg'
import spaceInfoIcon from '../assets/icons/空间信息.svg'
import membersIcon from '../assets/icons/成员.svg'
import subscriptionIcon from '../assets/icons/我的订阅.svg'
import billingIcon from '../assets/icons/账单.svg'

import {
  TUTORIAL_ICON_FRAME_SIZE,
  TUTORIAL_ICON_GLYPH_SIZE,
} from '../config/iconStandards'

// ── 统一类型 ──
type IconSource = 'figma-svg'

interface IconEntry {
  src: string
  figmaComponentName: string
  figmaNodeId: string
  source: IconSource
}

// All 26 tutorial card icons are figma-svg Vite-imported asset URLs.
// Container: 36x36px. Glyph: 31px.
export const ICON_REGISTRY: Record<string, IconEntry> = {
  // ═══ 批次 1 — 14 个 figma-svg ═══
  'setup-assistant': { src: setupAssistantIcon, figmaComponentName: '3Chat 搭建助手.svg', figmaNodeId: '24882:10065', source: 'figma-svg' },
  knowledge:         { src: knowledgeIcon,      figmaComponentName: '知识库.svg',           figmaNodeId: '24882:10071', source: 'figma-svg' },
  guidance:          { src: guidanceIcon,       figmaComponentName: '指导.svg',             figmaNodeId: '24882:10077', source: 'figma-svg' },
  'fixed-script':    { src: fixedScriptIcon,    figmaComponentName: '固定话术.svg',         figmaNodeId: '24882:10083', source: 'figma-svg' },
  'ai-skill':        { src: aiSkillIcon,        figmaComponentName: 'ai技能.svg',           figmaNodeId: '24882:10089', source: 'figma-svg' },
  'basic-config':    { src: basicConfigIcon,    figmaComponentName: '基础配置.svg',         figmaNodeId: '24882:10095', source: 'figma-svg' },
  'message-stats':   { src: messageStatsIcon,   figmaComponentName: '消息统计.svg',         figmaNodeId: '24882:11699', source: 'figma-svg' },
  'user-insight':    { src: userInsightIcon,    figmaComponentName: '用户洞察.svg',         figmaNodeId: '24882:11705', source: 'figma-svg' },
  sandbox:           { src: sandboxIcon,        figmaComponentName: '沙盒.svg',             figmaNodeId: '24882:11710', source: 'figma-svg' },
  'test-set':        { src: testSetIcon,        figmaComponentName: '测试集.svg',           figmaNodeId: '24882:11716', source: 'figma-svg' },
  deploy:            { src: deployIcon,         figmaComponentName: '部署.svg',             figmaNodeId: '24882:11979', source: 'figma-svg' },
  'tool-call':       { src: toolCallIcon,       figmaComponentName: '工具调用.svg',         figmaNodeId: '24882:11989', source: 'figma-svg' },
  'tool-log':        { src: toolLogIcon,        figmaComponentName: '工具调用日志.svg',     figmaNodeId: '24882:11995', source: 'figma-svg' },
  'access-auth':     { src: accessAuthIcon,     figmaComponentName: '访问授权.svg',         figmaNodeId: '24882:12001', source: 'figma-svg' },

  // ═══ 批次 2 — 12 个 figma-svg ═══
  inbox:             { src: inboxIcon,          figmaComponentName: '收件箱.svg',           figmaNodeId: '24882:12068', source: 'figma-svg' },
  'message-history': { src: messageHistoryIcon, figmaComponentName: '消息历史.svg',         figmaNodeId: '24882:12074', source: 'figma-svg' },
  'channel-overview':{ src: channelOverviewIcon,figmaComponentName: '渠道总览.svg',         figmaNodeId: '24882:12145', source: 'figma-svg' },
  'website-install': { src: websiteInstallIcon, figmaComponentName: '官网安装.svg',         figmaNodeId: '24882:12151', source: 'figma-svg' },
  email:             { src: emailIcon,          figmaComponentName: '邮箱.svg',             figmaNodeId: '24882:12157', source: 'figma-svg' },
  'ignore-email':    { src: ignoreEmailIcon,    figmaComponentName: '忽略邮件设置.svg',     figmaNodeId: '24882:12163', source: 'figma-svg' },
  contacts:          { src: contactsIcon,       figmaComponentName: '联系人.svg',           figmaNodeId: '24882:12228', source: 'figma-svg' },
  'group-chat':      { src: groupChatIcon,      figmaComponentName: '群聊群组.svg',         figmaNodeId: '24882:12234', source: 'figma-svg' },
  'space-info':      { src: spaceInfoIcon,      figmaComponentName: '空间信息.svg',         figmaNodeId: '24882:12277', source: 'figma-svg' },
  members:           { src: membersIcon,        figmaComponentName: '成员.svg',             figmaNodeId: '24882:12283', source: 'figma-svg' },
  subscription:      { src: subscriptionIcon,   figmaComponentName: '我的订阅.svg',         figmaNodeId: '24882:12289', source: 'figma-svg' },
  billing:           { src: billingIcon,        figmaComponentName: '账单.svg',             figmaNodeId: '24882:12295', source: 'figma-svg' },
};

// ── TutorialIcon — 统一图标渲染 ──
interface TutorialIconProps {
  iconKey: string | null
  className?: string
}

const FRAME_CLASS = 'flex items-center justify-center shrink-0'
const FRAME_STYLE = { width: TUTORIAL_ICON_FRAME_SIZE, height: TUTORIAL_ICON_FRAME_SIZE }

export default function TutorialIcon({ iconKey, className = '' }: TutorialIconProps) {
  if (!iconKey) {
    return <div className={`${FRAME_CLASS} ${className}`} style={FRAME_STYLE} aria-hidden="true" />
  }

  const entry = ICON_REGISTRY[iconKey]
  if (!entry) {
    if (import.meta.env.DEV) {
      console.warn(`[TutorialIcon] Unresolved: "${iconKey}"`)
    }
    return <div className={`${FRAME_CLASS} ${className}`} style={FRAME_STYLE} aria-hidden="true" />
  }

  const displaySize = TUTORIAL_ICON_GLYPH_SIZE

  return (
    <div className={`${FRAME_CLASS} ${className}`} style={FRAME_STYLE} aria-hidden="true">
      <span
        className="block bg-current transition-colors duration-200"
        style={{
          width: displaySize,
          height: displaySize,
          WebkitMaskImage: `url("${entry.src}")`,
          maskImage: `url("${entry.src}")`,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
        }}
      />
    </div>
  )
}
