/* ============================================================
 * 看看你会生一个什么样的小孩 · 题库 / 16型人格档案 / SVG头像
 * ============================================================ */

window.BABY_DATA = (function () {
  const FAMILIES = {
    playful: {
      id: "playful",
      name: "创意玩乐派",
      color: "#E8563A",
      soft: "#FFF0EC"
    },
    warm: {
      id: "warm",
      name: "温柔治愈系",
      color: "#138A72",
      soft: "#E6F6F2"
    },
    sharp: {
      id: "sharp",
      name: "冷静智囊团",
      color: "#2557D6",
      soft: "#E9F0FF"
    },
    rebel: {
      id: "rebel",
      name: "反骨先锋派",
      color: "#C88212",
      soft: "#FEF6E6"
    }
  };

  const AXES = [
    {
      key: "SQ",
      label: "社交能量",
      leftCode: "S",
      leftName: "社牛小太阳",
      rightCode: "Q",
      rightName: "安静观察家"
    },
    {
      key: "WL",
      label: "脑洞与逻辑",
      leftCode: "W",
      leftName: "脑洞大王",
      rightCode: "L",
      rightName: "逻辑小专家"
    },
    {
      key: "HC",
      label: "情绪温度",
      leftCode: "H",
      leftName: "贴心暖宝",
      rightCode: "C",
      rightName: "酷盖反骨仔"
    },
    {
      key: "FP",
      label: "生活节奏",
      leftCode: "F",
      leftName: "随性玩家",
      rightCode: "P",
      rightName: "自律小卷王"
    }
  ];

  // 12 道交错情境题：每个维度 3 题，选项分值 +2 / +1 / -1 / -2（正分偏向 leftCode，负分偏向 rightCode）
  const QUESTIONS = [
    {
      id: 1,
      axis: "SQ",
      dimLabel: "社交能量",
      scene: "周末逛公园",
      title: "带娃去游乐场，滑梯那儿围了一堆不认识的小朋友，你觉得你平时在聚会里更像哪种人？",
      options: [
        { letter: "A", text: "天生自来熟，三分钟就能和陌生人聊成一片，气氛冷了我必救场", score: 2, note: "热场担当" },
        { letter: "B", text: "看心情，遇到投缘的聊得很嗨，但不会硬凑上去", score: 1, note: "选择性社牛" },
        { letter: "C", text: "先在旁边观察一会，混熟了才会放开玩", score: -1, note: "慢热观察派" },
        { letter: "D", text: "人多就电量告急，最舒服的状态是找个安静角落自己待着", score: -2, note: "独处充电派" }
      ]
    },
    {
      id: 2,
      axis: "WL",
      dimLabel: "脑洞与逻辑",
      scene: "睡前讲故事",
      title: "如果以后给娃编睡前故事，讲着讲着忘了原版剧情，你会怎么往下接？",
      options: [
        { letter: "A", text: "现场放飞自我，把奥特曼、恐龙和楼下早餐店老板全编进一个宇宙", score: 2, note: "天马行空" },
        { letter: "B", text: "顺着氛围加点浪漫奇幻的桥段，好听、有画面感就行", score: 1, note: "氛围编剧" },
        { letter: "C", text: "尽量圆回前面的伏笔，不然总觉得剧情有逻辑漏洞", score: -1, note: "细节控" },
        { letter: "D", text: "干脆不胡编了，直接给娃讲点真实科普或今天发生的事", score: -2, note: "写实理性派" }
      ]
    },
    {
      id: 3,
      axis: "HC",
      dimLabel: "情绪温度",
      scene: "遇到委屈时",
      title: "平时朋友或者对象心情不好找你吐槽，你的第一本能反应通常是？",
      options: [
        { letter: "A", text: "先抱一抱、顺着哄，情绪安抚拉满，别的以后再说", score: 2, note: "高共情哄人" },
        { letter: "B", text: "陪着一起吐槽对方，提供满满的情绪价值", score: 1, note: "站队护短" },
        { letter: "C", text: "听完直接帮着拆解问题，给出两三个最实用的解决办法", score: -1, note: "冷静解题" },
        { letter: "D", text: "嘴上可能有点毒舌直球，但暗地里已经把麻烦悄悄帮着摆平了", score: -2, note: "嘴硬心软酷盖" }
      ]
    },
    {
      id: 4,
      axis: "FP",
      dimLabel: "生活节奏",
      scene: "全家出门旅游",
      title: "假设一家三口要出去玩三天，行前攻略这事儿，你会怎么安排？",
      options: [
        { letter: "A", text: "订好车票酒店就出发，走到哪觉得好看就拐进去，主打随缘惊喜", score: 2, note: "说走就走" },
        { letter: "B", text: "收藏几个必吃必拍的点，具体几点去完全看当天睡醒几点", score: 1, note: "弹性行程" },
        { letter: "C", text: "提前把路线、饭点和备选方案列好清单，心里踏实", score: -1, note: "清单星人" },
        { letter: "D", text: "精确到小时，连排队时间和下雨替补计划都提前想好", score: -2, note: "掌控全局" }
      ]
    },
    {
      id: 5,
      axis: "SQ",
      dimLabel: "社交能量",
      scene: "家庭年夜饭",
      title: "逢年过节亲戚聚餐，长辈起哄让表演个才艺，你骨子里对“站 C 位”的态度是？",
      options: [
        { letter: "A", text: "只要场子够大、观众够捧场，上来就能整活控场", score: 2, note: "天生舞台感" },
        { letter: "B", text: "稍微推辞一下也就上了，表现欲其实藏在骨子里", score: 1, note: "隐性表现欲" },
        { letter: "C", text: "能躲就躲，宁愿在台下当鼓掌拍照的幕后工作人员", score: -1, note: "幕后视角" },
        { letter: "D", text: "绝对拒绝社死，谁叫都不上，自带高冷结界", score: -2, note: "反社牛结界" }
      ]
    },
    {
      id: 6,
      axis: "WL",
      dimLabel: "脑洞与逻辑",
      scene: "买玩具挑东西",
      title: "逛街看到一件特别戳你审美的东西，但实用性几乎为零，你会怎么选？",
      options: [
        { letter: "A", text: "颜值和灵感就是第一生产力，喜欢就拿下，开心无价", score: 2, note: "审美优先" },
        { letter: "B", text: "会犹豫三秒，但只要能想象出它摆在家里的画面，八成会买", score: 1, note: "画面感驱动" },
        { letter: "C", text: "先对比价格、做工和使用频率，划得来再掏钱", score: -1, note: "性价比雷达" },
        { letter: "D", text: "直接划走，没用就是占地方，花钱必须花在刀刃上", score: -2, note: "极简实用派" }
      ]
    },
    {
      id: 7,
      axis: "HC",
      dimLabel: "情绪温度",
      scene: "面对规则与权威",
      title: "从小到大，如果别人告诉你“大家都这么做，你也照做就行”，你的内心 OS 往往是？",
      options: [
        { letter: "A", text: "大家都不容易，没必要硬杠，和平顺畅最重要", score: 2, note: "温和顺滑" },
        { letter: "B", text: "先配合着来，照顾一下大家的面子和感受", score: 1, note: "高情商顾大局" },
        { letter: "C", text: "先问一句凭什么，合理我就听，不合理我就按自己的来", score: -1, note: "独立主见" },
        { letter: "D", text: "你越说不行我越想试试，天生带点反骨，不走寻常路", score: -2, note: "纯血反骨" }
      ]
    },
    {
      id: 8,
      axis: "FP",
      dimLabel: "生活节奏",
      scene: "搞一件大事",
      title: "要完成一件你挺上心的项目或任务，你的真实工作节奏更接近哪一种？",
      options: [
        { letter: "A", text: "灵感来了通宵也能干完，没灵感时死活不想动，全靠爆发力", score: 2, note: "灵感爆发流" },
        { letter: "B", text: "先东摸摸西试试，边做边改方向，经常改出意外好结果", score: 1, note: "即兴迭代" },
        { letter: "C", text: "先搭好框架拆成几步，按部就班推进，不爱临阵抱佛脚", score: -1, note: "稳步推进" },
        { letter: "D", text: "对细节和节点都有死标准，不做到自己满意绝不交卷", score: -2, note: "强迫级自律" }
      ]
    },
    {
      id: 9,
      axis: "SQ",
      dimLabel: "社交能量",
      scene: "微信聊天风格",
      title: "平时在微信群或朋友圈里，你更像哪种存在？",
      options: [
        { letter: "A", text: "分享欲爆棚，好玩的事、段子、照片第一时间发出来一起乐", score: 2, note: "高能量分享者" },
        { letter: "B", text: "偶尔冒泡发点有意思的，熟人圈里很活跃", score: 1, note: "熟人话痨" },
        { letter: "C", text: "常年潜水围观，偶尔点个赞，真正想聊的都私聊", score: -1, note: "潜水观察员" },
        { letter: "D", text: "朋友圈半年不见更新，神秘感拉满", score: -2, note: "低能耗隐士" }
      ]
    },
    {
      id: 10,
      axis: "WL",
      dimLabel: "脑洞与逻辑",
      scene: "娃问奇葩问题",
      title: "以后娃突然盯着你问：“云朵掉下来砸到头会不会很软？”你会怎么接茬？",
      options: [
        { letter: "A", text: "顺着演下去：“会！而且下雨就是云朵哭鼻子，咱们拿碗去接棉花糖”", score: 2, note: "童话造梦机" },
        { letter: "B", text: "夸 ta 脑洞大，反问：“那你觉得草莓味的云是什么颜色？”", score: 1, note: "启发式脑洞" },
        { letter: "C", text: "先笑一下，再找个形象的比喻把水蒸气和雾的原理讲明白", score: -1, note: "通俗科普派" },
        { letter: "D", text: "认真告诉 ta 云其实是小水滴，掉下来就是淋成落汤鸡", score: -2, note: "硬核真相帝" }
      ]
    },
    {
      id: 11,
      axis: "HC",
      dimLabel: "情绪温度",
      scene: "看电影追剧",
      title: "看一部节奏很好的电影，哪种桥段最容易把你击中？",
      options: [
        { letter: "A", text: "家人朋友默默守候、一个小眼神就能让人眼眶发热的细节", score: 2, note: "柔软泪点" },
        { letter: "B", text: "人物之间真诚的羁绊和互相救赎，看完会回味好几天", score: 1, note: "重情重义" },
        { letter: "C", text: "主角卧薪尝胆、一招反转掀桌子的高智商爽感", score: -1, note: "智商反转控" },
        { letter: "D", text: "全员狠人、不按套路出牌、台词又冷又带劲的黑色幽默", score: -2, note: "暗黑酷感控" }
      ]
    },
    {
      id: 12,
      axis: "FP",
      dimLabel: "生活节奏",
      scene: "对娃的最大期待",
      title: "最后一题，抛开焦虑说句大实话，你最希望未来这个小孩活成什么状态？",
      options: [
        { letter: "A", text: "松弛快乐、不内耗，想玩什么就大胆去试，把人生过成游乐场", score: 2, note: "松弛自由派" },
        { letter: "B", text: "有自己热爱的东西，眼里一直有光，不用活成别人的标准答案", score: 1, note: "热爱优先" },
        { letter: "C", text: "内心稳得住，有本事赚钱也有底气挑自己想要的生活", score: -1, note: "清醒稳健派" },
        { letter: "D", text: "目标感极强，干哪一行都能凭实力站到前排，自带主角光环", score: -2, note: "野心实干派" }
      ]
    }
  ];

  // 16 型未来小孩完整档案
  const PROFILES = {
    SWHF: {
      code: "SWHF",
      family: "playful",
      title: "剧组野生小导演",
      oneLiner: "五岁就能给全家排戏，连家里的猫都要听 ta 讲走位。",
      rarity: "7.4%",
      tags: ["天生气氛组", "脑洞永动机", "嘴甜会哄人"],
      personality: "能量高到像装了永动电池，走到哪儿哪儿就是主场。心里住着一整座奇幻片场，又极其懂大人的情绪，犯了错一个歪头撒娇就能让你瞬间破防，气都气不起来。",
      appearance: "气质侧写：眼神特别活络，笑起来自带弯弯月牙和感染力，表情包产量全班第一，抓拍十张九张在搞怪。",
      scene5: "大年初二亲戚聚会，别的小孩在埋头干饭，ta 拿根筷子当麦克风，硬是把七大姑八大姨组织起来玩击鼓传花，最后靠“谁夸我妈最漂亮谁免罚”赢走全场压岁钱。",
      careers: ["影视导演", "创意广告人", "百万级博主", "脱口秀演员"],
      talent: "天生的内容感与感染力，对画面、节奏和人的情绪反应极快，走到哪都能攒局、带火一个场子。",
      parenting: "别用死规矩框住 ta，给 ta 一台旧手机或一盒画笔，能自己捣鼓出一部连续剧。唯一要注意的是：精力太旺，每天得放出去遛弯放电。",
      chemistry: "亲子化学反应：你们不像传统长辈和小孩，更像一起整活的铁哥们，家里永远不会冷场。",
      nicknames: ["小爆米花", "团团", "闹闹"],
      letter18: "“谢啦，谢谢你们从来没嫌我太吵、太爱折腾。我现在拍出来的第一个作品，片尾第一个致谢就是你们俩。”"
    },
    SWHP: {
      code: "SWHP",
      family: "playful",
      title: "幼儿园大总管",
      oneLiner: "既能想出最野的点子，又能把全班小朋友安排得明明白白。",
      rarity: "6.8%",
      tags: ["温暖小领袖", "点子多且靠谱", "护短第一名"],
      personality: "热心肠、脑子活，还自带一股罕见的组织力。别人家小孩玩过家家乱成一锅粥，ta 能三分钟分好角色、定好剧本，还顺带照顾到角落里最内向的那个小朋友。",
      appearance: "气质侧写：五官大气舒展，笑起来很有亲和力，小小年纪站姿就挺拔，看着特别让人放心。",
      scene5: "幼儿园春游，老师还在数人头，ta 已经帮同桌系好鞋带、把零食按人数分成了小包，还顺嘴问老师：“一会儿咱们是不是该先拍大合照再玩？”",
      careers: ["制片人", "品牌主理人", "活动策划总监", "人气老师"],
      talent: "极强的统筹与号召力，能把天马行空的想法真的落到地上，是天生的团队核心。",
      parenting: "多给 ta “当小管家”的机会（比如管旅游零花钱、选周末去哪玩），ta 会越被信任越发光。记得提醒 ta 别太操心，偶尔也要学会偷懒。",
      chemistry: "亲子化学反应：小棉袄和小助理合体，出门旅行你甚至可以放心把攻略交给 ta。",
      nicknames: ["小太阳", "乐宝", "米粒"],
      letter18: "“以前总觉得我要把家里每件事都照顾周全，后来才发现，你们其实早就偷偷帮我兜住了最大的底。”"
    },
    SWCF: {
      code: "SWCF",
      family: "rebel",
      title: "反骨小发明家",
      oneLiner: "家里的遥控器和闹钟没一个能躲过 ta 的螺丝刀。",
      rarity: "5.9%",
      tags: ["奇思妙想", "不按套路走", "嘴贫但有梗"],
      personality: "脑洞开到外太空，偏偏还带点不服管的小倔强。越是说“这个不能这么玩”，ta 越要研发出三种新玩法。嘴上爱抬杠，但其实心思很亮堂，讨厌虚伪和套路。",
      appearance: "气质侧写：自带灵气和一点小痞帅/小飒爽，挑眉看人时特别像在盘算什么鬼点子。",
      scene5: "你刚买回来的新玩具车，半小时后已经被 ta 拆成零件，和积木拼成了一台“自动喂猫发射器”。你刚想发火，ta 一本正经说：“原厂设计不合理，我帮你升级了。”",
      careers: ["产品设计师", "独立游戏制作人", "新媒体创意总监", "科技创业者"],
      talent: "破局思维和极强的动手探索欲，总能在别人习以为常的地方发现新大陆。",
      parenting: "千万别硬压，硬压只会激起双倍反骨。把规矩讲清楚底层逻辑，再给 ta 一块专属“合法拆家实验区”，ta 能给你整出大惊喜。",
      chemistry: "亲子化学反应：日常互相斗嘴像说相声，气得你牙痒痒，转头又忍不住为 ta 的机灵偷笑。",
      nicknames: ["皮蛋", "奇奇", "蹦豆"],
      letter18: "“我知道小时候拆了家里不少东西，没少让你头疼。但谢谢你没把我的好奇心一起没收。”"
    },
    SWCP: {
      code: "SWCP",
      family: "rebel",
      title: "少年创业大佬",
      oneLiner: "小学二年级就懂流量和差价，全校同学都是 ta 的客户。",
      rarity: "4.6%",
      tags: ["野心拉满", "胆大心细", "天生谈判手"],
      personality: "自带主角光环的狠角色：点子野、行动力猛、抗压能力奇强。输了不哭鼻子，只会冷着脸复盘“下一局怎么赢回来”。很有边界感，不吃画大饼那一套。",
      appearance: "气质侧写：眉眼自带英气，眼神定定看人时气场比同龄人大两号，穿啥都像小模特。",
      scene5: "小区里其他小孩交换卡片靠随缘，ta 已经摸清了哪张卡最稀有，低买高卖攒了一整盒限量款，还试图跟你谈条件：“帮我跑腿拿个快递，给你分两成利润。”",
      careers: ["创业者", "商业操盘手", "投资人", "金牌经纪人"],
      talent: "敏锐的商业嗅觉、强目标感和极快的执行力，放到任何赛道都能杀出重围。",
      parenting: "和 ta 沟通最管用的方式是“平等谈判”，少说教、多讲利弊和规则。从小培养 ta 的同理心，让 ta 既有锋芒也有温度。",
      chemistry: "亲子化学反应：强强联手型亲子关系，长大后说不定是你事业上最靠谱的参谋。",
      nicknames: ["小老板", "霸总", "星辰"],
      letter18: "“从小看你做事就明白，机会从来不是等来的。放心，以后换我来罩着咱们家。”"
    },
    SLHF: {
      code: "SLHF",
      family: "warm",
      title: "人间清醒小暖男",
      oneLiner: "看着嘻嘻哈哈没正形，其实把全家人的喜好都记在心里。",
      rarity: "8.1%",
      tags: ["高情商接梗", "接地气靠谱", "人缘天花板"],
      personality: "外热内稳的宝藏小孩！既爱交朋友、嘴甜会聊天，脑子又特别清醒不犯傻。不爱内耗，遇到事儿心态稳得像个小大人，身边的人跟 ta 待一块都觉得舒服。",
      appearance: "气质侧写：笑起来特别治愈、不装不端，属于长辈见了夸有福气、同龄人见了想当死党的长相。",
      scene5: "爸妈拌了两句嘴正冷战，ta 慢悠悠倒了两杯水端过来，一人一杯放桌上：“吵架费嗓子，先喝口水，等会儿谁输了谁请我吃冰淇淋。”一句话直接破冰。",
      careers: ["金牌销售/商务", "主持人", "餐饮/生活方式主理人", "公关专家"],
      talent: "把复杂的人情世故化解得春风化雨，既懂规则又懂人心，走到哪都有贵人帮。",
      parenting: "ta 很懂得察言观色，偶尔会为了让大家开心委屈自己。多告诉 ta：“不想分享的玩具可以不借，你自己的感受也很重要。”",
      chemistry: "亲子化学反应：情绪最稳定、最省心的神仙搭子，家里有 ta 氛围永远暖烘烘的。",
      nicknames: ["糯米", "小满", "暖阳"],
      letter18: "“以前你们总夸我懂事，其实是因为你们给足了我安全感，我才不怕把温柔分给别人。”"
    },
    SLHP: {
      code: "SLHP",
      family: "sharp",
      title: "全班靠谱班长",
      oneLiner: "别人家催写作业鸡飞狗跳，ta 自己定闹钟把一周计划排完。",
      rarity: "7.2%",
      tags: ["极度省心", "责任感爆棚", "热心靠谱"],
      personality: "自带秩序感和热心肠的小太阳。答应过的事绝对算数，做事有始有终，在老师和长辈眼里就是“别人家的孩子”本尊，但又不古板，跟同学也能玩成一片。",
      appearance: "气质侧写：清爽利落，衣服永远比别的小孩干净，眼睛亮堂堂的，透着一股正气和机灵。",
      scene5: "周末出门前你还在满屋找钥匙，ta 已经背好自己的小书包站在门口，手里拎着纸巾和水壶：“钥匙在鞋柜左边第二个格子，再不走赶不上早场电影啦。”",
      careers: ["项目总监", "医生", "建筑师", "企业高管"],
      talent: "顶级的执行力与信用感，能把混乱理出头绪，是让人无条件托付重任的类型。",
      parenting: "ta 自己对自己的要求已经很高了，千万别再加码内卷。多带 ta 疯玩、允许 ta 偶尔搞砸，教会 ta “不完美也很可爱”。",
      chemistry: "亲子化学反应：养娃体验堪称 VIP 省心模式，甚至反过来监督你别熬夜玩手机。",
      nicknames: ["小豆丁", "安安", "麦芽"],
      letter18: "“谢谢你每次在我考砸的时候说‘没关系先去吃顿好的’，那让我知道，我不用拿满分才配被爱。”"
    },
    SLCF: {
      code: "SLCF",
      family: "rebel",
      title: "毒舌机灵鬼",
      oneLiner: "三句话就能精准吐槽到点子上，嘴上嫌弃但动作比谁都快。",
      rarity: "6.4%",
      tags: ["一针见血", "临场反应快", "飒爽不矫情"],
      personality: "行动派小机灵，脑子转得比嘴快，看事情一眼见底。不爱听废话，讨厌煽情，但朋友真有事第一个冲上去帮忙。精力充沛、胆子大，运动或动手能力往往很出挑。",
      appearance: "气质侧写：利落精神、眼神带点酷劲儿，笑起来露出一排小白牙，特别有街头少年/少女感。",
      scene5: "你给 ta 买了一双花里胡哨的鞋想夸自己眼光好，ta 试穿走了两步点评：“鞋底挺软，配色像红绿灯，但看在你辛苦挑的份上，我明天就穿去幼儿园。”",
      careers: ["摄影指导/剪辑师", "职业赛车/运动达人", "律师", "科技测评博主"],
      talent: "超强的临场应变与实操能力，不内耗不玻璃心，什么新工具、新技能上手极快。",
      parenting: "别和 ta 绕弯子，有话直说最有效。多带 ta 接触户外、运动、实操类技能，越折腾越出彩。",
      chemistry: "亲子化学反应：相爱相杀型互怼搭档，家里每天都在上演轻喜剧。",
      nicknames: ["辣条", "小核桃", "飞飞"],
      letter18: "“别嫌我平时嘴硬不爱说肉麻话，手机里存得最多的照片，其实全是偷拍你的。”"
    },
    SLCP: {
      code: "SLCP",
      family: "sharp",
      title: "迷你铁面CEO",
      oneLiner: "讲道理比大人还严谨，家里谁违约了都要按规矩扣星星。",
      rarity: "5.1%",
      tags: ["原则感极强", "效率狂魔", "冷静控场"],
      personality: "天生的秩序管理者，脑子清醒、执行果断，做事绝不拖泥带水。别看年纪小，对“公平”和“承诺”盯得极紧，只要答应 ta 的事，你最好说到做到。",
      appearance: "气质侧写：轮廓清俊、眼神沉稳，皱眉思考时有股莫名的小严肃，反差萌极强。",
      scene5: "你答应晚上八点陪 ta 拼乐高，结果刷手机拖到八点零五。ta 抱着胳膊站在客厅中间：“迟到五分钟，按照上次口头协议，今晚睡前故事加讲一篇。”",
      careers: ["财务/法务总监", "运营操盘手", "航空/工程指挥", "创业合伙人"],
      talent: "极致的效率思维与大局掌控力，擅长在复杂局面里迅速定规则、拿结果。",
      parenting: "在 ta 面前一定要言出必行！同时多给 ta 展现柔软和幽默的一面，帮 ta 明白：除了输赢和对错，生活里还有很多值得慢下来的风景。",
      chemistry: "亲子化学反应：家里的“纪检委”，有 ta 在，你的拖延症都得被治好一半。",
      nicknames: ["小七", "正正", "墨墨"],
      letter18: "“从小你跟我说话就从不敷衍，把我当平等的大人看。这份尊重，成了我走出去最大的底气。”"
    },
    QWHF: {
      code: "QWHF",
      family: "warm",
      title: "氛围感小艺术家",
      oneLiner: "一片落叶能盯半小时，随手画的小涂鸦都自带电影色调。",
      rarity: "6.9%",
      tags: ["顶级审美直觉", "内心超丰富", "温柔有灵气"],
      personality: "安静的外表下藏着一座色彩斑斓的小宇宙。对光影、音乐、配色、动物和人的情绪有天然雷达，不爱凑热闹，但一旦聊到喜欢的东西，眼睛瞬间亮得惊人。",
      appearance: "气质侧写：干净清透、自带文艺电影滤镜，哪怕穿着最简单的白 T 恤都显得很有质感。",
      scene5: "下雨天别的小孩吵着要看动画片，ta 搬张小板凳坐在窗边听雨，转头认真跟你说：“妈妈/爸爸，刚才水洼里掉进去一朵云，我用蜡笔把它留下来了。”",
      careers: ["插画师/视觉设计", "独立音乐人", "调色师/摄影师", "绘本作家"],
      talent: "浑然天成的审美品味与共情力，能捕捉到普通人忽略的美和情绪价值。",
      parenting: "千万别催 ta “快去跟别人玩”，独处是 ta 吸收灵感的充电时刻。多带 ta 看展、看自然、保护好 ta 的细腻敏感。",
      chemistry: "亲子化学反应：你的专属审美知己，你们能一起安安静静看一场日落不觉得尴尬。",
      nicknames: ["云朵", "小鹿", "柚子"],
      letter18: "“世界有时候太吵了，谢谢你一直允许我慢慢长大，守住了我心里那块安静的小花园。”"
    },
    QWHP: {
      code: "QWHP",
      family: "warm",
      title: "治愈系小哲学家",
      oneLiner: "平时话不多，一开口就说出让大人愣三秒的金句。",
      rarity: "4.3%",
      tags: ["灵魂早熟", "温柔坚定", "极致洞察力"],
      personality: "外表乖巧文静，内心却稳得不可思议。很早就开始思考“为什么”，能一眼看穿大人的口是心非。对自己认定的事极其执着，是那种闷声干成一件温柔大事的小孩。",
      appearance: "气质侧写：眉眼温润、眼神很清澈，自带一种让浮躁的大人瞬间安静下来的奇妙气场。",
      scene5: "你加班回家累得瘫在沙发上说“没事”，ta 悄悄拿来自己的小毛毯盖在你腿上，小声说：“大人说没事的时候，其实最想吃点甜的。”然后塞给你一颗藏了半天的糖。",
      careers: ["心理咨询师", "编剧/作家", "纪录片导演", "策展人"],
      talent: "深度的洞察力与精神定力，能把复杂的人心和故事讲透，自带让人信赖的治愈磁场。",
      parenting: "ta 习惯把心事藏在肚子里，别等 ta 主动喊累，平时多留一段不被打扰的睡前聊天时间，当 ta 最安全的树洞。",
      chemistry: "亲子化学反应：灵魂伴侣级的默契，经常一个眼神就懂彼此没说出口的话。",
      nicknames: ["知夏", "小屿", "清欢"],
      letter18: "“你总说是我治愈了你，其实是你教会了我，温柔不是软弱，是看清生活后依然选择善良。”"
    },
    QWCF: {
      code: "QWCF",
      family: "rebel",
      title: "野生怪才小黑客",
      oneLiner: "对死记硬背毫无兴趣，但遇到喜欢的钻研起来废寝忘食。",
      rarity: "5.2%",
      tags: ["偏科战神", "脑回路清奇", "酷且独立"],
      personality: "极度独立的思考者，表面淡定佛系，脑子里每天都在推演一百种奇葩假设。完全不在乎别人怎么看，只为真正让自己兴奋的事情燃烧，很容易在某个冷门领域一鸣惊人。",
      appearance: "气质侧写：自带一点疏离酷感，发呆时像在接收外星信号，一笑起来却格外单纯。",
      scene5: "全班都在画太阳和房子，ta 交上来一张全黑的画，只在角落点了一个白点。老师问画的什么，ta 淡定回答：“从黑洞里面往外看的视角。”",
      careers: ["AI/算法工程师", "先锋视觉艺术家", "独立开发者", "科幻作者"],
      talent: "打破常规的底层创新力，拒绝盲从，往往能用最意想不到的捷径解决难题。",
      parenting: "接受 ta 的“不合群”和“偏科”，别拿平均分去磨平 ta 的锋芒。找到 ta 真正着迷的开关，ta 的自驱力会惊掉你下巴。",
      chemistry: "亲子化学反应：互相尊重边界的酷炫组合，你们能聊很多天马行空的深聊话题。",
      nicknames: ["小K", "阿怪", "木星"],
      letter18: "“谢谢你从来没强迫我变成‘大多数人’，让我能按自己的怪脾气，走出一条挺酷的路。”"
    },
    QWCP: {
      code: "QWCP",
      family: "sharp",
      title: "幕后棋手小学霸",
      oneLiner: "闷声不响看透全局，看似佛系其实早把五年计划想好了。",
      rarity: "3.9%",
      tags: ["顶级脑力", "慕强且自律", "冷幽默大师"],
      personality: "16 型里最像“幕后大 Boss”的稀有款。话少、效率高、逻辑链条长到吓人。讨厌无意义的社交和情绪内耗，一旦定下目标，就会像精密仪器一样稳稳推进直到拿下。",
      appearance: "气质侧写：干净利落、眼神自带锐度，小小年纪就有一股波澜不惊的学霸/高冷范儿。",
      scene5: "玩桌游前几轮 ta 一直安静输棋，大家以为 ta 没玩懂。结果最后两轮 ta 亮出藏了一整局的底牌直接翻盘，淡淡补一句：“前面只是在算你们手里的牌。”",
      careers: ["战略顾问", "科研科学家", "系统架构师", "量化/基金经理"],
      talent: "顶级的长远布局与系统思考能力，越复杂的难题越能让 ta 兴奋。",
      parenting: "别用情绪绑架或居高临下的方式管 ta，ta 只服有逻辑、有格局的人。给 ta 足够的自主空间和高质量的信息输入。",
      chemistry: "亲子化学反应：互相切磋脑力的神仙队友，偶尔被 ta 的冷笑话戳中笑点。",
      nicknames: ["小弈", "砚白", "北北"],
      letter18: "“我不太擅长说感谢，但每次我做重大决定时，第一个想听的意见永远是你的。”"
    },
    QLHF: {
      code: "QLHF",
      family: "warm",
      title: "松弛系慢生活家",
      oneLiner: "别人都在鸡娃赶进度，ta 慢悠悠吃着草莓把日子过成诗。",
      rarity: "7.8%",
      tags: ["情绪极稳定", "极度懂生活", "贴心好脾气"],
      personality: "温柔、实在、不拧巴的小天使。对物质和攀比没什么执念，更在意今天阳光好不好、饭菜香不香、家人开不开心。动手做饭、种花、养宠物样样有耐心。",
      appearance: "气质侧写：软糯舒服、眉眼弯弯，像刚烤好的奶油面包，让人一看就卸下防备。",
      scene5: "周末早上你睡懒觉不想起，ta 自己安安静静拼完一幅拼图，又拿小被子给毛绒熊盖好，等你睁眼时笑眯眯递上一块饼干：“你再睡五分钟也行，我不吵你。”",
      careers: ["烘焙/咖啡主理人", "园艺/花艺师", "兽医", "生活方式博主"],
      talent: "把平凡日常过出幸福感的超能力，手巧心细，情绪复原力极强，极少陷入精神内耗。",
      parenting: "保护好 ta 的慢节奏，别被外界的焦虑裹挟着去催 ta。ta 属于厚积薄发型，在松弛的环境里反而能发挥出惊人的专注力。",
      chemistry: "亲子化学反应：你的头号解压神器，下班回家抱一抱 ta，一天的班味全消。",
      nicknames: ["布丁", "汤圆", "悠悠"],
      letter18: "“外面的世界跑得太快了，但只要想到回家有热饭和你们的笑声，我就一点也不慌。”"
    },
    QLHP: {
      code: "QLHP",
      family: "warm",
      title: "居家细心守护神",
      oneLiner: "全家人的东西放哪儿、谁对什么过敏，ta 记得比谁都牢。",
      rarity: "6.7%",
      tags: ["靠谱满分", "细节记忆王", "低调重情"],
      personality: "踏实、周到、超级护家的小宝贝。不爱出风头，但在关键时刻永远靠得住。做事讲究稳妥和细节，你随口提过一次“最近肩膀有点酸”，ta 转头就默默给你锤背。",
      appearance: "气质侧写：端庄清秀、眼神沉静温和，自带一种让人特别安心的邻家好孩子气质。",
      scene5: "搬新家乱成一团，全家人都在找剪刀和充电线，ta 不声不响从自己整理好的小盒子里一样样递出来，还贴了歪歪扭扭的标签：“怕你们找不到，我提前分好类了。”",
      careers: ["临床医生", "博物馆修复师", "资深财务/精算师", "室内空间整理师"],
      talent: "超强的细节把控、耐心与长期主义精神，只要选对方向，时间越久壁垒越深。",
      parenting: "ta 往往太懂事、太顾及别人，习惯把委屈自己吞下去。记得经常问 ta：“你真正想要什么？”鼓励 ta 大胆表达自己的小任性。",
      chemistry: "亲子化学反应：双向奔赴的温暖港湾，长大后绝对是逢年过节惦记着给你买礼物的贴心棉袄。",
      nicknames: ["米糕", "念安", "小禾"],
      letter18: "“以前都是你们牵着我过马路，以后换我提醒你们按时体检、天冷加衣啦。”"
    },
    QLCF: {
      code: "QLCF",
      family: "sharp",
      title: "冷面动手技术流",
      oneLiner: "能用工具解决的绝不动嘴，别人还在吵架，ta 已经把东西修好了。",
      rarity: "5.5%",
      tags: ["极简实用主义", "手工/机械天才", "自带酷感"],
      personality: "人狠话不多的实干小酷盖。对复杂的人际客套毫无兴趣，但对机械、积木、相机、滑板、做手工这类真本事一学就会。遇到突发状况比大人还冷静，从不抓马。",
      appearance: "气质侧写：酷酷的冷白/清爽少年感，平时表情淡淡的，专注拆装东西时侧脸帅爆。",
      scene5: "家里小板凳腿松了，你正准备下单买新的，ta 一声不吭去翻出工具箱，叮叮当当十分钟拧紧加固，顺手拍拍灰：“能用，别浪费钱。”",
      careers: ["工业设计师", "摄影器材/灯光师", "机械/机器人工程师", "户外探险摄影师"],
      talent: "极强的空间感、动手能力与实战冷静度，属于“把 ta 丢到荒岛都能自己搭出木屋”的硬核玩家。",
      parenting: "少唠叨、多信任，给 ta 足够的工具和试错空间。想和 ta 增进感情，比起坐着谈心，不如一起搭乐高、修东西或者去露营。",
      chemistry: "亲子化学反应：极度省心的独立伙伴，不用你天天哄，却总在关键时刻稳稳托住你。",
      nicknames: ["扳手", "小酷", "阿木"],
      letter18: "“少说废话多干实事，这点我完全随你。以后家里换灯泡装家具，全包我身上。”"
    },
    QLCP: {
      code: "QLCP",
      family: "sharp",
      title: "高冷秩序小专家",
      oneLiner: "玩具按颜色高度排队，零花钱记账精确到角，比财务还专业。",
      rarity: "4.8%",
      tags: ["极度自律", "零水分干货派", "铁血守约"],
      personality: "清醒、克制、极具专业精神的小大人。不喜欢混乱和突袭，喜欢一切有条理、有依据。一旦锁定一门技能或知识，就能十年如一日地磨成专家，绝不被外界风向带偏。",
      appearance: "气质侧写：气质冷峻清爽，仪态端正，带点“生人勿近但熟了很靠谱”的高级感。",
      scene5: "过年收完红包，别的小孩直接冲向零食店，ta 掏出小本本认真记完账，分出“零花、储蓄、买大件基金”三堆，抬头问你：“存你这儿的话，利息怎么算？”",
      careers: ["芯片/航空工程师", "资深律师", "金融风控专家", "精密科研学者"],
      talent: "惊人的专注深度、抗干扰能力与长期积累力，越需要硬实力的专业领域越是 ta 的天下。",
      parenting: "多给 ta 预留缓冲时间（比如出门前提前十分钟通知，别搞突然袭击），同时带 ta 多体验一点“无用但快乐”的小确幸。",
      chemistry: "亲子化学反应：互相成就的理性拍档，有 ta 盯着，家里的账单和计划永远清清楚楚。",
      nicknames: ["小钟表", "知行", "一诺"],
      letter18: "“我知道我小时候不太爱撒娇，看着有点冷，但你们给我的那份稳妥和秩序，是我一生最值钱的底牌。”"
    }
  };

  /**
   * 根据 4 字母代码生成独一无二的极简几何宝宝 SVG 头像
   * - S/Q 决定眼睛与神态（S 亮眼活力 / Q 沉静灵动）
   * - W/L 决定发型与头饰（W 翘毛/卷毛 / L 利落齐刘海/中分）
   * - H/C 决定嘴巴与表情（H 弯弯暖笑+腮红 / C 酷炫单边嘴角/小墨镜点缀）
   * - F/P 决定配饰与衣领（F 小星星/卫衣感 / P 小领结/小徽章）
   */
  function renderAvatarSVG(code) {
    const profile = PROFILES[code] || PROFILES.SWHF;
    const fam = FAMILIES[profile.family];
    const [sq, wl, hc, fp] = code.split("");

    // 肤色与头发色根据家族做协调
    const hairColors = {
      playful: "#2A2438",
      warm: "#3A2E2B",
      sharp: "#1C2434",
      rebel: "#231F20"
    };
    const hair = hairColors[profile.family];
    const accent = fam.color;
    const bgSoft = fam.soft;

    // 背景装饰图形
    const bgShape =
      fp === "F"
        ? `<circle cx="96" cy="24" r="9" fill="${accent}" opacity="0.22"/><path d="M22 24l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6-4.5-4 6-1z" fill="${accent}" opacity="0.35"/>`
        : `<rect x="14" y="16" width="14" height="14" rx="4" fill="${accent}" opacity="0.2" transform="rotate(-12 21 23)"/><circle cx="98" cy="26" r="6" fill="${accent}" opacity="0.28"/>`;

    // 发型
    let hairSvg = "";
    if (wl === "W" && sq === "S") {
      // 炸毛卷卷呆毛
      hairSvg = `
        <path d="M26 58 C24 30, 42 18, 60 18 C78 18, 96 30, 94 58 C92 44, 82 36, 70 36 C56 36, 46 42, 26 58 Z" fill="${hair}"/>
        <path d="M56 19 C54 9, 66 7, 67 16 C73 10, 79 16, 72 22" fill="none" stroke="${hair}" stroke-width="5" stroke-linecap="round"/>
      `;
    } else if (wl === "W" && sq === "Q") {
      // 柔和蓬松刘海 + 侧发
      hairSvg = `
        <path d="M24 64 C22 30, 40 17, 60 17 C80 17, 98 30, 96 64 C90 48, 80 38, 60 39 C40 38, 30 48, 24 64 Z" fill="${hair}"/>
        <circle cx="38" cy="26" r="10" fill="${hair}"/>
        <circle cx="82" cy="26" r="10" fill="${hair}"/>
      `;
    } else if (wl === "L" && sq === "S") {
      // 利落斜分刘海
      hairSvg = `
        <path d="M26 58 C26 28, 42 18, 60 18 C78 18, 94 28, 94 58 C86 42, 74 34, 52 36 C38 37, 32 46, 26 58 Z" fill="${hair}"/>
        <path d="M44 26 L72 34" stroke="${bgSoft}" stroke-width="2" stroke-linecap="round" opacity="0.35"/>
      `;
    } else {
      // 整齐学霸齐刘海
      hairSvg = `
        <path d="M26 56 C26 28, 42 18, 60 18 C78 18, 94 28, 94 56 L88 41 L32 41 Z" fill="${hair}"/>
      `;
    }

    // 眼睛
    let eyesSvg = "";
    if (sq === "S" && hc === "H") {
      // 弯弯笑眼 / 亮晶晶大眼
      eyesSvg = `
        <circle cx="46" cy="60" r="4.6" fill="#18202F"/>
        <circle cx="44.5" cy="58.4" r="1.5" fill="#FFFFFF"/>
        <circle cx="74" cy="60" r="4.6" fill="#18202F"/>
        <circle cx="72.5" cy="58.4" r="1.5" fill="#FFFFFF"/>
      `;
    } else if (sq === "S" && hc === "C") {
      // 机灵挑眉眼
      eyesSvg = `
        <circle cx="46" cy="61" r="4.2" fill="#18202F"/>
        <circle cx="44.8" cy="59.6" r="1.3" fill="#FFFFFF"/>
        <circle cx="74" cy="61" r="4.2" fill="#18202F"/>
        <circle cx="72.8" cy="59.6" r="1.3" fill="#FFFFFF"/>
        <path d="M39 52 L52 54" stroke="${hair}" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M68 54 L81 51" stroke="${hair}" stroke-width="2.6" stroke-linecap="round"/>
      `;
    } else if (sq === "Q" && hc === "H") {
      // 温柔半月眼
      eyesSvg = `
        <path d="M40 61 Q46 55 52 61" fill="none" stroke="#18202F" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M68 61 Q74 55 80 61" fill="none" stroke="#18202F" stroke-width="3.2" stroke-linecap="round"/>
      `;
    } else {
      // 冷静圆眼镜 / 酷感眼
      eyesSvg = `
        <circle cx="46" cy="60" r="3.6" fill="#18202F"/>
        <circle cx="74" cy="60" r="3.6" fill="#18202F"/>
        <circle cx="46" cy="60" r="9.5" fill="none" stroke="${accent}" stroke-width="2.4"/>
        <circle cx="74" cy="60" r="9.5" fill="none" stroke="${accent}" stroke-width="2.4"/>
        <line x1="55.5" y1="60" x2="64.5" y2="60" stroke="${accent}" stroke-width="2.4"/>
      `;
    }

    // 嘴巴与腮红
    const blushSvg =
      hc === "H"
        ? `<ellipse cx="36" cy="69" rx="5.5" ry="3.2" fill="#FF8A7A" opacity="0.45"/><ellipse cx="84" cy="69" rx="5.5" ry="3.2" fill="#FF8A7A" opacity="0.45"/>`
        : `<ellipse cx="36" cy="69" rx="4.5" ry="2.4" fill="${accent}" opacity="0.22"/><ellipse cx="84" cy="69" rx="4.5" ry="2.4" fill="${accent}" opacity="0.22"/>`;

    let mouthSvg = "";
    if (hc === "H" && sq === "S") {
      mouthSvg = `<path d="M51 72 Q60 82 69 72 Z" fill="#E85D5D"/>`;
    } else if (hc === "H") {
      mouthSvg = `<path d="M52 73 Q60 80 68 73" fill="none" stroke="#18202F" stroke-width="3" stroke-linecap="round"/>`;
    } else if (fp === "F") {
      mouthSvg = `<path d="M53 75 Q62 77 69 71" fill="none" stroke="#18202F" stroke-width="3" stroke-linecap="round"/>`;
    } else {
      mouthSvg = `<line x1="53" y1="74" x2="67" y2="74" stroke="#18202F" stroke-width="3" stroke-linecap="round"/>`;
    }

    // 衣服与小配饰
    const collarSvg =
      fp === "P"
        ? `
          <path d="M30 112 C32 95, 44 90, 60 90 C76 90, 88 95, 90 112 Z" fill="${accent}"/>
          <polygon points="52,92 60,101 68,92" fill="#FFFFFF"/>
          <circle cx="60" cy="100" r="3" fill="#141B29"/>
        `
        : `
          <path d="M30 112 C32 95, 44 90, 60 90 C76 90, 88 95, 90 112 Z" fill="${accent}"/>
          <path d="M47 93 Q60 101 73 93" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
        `;

    return `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${profile.title}">
        <rect x="4" y="4" width="112" height="112" rx="26" fill="${bgSoft}"/>
        ${bgShape}
        ${collarSvg}
        <!-- 耳朵 -->
        <circle cx="28" cy="63" r="7" fill="#FFE0C8"/>
        <circle cx="92" cy="63" r="7" fill="#FFE0C8"/>
        <!-- 脸蛋 -->
        <rect x="29" y="29" width="62" height="63" rx="30" fill="#FFE7D4"/>
        ${hairSvg}
        ${blushSvg}
        ${eyesSvg}
        ${mouthSvg}
      </svg>
    `;
  }

  // 高清专属动漫头像映射（共 16 张独立原图：8 男 + 8 女，4 大风格家族严格 1:1 男女平衡）
  const AVATAR_BOY_MAP = {
    SWHF: "assets/avatars/SWHF.jpg",
    SWHP: "assets/avatars/SWHF.jpg",
    SWCF: "assets/avatars/SWCF.jpg",
    SWCP: "assets/avatars/SWCP.jpg",
    SLHF: "assets/avatars/SLHF.jpg",
    SLHP: "assets/avatars/SLHP.jpg",
    SLCF: "assets/avatars/SLCF.jpg",
    SLCP: "assets/avatars/SLCP.jpg",
    QWHF: "assets/avatars/SLHF.jpg",
    QWHP: "assets/avatars/SLHF.jpg",
    QWCF: "assets/avatars/SWCF.jpg",
    QWCP: "assets/avatars/QLCP.jpg",
    QLHF: "assets/avatars/SLHF.jpg",
    QLHP: "assets/avatars/SLHP.jpg",
    QLCF: "assets/avatars/SLCF.jpg",
    QLCP: "assets/avatars/QLCP.jpg"
  };

  const AVATAR_GIRL_MAP = {
    SWHF: "assets/avatars/SWHP.jpg",
    SWHP: "assets/avatars/SWHP.jpg",
    SWCF: "assets/avatars/QWCF-girl.jpg",
    SWCP: "assets/avatars/SWCP-girl.jpg",
    SLHF: "assets/avatars/QWHF.jpg",
    SLHP: "assets/avatars/QLCP-girl.jpg",
    SLCF: "assets/avatars/SLCF-girl.jpg",
    SLCP: "assets/avatars/QWCP-girl.jpg",
    QWHF: "assets/avatars/QWHF.jpg",
    QWHP: "assets/avatars/QWHF.jpg",
    QWCF: "assets/avatars/QWCF-girl.jpg",
    QWCP: "assets/avatars/QWCP-girl.jpg",
    QLHF: "assets/avatars/QWHF.jpg",
    QLHP: "assets/avatars/QLCP-girl.jpg",
    QLCF: "assets/avatars/QLCF-girl.jpg",
    QLCP: "assets/avatars/QLCP-girl.jpg"
  };

  // 默认 16 型图鉴展示（严格 8 男 + 8 女，4 大风格男女平衡）
  const AVATAR_IMAGE_MAP = {
    SWHF: "assets/avatars/SWHF.jpg",       // 创意玩乐 · 男
    SWHP: "assets/avatars/SWHP.jpg",       // 创意玩乐 · 女
    SWCF: "assets/avatars/SWCF.jpg",       // 反骨先锋 · 男
    SWCP: "assets/avatars/SWCP.jpg",       // 反骨先锋 · 男
    SLHF: "assets/avatars/SLHF.jpg",       // 温柔治愈 · 男
    SLHP: "assets/avatars/SLHP.jpg",       // 冷静智囊 · 男
    SLCF: "assets/avatars/SLCF-girl.jpg",  // 反骨先锋 · 女
    SLCP: "assets/avatars/SLCP.jpg",       // 冷静智囊 · 男
    QWHF: "assets/avatars/QWHF.jpg",       // 温柔治愈 · 女
    QWHP: "assets/avatars/SWCP-girl.jpg",  // 女
    QWCF: "assets/avatars/QWCF-girl.jpg",  // 反骨先锋 · 女
    QWCP: "assets/avatars/QWCP-girl.jpg",  // 冷静智囊 · 女
    QLHF: "assets/avatars/QWHF.jpg",       // 温柔治愈 · 女
    QLHP: "assets/avatars/QLCP-girl.jpg",  // 女
    QLCF: "assets/avatars/QLCF-girl.jpg",  // 冷静智囊 · 女
    QLCP: "assets/avatars/QLCP.jpg"        // 冷静智囊 · 男
  };

  function getAvatarSrc(code, genderKey) {
    if (genderKey === "girl") return AVATAR_GIRL_MAP[code] || AVATAR_IMAGE_MAP.QWHF;
    if (genderKey === "boy") return AVATAR_BOY_MAP[code] || AVATAR_IMAGE_MAP.SWHF;
    return AVATAR_IMAGE_MAP[code] || AVATAR_IMAGE_MAP.SWHF;
  }

  function renderAvatarHTML(code, genderKey) {
    const profile = PROFILES[code] || PROFILES.SWHF;
    const src = getAvatarSrc(code, genderKey);
    return `<img class="avatar-img" src="${src}" alt="${profile.title}" loading="eager" />`;
  }

  return {
    FAMILIES,
    AXES,
    QUESTIONS,
    PROFILES,
    getAvatarSrc,
    renderAvatarHTML,
    renderAvatarSVG
  };
})();
