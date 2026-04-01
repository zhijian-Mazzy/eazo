import { NextRequest, NextResponse } from "next/server";
import { PersonaData, PersonaSegment } from "@/types";

// Persona templates by category
const PERSONA_TEMPLATES: Record<string, PersonaSegment[]> = {
  电商零售: [
    {
      name: "精打细算妈妈",
      age: "28-38岁",
      gender: "女性为主",
      income: "8K-15K / 月",
      occupation: "全职妈妈 / 职场女性",
      interests: ["母婴好物", "家居收纳", "限时折扣", "种草测评"],
      painPoints: ["时间有限难以比价", "担心商品质量", "追求性价比"],
      channels: ["抖音", "小红书", "微信群"],
      copyAngle: "省钱攻略 + 口碑真实测评，强调「买到就赚到」",
      matchScore: 92,
      emoji: "👩‍👧",
      color: "#f472b6",
    },
    {
      name: "潮流追求者",
      age: "18-26岁",
      gender: "男女均衡",
      income: "3K-8K / 月",
      occupation: "学生 / 初入职场",
      interests: ["潮牌穿搭", "明星同款", "二次元周边", "社交分享"],
      painPoints: ["预算有限但爱面子", "容易被种草", "注重社交认可"],
      channels: ["抖音", "B站", "小红书"],
      copyAngle: "「同款」「限定」「博主推荐」，用社交货币驱动冲动消费",
      matchScore: 85,
      emoji: "✨",
      color: "#818cf8",
    },
    {
      name: "品质生活达人",
      age: "30-45岁",
      gender: "男性为主",
      income: "2W+ / 月",
      occupation: "中高管 / 创业者",
      interests: ["品牌故事", "工艺品质", "稀缺限量", "商务礼品"],
      painPoints: ["怕买到假货", "时间成本高", "注重身份象征"],
      channels: ["微信", "腾讯广告", "微博"],
      copyAngle: "强调品质溯源和稀缺感，突出「值得」而非「便宜」",
      matchScore: 78,
      emoji: "💎",
      color: "#fbbf24",
    },
  ],
  教育培训: [
    {
      name: "焦虑进阶白领",
      age: "25-35岁",
      gender: "男女均衡",
      income: "1W-2W / 月",
      occupation: "职场人 / 互联网从业者",
      interests: ["职业规划", "技能提升", "效率工具", "行业资讯"],
      painPoints: ["担心职场竞争", "时间碎片化", "学不完用不上"],
      channels: ["微信", "抖音", "B站"],
      copyAngle: "「30天学会XXX」「同龄人都在学」，用危机感 + 成就感驱动报名",
      matchScore: 94,
      emoji: "📈",
      color: "#34d399",
    },
    {
      name: "鸡娃家长",
      age: "32-45岁",
      gender: "女性为主",
      income: "1.5W-3W / 月",
      occupation: "企业中层 / 公务员",
      interests: ["子女教育", "升学规划", "名师课程", "学习打卡"],
      painPoints: ["孩子成绩提升慢", "优质资源稀缺", "不想输在起跑线"],
      channels: ["微信", "腾讯广告", "百度"],
      copyAngle: "聚焦「成绩提升案例」，展示知名学校升学率，激发竞争意识",
      matchScore: 89,
      emoji: "👨‍👩‍👧",
      color: "#60a5fa",
    },
  ],
  游戏娱乐: [
    {
      name: "硬核游戏玩家",
      age: "18-28岁",
      gender: "男性为主",
      income: "2K-8K / 月",
      occupation: "学生 / 游戏从业者",
      interests: ["电竞赛事", "游戏攻略", "新角色新皮肤", "直播"],
      painPoints: ["想赢但技术不够", "不想氪金但又想强", "找不到优质队友"],
      channels: ["B站", "抖音", "快手"],
      copyAngle: "「顶级操作教学」「限时首充礼包」，用稀缺感 + 社区归属感驱动",
      matchScore: 96,
      emoji: "🎮",
      color: "#f87171",
    },
    {
      name: "休闲解压玩家",
      age: "22-40岁",
      gender: "女性为主",
      income: "5K-15K / 月",
      occupation: "上班族",
      interests: ["轻度游戏", "治愈系内容", "社交互动", "收集养成"],
      painPoints: ["工作压力大需要放松", "不想费脑但要有趣", "朋友都在玩"],
      channels: ["微信", "抖音", "小红书"],
      copyAngle: "「5分钟解压」「超治愈」，主打低门槛 + 社交传播属性",
      matchScore: 82,
      emoji: "🌈",
      color: "#a78bfa",
    },
  ],
  健康医疗: [
    {
      name: "健康意识觉醒者",
      age: "25-40岁",
      gender: "男女均衡",
      income: "8K-2W / 月",
      occupation: "互联网 / 金融从业者",
      interests: ["健身打卡", "营养补剂", "体检报告", "睡眠质量"],
      painPoints: ["久坐亚健康", "不知如何科学补充", "时间少效果差"],
      channels: ["小红书", "抖音", "微信"],
      copyAngle: "「科学配方 + 真实体测数据」，用专业背书建立信任，强调懒人方案",
      matchScore: 91,
      emoji: "💪",
      color: "#4ade80",
    },
  ],
  美妆个护: [
    {
      name: "精致美妆党",
      age: "20-32岁",
      gender: "女性",
      income: "4K-1.2W / 月",
      occupation: "学生 / 服务业 / 设计师",
      interests: ["彩妆教程", "护肤成分党", "大牌平替", "妆容分享"],
      painPoints: ["踩雷率高", "成分看不懂", "想要大牌效果低价入手"],
      channels: ["小红书", "抖音", "微博"],
      copyAngle: "「实测对比 + 素人变妆」，让用户看到真实上脸效果，成分党突出功效数据",
      matchScore: 93,
      emoji: "💄",
      color: "#fb7185",
    },
  ],
  default: [
    {
      name: "核心目标用户",
      age: "22-35岁",
      gender: "男女均衡",
      income: "6K-1.5W / 月",
      occupation: "城市白领",
      interests: ["品质生活", "社交分享", "效率工具", "新鲜体验"],
      painPoints: ["选择成本高", "信任感不足", "使用门槛高"],
      channels: ["抖音", "微信", "小红书"],
      copyAngle: "突出核心价值主张，用真实用户案例建立信任，降低决策成本",
      matchScore: 88,
      emoji: "🎯",
      color: "#6366f1",
    },
    {
      name: "高价值潜力用户",
      age: "30-45岁",
      gender: "男性为主",
      income: "1.5W-3W / 月",
      occupation: "企业中层 / 创业者",
      interests: ["效率提升", "品质消费", "行业趋势", "人脉拓展"],
      painPoints: ["时间宝贵", "需要专业解决方案", "注重ROI"],
      channels: ["微信", "腾讯广告", "百度"],
      copyAngle: "强调时间价值和专业背书，聚焦ROI数据，一键解决痛点",
      matchScore: 81,
      emoji: "💼",
      color: "#f59e0b",
    },
    {
      name: "增长引爆用户",
      age: "18-26岁",
      gender: "男女均衡",
      income: "2K-6K / 月",
      occupation: "学生 / Z世代",
      interests: ["潮流趋势", "社区互动", "UGC内容", "口碑传播"],
      painPoints: ["价格敏感", "需要社交认可", "追求个性表达"],
      channels: ["B站", "抖音", "快手"],
      copyAngle: "打造社交货币，让用户愿意主动分享，用UGC和话题活动扩大声量",
      matchScore: 75,
      emoji: "🚀",
      color: "#34d399",
    },
  ],
};

