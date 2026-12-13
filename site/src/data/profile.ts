import { bi, sources, type Copy } from './site'
type Entry = [string, Copy, Copy, string?]
export const experience: Entry[] = [
  ['2026.01 —',bi('Audilect · Co-founder','全链智审 · 联合创始人'),bi('I lead product development and build the Go runtime that coordinates AI tools, along with the iOS and Android apps that auditors use in the field.','负责产品研发，主导 Go 智能体执行框架重构，开发服务于审计现场工作的 iOS 与 Android 客户端。')],
  ['2026.01 — 04',bi('Qianhai Equity Exchange · Strategy intern','前海股交投资控股（深圳）有限公司 · 战略业务部实习生'),bi('I researched private markets and emerging technologies in Shenzhen. I built an A-share news monitor and Excel tools for data analysis and charting.','在深圳参与一级市场与新兴技术研究，开发 A 股新闻监控工具和支持数据分析、图表生成的 Excel 插件。')],
  ['2025.07 — 09',bi('KPMG Shanghai · Audit quality intern','毕马威华振上海分所 · 审计质量与专业实务部实习生'),bi('I developed a proof of concept for drafting revenue recognition memos with links to contract terms and accounting guidance.','开发收入确认分析原型，让审计人员可以从备忘录草稿回看合同条款与相关会计准则。')]
]
export const research: Entry[] = [
  ['2023 — 2027',bi('Sun Yat-sen University','中山大学管理学院'),bi('Accounting undergraduate with a minor in computer science. Expected graduation in June 2027.','会计学本科，辅修计算机科学，预计 2027 年 6 月毕业。')],
  ['2024.03 — 2026.03',bi('HCP Lab · Research member','人机物智能融合实验室 · 科研成员'),bi('Research training in machine learning, retrieval-augmented generation and collaboration between people and AI agents at the School of Computer Science.','在中山大学计算机学院参与机器学习、检索增强生成、多智能体和人机协同方向的科研训练。')],
  ['2024 — 2025',bi('School of Business · Research assistant','中山大学管理学院 · 本科科研小助理'),bi('I reviewed literature and prepared data for research. The school recognized my work in both the seventh and eighth cohorts.','参与文献整理和研究数据处理，连续两届获评优秀本科科研小助理。')]
]
export const honors: Entry[] = [
  ['2026',bi('Audilect · National student innovation program','全链智审 · 国家级大学生创新创业训练计划'),bi('Project lead. Rated Excellent at final review.','项目负责人，国家级大创项目优秀结题。'),sources.audit],
  ['2025',bi('ICBC FinTech Innovation Competition','第十六届「工行杯」全国大学生金融科技创新大赛'),bi('National Grand Prize with AI GreenCheck.','AI 绿鉴，获全国总决赛特等奖。'),sources.icbc],
  ['2025',bi('KPMG Innovation Competition','毕马威创享汇创新大赛'),bi('First Prize and overall champion at the national final.','全国总决赛一等奖、总冠军。'),sources.kpmg],
  ['2024',bi('KPMG Innovation Competition','毕马威创享汇创新大赛'),bi('National Second Prize in the fintech track.','「智领金融」赛道全国总决赛二等奖。')],
  ['2022–23',bi('China International Internet Plus','第八届中国国际「互联网+」大学生创新创业大赛'),bi('Innovation Potential Award in the youth track with FloodGuard.','汛安，获萌芽赛道全国总决赛创新潜力奖。'),sources.flood]
]
export const practice: Entry[] = [
  ['01',bi('Agent engineering','智能体工程'),bi('I work with Go and Python to connect language models to tools that read documents, query tables and check results.','我使用 Go 和 Python 把大模型接入文档读取、数据表查询和结果校验工具。')],
  ['02',bi('Local AI systems','本地 AI 系统'),bi('I work on model serving with Linux, GPUs and vLLM. I’m especially interested in how long the first person has to wait when several people submit jobs together.','我参与基于 Linux、GPU 和 vLLM 的模型部署与推理优化，尤其关注多人同时提交任务时，每个用户要等待多久。')],
  ['03',bi('Product design','产品设计'),bi('I start with the file someone opens, the number they check and the question they need to answer. Those details guide what I put on the screen.','我会从使用者打开的那份文件、想核对的那个数字和要回答的问题入手，再决定界面上该显示哪些内容。')]
]
