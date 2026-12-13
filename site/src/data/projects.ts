import { bi, sources, type Copy } from './site'

export type Project = {
  slug: string
  name: Copy
  date: string
  role: Copy
  field: Copy
  intro: Copy
  question: Copy
  work: Copy
  outcome: Copy
  art?: string
  source?: string
}

export const projects: Project[] = [
  {
    slug:'audilect-ai-auditing-assistant', name:bi('Audilect','Audilect 全链智审'), date:'2026', art:'graphite',
    field:bi('Audit technology','审计科技'), role:bi('Co-founder & project lead','联合创始人 · 项目负责人'),
    intro:bi('An AI workspace for audit teams, from field evidence to working papers.','连接现场取证、底稿编制和复核的 AI 审计协作平台。'),
    question:bi('When a reviewer questions a figure in a working paper, how quickly can the team get back to the document it came from?','当复核人对底稿里的一笔金额提出疑问，项目组要花多久才能找到对应的原始材料？'),
    work:bi('I lead product development and work on the Go runtime that coordinates AI tools. I also build the iOS and Android apps. A field visit gives us a concrete design test. Can someone collect evidence on a phone and continue the same task at a desk without sorting through a folder of photos?','我负责产品研发，主导用 Go 重构智能体执行框架，同时开发 iOS 和 Android 客户端。一次现场走访就是很好的设计检验。审计员用手机取证后，回到电脑前能否直接接着做同一项任务，省去重新整理照片的时间？'),
    outcome:bi('I led Audilect in the national undergraduate innovation and entrepreneurship training program. It was the only one of three national projects in our school’s 2026 review to earn an Excellent rating.','我作为负责人带领全链智审获评国家级大创项目优秀结题。在中山大学管理学院 2026 年参评的三个国家级项目中，全链智审是唯一获评优秀的项目。'),
    source:sources.audit
  },
  {
    slug:'ai-greencheck', name:bi('AI GreenCheck','AI 绿鉴'), date:'2025', art:'jade',
    field:bi('Sustainable finance','绿色金融'), role:bi('Project lead & developer','项目负责人 · 核心开发成员'),
    intro:bi('Checking the evidence behind sustainability claims in green finance.','为绿色信贷与投资核验企业可持续发展声明背后的证据。'),
    question:bi('If a company reports lower emissions, did its operations change, or did it simply change which facilities it counts?','企业披露的排放量下降了，究竟是生产方式发生了变化，还是统计范围少了几家工厂？'),
    work:bi('I led the project and helped build the prototype. We combined document extraction with retrieval so an analyst could compare a claim with related disclosures. I focused on making mismatched definitions and missing evidence visible before anyone used the numbers in a financing decision.','我负责项目规划并参与原型开发。团队结合文档提取和检索，让分析师可以对照多份披露材料核验同一条声明。我重点关注如何在数字进入融资决策前，把口径不一致和依据缺失的问题呈现出来。'),
    outcome:bi('Our team, AiditDuck, won the National Grand Prize in the 16th ICBC FinTech Innovation Competition.','我们所在的 AiditDuck 团队获第十六届「工行杯」全国大学生金融科技创新大赛全国总决赛特等奖。'),
    source:sources.icbc
  },
  {
    slug:'greenassure', name:bi('GreenAssure','GreenAssure'), date:'2025', art:'glass',
    field:bi('ESG assurance','ESG 鉴证'), role:bi('Project lead & developer','项目负责人 · 核心开发成员'),
    intro:bi('A review tool that connects ESG disclosures to source documents and audit logs.','将 ESG 披露内容与原始文件、核验记录关联的鉴证工具。'),
    question:bi('How can a second reviewer reconstruct the checks behind an ESG disclosure?','另一位复核人员怎样才能还原一条 ESG 披露经过了哪些核验？'),
    work:bi('I worked on the review workflow, interface and core implementation. We split a disclosure into individual checks, linked each check to the relevant material and kept a log. That gave the next reviewer a place to start when two reports disagreed.','我参与设计鉴证流程、界面和核心功能。团队将披露事项拆分成单项检查，关联相应的资料并记录检查过程。遇到两份报告说法不一致时，下一位复核人可以沿着记录找到分歧的起点。'),
    outcome:bi('Our team, AiditDuck, took first place at the 2025 KPMG Innovation Competition national final in Shanghai.','我们所在的 AiditDuck 团队在上海举行的 2025 毕马威创享汇全国总决赛获一等奖、总冠军。'),
    source:sources.kpmg
  },
  {
    slug:'kpmg-ai-auditing-working-paper-prototype',name:bi('Audit working papers','审计底稿原型'),date:'2025',
    field:bi('KPMG Shanghai','毕马威上海'),role:bi('Audit quality intern','审计质量与专业实务实习生'),
    intro:bi('A proof of concept for revenue recognition memos.','辅助起草收入确认会计备忘录的概念验证。'),
    question:bi('Which terms in a contract matter to the person reviewing revenue recognition?','复核收入确认时，审计人员需要回看合同里的哪些条款？'),
    work:bi('I built a prototype to extract key terms, retrieve relevant accounting guidance and draft a memo for a professional to review. I worked with auditors to check the drafts against the questions they needed to answer.','我开发了提取关键条款、检索会计准则并生成备忘录草稿的原型，和审计人员一起检查草稿是否回答了他们真正关心的问题。'),
    outcome:bi('The internship produced a working prototype for review. It left the accounting judgment with the auditor.','实习期间完成了可供复核的原型，最终会计判断由审计人员作出。')
  },
  {
    slug:'greenwise-intelligence', name:bi('GreenWise Intelligence','绿慧智体'),date:'2024–25',
    field:bi('ESG reporting','ESG 报告'),role:bi('Co-founder & project lead','联合创始人 · 项目负责人'),
    intro:bi('Turning scattered business records into a draft sustainability report.','用分散的经营资料组织可持续发展报告初稿。'),
    question:bi('What does a writer need before drafting an ESG report?','动笔写 ESG 报告前，需要先把哪些资料理清？'),
    work:bi('I led planning and helped develop a workflow for matching company materials to disclosure requirements. We tested how retrieval and drafting could work together when a required metric was missing.','我负责项目规划，参与开发企业材料与披露要求的匹配流程。我们特别测试了缺少必要指标时，检索和起草两个环节该如何衔接。'),
    outcome:bi('The university rated our student venture Excellent at its 2025 final review.','项目于 2025 年获评中山大学校级大创优秀结题。')
  },
  {
    slug:'smart-immigration-investment-crm',name:bi('Investment migration CRM','投移智配'),date:'2025',
    field:bi('Enterprise software','企业软件'),role:bi('Project lead','项目负责人'),
    intro:bi('Policy retrieval and client records for investment migration teams.','将政策检索与客户资料管理结合的业务工具。'),
    question:bi('How can an adviser look up a policy without attaching an entire client file?','顾问查一项政策时，有必要附上整份客户档案吗？'),
    work:bi('I led the product design and development of a CRM prototype. I mapped the information needed for a policy search separately from the information an adviser keeps in a client profile.','我主导 CRM 原型的设计和开发，分别梳理查找政策需要的信息和顾问需要保留在客户档案中的资料。'),
    outcome:bi('The prototype paired local record management with AI-assisted policy search.','原型将本地档案管理与 AI 辅助政策检索结合起来。')
  },
  {
    slug:'library-shifts',name:bi('Library shift tracker','图书馆值班统计'),date:'2023–24',
    field:bi('Automation','办公自动化'),role:bi('Designer & developer','设计与开发'),
    intro:bi('A spreadsheet that keeps student assistants’ hours straight after shift swaps.','学生助理换班后，自动重算每个人值班时长的表格。'),
    question:bi('When two students swap shifts, who remembers to update the monthly totals?','两个人临时换了班，月底统计时谁还记得这次调整？'),
    work:bi('I built an Excel tool in VBA that recalculates hours from the revised roster. The schedule people already used became the input for the calculation.','我用 VBA 编写了 Excel 工具，直接读取大家日常维护的排班表，根据修改后的班次重新计算工时。'),
    outcome:bi('One edit to the schedule took care of the totals as well. Student assistants could keep using the same roster.','改完排班表，工时也就算好了。对我来说，这是个很小却很有用的设计选择，大家可以沿用原来的工作习惯。')
  },
  {
    slug:'floodguard-smart-manhole-system',name:bi('FloodGuard','汛安'),date:'2020–23',
    field:bi('Urban infrastructure','城市基础设施'),role:bi('Project lead','项目负责人'),
    intro:bi('Smart drain covers and monitoring equipment for urban flooding.','应对城市内涝的智能井盖、雨水篦和监测设备。'),
    question:bi('Could the drain itself help a city spot a flooded street?','排水设施本身能不能帮助城市发现路面积水？'),
    work:bi('At Cuiyuan High School in Shenzhen, I led a student team designing and iterating on hardware and software for drain covers, grates and monitoring equipment.','在深圳市翠园中学读书时，我带领学生团队设计智能井盖、雨水篦和监测设备，反复调试软硬件原型。'),
    outcome:bi('FloodGuard received the Innovation Potential Award in the youth track at the 8th China International Internet Plus competition.','汛安获第八届中国国际「互联网+」大学生创新创业大赛萌芽赛道全国总决赛创新潜力奖。'),source:sources.flood
  },
  {
    slug:'genreshift',name:bi('GenreShift','GenreShift'),date:'',
    field:bi('Language tools','语言工具'),role:bi('Market strategy','市场策略'),
    intro:bi('Adapting technical writing for readers outside a field.','让专业文字更容易被跨领域读者读懂。'),
    question:bi('What should survive when a research paper becomes a classroom explanation?','把论文改写成课堂讲解时，哪些信息不能丢？'),
    work:bi('I explored audiences and use cases for a language tool that adapts technical material to new formats. My part was to define who would read the result and why.','我参与市场定位和使用场景分析，重点梳理改写后的文章面向哪些读者，以及读者的阅读目的。'),
    outcome:bi('We framed the concept around education and public communication.','团队将产品概念聚焦在教育和公众传播场景。')
  }
]