function getSegmentsForCategory(category: string, goals: string[]): PersonaSegment[] {
  const base = PERSONA_TEMPLATES[category] || PERSONA_TEMPLATES.default;
  
  // Adjust match scores based on goals
  return base.map((seg) => {
    let adjustment = 0;
    if (goals.includes("品牌曝光") && seg.matchScore < 80) adjustment += 5;
    if (goals.includes("获客转化") && seg.matchScore > 85) adjustment += 3;
    if (goals.includes("内容种草")) adjustment += 2;
    return { ...seg, matchScore: Math.min(99, seg.matchScore + adjustment) };
  });
}

function getPlatformInsight(platforms: string[], category: string): string {
  if (platforms.includes("小红书") && ["美妆个护", "健康医疗", "教育培训"].includes(category)) {
    return "小红书种草效果最佳，建议优先铺量 KOC 内容";
  }
  if (platforms.includes("抖音")) {
    return "抖音信息流 + 达人合投可快速放量，建议A/B测素材";
  }
  if (platforms.includes("微信")) {
    return "微信朋友圈广告精准度高，适合高客单价转化";
  }
  return "多平台组合投放，建议按人群分配预算配比";
}

function getTotalReach(budget: string, platforms: string[]): string {
  const multiplier = platforms.length;
  const reaches: Record<string, string> = {
    "1k-5k": `${(multiplier * 8).toFixed(0)}-${(multiplier * 20).toFixed(0)}万/天`,
    "5k-20k": `${(multiplier * 20).toFixed(0)}-${(multiplier * 80).toFixed(0)}万/天`,
    "20k-100k": `${(multiplier * 80).toFixed(0)}-${(multiplier * 400).toFixed(0)}万/天`,
    "100k+": `${(multiplier * 400).toFixed(0)}万+/天`,
  };
  return reaches[budget] || "50-200万/天";
}

