window.ICAR_CATALOG = {
  "categories": [
    {
      "id": "smart",
      "name": "智慧场景",
      "subtitle": "主动感知，贴心服务"
    },
    {
      "id": "fun",
      "name": "iCAR趣玩",
      "subtitle": "和 iCAR 一起，发现更多乐趣"
    },
    {
      "id": "car",
      "name": "智能车控",
      "subtitle": "自然对话，轻松控车"
    },
    {
      "id": "travel",
      "name": "智慧出行",
      "subtitle": "更聪明的出行体验"
    },
    {
      "id": "life",
      "name": "智慧生活",
      "subtitle": "出行路上的生活助手"
    },
    {
      "id": "entertainment",
      "name": "智慧娱乐",
      "subtitle": "想听想看，随心畅享"
    }
  ],
  "scenes": [
    {
      "category": "smart",
      "sceneId": "find-car",
      "name": "寻车与停车缴费",
      "description": "找到爱车，扫码缴清停车费",
      "domain": "出行助手",
      "legacySkill": "目的地发现与精准到达",
      "icon": "route",
      "video": "assets/videos/find-car-parking.mp4",
      "poster": "assets/covers/v25-find-car.webp",
      "liveVideo": "assets/videos/find-car-parking-live.mp4",
      "livePoster": "assets/covers/find-car-parking-live.jpg",
      "intents": [],
      "cover": "assets/covers/v25-find-car.webp",
      "chapters": [
        {
          "name": "寻车",
          "start": 0,
          "text": "查看离车时记录的位置，找到爱车。"
        },
        {
          "name": "停车缴费",
          "start": 30.08,
          "text": "识别停车码，核对停车费后确认支付。"
        }
      ],
      "liveChapters": [
        {
          "name": "手机寻车",
          "start": 165,
          "text": "扫码在手机上查看停车位置和车位周围的画面。"
        },
        {
          "name": "出口扫码",
          "start": 300,
          "text": "查看车机识别并放大停车场出口二维码的过程。"
        }
      ]
    },
    {
      "category": "smart",
      "sceneId": "sentry-plus",
      "name": "哨兵PLUS",
      "description": "车辆停放时，记录异常与关键片段",
      "domain": "全局语音",
      "legacySkill": "Claw 全能助手",
      "icon": "shield",
      "video": "assets/videos/哨兵PLUS.mp4",
      "poster": "assets/covers/v25-sentry.webp",
      "liveVideo": "assets/videos/sentry-plus-live.mp4",
      "livePoster": "assets/covers/sentry-plus-live.jpg",
      "intents": [],
      "cover": "assets/covers/v25-sentry.webp"
    },
    {
      "category": "smart",
      "sceneId": "ma-car",
      "name": "一句话，搞定复杂车控",
      "description": "一次表达，安排舒适座舱",
      "domain": "车辆控制",
      "legacySkill": "多任务控车",
      "icon": "car",
      "video": "assets/videos/ma-car.mp4",
      "poster": "assets/covers/ma-car-poster.jpg",
      "intents": [
        "主驾空调调到24度",
        "副驾打开座椅通风",
        "四个车窗全部关上",
        "导航去光华路中央电视台",
        "选一条不堵车的路线",
        "驾驶模式切到舒适模式",
        "播放一首周杰伦的青花瓷",
        "音量调到40%"
      ],
      "query": "主驾空调调到24度，副驾打开座椅通风，四个车窗全部关上，导航去光华路中央电视台，选一条不堵车的路线，驾驶模式切到舒适模式，播放一首周杰伦的青花瓷，音量调到40%",
      "cover": "assets/covers/ma-car.webp"
    },
    {
      "category": "smart",
      "sceneId": "distributed-agents",
      "name": "分布式智能体",
      "description": "导航、车控、音乐，一句话协同",
      "detailDescription": "多轮对话中，随时调整途经点",
      "domain": "全局语音",
      "legacySkill": "Claw 全能助手",
      "icon": "sparkles",
      "video": "assets/videos/distributed-agents.mp4",
      "poster": "assets/covers/distributed-agents-poster.jpg",
      "intents": [],
      "cover": "assets/covers/distributed-agents.webp",
      "query": "首轮：我要去从五道口去颐和园，顺路去紫光园买个酸奶\n二轮：不去紫光园了， 买杯咖啡吧",
      "agents": [
        [
          "规划路线",
          "从五道口去颐和园，途经紫光园买酸奶"
        ],
        [
          "调整行程",
          "取消紫光园这个途经点，目的地仍是颐和园"
        ],
        [
          "沿途搜索",
          "查找顺路的咖啡店，更新导航路线"
        ]
      ]
    },
    {
      "category": "smart",
      "sceneId": "app-master",
      "name": "智能应用大师",
      "description": "说出需求，定制专属桌面卡片",
      "detailDescription": "用自然语言生成桌面卡片，定制语音交互界面（VUI）的样式。",
      "domain": "全局语音",
      "legacySkill": "Claw 全能助手",
      "icon": "sparkles",
      "video": "assets/videos/app-master.mp4",
      "poster": "assets/covers/app-master-poster.jpg",
      "intents": [],
      "cover": "assets/covers/app-master.webp",
      "query": "把天气卡片上的气温放大，下面显示降雨概率。\n帮我做张露营卡片，放上营地天气和能勾选的装备清单。\n语音助手回复时，用大字显示关键信息。",
      "chapters": [
        {
          "name": "查看卡片效果",
          "start": 151,
          "text": "跳到车机桌面，查看天气、出发安排和行前清单。"
        }
      ]
    },
    {
      "category": "smart",
      "sceneId": "scene-master",
      "name": "智能场景大师",
      "description": "说出习惯，让日常自动发生",
      "domain": "全局语音",
      "legacySkill": "Claw 全能助手",
      "icon": "sparkles",
      "video": "",
      "intents": [],
      "cover": "assets/covers/scene-master.webp",
      "example": {
        "duration": 17.561,
        "lines": [
          [
            0,
            "创建场景 · 回家",
            "以后晚上到家，能不能提醒我拿上电脑？"
          ],
          [
            3.292,
            "到家提醒 · 等你确认",
            "可以呀。晚上到家停好车，我就提醒你拿电脑。每天都提醒吗？"
          ],
          [
            8.455,
            "调整触发时间",
            "周一到周五就好，周末我可不想加班。"
          ],
          [
            11.674,
            "工作日晚间 · 到家后",
            "懂了，周末让电脑也歇歇。工作日晚上到家，我再提醒你。"
          ]
        ]
      }
    },
    {
      "category": "smart",
      "sceneId": "child-left",
      "name": "儿童遗留守护",
      "description": "离车后关爱每一位小乘客",
      "domain": "全局语音",
      "legacySkill": "Claw 全能助手",
      "icon": "shield",
      "video": "",
      "intents": [],
      "automation": {
        "trigger": "离车锁车后检测到车内儿童",
        "actions": [
          "提醒车主返回查看",
          "持续提示车内遗留风险"
        ],
        "requires": [
          "cabinPeople"
        ],
        "triggerType": "车辆状态",
        "legacyId": null
      },
      "cover": "assets/covers/child.webp",
      "example": {
        "duration": 17.051,
        "lines": [
          [
            0,
            "离车守护 · 后排检查",
            "我刚锁车，手机怎么一直在响？"
          ],
          [
            3.461,
            "后排有动静 · 立即查看",
            "后排好像还有孩子，请马上回车里确认。你到车边了吗？"
          ],
          [
            9.119,
            "车主已返回",
            "我回来了，孩子已经抱下车了。"
          ],
          [
            11.868,
            "本次提醒已结束",
            "好，收到。下次锁车前，记得再看一眼后排。"
          ]
        ]
      }
    },
    {
      "category": "smart",
      "sceneId": "visibility",
      "name": "视野恢复",
      "description": "雨雾来临时，恢复清晰视野",
      "domain": "车辆控制",
      "legacySkill": "感受类控车",
      "icon": "wind",
      "video": "",
      "intents": [],
      "automation": {
        "trigger": "检测到雨雾或玻璃起雾影响视野",
        "actions": [
          "开启除雾",
          "按需开启雨刷与后视镜加热"
        ],
        "requires": [
          "outside"
        ],
        "triggerType": "环境感知",
        "legacyId": "preset_visibility"
      },
      "cover": "assets/covers/visibility.webp",
      "example": {
        "duration": 15.525,
        "lines": [
          [
            0,
            "前挡起雾",
            "前面雾蒙蒙的，帮我把玻璃上的雾吹掉。"
          ],
          [
            3.548,
            "前挡除雾 · 已开启",
            "前挡除雾打开了。侧面看得清吗？"
          ],
          [
            7.123,
            "两侧后视镜",
            "左边后视镜上也都是水珠。"
          ],
          [
            9.711,
            "后视镜加热 · 已开启",
            "好，后视镜加热也打开了。等视线清楚了再出发。"
          ]
        ]
      }
    },
    {
      "category": "smart",
      "sceneId": "fatigue",
      "name": "疲劳驾驶关怀",
      "description": "识别疲劳，适时提醒休息",
      "domain": "全局语音",
      "legacySkill": "Claw 全能助手",
      "icon": "shield",
      "video": "",
      "intents": [],
      "automation": {
        "trigger": "DMS检测到驾驶疲劳",
        "actions": [
          "提醒休息",
          "推荐安全停车位置",
          "确认后导航"
        ],
        "requires": [
          "cabinPeople",
          "map"
        ],
        "triggerType": "环境感知",
        "legacyId": "table_driver_guard"
      },
      "cover": "assets/covers/fatigue.webp",
      "example": {
        "duration": 14.876,
        "lines": [
          [
            0,
            "途中休息",
            "有点儿困了，前面哪儿能歇会儿？"
          ],
          [
            3.459,
            "最近的服务区 · 前方两公里",
            "前面两公里有个服务区。要把入口加到导航里吗？"
          ],
          [
            7.417,
            "保留原目的地",
            "行，休息完还得接着去机场。"
          ],
          [
            10.409,
            "先休息 · 再去机场",
            "路线更新了，先去服务区休息，终点还是机场。"
          ]
        ]
      }
    },
    {
      "category": "smart",
      "sceneId": "child-risk",
      "name": "儿童危险行为提醒",
      "description": "关注儿童乘车行为，及时提醒",
      "domain": "全局语音",
      "legacySkill": "Claw 全能助手",
      "icon": "user",
      "video": "",
      "intents": [],
      "automation": {
        "trigger": "检测到儿童危险乘车行为",
        "actions": [
          "提醒驾驶员关注儿童",
          "语音提示安全乘车"
        ],
        "requires": [
          "cabinPeople"
        ],
        "triggerType": "环境感知",
        "legacyId": null
      },
      "cover": "assets/covers/child-risk.webp",
      "example": {
        "duration": 9.909,
        "lines": [
          [
            0,
            "儿童乘车提醒",
            "刚才后排怎么响了一声？"
          ],
          [
            2.731,
            "右后座 · 请留意",
            "右后座的小朋友好像把胳膊伸出窗外了。请提醒他把手收回来。"
          ]
        ]
      }
    },
    {
      "category": "smart",
      "sceneId": "pet-left",
      "name": "宠物遗留守护",
      "description": "离车后，继续关心毛孩子",
      "domain": "全局语音",
      "legacySkill": "Claw 全能助手",
      "icon": "shield",
      "video": "",
      "intents": [],
      "automation": {
        "trigger": "离车锁车后检测到车内宠物",
        "actions": [
          "提醒车主查看宠物",
          "提示座舱环境状态"
        ],
        "requires": [
          "cabinPeople",
          "cabinEnv"
        ],
        "triggerType": "车辆状态",
        "legacyId": null
      },
      "cover": "assets/covers/pet.webp",
      "example": {
        "duration": 9.24,
        "lines": [
          [
            0,
            "离车前 · 检查后排",
            "我家小狗是不是还在车上？"
          ],
          [
            2.421,
            "后排发现宠物",
            "后排有只小狗，正趴在垫子上呢。快回去接它吧，别让它独自留在车里。"
          ]
        ]
      }
    },
    {
      "category": "smart",
      "sceneId": "item-left",
      "name": "遗留物品提醒",
      "description": "随身物品，离车前再提醒一次",
      "domain": "全局语音",
      "legacySkill": "Claw 全能助手",
      "icon": "search",
      "video": "",
      "intents": [],
      "automation": {
        "trigger": "乘员下车时检测到遗落物品",
        "actions": [
          "检查车内物品",
          "主动提醒携带"
        ],
        "requires": [
          "cabinPeople"
        ],
        "triggerType": "车辆状态",
        "legacyId": "table_leave_guard"
      },
      "cover": "assets/covers/item-left.webp",
      "example": {
        "duration": 14.455,
        "lines": [
          [
            0,
            "下车前 · 物品检查",
            "我准备下车了，帮我看看落了什么没？"
          ],
          [
            2.904,
            "后排座椅 · 一个手提包",
            "后排座椅上有个棕色的包。是你刚才上车时拎的那个吗？"
          ],
          [
            7.748,
            "确认物品",
            "对！差点儿把电脑包忘了。"
          ],
          [
            10.058,
            "离车提醒 · 电脑包",
            "那我等你拿上包，再结束这次提醒。"
          ]
        ]
      }
    },
    {
      "category": "smart",
      "sceneId": "commute",
      "name": "通勤模式",
      "description": "熟悉的时间，熟悉的舒适出发",
      "domain": "出行助手",
      "legacySkill": "常用地直达",
      "icon": "route",
      "video": "",
      "intents": [],
      "automation": {
        "trigger": "工作日早上上车时",
        "actions": [
          "导航去公司",
          "空调调到24度",
          "准备通勤音乐"
        ],
        "requires": [
          "map",
          "media"
        ],
        "triggerType": "时间",
        "legacyId": null
      },
      "cover": "assets/covers/v25-commute.webp",
      "example": {
        "duration": 18.217,
        "lines": [
          [
            0,
            "上班路上",
            "早，按平时上班那套来吧。"
          ],
          [
            2.822,
            "去公司 · 二十四度",
            "早啊，去公司的路线选好了，空调还是二十四度。今天也听昨天那个歌单吗？"
          ],
          [
            11.009,
            "更换通勤内容",
            "今天想听点儿新闻。"
          ],
          [
            12.718,
            "通勤模式 · 早间新闻",
            "行，换成早间新闻。今天路上大概三十五分钟。"
          ]
        ]
      }
    },
    {
      "category": "smart",
      "sceneId": "welcome",
      "name": "记忆迎宾与恢复",
      "description": "上车时，恢复熟悉的座舱偏好",
      "domain": "全局语音",
      "legacySkill": "Claw 全能助手",
      "icon": "memory",
      "video": "",
      "intents": [],
      "automation": {
        "trigger": "上车且身份匹配成功",
        "actions": [
          "读取个人Memory",
          "恢复座椅与空调偏好",
          "生成迎宾问候"
        ],
        "requires": [
          "memory",
          "identity",
          "cabinPeople"
        ],
        "triggerType": "车辆状态",
        "legacyId": "preset_memory_welcome"
      },
      "cover": "assets/covers/v25-welcome.webp",
      "example": {
        "duration": 17.132,
        "lines": [
          [
            0,
            "恢复驾驶偏好",
            "昨天朋友开了我的车，能把座椅调回来吗？"
          ],
          [
            3.947,
            "已识别驾驶人 · 等待确认",
            "找到你上次保存的位置了。车已经停稳，现在恢复吗？"
          ],
          [
            9.525,
            "同时恢复空调",
            "好，空调也按我的习惯来。"
          ],
          [
            12.193,
            "座椅已复位 · 二十三度",
            "座椅调好了，空调也恢复到你喜欢的二十三度。"
          ]
        ]
      }
    },
    {
      "category": "smart",
      "sceneId": "content",
      "name": "主动内容推荐",
      "description": "为每段旅程准备合适的内容",
      "domain": "媒资娱乐",
      "legacySkill": "新闻播报",
      "icon": "media",
      "video": "",
      "intents": [],
      "automation": {
        "trigger": "已配置的通勤时间与上车场景",
        "actions": [
          "推荐适合旅程的内容",
          "确认后播放"
        ],
        "requires": [
          "memory",
          "media"
        ],
        "triggerType": "时间",
        "legacyId": "table_media_supply"
      },
      "cover": "assets/covers/content.webp",
      "example": {
        "duration": 13.257,
        "lines": [
          [
            0,
            "通勤路上 · 内容推荐",
            "离公司还有一刻钟，找点儿能听完的吧。"
          ],
          [
            4.175,
            "城市故事 · 十二分钟",
            "有一期十二分钟的城市故事，讲老胡同里的早点铺。到公司前刚好能听完，要听吗？"
          ]
        ]
      }
    },
    {
      "category": "smart",
      "sceneId": "scenic",
      "name": "沿途风景讲解",
      "description": "路过山海，也听见沿途故事",
      "domain": "出行助手",
      "legacySkill": "目的地发现与精准到达",
      "icon": "route",
      "video": "",
      "intents": [],
      "automation": {
        "trigger": "导航路线即将经过景区或地标",
        "actions": [
          "识别沿途地标",
          "生成简短介绍",
          "合适时机语音播报"
        ],
        "requires": [
          "map"
        ],
        "triggerType": "地点",
        "legacyId": "preset_scenic"
      },
      "cover": "assets/covers/v25-scenic.webp",
      "example": {
        "duration": 13.602,
        "lines": [
          [
            0,
            "沿途讲解 · 日落",
            "海边落日真好看，怎么快落山的时候这么红啊？"
          ],
          [
            4.498,
            "夕阳为什么是红色",
            "傍晚，阳光要穿过更厚的大气。蓝光大多在路上散开了，留下的红光就更显眼了。"
          ]
        ]
      }
    },
    {
      "category": "fun",
      "sceneId": "fortune",
      "name": "运势与占卜",
      "description": "用轻松的趣味测试打开旅程",
      "domain": "iCAR趣玩",
      "legacySkill": "测测",
      "icon": "zodiac",
      "video": "",
      "intents": [],
      "cover": "assets/covers/fortune.webp",
      "example": {
        "duration": 19.572,
        "lines": [
          [
            0,
            "天秤座 · 今日运势",
            "我是天秤座，查一下运势。"
          ],
          [
            2.417,
            "今日关键词 · 主动",
            "今天适合主动一点。有没有一个人，你一直想约，又没好意思开口？"
          ],
          [
            9.31,
            "想约他看日落",
            "有啊！我想约他去看日落，怎么说自然点？"
          ],
          [
            13.973,
            "试试这样开口",
            "就说，今天的晚霞应该挺好看。要不要一起去看看？"
          ]
        ]
      }
    },
    {
      "category": "fun",
      "sceneId": "chat",
      "name": "情绪陪聊",
      "description": "倾听此刻心情，陪你聊一会儿",
      "domain": "全局语音",
      "legacySkill": "Claw 全能助手",
      "icon": "user",
      "video": "",
      "intents": [],
      "cover": "assets/covers/conversation.webp",
      "example": {
        "duration": 20.233,
        "lines": [
          [
            0,
            "情绪陪聊",
            "今天提的方案又被打回来了，有点儿泄气。"
          ],
          [
            4.259,
            "先听你说",
            "准备了那么久，听到这话挺不好受的吧。你现在想一起理理思路，还是想先吐吐槽？"
          ],
          [
            11.913,
            "只想说说",
            "先听我吐槽吧，我现在可不想再开会了。"
          ],
          [
            15.222,
            "我在听",
            "行，咱们不开会。今天哪句话让你最憋屈？"
          ]
        ]
      }
    },
    {
      "category": "fun",
      "sceneId": "encyclopedia",
      "name": "百科问答",
      "description": "一路好奇，一起找答案",
      "domain": "全局语音",
      "legacySkill": "Claw 全能助手",
      "icon": "book",
      "video": "",
      "intents": [],
      "cover": "assets/covers/encyclopedia.webp",
      "example": {
        "duration": 13.901,
        "lines": [
          [
            0,
            "一路好奇 · 月亮",
            "你看，月亮怎么一直跟着咱们的车跑啊？"
          ],
          [
            3.458,
            "远近与视差",
            "看窗边的树，一下就过去了，对吧？月亮离咱们太远了，车开出好远，看它的角度也几乎没变。"
          ]
        ]
      }
    },
    {
      "category": "fun",
      "sceneId": "english",
      "name": "英语对话",
      "description": "把路上的时间变成口语练习",
      "domain": "全局语音",
      "legacySkill": "Claw 全能助手",
      "icon": "mic",
      "video": "",
      "intents": [],
      "cover": "assets/covers/english.webp",
      "example": {
        "duration": 11.89,
        "lines": [
          [
            0,
            "英语练习 · 点咖啡",
            "我想点一杯少冰的拿铁，用英语怎么说？"
          ],
          [
            3.862,
            "咖啡店里这样说",
            "Can I get an iced latte with less ice, please?"
          ],
          [
            6.994,
            "再加一个条件",
            "那换成燕麦奶呢？"
          ],
          [
            9.017,
            "换成燕麦奶",
            "Could you make that with oat milk, please?"
          ]
        ]
      }
    },
    {
      "category": "fun",
      "sceneId": "games",
      "name": "语音互动游戏",
      "description": "开口就能参与的车内小游戏",
      "domain": "iCAR趣玩",
      "legacySkill": "海龟汤",
      "icon": "sparkles",
      "video": "",
      "intents": [],
      "cover": "assets/covers/games.webp",
      "example": {
        "duration": 18.011,
        "lines": [
          [
            0,
            "车内小游戏 · 猜谜",
            "来个小朋友也能猜出来的谜语吧。"
          ],
          [
            2.979,
            "猜猜我是谁",
            "好呀，听好啦。每天背着小房子，下雨天才爱出门，走起路来慢吞吞。它是谁？"
          ],
          [
            11.476,
            "你的答案 · 蜗牛",
            "是小蜗牛吧？"
          ],
          [
            13.024,
            "答对了 · 加一分",
            "答对啦！那咱们换一下，你来出题，我来猜。"
          ]
        ]
      }
    },
    {
      "category": "fun",
      "sceneId": "sound",
      "name": "音效与声场调节",
      "description": "找到适合每位乘客的听感",
      "domain": "车辆控制",
      "legacySkill": "多任务控车",
      "icon": "sliders",
      "video": "",
      "intents": [],
      "cover": "assets/covers/audio.webp",
      "example": {
        "duration": 9.289,
        "lines": [
          [
            0,
            "声场调节",
            "后排睡着了，能不能让我一个人听清楚点？"
          ],
          [
            4.189,
            "声场移到主驾",
            "后排音量调低了，声音也移到主驾了。现在听着怎么样？"
          ]
        ]
      }
    },
    {
      "category": "fun",
      "sceneId": "persona",
      "name": "自定义人设",
      "description": "选择更合拍的声音与表达",
      "domain": "全局语音",
      "legacySkill": "Claw 全能助手",
      "icon": "user",
      "video": "",
      "intents": [],
      "cover": "assets/covers/persona.webp",
      "example": {
        "duration": 21.054,
        "lines": [
          [
            0,
            "选择表达风格",
            "以后跟我说话，能不能像个熟悉的朋友，别那么正式？"
          ],
          [
            4.343,
            "朋友模式 · 放松一点",
            "当然啦。比如到家了，我就说，今天辛苦啦，别忘了拿包。这样行吗？"
          ],
          [
            12.517,
            "缩短回复",
            "挺好，导航的时候再简短点儿。"
          ],
          [
            15.346,
            "聊天随和 · 导航简洁",
            "记住了。平时咱们随便聊，指路的时候只说重点。"
          ]
        ]
      }
    },
    {
      "category": "fun",
      "sceneId": "visual-chat",
      "name": "沿途识物与看图聊天",
      "description": "看见新鲜事，随口聊一聊",
      "domain": "iCAR趣玩",
      "legacySkill": "沿途识物",
      "icon": "search",
      "video": "",
      "intents": [],
      "cover": "assets/covers/visual-chat.webp",
      "example": {
        "duration": 13.135,
        "lines": [
          [
            0,
            "窗外识物",
            "河对岸那个亮着灯的圆顶，看着像座宫殿，是什么呀？"
          ],
          [
            4.989,
            "画面识别 · 穹顶建筑",
            "看轮廓像座教堂。你看圆顶上面，还有一座细细的尖塔。要结合咱们的位置再确认一下吗？"
          ]
        ]
      }
    },
    {
      "category": "car",
      "sceneId": "nap",
      "name": "惬意午休",
      "description": "为一段小憩准备舒适环境",
      "domain": "iCAR趣玩",
      "legacySkill": "惬意午休",
      "icon": "car",
      "video": "",
      "intents": [],
      "automation": {
        "trigger": "驻车且用户启动午休",
        "actions": [
          "调整座椅与空调",
          "降低音乐音量",
          "设置休息提醒"
        ],
        "requires": [],
        "triggerType": "车辆状态",
        "legacyId": null
      },
      "cover": "assets/covers/nap.webp",
      "example": {
        "duration": 8.814,
        "lines": [
          [
            0,
            "驻车午休",
            "我在这儿眯一会儿，一点半叫我。"
          ],
          [
            2.652,
            "午休模式 · 十三点三十分",
            "车停好了，座椅帮你放低一点，音乐也调轻了。一点半我叫你。"
          ]
        ]
      }
    },
    {
      "category": "car",
      "sceneId": "manual",
      "name": "智能车书",
      "description": "随时解答用车知识",
      "domain": "车辆知识问答",
      "legacySkill": "车辆知识问答",
      "icon": "book",
      "video": "assets/videos/manual.mp4",
      "poster": "assets/covers/manual-poster.jpg",
      "query": "中控屏有哪些功能",
      "answer": "你可以在状态栏查看车辆消息，通过 3D 车模快捷控车，在工具栏调节空调、座椅和多媒体。你还可以自定义车模外观和背景，点按卡片直接打开常用应用。",
      "followUp": "如何自定义中控屏界面？",
      "intents": [],
      "cover": "assets/covers/manual.webp"
    },
    {
      "category": "car",
      "sceneId": "repair",
      "name": "故障维修",
      "description": "理解异常，找到下一步处理方式",
      "domain": "车辆知识问答",
      "legacySkill": "故障灯问询",
      "icon": "diagnostic",
      "video": "",
      "intents": [],
      "cover": "assets/covers/v25-repair.webp",
      "example": {
        "duration": 12.415,
        "lines": [
          [
            0,
            "异常排查 · 远程服务",
            "最近车机老是连不上网，能帮我约个检查吗？"
          ],
          [
            4.107,
            "服务中心 · 预约前确认",
            "可以。附近的服务中心明天上午十点还有空位。我把网络间歇断开写进了备注，要预约吗？"
          ]
        ]
      }
    },
    {
      "category": "car",
      "sceneId": "outside-park",
      "name": "车外语音泊车",
      "description": "车外说出需求，了解泊车流程",
      "domain": "全局语音",
      "legacySkill": "Claw 全能助手",
      "icon": "parking",
      "video": "",
      "intents": [],
      "cover": "assets/covers/v25-outside-park.webp",
      "example": {
        "duration": 13.461,
        "lines": [
          [
            0,
            "车外语音泊车",
            "旁边空位有点儿窄，能从车外指挥你停进去吗？"
          ],
          [
            4.851,
            "右侧车位 · 待确认",
            "可以，右侧车位已经标出来了。请在车外确认周围安全，再按提示启动泊车。"
          ]
        ]
      }
    },
    {
      "category": "car",
      "sceneId": "outside-control",
      "name": "车外基础车控",
      "description": "车外开口，操作基础车辆功能",
      "domain": "车辆控制",
      "legacySkill": "多任务控车",
      "icon": "car",
      "video": "",
      "intents": [],
      "cover": "assets/covers/v25-outside-control.webp",
      "example": {
        "duration": 13.714,
        "lines": [
          [
            0,
            "车外语音 · 后备厢",
            "我手上都是东西，帮我开一下后备厢。"
          ],
          [
            3.436,
            "尾门开启 · 等你放好",
            "好，尾门正在打开。东西放好了，喊我一声就行。"
          ],
          [
            8.574,
            "车主确认",
            "放好了，关上吧。"
          ],
          [
            10.28,
            "尾门已关闭",
            "好，后备厢已经关好了。"
          ]
        ]
      }
    },
    {
      "category": "travel",
      "sceneId": "ma-travel",
      "name": "一句话，安排复杂行程",
      "description": "目的地、途经点与偏好，一起说",
      "domain": "出行助手",
      "legacySkill": "多日行程规划",
      "icon": "route",
      "video": "",
      "intents": [
        "导航去公司",
        "途经我以前去过的那家咖啡店",
        "顺路找有空闲充电枪的快充站",
        "把咖啡店和充电站加入途经点并排好顺序",
        "避开拥堵路段",
        "尽量少走收费路段",
        "终点设到公司园区公共入口",
        "告诉我预计到达时间",
        "比较一下备选路线",
        "记住这次路线偏好"
      ],
      "query": "导航去公司，途经我以前去过的那家咖啡店，顺路找有空闲充电枪的快充站，把咖啡店和充电站加入途经点并排好顺序，避开拥堵路段，尽量少走收费路段，终点设到公司园区公共入口，告诉我预计到达时间，比较一下备选路线，记住这次路线偏好。",
      "futureVideo": "assets/videos/ma-travel.mp4",
      "cover": "assets/covers/ma-travel.webp",
      "example": {
        "duration": 15.184,
        "lines": [
          [
            0,
            "多个目的地 · 一次说清",
            "去公司，先去常去的咖啡店，再找个有空位的快充站，尽量别走堵的路。"
          ],
          [
            6.953,
            "咖啡店 → 快充站 → 公司",
            "排好了。先取咖啡，再去有三个空位的快充站。绕开拥堵路段，预计九点十分到公司。"
          ]
        ]
      }
    },
    {
      "category": "travel",
      "sceneId": "memory-nav",
      "name": "记忆导航",
      "description": "常去的地方，更自然地到达",
      "domain": "出行助手",
      "legacySkill": "常用地直达",
      "icon": "memory",
      "video": "",
      "intents": [],
      "cover": "assets/covers/memory-nav.webp",
      "example": {
        "duration": 14.008,
        "lines": [
          [
            0,
            "记忆导航",
            "带我去上周六跑步的那个公园，还从上次那个门进。"
          ],
          [
            5.133,
            "奥林匹克森林公园 · 南门",
            "上周六你去的是奥林匹克森林公园，车停在南门。还是导航到南门停车场吗？"
          ]
        ]
      }
    },
    {
      "category": "travel",
      "sceneId": "precise-nav",
      "name": "精准导航",
      "description": "找到目的地真正需要到达的入口",
      "domain": "出行助手",
      "legacySkill": "目的地发现与精准到达",
      "icon": "route",
      "video": "",
      "intents": [],
      "cover": "assets/covers/precise-nav.webp",
      "example": {
        "duration": 11.394,
        "lines": [
          [
            0,
            "精准到达 · 接人",
            "去北京南站接人，他说从北出口出来，我车往哪儿开？"
          ],
          [
            4.743,
            "接人路线 · 北侧停车区",
            "我把终点设在了靠近北出口的停车区入口。这样就不会把你带到出发层了。"
          ]
        ]
      }
    },
    {
      "category": "travel",
      "sceneId": "guide-route",
      "name": "攻略转路线",
      "description": "把旅行想法整理成路线",
      "domain": "出行助手",
      "legacySkill": "多日行程规划",
      "icon": "route",
      "video": "",
      "intents": [],
      "cover": "assets/covers/guide-route.webp",
      "example": {
        "duration": 15.999,
        "lines": [
          [
            0,
            "攻略转路线",
            "这篇攻略里有北海、什刹海和鼓楼，帮我排条少走回头路的路线。"
          ],
          [
            6.309,
            "北海 → 什刹海 → 鼓楼",
            "从北海开始，接着逛什刹海，最后去鼓楼看晚霞。三个地方都标好了，要先去北海吗？"
          ]
        ]
      }
    },
    {
      "category": "travel",
      "sceneId": "along-route",
      "name": "沿途好去处",
      "description": "在顺路的地方发现惊喜",
      "domain": "出行助手",
      "legacySkill": "模糊POI搜索",
      "icon": "search",
      "video": "",
      "intents": [],
      "cover": "assets/covers/along-route.webp",
      "example": {
        "duration": 11.14,
        "lines": [
          [
            0,
            "沿途好去处",
            "路上有没有能看湖的地方？别绕太远。"
          ],
          [
            3.696,
            "顺路停一站 · 多花五分钟",
            "前面有个湖边观景台，旁边就能停车。来回只多五分钟，要加成途经点吗？"
          ]
        ]
      }
    },
    {
      "category": "life",
      "sceneId": "ma-life",
      "name": "一句话，安排聚餐",
      "description": "口味、人数与时间，一次交代",
      "domain": "生活服务",
      "legacySkill": "餐厅订座与聚餐安排",
      "icon": "service",
      "video": "",
      "intents": [
        "找一家适合四个人聚餐的安静川菜馆",
        "在附近选评价好的",
        "人均控制在150元以内",
        "看看今晚19点有没有空位",
        "告诉我等位多久",
        "确认附近能停车",
        "口味微辣，少油",
        "确认后帮我订座",
        "订之前说明费用和取消规则",
        "记住我们的聚餐偏好"
      ],
      "query": "找一家适合四个人聚餐的安静川菜馆，在附近选评价好的，人均控制在150元以内，看看今晚19点有没有空位，告诉我等位多久，确认附近能停车，口味微辣，少油，确认后帮我订座，订之前说明费用和取消规则，记住我们的聚餐偏好。",
      "futureVideo": "assets/videos/ma-life.mp4",
      "cover": "assets/covers/ma-life.webp",
      "example": {
        "duration": 18.075,
        "lines": [
          [
            0,
            "四人聚餐 · 今晚七点",
            "今晚七点四个人吃川菜，想坐得安静点，人均别超过一百五，还得方便停车。"
          ],
          [
            7.829,
            "川菜 · 四人桌 · 人均一百二",
            "有家川菜馆，人均一百二，楼下有停车场。七点还有张靠窗的四人桌，离大厅挺远。要订吗？"
          ]
        ]
      }
    },
    {
      "category": "life",
      "sceneId": "restaurant",
      "name": "餐厅推荐与订座",
      "description": "找到合适餐厅，再确认订座",
      "domain": "生活服务",
      "legacySkill": "餐厅订座与聚餐安排",
      "icon": "service",
      "video": "",
      "intents": [],
      "cover": "assets/covers/v25-restaurant.webp",
      "example": {
        "duration": 18.39,
        "lines": [
          [
            0,
            "订座 · 就近找餐厅",
            "附近有适合带爸妈吃饭的馆子吗？别太辣。"
          ],
          [
            3.628,
            "家常菜 · 步行五分钟",
            "附近有家做清蒸鱼的小馆子，走路五分钟。口味比较清淡，要看看空位吗？"
          ],
          [
            10.237,
            "今晚六点 · 三个人",
            "好，看看今晚六点，三个人。"
          ],
          [
            13.181,
            "靠窗三人桌 · 等你确认",
            "六点有靠窗的三人桌，不需要订金。现在帮你订吗？"
          ]
        ]
      }
    },
    {
      "category": "life",
      "sceneId": "pickup",
      "name": "顺路点单取餐",
      "description": "顺路点一份喜欢的餐食",
      "domain": "生活服务",
      "legacySkill": "餐饮与商品下单（外卖）",
      "icon": "service",
      "video": "",
      "intents": [],
      "cover": "assets/covers/v25-pickup.webp",
      "example": {
        "duration": 13.519,
        "lines": [
          [
            0,
            "顺路取餐 · 冰拿铁",
            "上班路上想带杯冰拿铁，少冰，别加糖。"
          ],
          [
            4.181,
            "到店自取 · 十八元",
            "顺路那家店六分钟后能做好，刚好赶上你到店。少冰、不加糖，一共十八元。确认下单吗？"
          ]
        ]
      }
    },
    {
      "category": "life",
      "sceneId": "hotel",
      "name": "酒店预订",
      "description": "筛选房型，确认入住安排",
      "domain": "生活服务",
      "legacySkill": "住宿",
      "icon": "service",
      "video": "",
      "intents": [],
      "cover": "assets/covers/v25-hotel.webp",
      "example": {
        "duration": 16.078,
        "lines": [
          [
            0,
            "今晚入住 · 双床房",
            "今晚想住湖边，找间有充电桩的酒店，双床房，六百以内。"
          ],
          [
            5.85,
            "湖景双床房 · 每晚五百六",
            "湖边这家有双床房，一晚五百六，地库可以充电。今晚六点前能免费取消，要看房间照片吗？"
          ]
        ]
      }
    },
    {
      "category": "life",
      "sceneId": "tickets",
      "name": "电影与活动订票",
      "description": "安排一场期待已久的活动",
      "domain": "生活服务",
      "legacySkill": "电影票",
      "icon": "ticket",
      "video": "",
      "intents": [],
      "cover": "assets/covers/v25-tickets.webp",
      "example": {
        "duration": 14.127,
        "lines": [
          [
            0,
            "电影票 · 两人",
            "下班想去看喜剧，七点以后，帮我找两个挨着的座位。"
          ],
          [
            4.669,
            "十九点四十分 · 第六排中间",
            "附近影院有场七点四十的喜剧。第六排正中间还有两个连座，一共八十六元。要选这两个吗？"
          ]
        ]
      }
    },
    {
      "category": "entertainment",
      "sceneId": "ma-music",
      "name": "一句话，玩转音乐",
      "description": "选歌、播放与偏好，一次说清",
      "domain": "媒资娱乐",
      "legacySkill": "音乐推荐与搜索",
      "icon": "media",
      "video": "",
      "intents": [
        "放点适合夜间驾驶的轻快音乐",
        "优先中文女声",
        "加入我收藏的歌曲",
        "不要伤感歌曲",
        "把音量降低一点",
        "开启随机播放",
        "跳过最近重复听过的歌",
        "整理成夜驾歌单",
        "推荐几首相似歌曲",
        "记住这套音乐偏好"
      ],
      "query": "放点适合夜间驾驶的轻快音乐，优先中文女声，加入我收藏的歌曲，不要伤感歌曲，把音量降低一点，开启随机播放，跳过最近重复听过的歌，整理成夜驾歌单，推荐几首相似歌曲，记住这套音乐偏好。",
      "futureVideo": "assets/videos/ma-music.mp4",
      "cover": "assets/covers/audio.webp",
      "example": {
        "duration": 14.837,
        "lines": [
          [
            0,
            "夜间歌单 · 轻快女声",
            "来点适合夜里开车听的，中文女声，轻快点儿。最近听得太多的就跳过吧。"
          ],
          [
            5.947,
            "夜驾歌单 · 十二首",
            "我从你的收藏里挑了十二首轻快的歌，避开了这周反复听的那几首。要随机播放吗？"
          ]
        ]
      }
    },
    {
      "category": "entertainment",
      "sceneId": "ma-video",
      "name": "一句话，玩转视频",
      "description": "找回剧情，继续上次的精彩",
      "domain": "媒资娱乐",
      "legacySkill": "影视推荐与查询",
      "icon": "media",
      "video": "",
      "intents": [
        "找到上次没看完的家庭喜剧",
        "先简短回顾剧情",
        "从上次位置继续播放",
        "开启中文字幕",
        "画质设为高清",
        "音量调小一点",
        "跳过片头",
        "关闭自动播放下一集",
        "收藏这部作品",
        "记住这些观看偏好"
      ],
      "query": "找到上次没看完的家庭喜剧，先简短回顾剧情，从上次位置继续播放，开启中文字幕，画质设为高清，音量调小一点，跳过片头，关闭自动播放下一集，收藏这部作品，记住这些观看偏好。",
      "futureVideo": "assets/videos/ma-video.mp4",
      "cover": "assets/covers/ma-video.webp",
      "example": {
        "duration": 14.507,
        "lines": [
          [
            0,
            "驻车观影 · 接着看",
            "车停好了，接着看上次那部喜剧吧。先提醒我演到哪儿了，再开个中文字幕。"
          ],
          [
            6.478,
            "第六集 · 从十二分继续",
            "上次看到全家人在机场，才发现行李箱拿错了。中文字幕已经打开，从第六集第十二分钟接着看。"
          ]
        ]
      }
    },
    {
      "category": "entertainment",
      "sceneId": "news",
      "name": "新闻播报与解读",
      "description": "听见新动态，也了解来龙去脉",
      "domain": "媒资娱乐",
      "legacySkill": "新闻播报",
      "icon": "book",
      "video": "",
      "intents": [],
      "cover": "assets/covers/news.webp",
      "example": {
        "duration": 20.429,
        "lines": [
          [
            0,
            "出行资讯 · 简要播报",
            "今天的出行新闻里，挑一条跟我周末出门有关的吧。"
          ],
          [
            4.667,
            "周末出行 · 滨河路绕行",
            "周六上午，滨河路有一场骑行活动，部分路段临时封闭。去公园的话，可以换条路走。"
          ],
          [
            13.958,
            "追问 · 影响有多大",
            "那我得提前多久出门啊？"
          ],
          [
            16.133,
            "备选路线 · 早出发十分钟",
            "绕行要多花八分钟，建议你早出门十分钟。"
          ]
        ]
      }
    }
  ]
};
