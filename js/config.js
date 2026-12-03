/* ==========================================================================
   云南大学软件学院人工智能学院青年志愿者协会 · 冬日护鸥手账配置文件
   方便协会成员随时修改文案、站点数据、食物科普与问答题目
   ========================================================================== */

window.GULL_CONFIG = {
  organization: '云南大学软件学院人工智能学院青年志愿者协会',
  activityName: '大观公园 · 冬日护鸥行动',
  slogan: '以代码连结科技，以善意守护生命',
  locationCoord: '25.02°N · 102.67°E',

  // 第一章：千里赴滇 · 迁徙航迹站点数据
  migrationStops: [
    {
      index: 0,
      progress: 0,
      monthLabel: '10月上旬',
      distKm: 0,
      tempC: -4,
      coord: '53.55°N · 108.16°E',
      badge: 'STOP 01 / 04',
      tag: '繁殖地 · 启程',
      title: '俄罗斯西伯利亚 · 贝加尔湖流域',
      desc: '北国初霜降临、湖面渐冷，完成夏季育雏的红嘴鸥家族集结成群，循着代代相传的空中走廊开启跨国南迁。',
      fact: '💡 护鸥科普：全国鸟类环志与卫星追踪数据显示，昆明越冬红嘴鸥主要来自贝加尔湖、叶尼塞河流域及新疆博斯腾湖等地。'
    },
    {
      index: 1,
      progress: 36,
      monthLabel: '10月下旬',
      distKm: 1400,
      tempC: 4,
      coord: '40.95°N · 108.85°E',
      badge: 'STOP 02 / 04',
      tag: '中转补给 · 湿地驿站',
      title: '内蒙古高原 · 乌梁素海湿地',
      desc: '长途飞越荒漠与戈壁后，鸥群在北方大型淡水湖泊短暂歇脚，捕食小鱼小虾补充体能，等待下一股顺风气流。',
      fact: '💡 飞行数据：红嘴鸥迁徙日均飞行可达 200~400 公里，顺风巡航时速约 40~50 公里！'
    },
    {
      index: 2,
      progress: 68,
      monthLabel: '11月上旬',
      distKm: 1820,
      tempC: 9,
      coord: '38.48°N · 106.23°E',
      badge: 'STOP 03 / 04',
      tag: '沿河走廊 · 南下加速',
      title: '宁夏银川 · 黄河湿地走廊',
      desc: '沿着黄河与川陕河谷一路向西南滑翔，告别寒潮逼近的北方，翻越崇山峻岭直奔温暖湿润的云贵高原。',
      fact: '💡 导航奥秘：科学研究表明，候鸟综合利用地球磁场感应、太阳方位与河流地标进行精准“跨国 GPS 导航”。'
    },
    {
      index: 3,
      progress: 100,
      monthLabel: '12月-次年3月',
      distKm: 3420,
      tempC: 16,
      coord: '25.02°N · 102.67°E',
      badge: 'STOP 04 / 04',
      tag: '温暖归宿 · 越冬家园',
      title: '云南昆明 · 滇池大观公园',
      desc: '自 1985 年首次成群飞入昆明城区以来，红嘴鸥已连续四十余载赴约春城。在大观楼的冬日暖阳下，它们与市民和志愿者共度整个暖冬。',
      fact: '💡 护鸥约定：点击地图空白处可留下「软件学院人工智能学院护鸥印记」；来大观公园记得文明观鸥、科学投喂哦！'
    }
  ],

  // 第二篇：大观公园红嘴鸥行为密码（拍立得翻转卡片）
  behaviorCards: [
    {
      id: 'one-leg',
      code: 'OBS · 01',
      tag: '保暖智慧',
      title: '单脚站立的“金鸡独立”',
      frontHint: '在栏杆上缩起一只红脚丫发呆，可不是受伤了哦！',
      backTitle: '生物级节能保温模式',
      detail: '红嘴鸥腿部没有羽毛覆盖，是热量散失最快的部位。冬季气温偏低时，它们轮流把一只脚蜷进温暖的腹羽里，并依靠腿部血管的<strong class="ink-mark blue">“逆流热交换”</strong>减少散热，能<strong class="ink-mark">省下近一半体能损耗</strong>。',
      rule: '护鸥守则：遇到栏杆上单脚闭目休整的小鸥，请轻步路过，不要拍打护栏惊扰它们休息。',
      accent: '#235678',
      artType: 'one-leg'
    },
    {
      id: 'hover-catch',
      code: 'OBS · 02',
      tag: '空中特技',
      title: '迎风悬停 · 敏捷空中接食',
      frontHint: '能在半空急停、侧翻、一口咬住轻抛的鸥粮。',
      backTitle: '天生的视觉追踪“算法”',
      detail: '红嘴鸥拥有开阔的<strong class="ink-mark blue">立体视野</strong>与极快的视觉反应速度，能够在迎风悬停的瞬间预判食物抛物线，调整尾羽和初级飞羽角度完成<strong class="ink-mark">空中“拦截”</strong>——宛如大自然自带的高速目标追踪算法。',
      rule: '护鸥守则：建议把专用鸥粮轻放于岸边护栏或低高度轻抛，避免向高空乱抛导致争抢碰撞，也勿将大量食物丢入水中污染滇池。',
      accent: '#D94B2B',
      artType: 'hover-catch'
    },
    {
      id: 'ear-dot',
      code: 'OBS · 03',
      tag: '羽色信号',
      title: '耳后那颗标志性“小黑点”',
      frontHint: '几乎每只越冬红嘴鸥脸颊旁都有一颗可爱的灰黑斑点。',
      backTitle: '春季变身黑头的起点',
      detail: '这颗小黑点其实是红嘴鸥冬季<strong class="ink-mark blue">耳羽的暗色斑</strong>。随着春季日照变长、体内激素变化，这片深色羽毛会在 <strong class="ink-mark">2 月底至 3 月</strong> 逐渐扩大并覆盖整个头部，变成繁殖期醒目的“巧克力色头罩”。',
      rule: '护鸥守则：三月在大观公园看见“花脸”或“黑头”红嘴鸥，代表它们即将启程北返西伯利亚，不妨用镜头温柔道别。',
      accent: '#A66524',
      artType: 'ear-dot'
    },
    {
      id: 'flock-call',
      code: 'OBS · 04',
      tag: '群体通信',
      title: '结群盘旋与“嘎—嘎—”长鸣',
      frontHint: '声音沙哑却极具穿透力，其实正在互相发信号。',
      backTitle: '空中编队的声学广播',
      detail: '红嘴鸥是高度社会化的集群候鸟。<strong class="ink-mark teal">低沉短促的鸣叫</strong>常用于同伴间分享觅食点，而<strong class="ink-mark">高亢急促的连续尖鸣</strong>则是警戒信号——附近出现猛禽或惊扰时，整群红嘴鸥会瞬间集体拉升避险。',
      rule: '护鸥守则：观鸥时请保持 1.5~2 米友好距离，切勿挥舞长杆、无人机低空贴近或故意大喊吓唬鸥群。',
      accent: '#2D6A5F',
      artType: 'flock-call'
    },
    {
      id: 'no-grab',
      code: 'OBS · 05',
      tag: '红线警示',
      title: '为什么绝对不能抓鸥合影？',
      frontHint: '它们愿意飞近你，是因为四十余载的信任，而非驯化。',
      backTitle: '中空骨骼与致命应激反应',
      detail: '为适应长途飞行，红嘴鸥的骨骼<strong class="ink-mark">轻薄中空</strong>，强行抓握极易造成骨折；同时野生鸟类对束缚极度敏感，剧烈惊吓会引发<strong class="ink-mark">急性应激反应</strong>。昆明已实施<strong class="ink-mark blue">《昆明市文明观赏红嘴鸥规定》</strong>，明令禁止非法抓捕、伤害红嘴鸥。',
      rule: '护鸥守则：云南大学软件学院人工智能学院青协倡议「只留光影，不触羽翼」。现场如遇抓鸥行为，请文明劝阻并第一时间联系公园管理员或志愿者。',
      accent: '#B5381D',
      artType: 'no-grab'
    }
  ],

  // 第三篇：大观公园餐桌测试 · 8 种常见投喂物科普库
  feedItems: [
    {
      id: 'gull-pellet',
      name: '专用鸥粮',
      sub: '营养均衡',
      good: true,
      delta: 15,
      speech: '咕嘎！最爱科学配比的专用鸥粮，能量满满！',
      reason: '专用鸥粮是在<strong class="ink-mark blue">云南大学王紫江教授等专家</strong>参与下按地方标准研制的补充饲料，均衡配比面粉、豆粕、鱼粉与微量元素。<strong class="ink-mark teal">温馨提示</strong>：请将鸥粮轻放在护栏或岸边，避免成把抛入滇池水体哦！',
      iconType: 'pellet'
    },
    {
      id: 'plain-bun',
      name: '无盐碎馒头',
      sub: '少量应急',
      good: true,
      delta: 10,
      speech: '软乎乎的无盐碎馒头，少量吃一点点也很开心~',
      reason: '<strong class="ink-mark teal">新鲜、无油无盐且撕成小块</strong>的白馒头可少量应急投喂；但馒头蛋白质偏低，长期越冬仍首选营养更均衡的<strong class="ink-mark">专用鸥粮</strong>来储备北返体能。',
      iconType: 'bun'
    },
    {
      id: 'dried-fish',
      name: '无盐小鱼干',
      sub: '适量蛋白',
      good: true,
      delta: 12,
      speech: '哇！贴近野外食谱的新鲜无盐小鱼干，太棒啦！',
      reason: '红嘴鸥在野外本就以<strong class="ink-mark blue">小鱼、小虾和水生昆虫</strong>为食。<strong class="ink-mark teal">无盐无调味</strong>的小鱼干可补充优质蛋白，但请控制分量、切勿喂食腌制咸鱼。',
      iconType: 'fish'
    },
    {
      id: 'sausage',
      name: '火腿肠',
      sub: '高盐高添加',
      good: false,
      delta: -14,
      speech: '呜…火腿肠太咸了，我的小肾脏受不了呀！',
      reason: '火腿肠含大量<strong class="ink-mark">食盐、亚硝酸盐与香精</strong>，野生鸟类排盐代谢能力有限，长期食用会严重加重肾脏负担，影响健康越冬。',
      iconType: 'sausage'
    },
    {
      id: 'chips',
      name: '油炸薯片',
      sub: '重油重盐',
      good: false,
      delta: -15,
      speech: '摇头拒绝！油炸零食会让我消化不良飞不动的…',
      reason: '油炸薯片与膨化零食<strong class="ink-mark">高油高盐、缺乏必需营养</strong>，容易诱发红嘴鸥消化不良与代谢负担，影响春季 3,000 余公里北迁体能。',
      iconType: 'chips'
    },
    {
      id: 'moldy-bread',
      name: '发霉面包',
      sub: '霉菌毒素',
      good: false,
      delta: -18,
      speech: '快拿走！变质霉菌会让我生大病甚至中毒的！',
      reason: '过期发霉的面包可能含有<strong class="ink-mark">黄曲霉等致命真菌毒素</strong>，会直接损伤候鸟的肝脏与呼吸系统，切勿把变质食品带到公园投喂。',
      iconType: 'moldy'
    },
    {
      id: 'chocolate-spicy',
      name: '巧克力/辣条',
      sub: '刺激有毒',
      good: false,
      delta: -18,
      speech: '绝对不行！可可碱和辛辣调料对小鸟有毒呀！',
      reason: '巧克力中的<strong class="ink-mark">可可碱</strong>以及辣条里的<strong class="ink-mark">辣椒素、重油香精</strong>对鸟类具明显刺激性与毒性，哪怕少量误食也可能引发急性肠胃损伤。',
      iconType: 'spicy'
    },
    {
      id: 'plastic-bag',
      name: '塑料包装袋',
      sub: '误吞隐患',
      good: false,
      delta: -20,
      speech: '救命！塑料袋会缠住脚爪、误吞还会堵住胃袋！',
      reason: '喂鸥时请务必收好<strong class="ink-mark">塑料袋、橡皮筋与竹签</strong>。红嘴鸥抢食时极易误吞塑料碎片或被细绳缠绕双腿，在大观公园请<strong class="ink-mark teal">带走随身垃圾</strong>！',
      iconType: 'plastic'
    }
  ],

  // 第四篇：护鸥认证 · 5 道趣味科普问答
  quizQuestions: [
    {
      q: '每年深秋飞来昆明大观公园越冬的红嘴鸥，主要从哪里长途迁徙而来？',
      options: [
        'A. 俄罗斯西伯利亚（贝加尔湖等）及新疆博斯腾湖',
        'B. 澳大利亚东海岸热带湿地',
        'C. 云南省内本地留鸟，不进行长途迁徙'
      ],
      answer: 0,
      explain: '环志与卫星追踪证实，来昆越冬红嘴鸥主要来自<strong class="ink-mark blue">西伯利亚贝加尔湖、叶尼塞河流域及新疆等地</strong>，跨越 <strong class="ink-mark">3,000 余公里</strong>如约赴滇！'
    },
    {
      q: '为什么每年三月在大观公园，常看到红嘴鸥雪白的脑袋悄悄变成“巧克力黑头”？',
      options: [
        'A. 沾上了湖边的泥巴没洗干净',
        'B. 换上了春季“繁殖羽（夏羽）”，准备北返求偶育雏',
        'C. 换了另一个新品种的海鸥'
      ],
      answer: 1,
      explain: '红嘴鸥英文名就是 <strong class="ink-mark blue">Black-headed Gull（黑头鸥）</strong>。春季换上<strong class="ink-mark amber">深巧克力色繁殖头罩</strong>，正是它们即将启程返回北方繁衍后代的温柔信号。'
    },
    {
      q: '红嘴鸥没有现代 GPS 芯片，却能连续多年精准飞回昆明，它依赖的“大自然原生算法”包含？',
      options: [
        'A. 仅靠随机碰运气乱飞',
        'B. 候鸟视网膜隐花色素蛋白感知地球磁场 + 太阳方位与山河地标',
        'C. 跟着高速公路指示牌飞行'
      ],
      answer: 1,
      explain: '科学研究发现，许多长途迁徙候鸟视网膜中的<strong class="ink-mark">隐花色素蛋白（Cry4）</strong>能感应地球微弱磁场倾角，红嘴鸥再结合<strong class="ink-mark blue">太阳方位与黄河、山川河谷</strong>等地标，完成跨国“生物导航”。'
    },
    {
      q: '在大观公园给红嘴鸥投喂时，下面哪一种做法最科学、最环保？',
      options: [
        'A. 把火腿肠、油炸薯片掰碎成把抛进滇池水里',
        'B. 把家里过期略微发霉的面包带来喂给它们',
        'C. 选择专用鸥粮，适量轻放在岸边或护栏，并带走塑料袋'
      ],
      answer: 2,
      explain: '<strong class="ink-mark">高盐高油零食与发霉食物</strong>会严重伤鸥，直接大量抛食入水还会<strong class="ink-mark blue">污染滇池水质</strong>；<strong class="ink-mark teal">专用鸥粮岸边适量投喂、带走垃圾</strong>才是满分护鸥范儿！'
    },
    {
      q: '看到有人为了拍近照伸手强行抓住红嘴鸥的翅膀或腿部，为什么必须立刻制止？',
      options: [
        'A. 红嘴鸥中空骨骼极易骨折，且强烈应激可能致命，同时属违法行为',
        'B. 会把游客衣服弄脏，没别的影响',
        'C. 只要轻轻抓一下拍照就没关系'
      ],
      answer: 0,
      explain: '鸟类<strong class="ink-mark">骨骼中空脆弱</strong>，强行束缚极易折翼并引发急性应激休克；<strong class="ink-mark blue">《昆明市文明观赏红嘴鸥规定》</strong>亦明令禁止抓捕伤害红嘴鸥。请牢记<strong class="ink-mark teal">「只留光影，不触羽翼」</strong>！'
    }
  ],

  certRanks: [
    { minScore: 5, title: '五星大观护鸥守护者', badge: '★★★★★' },
    { minScore: 4, title: '金牌春城护鸥使者', badge: '★★★★☆' },
    { minScore: 0, title: '暖冬大观护鸥伙伴', badge: '★★★☆☆' }
  ]
};