function getBestPlatform(platforms: string[], category: string): string {
  const platformScore: Record<string, Record<string, number>> = {
    抖音: { 游戏娱乐: 10, 电商零售: 9, 美妆个护: 9, 教育培训: 8, 健康医疗: 8 },
    小红书: { 美妆个护: 10, 健康医疗: 9, 电商零售: 9, 教育培训: 8, 旅游出行: 9 },
    微信: { 教育培训: 10, 健康医疗: 9, 金融理财: 10, 电商零售: 8 },
    "B站": { 游戏娱乐: 10, 科技数码: 9, 教育培训: 8 },
    百度: { 健康医疗: 10, 金融理财: 9, 汽车交通: 9, 教育培训: 8 },
  };

  let best = platforms[0] || "抖音";
  let bestScore = 0;

  for (const p of platforms) {
    const score = platformScore[p]?.[category] || 7;
    if (score > bestScore) {
      bestScore = score;
      best = p;
    }
  }
  return best;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { productName, productCategory, productDescription, goals, budget, platforms } = body;

    // Simulate processing delay for realism
    await new Promise((r) => setTimeout(r, 2200));

    const segments = getSegmentsForCategory(productCategory, goals);

    // Tailor copy angles based on goals
    const tailoredSegments = segments.map((seg) => {
      let copyAngle = seg.copyAngle;
      if (goals.includes("促销带货")) {
        copyAngle = copyAngle + "，叠加限时优惠强化紧迫感";
      }
      if (goals.includes("应用下载")) {
        copyAngle = copyAngle + "，结合「立即免费体验」CTA 降低下载门槛";
      }
      return { ...seg, copyAngle };
    });

    const bestPlatform = getBestPlatform(platforms, productCategory);

    const personaData: PersonaData = {
      segments: tailoredSegments,
      summary: `针对「${productName}」在${productCategory}赛道，基于您选择的${platforms.join("、")}平台和「${goals.join("、")}」目标，AI 识别出 ${tailoredSegments.length} 个高潜力受众分群，建议优先从匹配度最高的「${tailoredSegments[0]?.name}」切入，配合差异化素材进行分层投放。`,
      totalReach: getTotalReach(budget, platforms),
      bestPlatform,
      topInsight: getPlatformInsight(platforms, productCategory),
    };

    return NextResponse.json({ persona: personaData });
  } catch (error: any) {
    console.error("Generate persona error:", error);
    return NextResponse.json(
      { error: error.message || "生成失败，请重试" },
      { status: 500 }
    );
  }
}
