export type Lang = 'en' | 'zh'
export type Copy = Record<Lang, string>
export const bi = (en: string, zh: string): Copy => ({ en, zh })
export const langs = ['en','zh'] as const
export const link = (lang: Lang, page = '') => (lang === 'zh' ? '/zh/' : '/') + (page ? page + '/' : '')
export const labels = {
  home: bi('Home','首页'), projects: bi('Projects','项目'), about: bi('About','关于'),
  blog: bi('Writing','文章'), gallery: bi('Gallery','影像'), cv: bi('CV','简历'), contact: bi('Contact','联系')
}
export type Page = keyof typeof labels
export const email = 'liujch73@mail2.sysu.edu.cn'
export const github = 'https://github.com/liu-jincheng'
export const campusPhoto = {
  src: '/art/campus.webp', width: 800, height: 1067,
  alt: bi('Jincheng Liu walking on campus at Sun Yat-sen University','刘晋成背着蓝色背包走在中山大学校园里')
}
export const summary = bi('Jincheng Liu, co-founder of Audilect. AI systems for audit, financial research and sustainability reporting.', '刘晋成，Audilect 全链智审联合创始人。关注审计、金融研究与可持续发展披露中的 AI 系统。')
export const sources = {
  audit: 'https://bus.sysu.edu.cn/article/12647',
  icbc: 'https://bus.sysu.edu.cn/node/12109',
  kpmg: 'https://bus.sysu.edu.cn/article/11769',
  flood: 'https://jyt.shaanxi.gov.cn/gk/zc/gfxwj_20255/gfxwj_20254/202305/P020250605427843776282.pdf#page=2'
}
export const gallery = [
  ['innovation-star-opening-talk', '2024', bi('Opening remarks at the Innovation Star camp in Shenzhen','深圳「明日科创之星」特训营开幕发言')],
  ['kpmg-national-final','2024',bi('At KAMPUS Shanghai for the KPMG national final','上海 KAMPUS，毕马威创享汇全国总决赛')],
  ['new-quality-productivity-camp','2025',bi('Presenting at the New Quality Productivity training camp','首届新质生产力训练营项目展示')],
  ['violin-songs-for-china','2024',bi('Playing violin in Songs for China at the School of Business','中山大学管理学院「百歌颂中华」小提琴演出')],
  ['violin-new-year-gala','2023',bi('Violin at the Lingnan College New Year Gala','岭南学院迎新年晚会小提琴演出')],
  ['gaokao-video-violin','',bi('Playing by the lake for a university video wishing exam candidates well','中山大学高考加油短片中的湖畔演奏')],
  ['follow-the-light-cover','2023',bi('Follow the Light, a music video for the university’s 99th anniversary','中山大学建校 99 周年原创音乐 MV《一束光》封面')]
] as const
