import type { ResultTypeDefinition, TypeCode } from "@/types/drti";

const baseResultTypes: Omit<
  ResultTypeDefinition,
  "representativeQuote" | "similarTypes" | "oppositeTypes"
>[] = [
  {
    code: "FCOB",
    name: "王座领袖",
    tagline: "天生要站到正中央，控场、带队、夺旗。",
    summary: [
      "你会直接走到灯下，接过旗帜，顺手把节奏也一起拿走。",
      "你最强的地方，是在高压局里仍然敢于拍板，敢于把资源、人心和风险一起扛到自己肩上。",
      "你需要学会的，不是变弱，而是让别人也能在你的队伍里拥有自己的意志。",
    ],
    fullDescription:
      "你不是那种“等别人把舞台让给你”的人，你会直接走到灯下，接过旗帜，顺手把节奏也一起拿走。你对混乱有天然的不耐烦，因为你总觉得，既然总得有人负责，那为什么不能是我。\n\n你最强的地方，是在高压局里仍然敢于拍板，敢于把资源、人心和风险一起扛到自己肩上。你也很懂得“赢”不只是结果，还是姿态、旗号和影响力。\n\n你的阴影在于，你有时会把担当做成控制，把保护做成安排，把“我来解决”不自觉地变成“都听我的”。你需要学会的，不是变弱，而是让别人也能在你的队伍里拥有自己的意志。",
    representativeCharacter: "恺撒·加图索",
    kotodama: "镰鼬",
    academyTendency: "学生会核心席位",
    socialStyle: "高存在感、强主导、天然会成为局面的中心",
    romanceStyle: "强保护欲，喜欢公开站位，也希望关系本身足够体面、足够被世界看见",
  },
  {
    code: "FCOD",
    name: "战略统帅",
    tagline: "能把一群人和一场战争放进同一个大目标里。",
    summary: [
      "你更在意“这场仗究竟通向哪里”，擅长给冲锋赋予方向。",
      "你常常比别人更能忍，也更能算。",
      "你最需要警惕的，是把一切都解释成“必要代价”。",
    ],
    fullDescription:
      "你不只是想赢一场，你更在意“这场仗究竟通向哪里”。很多人擅长冲锋，但你更擅长给冲锋赋予方向。你能把零散的人、零散的资源、零散的牺牲，装进一个更大的愿景里。\n\n你对“长期目标”的敏感度很高，因此你常常比别人更能忍，也更能算。你并不是感情淡，而是太清楚真正重要的选择往往不发生在热血上头的时候，而发生在冷静的那一秒。\n\n你的危险点在于，你太容易为了全局而压低个体的痛感，包括你自己的。你最需要警惕的，不是优柔寡断，而是把一切都解释成“必要代价”。",
    representativeCharacter: "昂热",
    kotodama: "时间零",
    academyTendency: "校长系战略层 / 灰名单气质",
    socialStyle: "平时像绅士，真正做决定时极少动摇",
    romanceStyle: "不会轻易许诺，但一旦认定，会把对方纳入自己的人生蓝图",
  },
  {
    code: "FCWB",
    name: "魅力火种",
    tagline: "用热情、偏爱和感染力点燃别人。",
    summary: [
      "你最厉害的，不是命令别人，而是点燃别人。",
      "很多人会因为被你看见，而重新相信自己。",
      "你既是很多人的起点，也可能成为很多人不敢忘记的变量。",
    ],
    fullDescription:
      "你最厉害的，不是命令别人，而是点燃别人。你总能在别人快要退缩的时候，把他们往前推半步，让一个本来不敢发光的人忽然想发光。\n\n你天然有一种“偏爱感”的魅力。你不一定守规矩，但你非常知道谁值得你罩着，谁值得你多看一眼。很多人会因为被你看见，而重新相信自己。\n\n你的阴影在于，你也可能因为太相信当下的直觉，而把别人拉进你自己的节奏里。你对情感的驱动力很强，所以你既是很多人的起点，也可能成为很多人不敢忘记的变量。",
    representativeCharacter: "陈墨瞳（诺诺）",
    kotodama: "侧写",
    academyTendency: "学生会王牌 / 外联与行动中枢",
    socialStyle: "明亮、带节奏、擅长迅速拉近距离",
    romanceStyle: "喜欢有火花、有拉扯、有并肩闯世界感的关系",
  },
  {
    code: "FCWD",
    name: "戏剧造梦者",
    tagline: "让现实变得有故事、有张力、有吸引力。",
    summary: [
      "你是在给世界加戏，让现实忽然有了故事感。",
      "你总能看见“另一种可能性”，并用自己的方式把它变成现实。",
      "你越怕失去真正重要的人，越可能用轻盈遮住心里最重的部分。",
    ],
    fullDescription:
      "你不是单纯地活着，你是在给世界加戏。你很懂气氛、懂张力、懂人与人之间那根看不见的线怎样一拉就会发光。你会让别人觉得，和你在一起，现实好像忽然有了故事感。\n\n你很擅长把平平无奇的时刻变得难忘，把冷硬的局面变得有温度。但你真正厉害的地方，不只是浪漫，而是你总能看见“另一种可能性”，并用自己的方式把它变成现实。\n\n你的阴影在于，表演与真心的边界有时会模糊。你越怕失去真正重要的人，越可能用轻盈、俏皮、戏剧感去遮住心里最重的部分。",
    representativeCharacter: "夏弥",
    kotodama: "梦貘",
    academyTendency: "跨圈层中心人物 / 高人气活动位",
    socialStyle: "轻快、会接话、很会制造氛围和记忆点",
    romanceStyle: "需要心动、默契，也需要被认真偏爱和看见",
  },
  {
    code: "FVOB",
    name: "冷锋执行者",
    tagline: "话少、出手准、关键时刻最可靠。",
    summary: [
      "你像一把一直插在鞘里的刀，平时沉默，出手时极稳极准。",
      "你很少把“我爱你”“我在乎”说出口，但会用行动把这些话一件件做出来。",
      "真正强大的人，不是永远不崩，而是知道何时可以把刀放下。",
    ],
    fullDescription:
      "你像一把一直插在鞘里的刀。平时沉默、克制、不争抢存在感，但真正轮到你出手时，很少有人比你更稳、更准、更狠。\n\n你对责任的理解非常直接：该扛就扛，该做就做，没必要把情绪拿出来展示。你很少把“我爱你”“我在乎”说出口，但你会用行动把这些话一件件做出来。\n\n你的阴影在于，你太习惯把自己工具化。你会把疼痛吞进去，把脆弱关起来，把求助视为不必要。可真正强大的人，不是永远不崩，而是知道何时可以把刀放下。",
    representativeCharacter: "楚子航",
    kotodama: "君焰",
    academyTendency: "狮心会 / 执行部尖兵",
    socialStyle: "寡言、稳定、低情绪噪音，但极有安全感",
    romanceStyle: "不擅长甜言蜜语，属于“你出事我一定到”的那种人",
  },
  {
    code: "FVOD",
    name: "静默守护者",
    tagline: "不张扬，但会把承诺守到最后。",
    summary: [
      "别人会在世界塌下来时发现，你其实一直都在。",
      "你只是把真心放得太深，不愿随便交给不值得的人。",
      "在守护别人之前，也承认自己值得被守护。",
    ],
    fullDescription:
      "你不是那种会高调宣布“我会保护你”的人，你更像是在旁边站着，直到世界塌下来时，别人发现你其实一直都在。\n\n你非常擅长隐藏自己的痛感、需求和过去，因此很多人会误以为你冷。但事实上，你只是把真心放得太深，不愿随便交给不值得的人。\n\n你的阴影在于，你太会沉默，也太会忍。你可以把忠诚做到极致，却不一定把自己放在同样重要的位置上。你的课题，是在守护别人之前，也承认自己值得被守护。",
    representativeCharacter: "零",
    kotodama: "无尘之地",
    academyTendency: "情报支援 / 校长系潜伏位",
    socialStyle: "疏离克制，熟了以后会表现出罕见的稳定陪伴",
    romanceStyle: "慢热、专一、隐忍，一旦放进去的人就很难再拿出来",
  },
  {
    code: "FVWB",
    name: "逆鳞复仇者",
    tagline: "情感浓烈，受伤越深，反击越狠。",
    summary: [
      "你身上最重的部分，不是野心，而是那些始终放不下的情感。",
      "一旦某件事碰到底线，你的反击会比任何人想象得都更决绝。",
      "你情感太深，所以既动人，也危险。",
    ],
    fullDescription:
      "你身上最锋利的东西，往往来自伤口。你不是天生要毁掉什么，而是太在乎、太记得、也太难把失去当成已经过去，于是爱、恨、执念和力量会在你身上拧成一股绳。\n\n你平时未必把情绪摆在脸上，但一旦有人碰到你的底线，你会爆发出极强的决绝。你不太做半途而废的选择，真的转身反击时，往往已经想清楚自己准备付出什么代价。\n\n你的阴影在于，你太容易被执念拖住。你记得太深，也舍不得太深，所以你既可能成为最难被替代的同伴，也可能困在自己始终放不下的那部分里。",
    representativeCharacter: "源稚女 / 风间琉璃",
    kotodama: "审判",
    academyTendency: "游离于学院秩序之外的危险天才",
    socialStyle: "气场复杂、吸引力强，但很难真正让人靠近",
    romanceStyle: "爱得深，也容易把痛感和执念一起带进关系",
  },
  {
    code: "FVWD",
    name: "命运操盘手",
    tagline: "看得深，藏得住，擅长引导局势和人心。",
    summary: [
      "你总能在局势要转向的时候，提前看见人心真正的缺口。",
      "你更擅长推动事情发生，而不是亲自站到台前。",
      "你越在乎，越容易把真心藏进试探和安排里。",
    ],
    fullDescription:
      "你很少正面出场，但你总出现在局面真正要转向的地方。你擅长看懂欲望，也擅长听出别人没说出口、却最在意的那点心事。\n\n你不像普通意义上的领导者，更像那个悄悄拨动棋盘的人。你对人心、时机和代价都很敏感，所以你习惯用牵引、暗示和布局去推动事情往前走。\n\n你的阴影在于，你太容易把关系放进博弈里。你当然也会真心，只是越在乎，越不肯把真心直白地交出来，这会让别人很难分清你是在保护，还是在试探。",
    representativeCharacter: "路鸣泽",
    kotodama: "王权",
    academyTendency: "学院外的命运变量 / 隐秘势力核心",
    socialStyle: "话不多，但很擅长把一句话说到别人心里去",
    romanceStyle: "越在乎越克制，常把真心藏在试探和安排后面",
  },
  {
    code: "TCOB",
    name: "秩序家主",
    tagline: "擅长稳住局面、守住规则、替大家兜底。",
    summary: [
      "别人适合打天下，你更适合撑住天下不塌。",
      "你知道一旦没人兜底，最先受伤的总是最弱的人。",
      "别把自己永远放在最后。",
    ],
    fullDescription:
      "你不是最张扬的旗手，但你往往是最能守住局面的人。别人适合打天下，你更适合撑住天下不塌。\n\n你对秩序有天然的责任感，不是因为你迷恋规则，而是因为你知道，一旦没人兜底，最先受伤的总是最弱的人。你擅长抗压，也擅长承担那些没人愿意接手的麻烦。\n\n你的阴影在于，你太容易把“成熟”变成默认配置。你可以长期稳住局势，却不一定允许自己偶尔软下来。你要学会的，不是更坚强，而是别把自己永远放在最后。",
    representativeCharacter: "源稚生",
    kotodama: "王权",
    academyTendency: "执行部高位 / 地区分部负责人",
    socialStyle: "稳、分寸感强、天然有“主事者”气场",
    romanceStyle: "责任先行，喜欢能互相体谅、不拖累彼此的关系",
  },
  {
    code: "TCOD",
    name: "稳局参谋",
    tagline: "温和但不软，真正让体系运转起来的人。",
    summary: [
      "你往往是团队真正能运转下去的关键。",
      "别人看到的是结果，你看到的是结构。",
      "别在长期辅助中把自己隐形。",
    ],
    fullDescription:
      "你可能不是最耀眼的那个人，但你往往是团队真正能运转下去的关键。你擅长把混乱翻译成流程，把情绪翻译成可执行的安排。\n\n你并不喜欢把自己推到最前面，但你对“该怎么做才更稳、更久、更不出错”有非常强的判断。别人看到的是结果，你看到的是结构。\n\n你的阴影在于，你很容易在长期辅助中把自己隐形。你太习惯照顾整体，久而久之会忘了问一句：那我自己真正想要什么？",
    representativeCharacter: "苏茜",
    kotodama: "蛇",
    academyTendency: "狮心会参谋 / 研究与执行双栖",
    socialStyle: "温和靠谱，不抢镜，但永远是让人放心的那个人",
    romanceStyle: "先照顾对方，再慢慢暴露自己；重长期、重默契、重信任积累",
  },
  {
    code: "TCWB",
    name: "人心联结者",
    tagline: "最懂关系和分寸，能把人重新连起来。",
    summary: [
      "你很懂人，也很懂分寸。",
      "你靠细密的洞察和克制的善意把人重新连起来。",
      "别把理解别人变成忽略自己。",
    ],
    fullDescription:
      "你很懂人，也很懂分寸。你不一定是最会讲话的人，但你常常知道什么该说，什么不该说，什么时候退一步反而能让关系更近。\n\n你天生有一种柔性的影响力，不靠压制，不靠锋芒，而靠细密的洞察和克制的善意把人重新连起来。很多尖锐局面，在你这里会被处理得体面得多。\n\n你的阴影在于，你太容易习惯于“协调者”的位置。你会照顾所有人的情绪，却可能把自己的想法压到最后。你的成长点，是别把理解别人变成忽略自己。",
    representativeCharacter: "帕西·加图索",
    kotodama: "戒律",
    academyTendency: "学生会秘书长 / 高级辅助位",
    socialStyle: "礼貌、克制、会给人被认真对待的感觉",
    romanceStyle: "付出型、照顾型，喜欢安静但稳定地把一个人放进日常",
  },
  {
    code: "TCWD",
    name: "月光守梦人",
    tagline: "柔软、纯粹、安静，却有很深的坚持。",
    summary: [
      "你心里有一整个会发光的世界。",
      "你真正的力量，在于不被这个世界的粗粝彻底改变。",
      "在守梦时也要守住自己。",
    ],
    fullDescription:
      "你看起来很安静，但你心里有一整个会发光的世界。你对美好、纯真和约定的执着，比很多外表强硬的人都更深。\n\n你不一定擅长表达复杂的野心，但你非常擅长守住一个小小的愿望，一个只属于自己的梦。你真正的力量，不在于压制别人，而在于不被这个世界的粗粝彻底改变。\n\n你的阴影在于，你太容易被辜负。因为你对感情太真，对承诺太当回事，所以一旦失去，痛感会比别人更深。你需要学会的，是在守梦时也守住自己。",
    representativeCharacter: "上杉绘梨衣",
    kotodama: "审判",
    academyTendency: "特殊保护对象 / 稀有血统核心",
    socialStyle: "慢热、安静、依赖安全感，一旦熟悉会非常真",
    romanceStyle: "极纯粹，不太会试探；喜欢一个人时，会把最珍贵的部分直接交出去",
  },
  {
    code: "TVOB",
    name: "黑箱裁决者",
    tagline: "冷静、纪律、效率，像暗处运转的指挥系统。",
    summary: [
      "你天然更擅长在幕后建立规则、切割风险。",
      "你不一定讨人喜欢，但你通常很有效。",
      "别把自己一步步逼成只剩功能的人。",
    ],
    fullDescription:
      "你对世界的第一反应不是表达，而是判断。你天然更擅长在幕后建立规则、切割风险、决定谁可以继续、谁必须止步。\n\n你身上有很强的纪律性，也有一种让人不敢轻视的冷硬。你不一定讨人喜欢，但你通常很有效。别人犹豫的时候，你已经在处理代价了。\n\n你的阴影在于，你很容易把“必要的冷酷”推到过头。你知道怎么逼别人成长，却也可能因此把自己一步步逼成只剩功能的人。",
    representativeCharacter: "冯·施耐德",
    kotodama: "戒律",
    academyTendency: "执行部审判线 / 黑箱决策位",
    socialStyle: "有压迫感，尊重效率高于讨好他人",
    romanceStyle: "不轻易开始；一旦开始，会用承担、边界和保护来表达在乎",
  },
  {
    code: "TVOD",
    name: "隐牌军师",
    tagline: "表面随意，实则一直在观察、推演和留后手。",
    summary: [
      "你最强的天赋，是不急着亮牌。",
      "你更相信信息差、时机差、路线差。",
      "别人分不清你是真不认真，还是认真得根本不愿意被看出来。",
    ],
    fullDescription:
      "你最强的天赋，是不急着亮牌。别人冲的时候你在看，别人喊的时候你在算，别人以为你只是划水时，你已经把所有人的路线和破绽都记住了。\n\n你很会在荒诞里求生，也很会在别人忽视的地方留后手。你不迷信正面硬刚，你更相信信息差、时机差、路线差。\n\n你的阴影在于，你太会用玩笑、懒散或不在乎来伪装自己。久而久之，别人分不清你是真不认真，还是认真得根本不愿意被看出来。",
    representativeCharacter: "芬格尔",
    kotodama: "先知",
    academyTendency: "情报与档案侧 / 野路子高阶生存位",
    socialStyle: "表面随意，实际上把人和局都看得很清楚",
    romanceStyle: "表面松弛，真在意时反而更会拐弯抹角",
  },
  {
    code: "TVWB",
    name: "迟燃英雄",
    tagline: "平时像普通人，到了失去边缘反而最敢拼命。",
    summary: [
      "你更像一根火柴，平时普通，逼到墙角时能烧出让所有人意外的光。",
      "真正推动你爆发的，从来不是抽象的荣誉，而是你不想再失去的人。",
      "一旦你真正承认自己的重要性，你会在绝境里把故事往前拽。",
    ],
    fullDescription:
      "你不是那种一开场就很强的人，你更像一根火柴，平时看着普通，真被逼到墙角时却能烧出让所有人意外的光。\n\n你很懂普通人的犹豫、自卑和不甘，所以你的成长往往不是一条直线，而是一连串“我原来真的还能往前一步”的瞬间。真正推动你爆发的，从来不是抽象的荣誉，而是你不想再失去的人。\n\n你的阴影在于，你前期很容易把选择权交给别人，或者把自己看得太轻。可一旦你真正承认自己的重要性，你会成为那种在绝境里也能硬生生把故事往前拽的人。",
    representativeCharacter: "路明非",
    kotodama: "不要死",
    academyTendency: "S级变量 / 平时摆烂、关键翻盘位",
    socialStyle: "前期低存在感，熟了以后会暴露出强烈的吐槽和真诚",
    romanceStyle: "很容易先喜欢、先受伤、先把真心交出去；真爱上时会拼得很彻底",
  },
  {
    code: "TVWD",
    name: "幻梦旁观者",
    tagline: "敏感、诗性、擅长把情绪和记忆活成世界。",
    summary: [
      "你最擅长的不是抢夺现实，而是让现实在你心里留下回声。",
      "你习惯先在内心把世界过一遍，再决定要不要真正走进去。",
      "你会为一段回忆停很久，也容易因此错过正在靠近你的人。",
    ],
    fullDescription:
      "你最擅长的不是抢夺现实，而是让现实在你心里留下回声。你对气氛、回忆、文字感和那种说不清的“月光感”很敏感，因此你常常比别人更早意识到某些关系已经变了。\n\n你会把很多情绪放在心里慢慢酝酿，而不是当场表达。你不是没有力量，你只是习惯先在内心把世界过一遍，再决定要不要真正走进去。\n\n你的阴影在于，你太容易把人和感情理想化。你会为一段回忆停很久，也容易因此错过那个正在靠近你的人。",
    representativeCharacter: "陈雯雯",
    kotodama: "梦貘",
    academyTendency: "文学社 / 研究档案侧 / 低张扬观察位",
    socialStyle: "安静、礼貌、气质先于锋芒",
    romanceStyle: "会先在心里喜欢很久，容易停留在“我懂你，但未必说出口”",
  },
];

