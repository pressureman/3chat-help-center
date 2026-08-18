import type { HelpCentrePageData } from '../types/helpCentre'

/**
 * 帮助中心 Mock 数据
 *
 * 中文卡片文案与链接来源：帮助中心链接整理.xlsx
 * 共 7 分类、26 张卡片
 *
 * TODO: 后续替换为后端 API 数据，接口格式兼容 HelpCentrePageData
 */

export const MOCK_HELP_CENTRE: HelpCentrePageData = {
  hero: {
    mainTitle: '3Chat 帮助中心',
    subtitle: 'Hello, how can we help?',
    description:
      '在 3Chat Agent 中，您可以通过对话流功能构建并自定义智能体的工作流程，从而精确控制 3Chat 如何回复客户的咨询。',
    tags: [
      { id: 'agent-build', label: 'Agent 搭建' },
      { id: 'optimize', label: '优化提升' },
      { id: 'extend', label: '扩展能力' },
      { id: 'customer', label: '客户管理' },
    ],
    rivePlaceholderText: 'Agent\nBuilder',
  },

  categories: [
    // ───── 3Chat Agent 搭建 ─────
    {
      id: 'agent-build',
      title: '3Chat Agent 搭建',
      cards: [
        {
          id: 'setup-assistant',
          categoryId: 'agent-build',
          title: '3Chat 搭建助手',
          titleParts: [
            { text: '3Chat ', weight: 'semibold' },
            { text: '搭建助手' },
          ],
          description:
            '在 3Chat Agent 中，您可以通过对话流构建并自定义智能体工作流程，设置回复方式、语气风格及特定条件下的人工转接。',
          icon: { type: 'lucide', name: 'WandSparkles' },
          iconKey: 'setup-assistant',
        },
        {
          id: 'knowledge-base',
          categoryId: 'agent-build',
          title: '知识库',
          description:
            '通过知识库，您可以为智能体提供产品、服务和常见问题等信息，并上传多类型文件进行管理与更新，帮助智能体准确及时回答用户问题。',
          icon: { type: 'lucide', name: 'BookOpen' },
          iconKey: 'knowledge',
          href: 'https://group.3chatai.cn/t/topic/87',
          useRiveAnimation: true,
        },
        {
          id: 'guidance',
          categoryId: 'agent-build',
          title: '指导',
          description:
            '指导功能可按指定规则训练 3Chat Agent 回复咨询，并设置角色、沟通风格、条件遵循和转人工条件。',
          icon: { type: 'lucide', name: 'ListTodo' },
          iconKey: 'guidance',
          href: 'https://group.3chatai.cn/t/topic/203',
        },
        {
          id: 'fixed-script',
          categoryId: 'agent-build',
          title: '固定话术',
          description:
            '固定话术用于设置 Agent 遵循的标准回复，可将高频问题归纳为主题，配置文本、图片等内容，匹配时优先使用。',
          icon: { type: 'lucide', name: 'MessageSquareText' },
          iconKey: 'fixed-script',
          href: 'https://group.3chatai.cn/t/topic/90',
        },
        {
          id: 'ai-skill',
          categoryId: 'agent-build',
          title: 'AI 技能',
          description:
            'AI 技能用于创建和管理智能体在特定场景下的任务流程，可设置触发条件、执行步骤、工具和知识，让 Agent 按规则自动完成多步骤业务。',
          icon: { type: 'lucide', name: 'Sparkles' },
          iconKey: 'ai-skill',
          href: 'https://group.3chatai.cn/t/topic/82',
        },
        {
          id: 'basic-config',
          categoryId: 'agent-build',
          title: '基础配置',
          description:
            '基础配置用于设置智能体的基础信息与会话策略，可配置名称、头像、语言、搜索、回复规则、转人工、通知及记忆能力。',
          icon: { type: 'lucide', name: 'SlidersHorizontal' },
          iconKey: 'basic-config',
          href: 'https://group.3chatai.cn/t/topic/149',
        },
      ],
    },

    // ───── 优化提升 ─────
    {
      id: 'optimize',
      title: '优化提升',
      cards: [
        {
          id: 'message-stats',
          categoryId: 'optimize',
          title: '消息统计',
          description:
            '消息统计可查看智能体消息处理情况，通过消息量、AI与人工对话、渠道占比、趋势及响应率，评估服务效率与响应表现。',
          icon: { type: 'lucide', name: 'BarChart3' },
          iconKey: 'message-stats',
          href: 'https://group.3chatai.cn/t/topic/110',
        },
        {
          id: 'user-insight',
          categoryId: 'optimize',
          title: '用户洞察',
          description:
            '用户洞察可统计智能体服务效果，通过触达用户、渠道来源、转化表现、常见问题和用户画像，了解需求并调整服务策略。',
          icon: { type: 'lucide', name: 'IdCard' },
          iconKey: 'user-insight',
          href: 'https://group.3chatai.cn/t/topic/92',
        },
        {
          id: 'sandbox',
          categoryId: 'optimize',
          title: '沙盒',
          description:
            '沙盒提供安全隔离的测试环境，可模拟客户场景，验证回复及引用内容；如使用流程部署，请前往流程空间调试各节点。',
          icon: { type: 'lucide', name: 'MonitorPlay' },
          iconKey: 'sandbox',
          href: 'https://group.3chatai.cn/t/topic/83',
        },
        {
          id: 'test-set',
          categoryId: 'optimize',
          title: '测试集',
          description:
            '测试集支持批量创建或导入测试用例，运行测试并评估智能体回复表现，可对回答评分并导出报告，用于后续分析与优化。',
          icon: { type: 'lucide', name: 'ShieldCheck' },
          iconKey: 'test-set',
          href: 'https://group.3chatai.cn/t/topic/63',
        },
      ],
    },

    // ───── 扩展能力 ─────
    {
      id: 'extend',
      title: '扩展能力',
      cards: [
        {
          id: 'deploy',
          categoryId: 'extend',
          title: '响应策略（原：部署）',
          description:
            '响应策略用于配置智能体上线，可选择服务联系人，设置知识、固定话术、指导规则及转人工通知，并管理上线与暂停状态。',
          icon: { type: 'lucide', name: 'Rocket' },
          iconKey: 'deploy',
          href: 'http://group.3chatai.cn/t/topic/85',
          useRiveAnimation: true,
        },
        {
          id: 'tool-call',
          categoryId: 'extend',
          title: '工具调用',
          description:
            '工具调用支持基于 MCP 协议接入外部接口，使 Agent 可按用户需求调用第三方工具，完成信息查询、数据更新和订单处理等操作。',
          icon: { type: 'lucide', name: 'Wrench' },
          iconKey: 'tool-call',
          href: 'https://group.3chatai.cn/t/topic/112',
        },
        {
          id: 'tool-log',
          categoryId: 'extend',
          title: '工具调用日志',
          description:
            '工具调用日志用于记录 MCP 工具运行情况，可查看执行时间、工具名称、请求方式、执行结果、失败类型及返回结果，便于排查异常。',
          icon: { type: 'lucide', name: 'ScrollText' },
          iconKey: 'tool-log',
          href: 'https://group.3chatai.cn/t/topic/112',
        },
        {
          id: 'access-auth',
          categoryId: 'extend',
          title: '访问授权',
          description:
            '访问授权用于配置 Agent 调用外部系统或数据资源所需的认证信息，可管理授权方式、Token 和 Header，确保安全完成身份校验。',
          icon: { type: 'lucide', name: 'LockKeyhole' },
          iconKey: 'access-auth',
          href: 'https://group.3chatai.cn/t/topic/111',
        },
      ],
    },

    // ───── 管理客户对话 ─────
    {
      id: 'conversation',
      title: '管理客户对话',
      cards: [
        {
          id: 'inbox',
          categoryId: 'conversation',
          title: '收件箱',
          description:
            '收件箱用于集中查看和处理不同渠道的客户会话，可按处理状态和渠道筛选分组，帮助客服团队高效跟进问题并保持会话有序。',
          icon: { type: 'lucide', name: 'Inbox' },
          iconKey: 'inbox',
          href: 'https://group.3chatai.cn/t/topic/201',
        },
        {
          id: 'message-history',
          categoryId: 'conversation',
          title: '消息历史',
          description:
            '消息历史记录客户与 Agent 的完整消息往来，可通过筛选、排序和详情查看追踪历史对话，了解问题处理情况。',
          icon: { type: 'lucide', name: 'MessageCircleReply' },
          iconKey: 'message-history',
          href: 'https://group.3chatai.cn/t/topic/201',
        },
      ],
    },

    // ───── 接入客户渠道 ─────
    {
      id: 'channel',
      title: '接入客户渠道',
      cards: [
        {
          id: 'channel-overview',
          categoryId: 'channel',
          title: '渠道总览',
          description:
            '渠道总览帮助您快速了解智能体支持接入的渠道，并可跳转至对应配置页，接入后可在收件箱统一查看各渠道消息。',
          icon: { type: 'lucide', name: 'LayoutDashboard' },
          iconKey: 'channel-overview',
          href: 'https://group.3chatai.cn/t/topic/131',
        },
        {
          id: 'website-install',
          categoryId: 'channel',
          title: '官网安装',
          description:
            '官网安装用于将 3Chat 聊天组件接入自定义网站，可复制代码完成安装，并通过预览调试检查组件是否成功显示。',
          icon: { type: 'lucide', name: 'Globe' },
          iconKey: 'website-install',
          href: 'https://group.3chatai.cn/t/topic/105',
        },
        {
          id: 'email-channel',
          categoryId: 'channel',
          title: '邮箱',
          description:
            '邮箱功能用于接入并管理不同类型的邮箱，可查看服务商、认证状态及收件配置，并通过 Agent 统一处理客户邮件。',
          icon: { type: 'lucide', name: 'Mail' },
          iconKey: 'email',
          href: 'https://group.3chatai.cn/t/topic/96',
        },
        {
          id: 'ignore-email',
          categoryId: 'channel',
          title: '忽略邮件设置',
          description:
            '忽略邮件设置用于管理无需接收或处理的邮箱地址，可将无效咨询、测试邮件、系统通知等加入忽略列表并自动过滤。',
          icon: { type: 'lucide', name: 'MailMinus' },
          iconKey: 'ignore-email',
          href: 'https://group.3chatai.cn/t/topic/97',
        },
      ],
    },

    // ───── 客户管理 ─────
    {
      id: 'customer',
      title: '客户管理',
      cards: [
        {
          id: 'contacts',
          categoryId: 'customer',
          title: '联系人',
          description:
            '联系人功能可查看和管理访客信息，包括姓名、邮箱、电话、浏览器及触达记录，帮助您了解访客需求并提供个性化服务。',
          icon: { type: 'lucide', name: 'Contact' },
          iconKey: 'contacts',
        },
        {
          id: 'group-chat',
          categoryId: 'customer',
          title: '群聊群组',
          description:
            '群聊群组用于管理不同渠道的群聊信息，可查看群组名称、头像、渠道及平台群组 ID 等数据，便于统一整理和追踪。',
          icon: { type: 'lucide', name: 'Users' },
          iconKey: 'group-chat',
        },
      ],
    },

    // ───── 工作空间管理 ─────
    {
      id: 'workspace',
      title: '工作空间管理',
      cards: [
        {
          id: 'space-info',
          categoryId: 'workspace',
          title: '空间信息',
          description:
            '空间信息用于管理当前工作空间资料，可编辑名称、Logo、行业、联系方式、地址及银行账号等信息，便于统一维护。',
          icon: { type: 'lucide', name: 'Building2' },
          iconKey: 'space-info',
        },
        {
          id: 'members',
          categoryId: 'workspace',
          title: '成员',
          description:
            '成员功能用于管理当前工作空间的团队成员与权限，可查看部门、职位、角色和账号状态，并通过邀请、导入和导出维护成员列表。',
          icon: { type: 'lucide', name: 'UserRound' },
          iconKey: 'members',
        },
        {
          id: 'subscription',
          categoryId: 'workspace',
          title: '我的订阅',
          description:
            '我的订阅用于查看和管理工作空间已购买的订阅服务，可查看套餐、席位、状态及有效期等信息，便于后续续费、扩容或调整方案。',
          icon: { type: 'lucide', name: 'CreditCard' },
          iconKey: 'subscription',
        },
        {
          id: 'billing',
          categoryId: 'workspace',
          title: '账单',
          description:
            '账单功能用于管理工作空间的账单记录，可查看来源、类型、支付与审核状态、时间及账单编号，并查看详情或申请开票。',
          icon: { type: 'lucide', name: 'ReceiptText' },
          iconKey: 'billing',
        },
      ],
    },
  ],
}
