import type { HelpCentrePageData } from '../types/helpCentre'

/**
 * 帮助中心 Mock 数据
 *
 * 来源：Figma node-id=24882:10035 "帮助中心-标准"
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
            '在 3Chat Agent 中，您可以通过对话流功能构建并自定义智能体的工作流程，从而精确控制 3Chat 如何回复客户的咨询。通过灵活设置对话流，您可以在每个对话步骤中定义 3Chat 的回复方式、语气风格，以及在特定条件下是否需要转接人工客服。这有助于智能体根据不同的业务需求和客户互动情境，提供个性化、专业化的对话体验。',
          icon: { type: 'lucide', name: 'WandSparkles' },
          iconKey: 'setup-assistant',
          href: '/help/agent-build/setup-assistant',
        },
        {
          id: 'knowledge-base',
          categoryId: 'agent-build',
          title: '知识库',
          description:
            '通过知识库，您可以为 3Chat Agent 提供丰富的产品、服务和常见问题（FAQ）的相关信息，帮助其在与用户互动时提供准确、及时的答案。知识库支持管理、分类、更新功能，您可以通过上传多种类型的文件来轻松导入知识库。',
          icon: { type: 'lucide', name: 'BookOpen' },
          iconKey: 'knowledge',
          href: '/help/agent-build/knowledge-base',
          useRiveAnimation: true,
        },
        {
          id: 'guidance',
          categoryId: 'agent-build',
          title: '指导',
          description:
            '指导功能提供智能化的引导策略，训练 3Chat Agent 以指定的规则来正确回复用户的咨询。通过定制化的指导流程，您可以确保Agent在与客户互动时遵循预设的角色、沟通风格、条件遵循及转人工条件，从而提高服务质量并减少人工干预。',
          icon: { type: 'lucide', name: 'ListTodo' },
          iconKey: 'guidance',
          href: '/help/agent-build/guidance',
        },
        {
          id: 'fixed-script',
          categoryId: 'agent-build',
          title: '固定话术',
          description:
            'Agent 需要遵循的固定话术，您可以针对一些相关性强、用户经常提问的问题，归纳为一个主题，创建统一的标准回复，回复的内容包含文本、图片等内容，当语义匹配到固定话术时，Agent 高优使用这里填写的内容来作回复。',
          icon: { type: 'lucide', name: 'MessageSquareText' },
          iconKey: 'fixed-script',
          href: '/help/agent-build/fixed-script',
        },
        {
          id: 'ai-skill',
          categoryId: 'agent-build',
          title: 'AI 技能',
          description:
            '在 3Chat Agent 中，AI 技能功能可以帮助您创建并管理智能体在特定场景下需要执行的任务流程。通过设置触发条件、执行步骤、调用工具和相关知识内容，您可以让 Agent 按照预设规则自动完成信息收集、问题处理、主动推荐、投诉退款等多步骤业务，从而提升对话处理效率，并为用户提供更加稳定、专业的服务支持。',
          icon: { type: 'lucide', name: 'Sparkles' },
          iconKey: 'ai-skill',
          href: '/help/agent-build/ai-skill',
        },
        {
          id: 'basic-config',
          categoryId: 'agent-build',
          title: '基础配置',
          description:
            '在 3Chat Agent 中，基础配置功能用于设置智能体的基础信息与会话策略。您可以在这里配置智能体名称、头像、默认语言、互联网搜索等基本内容，也可以根据业务需求调整智能分段回复、等待用户输入、重新上线、转人工处理方式和通知接收人等规则。同时，您还可以配置邮件类通知和记忆能力，帮助 Agent 在不同对话场景中保持更稳定、连续且符合业务要求的服务表现。',
          icon: { type: 'lucide', name: 'SlidersHorizontal' },
          iconKey: 'basic-config',
          href: '/help/agent-build/basic-config',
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
            '在 3Chat Agent 中，消息统计功能可以帮助您实时了解智能体的消息处理情况。通过总消息条数、AI 对话消息、人工对话消息、渠道占比、消息趋势和智能体响应率等数据，您可以快速评估 Agent 的服务效率与客户响应表现，并据此优化渠道配置和服务策略。',
          icon: { type: 'lucide', name: 'BarChart3' },
          iconKey: 'message-stats',
          href: '/help/optimize/message-stats',
        },
        {
          id: 'user-insight',
          categoryId: 'optimize',
          title: '用户洞察',
          description:
            '在 3Chat Agent 中，用户洞察功能可以帮助您统计智能体的服务效果及用户数据。通过触达用户、渠道来源、转化表现、常见问题和用户画像等分析，您可以更清晰地了解用户需求与关键问题，并根据系统生成的优化建议持续调整服务策略。',
          icon: { type: 'lucide', name: 'IdCard' },
          iconKey: 'user-insight',
          href: '/help/optimize/user-insight',
        },
        {
          id: 'sandbox',
          categoryId: 'optimize',
          title: '沙盒',
          description:
            '3Chat Agent 为您提供了一个安全、隔离的沙盒环境，允许在不影响实际生产环境的情况下对智能体对话流程进行全面的测试。通过沙盒模式，您可以模拟各种客户场景，验证回答内容引用的正确性与相关性，确保智能体的响应符合预期。如果您在生产环境选择使用流程部署，您无法在这里体验，请前往流程空间进行测试，可以针对每个流程节点调试验证。',
          icon: { type: 'lucide', name: 'MonitorPlay' },
          iconKey: 'sandbox',
          href: '/help/optimize/sandbox',
        },
        {
          id: 'test-set',
          categoryId: 'optimize',
          title: '测试集',
          description:
            '3Chat Agent的批量测试功能帮助您快速评估智能体在不同场景下的回复表现。通过批量创建或导入测试用例，您可以添加多个测试问题，构建测试集并运行测试。您可以查看并评估智能体在处理各种场景下的表现，包括为每个问题的回答作评分。测试结果可导出为报告，供您后续分析和优化使用。',
          icon: { type: 'lucide', name: 'ShieldCheck' },
          iconKey: 'test-set',
          href: '/help/optimize/test-set',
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
          title: '部署',
          description:
            '部署功能帮助您完成智能体上线前的整体配置与发布管理。通过部署页面，您可以选择需要服务的联系人群体，配置预训练知识内容、固定话术和指导规则，并设置在特定条件下需要执行的智能体任务或转人工通知方式。完成配置后，您可以统一控制 Agent 的上线、暂停与服务状态，确保智能体按照预设规则为目标用户提供稳定的在线客服服务。',
          icon: { type: 'lucide', name: 'Rocket' },
          iconKey: 'deploy',
          href: '/help/extend/deploy',
          useRiveAnimation: true,
        },
        {
          id: 'tool-call',
          categoryId: 'extend',
          title: '工具调用',
          description:
            '通过工具调用，您可以基于标准 MCP 协议为 3Chat Agent 接入外部开放接口，使智能体具备调用第三方工具和业务系统的能力。配置完成后，Agent 可以在对话过程中根据用户需求自动调用对应工具，完成信息查询、数据更新、订单处理等操作，从而扩展智能体的服务能力，并满足更复杂的业务场景。',
          icon: { type: 'lucide', name: 'Wrench' },
          iconKey: 'tool-call',
          href: '/help/extend/tool-call',
        },
        {
          id: 'tool-log',
          categoryId: 'extend',
          title: '工具调用日志',
          description:
            '工具调用日志用于记录 MCP 工具在实际运行过程中的调用情况。您可以查看每次工具调用的执行时间、工具名称、请求方式、执行结果、失败类型及返回结果等信息，完整追踪工具调用流程，帮助您快速定位调用异常、排查接口问题，并持续优化工具配置。',
          icon: { type: 'lucide', name: 'ScrollText' },
          iconKey: 'tool-log',
          href: '/help/extend/tool-log',
        },
        {
          id: 'access-auth',
          categoryId: 'extend',
          title: '访问授权',
          description:
            '访问授权用于配置 3Chat Agent 调用外部系统或数据资源时所需的认证信息。您可以在这里创建和管理不同接口的授权方式、Token、Header 等内容，确保智能体在调用外部工具时能够安全、合规地完成身份校验，避免未授权访问或信息调用异常。',
          icon: { type: 'lucide', name: 'LockKeyhole' },
          iconKey: 'access-auth',
          href: '/help/extend/access-auth',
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
            '收件箱功能用于集中查看和处理来自不同渠道的客户会话。您可以按照全部消息、AI 处理中、待人工接入、我负责的、已关闭等状态筛选对话，也可以按邮件、实时聊天、短信、开放接口、企业微信、WhatsApp 等渠道进行分组管理，帮助客服团队更高效地跟进客户问题并保持会话处理有序。',
          icon: { type: 'lucide', name: 'Inbox' },
          iconKey: 'inbox',
          href: '/help/conversation/inbox',
        },
        {
          id: 'message-history',
          categoryId: 'conversation',
          title: '消息历史',
          description:
            '消息历史功能记录客户与 3Chat Agent 之间的完整消息往来，包括咨询内容、回复记录、渠道类型、联系人信息、创建时间和更新时间等数据。您可以通过筛选、排序和详情查看快速追踪历史对话，了解客户曾经提出的问题与处理情况，为后续服务复盘、问题排查和运营分析提供依据。',
          icon: { type: 'lucide', name: 'MessageCircleReply' },
          iconKey: 'message-history',
          href: '/help/conversation/message-history',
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
            '渠道总览帮助客户迅速了解智能体可接入的渠道，您可一键跳转到对应的渠道配置页。3Chat 支持接入多个渠道，您可在收件箱查看接入渠道的消息。',
          icon: { type: 'lucide', name: 'LayoutDashboard' },
          iconKey: 'channel-overview',
          href: '/help/channel/overview',
        },
        {
          id: 'website-install',
          categoryId: 'channel',
          title: '官网安装',
          description:
            '3Chat Agent的联系人功能使您能够轻松管理和查看所有访客的详细信息。通过此功能，您可以获取访客的姓名、邮箱、电话号码、浏览器信息、首次触达和上次触达信息等关键数据。这些信息能够帮助您更好地了解访客需求，为他们提供更加个性化和高效的服务。',
          icon: { type: 'lucide', name: 'Globe' },
          iconKey: 'website-install',
          href: '/help/channel/website-install',
        },
        {
          id: 'email-channel',
          categoryId: 'channel',
          title: '邮箱',
          description:
            '3Chat Agent的联系人功能使您能够轻松管理和查看所有访客的详细信息。通过此功能，您可以获取访客的姓名、邮箱、电话号码、浏览器信息、首次触达和上次触达信息等关键数据。这些信息能够帮助您更好地了解访客需求，为他们提供更加个性化和高效的服务。',
          icon: { type: 'lucide', name: 'Mail' },
          iconKey: 'email',
          href: '/help/channel/email',
        },
        {
          id: 'ignore-email',
          categoryId: 'channel',
          title: '忽略邮件设置',
          description:
            '在 3Chat Agent 中，忽略邮件设置用于管理不需要接收或处理的邮箱地址。您可以将无效咨询、测试邮件、系统通知或其他非客户来源的邮箱加入忽略列表，启用后系统将自动过滤来自这些地址的消息，减少无关内容进入收件箱，帮助团队更准确地接收客户咨询并提升邮件渠道的处理效率。',
          icon: { type: 'lucide', name: 'MailMinus' },
          iconKey: 'ignore-email',
          href: '/help/channel/ignore-email',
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
            '3Chat Agent的联系人功能使您能够轻松管理和查看所有访客的详细信息。通过此功能，您可以获取访客的姓名、邮箱、电话号码、浏览器信息、首次触达和上次触达信息等关键数据。这些信息能够帮助您更好地了解访客需求，为他们提供更加个性化和高效的服务。',
          icon: { type: 'lucide', name: 'Contact' },
          iconKey: 'contacts',
          href: '/help/customer/contacts',
        },
        {
          id: 'group-chat',
          categoryId: 'customer',
          title: '群聊群组',
          description:
            '3Chat Agent 的群聊群组功能使您能够集中管理和查看来自不同渠道的群聊信息。通过此功能，您可以获取群组名称、群头像、渠道类型、平台群组 ID、创建时间和更新时间等关键数据，便于对企业微信群、标准群聊等群组进行统一整理与追踪。这些信息能够帮助您更好地管理群聊来源，并为后续的群组消息处理和客户服务提供支持。',
          icon: { type: 'lucide', name: 'Users' },
          iconKey: 'group-chat',
          href: '/help/customer/group-chat',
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
            '空间信息功能用于管理当前工作空间的基础资料与企业信息。您可以在这里查看并编辑空间名称、简称、Logo、行业类别、联系电话、传真、联系人称谓、职务和手机号等内容，也可以补充地址与银行账号等信息，帮助团队统一维护工作空间资料，确保后续配置、账单和协作管理中的信息准确可用。',
          icon: { type: 'lucide', name: 'Building2' },
          iconKey: 'space-info',
          href: '/help/workspace/space-info',
        },
        {
          id: 'members',
          categoryId: 'workspace',
          title: '成员',
          description:
            '成员功能用于管理当前工作空间内的团队成员与权限信息。您可以查看成员的工号、姓名、所属部门、职位、角色、账号状态和第三方对接情况，也可以通过邀请、导入和导出等方式维护成员列表。通过合理配置成员角色与状态，团队可以更清晰地分配管理权限与协作职责，确保工作空间内的运营、客服和配置管理有序进行。',
          icon: { type: 'lucide', name: 'UserRound' },
          iconKey: 'members',
          href: '/help/workspace/members',
        },
        {
          id: 'subscription',
          categoryId: 'workspace',
          title: '我的订阅',
          description:
            '我的订阅功能用于查看和管理当前工作空间已购买的订阅服务。您可以在这里查看订阅编号、订阅名称、席位数、已授权数、订阅状态、开始时间和结束时间等信息，并通过详情进一步了解套餐权益与使用情况。通过统一管理订阅记录，团队可以更清晰地掌握服务有效期、席位分配和产品使用权限，便于后续续费、扩容或调整订阅方案。',
          icon: { type: 'lucide', name: 'CreditCard' },
          iconKey: 'subscription',
          href: '/help/workspace/subscription',
        },
        {
          id: 'billing',
          categoryId: 'workspace',
          title: '账单',
          description:
            '3Chat Agent的联系人功能使您能够轻松管理和查看所有访客的详细信息。通过此功能，您可以获取访客的姓名、邮箱、电话号码、浏览器信息、首次触达和上次触达信息等关键数据。这些信息能够帮助您更好地了解访客需求，为他们提供更加个性化和高效的服务。',
          icon: { type: 'lucide', name: 'ReceiptText' },
          iconKey: 'billing',
          href: '/help/workspace/billing',
        },
      ],
    },
  ],
}