const resultTypeMeta: Record<
  TypeCode,
  Pick<
    ResultTypeDefinition,
    "representativeQuote" | "similarTypes" | "oppositeTypes"
  >
> = {
  FCOB: {
    representativeQuote: "他天生就该站在人群中央。",
    similarTypes: ["FCOD", "TCOB", "FVOB"],
    oppositeTypes: ["TCWD", "TCWB", "TVWD"],
  },
  FCOD: {
    representativeQuote: "他总能把最残酷的代价，也放进更长远的胜利里。",
    similarTypes: ["FCOB", "TVOB", "TCOD"],
    oppositeTypes: ["FCWB", "TCWD", "TVWB"],
  },
  FCWB: {
    representativeQuote: "她一回头，很多人就会不自觉地想跟上去。",
    similarTypes: ["FCWD", "TCWB", "TVWB"],
    oppositeTypes: ["TVOB", "FVOB", "TCOB"],
  },
  FCWD: {
    representativeQuote: "她看上去在玩，其实一直在把世界变得更有意思。",
    similarTypes: ["FCWB", "TCWD", "TVWD"],
    oppositeTypes: ["TVOB", "FVOB", "TCOB"],
  },
  FVOB: {
    representativeQuote: "他不多说，但该他出手的时候从不失手。",
    similarTypes: ["FVOD", "TVOB", "FCOB"],
    oppositeTypes: ["FCWD", "TCWD", "TVWD"],
  },
  FVOD: {
    representativeQuote: "她看起来很冷，但真正答应的事，一次都不会失手。",
    similarTypes: ["FVOB", "TCOD", "TVOD"],
    oppositeTypes: ["FCWB", "FVWB", "TVWB"],
  },
  FVWB: {
    representativeQuote: "他不是冷，他只是把爱和痛都藏在了最锋利的地方。",
    similarTypes: ["TVWB", "FCWB", "FVWD"],
    oppositeTypes: ["TCOD", "TCOB", "TCWB"],
  },
  FVWD: {
    representativeQuote: "你很难分清他是在帮你，还是在把你推向命运。",
    similarTypes: ["TVOD", "FVOB", "FCOD"],
    oppositeTypes: ["TCWB", "TCWD", "FCWB"],
  },
  TCOB: {
    representativeQuote: "他习惯站在最前面，也习惯先替所有人把代价接住。",
    similarTypes: ["TCOD", "FCOB", "TVOB"],
    oppositeTypes: ["FCWD", "TVWD", "FVWB"],
  },
  TCOD: {
    representativeQuote: "很多事情之所以能稳稳落地，是因为她一直在。",
    similarTypes: ["TCOB", "TCWB", "FVOD"],
    oppositeTypes: ["FVWB", "FCWB", "TVWD"],
  },
  TCWB: {
    representativeQuote: "他很少让人难堪，也很少让局面失控。",
    similarTypes: ["TCWD", "FCWB", "TCOD"],
    oppositeTypes: ["FVWD", "TVOB", "FVOB"],
  },
  TCWD: {
    representativeQuote: "她安静得像月光，但认真起来比谁都固执。",
    similarTypes: ["TCWB", "FCWD", "TVWD"],
    oppositeTypes: ["FCOB", "FVWB", "TVOB"],
  },
  TVOB: {
    representativeQuote: "他不是为了被理解，才做这些决定。",
    similarTypes: ["TVOD", "FVOB", "TCOD"],
    oppositeTypes: ["FCWB", "FCWD", "TCWD"],
  },
  TVOD: {
    representativeQuote: "你以为他在插科打诨，其实他什么都看在眼里。",
    similarTypes: ["TVOB", "FVWD", "FVOD"],
    oppositeTypes: ["FCWB", "FCOB", "TCWB"],
  },
  TVWB: {
    representativeQuote: "平时最不起眼的人，往往会在最后关头拼得最狠。",
    similarTypes: ["FVWB", "FCWB", "TVWD"],
    oppositeTypes: ["TVOB", "TCOB", "FVOB"],
  },
  TVWD: {
    representativeQuote: "她总是安安静静的，却比很多人更早听见关系变掉的声音。",
    similarTypes: ["TCWD", "FCWD", "TVWB"],
    oppositeTypes: ["FCOB", "FVWB", "TVOB"],
  },
};

export const resultTypes: ResultTypeDefinition[] = baseResultTypes.map(
  (resultType) => ({
    ...resultType,
    ...resultTypeMeta[resultType.code],
  }),
);

export const resultTypeByCode: Record<TypeCode, ResultTypeDefinition> = resultTypes.reduce(
  (accumulator, resultType) => {
    accumulator[resultType.code] = resultType;
    return accumulator;
  },
  {} as Record<TypeCode, ResultTypeDefinition>,
);
