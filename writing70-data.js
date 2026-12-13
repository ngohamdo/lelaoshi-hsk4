/* Luyện viết câu 70 – HSK4 3.0: 根据给定的话题，写一篇不少于80字的短文.
   Mỗi dạng gồm:
   - signs: dấu hiệu nhận biết đề        - focus: lưu ý chính         - steps: các bước triển khai
   - exams: các đề hay gặp {zh, src: {label, url} | null, essay: bài mẫu}
   - frame: khung viết {mo, than, ket: {len, what, mau[] | steps[[việc, mẫu]], vd}, variant}
   - samples: bài mẫu theo khung {title, parts: [[vai "mo"/"than"/"ket", nên làm gì, đoạn văn]]}
   - open / close: mở bài / kết bài vạn năng [mẫu, nghĩa, ví dụ áp dụng]
   - patterns: mẫu câu {p, ex, vi, use}  - colloc: [cụm từ, nghĩa, câu ví dụ, dịch]  - vocab (tùy chọn) */
window.W70_TYPES = [
 {
  "id": "dang-1",
  "hz": "经历类",
  "name": "Kể lại trải nghiệm",
  "signs": [
   "一次……",
   "最难忘的……",
   "第一次……",
   "一件让我……的事"
  ],
  "focus": "Kể MỘT sự việc cụ thể có diễn biến và một điểm nhấn. Không liệt kê lịch trình kiểu “sáng… trưa… tối…”.",
  "steps": [
   [
    "开头 · Mở (≈20 chữ)",
    "Trả lời When – Where – Who – What: khi nào, ở đâu, với ai, chuyện gì."
   ],
   [
    "经过 · Diễn biến (≈50–70 chữ)",
    "Kể 2–3 bước theo thời gian: 一开始 → 后来 → 最后. Phải có 1 chi tiết bất ngờ (没想到 / 突然)."
   ],
   [
    "结尾 · Kết (≈20 chữ)",
    "Cảm nhận hoặc bài học: 这次经历让我…… / 我明白了……"
   ]
  ],
  "colloc": [
   [
    "留下了很深的印象",
    "để lại ấn tượng rất sâu sắc",
    "这次旅行给我留下了很深的印象。",
    "Chuyến đi này để lại cho tôi ấn tượng rất sâu sắc."
   ],
   [
    "遇到了一个问题",
    "gặp phải một vấn đề",
    "刚到北京，我就遇到了一个问题：找不到酒店了。",
    "Vừa đến Bắc Kinh, tôi đã gặp một vấn đề: không tìm thấy khách sạn."
   ],
   [
    "下起了大雨",
    "trời đổ mưa to",
    "我们刚出门，天就下起了大雨。",
    "Chúng tôi vừa ra khỏi nhà thì trời đổ mưa to."
   ],
   [
    "迷了路",
    "bị lạc đường",
    "第一次去上海的时候，我在地铁站迷了路。",
    "Lần đầu đến Thượng Hải, tôi bị lạc đường ở ga tàu điện ngầm."
   ],
   [
    "拍了很多照片",
    "chụp rất nhiều ảnh",
    "在海边，我们拍了很多照片。",
    "Ở bờ biển, chúng tôi chụp rất nhiều ảnh."
   ],
   [
    "心情很激动",
    "tâm trạng rất phấn khích",
    "拿到成绩单的时候，我的心情很激动。",
    "Lúc nhận bảng điểm, tâm trạng tôi rất phấn khích."
   ],
   [
    "感到很后悔",
    "cảm thấy rất hối hận",
    "那天我没有去送他，现在想起来感到很后悔。",
    "Hôm đó tôi không đi tiễn anh ấy, giờ nghĩ lại thấy rất hối hận."
   ],
   [
    "只好……",
    "đành phải…",
    "因为打不到出租车，我们只好走回酒店。",
    "Vì không bắt được taxi, chúng tôi đành đi bộ về khách sạn."
   ],
   [
    "永远也忘不了",
    "mãi mãi không quên được",
    "那天朋友们为我准备的生日晚会，我永远也忘不了。",
    "Bữa tiệc sinh nhật bạn bè chuẩn bị cho tôi hôm ấy, tôi mãi mãi không quên được."
   ],
   [
    "得到了很多经验",
    "có thêm nhiều kinh nghiệm",
    "通过这次比赛，我得到了很多经验。",
    "Qua cuộc thi này, tôi có thêm nhiều kinh nghiệm."
   ]
  ],
  "patterns": [
   {
    "p": "……的时候，我……",
    "ex": "上大学的时候，我第一次一个人坐飞机。",
    "vi": "Hồi học đại học, lần đầu tôi đi máy bay một mình.",
    "use": "Câu mở bài: đặt bối cảnh thời gian cho câu chuyện (hồi nào, lúc nào xảy ra)."
   },
   {
    "p": "一开始……，后来……，最后……",
    "ex": "一开始我很紧张，后来慢慢放松了，最后顺利完成了比赛。",
    "vi": "Ban đầu tôi rất căng thẳng, sau đó dần thả lỏng, cuối cùng hoàn thành cuộc thi suôn sẻ.",
    "use": "Thân bài: kể diễn biến theo trình tự thời gian, giúp câu chuyện có đầu – giữa – cuối rõ ràng."
   },
   {
    "p": "本来……，没想到……",
    "ex": "我们本来打算去爬山，没想到突然下起了大雨。",
    "vi": "Chúng tôi vốn định đi leo núi, không ngờ đột nhiên trời đổ mưa to.",
    "use": "Điểm nhấn của câu chuyện: khi kể một sự việc bất ngờ xảy ra, làm kế hoạch ban đầu thay đổi."
   },
   {
    "p": "正在……的时候，突然……",
    "ex": "我正在做饭的时候，突然停电了。",
    "vi": "Đúng lúc tôi đang nấu cơm thì đột nhiên mất điện.",
    "use": "Khi đang kể một hành động thì có chuyện đột ngột chen vào (mất điện, trời mưa, có người gọi…)."
   },
   {
    "p": "让我印象最深的是……",
    "ex": "这次旅行让我印象最深的是当地人的热情。",
    "vi": "Điều khiến tôi ấn tượng nhất trong chuyến đi này là sự nhiệt tình của người dân địa phương.",
    "use": "Gần cuối bài: chọn ra chi tiết đáng nhớ nhất để nhấn mạnh, tránh kể dàn trải."
   },
   {
    "p": "这次经历让我明白了……",
    "ex": "这次经历让我明白了，做事以前一定要做好准备。",
    "vi": "Trải nghiệm này giúp tôi hiểu rằng trước khi làm việc gì nhất định phải chuẩn bị kỹ.",
    "use": "Câu kết bài: rút ra bài học hoặc điều mình hiểu ra sau sự việc."
   }
  ],
  "vocab": [
   {
    "g": "Thời gian & trình tự",
    "w": [
     [
      "那天",
      "nà tiān",
      "hôm đó"
     ],
     [
      "当时",
      "dāngshí",
      "lúc đó"
     ],
     [
      "一开始",
      "yì kāishǐ",
      "lúc đầu"
     ],
     [
      "后来",
      "hòulái",
      "sau đó"
     ],
     [
      "接着",
      "jiēzhe",
      "tiếp theo"
     ],
     [
      "突然",
      "tūrán",
      "đột nhiên"
     ],
     [
      "没想到",
      "méi xiǎngdào",
      "không ngờ"
     ],
     [
      "终于",
      "zhōngyú",
      "cuối cùng (sau cố gắng)"
     ],
     [
      "最后",
      "zuìhòu",
      "cuối cùng"
     ],
     [
      "从那以后",
      "cóng nà yǐhòu",
      "từ đó về sau"
     ]
    ]
   },
   {
    "g": "Cảm xúc",
    "w": [
     [
      "紧张",
      "jǐnzhāng",
      "căng thẳng"
     ],
     [
      "激动",
      "jīdòng",
      "xúc động, phấn khích"
     ],
     [
      "兴奋",
      "xīngfèn",
      "hào hứng"
     ],
     [
      "感动",
      "gǎndòng",
      "cảm động"
     ],
     [
      "失望",
      "shīwàng",
      "thất vọng"
     ],
     [
      "后悔",
      "hòuhuǐ",
      "hối hận"
     ],
     [
      "骄傲",
      "jiāo'ào",
      "tự hào"
     ],
     [
      "害怕",
      "hàipà",
      "sợ"
     ],
     [
      "难过",
      "nánguò",
      "buồn"
     ],
     [
      "放松",
      "fàngsōng",
      "thư giãn, thả lỏng"
     ]
    ]
   },
   {
    "g": "Kết quả & bài học",
    "w": [
     [
      "难忘",
      "nánwàng",
      "khó quên"
     ],
     [
      "印象",
      "yìnxiàng",
      "ấn tượng"
     ],
     [
      "经验",
      "jīngyàn",
      "kinh nghiệm"
     ],
     [
      "收获",
      "shōuhuò",
      "thu hoạch, điều học được"
     ],
     [
      "明白",
      "míngbai",
      "hiểu ra"
     ],
     [
      "学会",
      "xuéhuì",
      "học được"
     ],
     [
      "改变",
      "gǎibiàn",
      "thay đổi"
     ],
     [
      "成长",
      "chéngzhǎng",
      "trưởng thành"
     ]
    ]
   }
  ],
  "exams": [
   {
    "zh": "请写一篇不少于80字的短文，介绍一下你最难忘的一次旅行。",
    "src": {
     "label": "Đề mẫu chính thức HSK4 3.0",
     "url": "https://indopanda.co.id/wp-content/uploads/2026/01/HSK-3.0-HSK-4-Model-Test.pdf"
    },
    "essay": "去年暑假，我和家人一起去大叻旅行，那是我第一次去那么美的地方。我们本来打算第二天去爬山，没想到那天突然下起了大雨，大家都很失望。后来，酒店的服务员告诉我们，附近有一家很有名的咖啡馆。我们只好去那儿，一边喝咖啡，一边听雨，聊了很多平时没时间聊的话题。虽然那天没能去爬山，但是这次旅行让我明白了：计划常常会变，最重要的是和家人在一起的时间。这次旅行，我永远也忘不了。",
    "inFrame": true
   },
   {
    "zh": "请简单介绍一下，跟一年前比，你有哪些变化？",
    "src": {
     "label": "Đề HSKK H81312",
     "url": "https://hummedia.manchester.ac.uk/schools/salc/centres/confucius/hsk/pastpapers/intermediateoral/H81312-exam-paper.pdf"
    },
    "essay": "时间过得真快，跟一年前比，我有了不少变化，其中最大的变化有两个。第一，以前我很不爱运动，每天下班就躺在沙发上玩手机。后来因为身体经常不舒服，我开始每天早上跑步。现在，我不但瘦了五公斤，而且精神也好多了。第二，以前我一句汉语也不会说，现在已经能用汉语和中国朋友聊天了。这一年让我明白了：只要坚持，每个人都能变成更好的自己。",
    "inFrame": true
   },
   {
    "zh": "请介绍一件值得你骄傲的事情。",
    "src": {
     "label": "Đề HSKK H81004",
     "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H81004.pdf"
    },
    "essay": "在我的生活中，有很多让我骄傲的事情，其中最让我骄傲的是去年参加的汉语演讲比赛。一开始，我非常紧张，因为我的发音不太标准。后来，我每天早上六点起床练习，还请中国朋友帮我改发音。比赛那天，虽然我的手一直在发抖，但是我还是顺利地讲完了。没想到，最后我得了第二名！这次经历让我明白了：只要努力，就一定会有收获。",
    "inFrame": false
   },
   {
    "zh": "你第一次……的经历（例：第一次一个人坐飞机）",
    "src": null,
    "essay": "我第一次一个人坐飞机是在十八岁的时候，那时我要去河内上大学。一开始，我又紧张又激动，在机场找了半天也找不到登机口。正在我着急的时候，一位阿姨走过来，主动带我去了登机口，还告诉我在飞机上要注意什么。下了飞机以后，我才发现忘了问她的名字。从那以后，每次看到别人需要帮助，我都会主动帮忙。这次经历，我永远也忘不了。",
    "inFrame": false
   },
   {
    "zh": "一件让你感动的事",
    "src": null,
    "essay": "每个人都有过被别人感动的经历，我也有过一次。去年冬天，我得了重感冒，一个人在宿舍里躺了两天，心里非常难过。没想到，第三天早上，同屋给我买来了药，还给我做了一碗热汤。她说：“生病的时候，最需要的就是朋友。”听了这句话，我感动得说不出话来。从那以后，我们成了最好的朋友。这件事让我明白了：真正的朋友，是在你最困难的时候出现的人。",
    "inFrame": false
   },
   {
    "zh": "一次失败的经历",
    "src": null,
    "essay": "很多人都害怕失败，但是我觉得失败也是一种收获。上高中的时候，我参加了一次数学比赛。因为以前的成绩一直很好，所以我觉得自己一定能得第一，比赛前几乎没有好好准备。没想到，比赛的题比我想的难得多，最后我连前十名都没进。那天晚上，我难过得哭了。后来，老师对我说：“骄傲会让人失败。”从那以后，我做每件事以前都会认真准备。这次失败让我成长了很多。",
    "inFrame": false
   }
  ],
  "frame": {
   "mo": {
    "len": "1–2 câu, khoảng 20–30 chữ",
    "what": "Cho người đọc biết ngay khi nào, ở đâu, với ai, chuyện gì. Nếu đề có chữ 难忘 / 第一次 / 骄傲 thì nhắc lại chữ đó ngay trong mở bài.",
    "mau": [
     "去年/……的时候，我和……一起去/做了……，那是我第一次……。"
    ],
    "vd": "去年暑假，我和家人一起去大叻旅行，那是我第一次去那么美的地方。"
   },
   "than": {
    "len": "3–4 câu, khoảng 60–80 chữ",
    "what": "Kể MỘT chuyện cụ thể theo 3 bước. Không kể lịch trình “sáng… trưa… tối…”.",
    "steps": [
     [
      "Lúc đầu: định làm gì, cảm xúc ra sao",
      "一开始/本来，……。"
     ],
     [
      "Điểm nhấn: chuyện bất ngờ xảy ra",
      "没想到/突然，……。"
     ],
     [
      "Giải quyết, kết quả",
      "我们只好……。后来/最后，……。"
     ]
    ],
    "vd": "我们本来打算第二天去爬山，没想到那天突然下起了大雨。后来……，我们只好……。"
   },
   "ket": {
    "len": "1–2 câu, khoảng 20–30 chữ",
    "what": "Nói cảm nhận + bài học, và trả lời lại đề (khó quên, tự hào, thay đổi…).",
    "mau": [
     "这次经历让我明白了……，我永远也忘不了。"
    ],
    "vd": "这次旅行让我明白了：计划常常会变，最重要的是和家人在一起的时间。"
   },
   "variant": "Đề “thay đổi” (变化): thân bài đổi thành so sánh trước và sau: 以前……。后来因为……，我开始……。现在……。Mỗi thay đổi 2–3 câu, viết 2 thay đổi với 第一…… / 第二……."
  },
  "samples": [
   {
    "title": "介绍一下你最难忘的一次旅行。",
    "parts": [
     [
      "mo",
      "Kể đi đâu, với ai, khi nào, vì sao đặc biệt.",
      "去年暑假，我和家人一起去大叻旅行，那是我第一次去那么美的地方。"
     ],
     [
      "than",
      "Không kể từng ngày, chỉ kể một sự cố (trời mưa) và cách cả nhà xử lý.",
      "我们本来打算第二天去爬山，没想到那天突然下起了大雨，大家都很失望。后来，酒店的服务员告诉我们，附近有一家很有名的咖啡馆。我们只好去那儿，一边喝咖啡，一边听雨，聊了很多平时没时间聊的话题。"
     ],
     [
      "ket",
      "Bài học rút ra + nhắc lại “难忘”.",
      "虽然那天没能去爬山，但是这次旅行让我明白了：计划常常会变，最重要的是和家人在一起的时间。这次旅行，我永远也忘不了。"
     ]
    ]
   },
   {
    "title": "请简单介绍一下，跟一年前比，你有哪些变化？",
    "parts": [
     [
      "mo",
      "Nói ngay là có thay đổi và có mấy thay đổi.",
      "时间过得真快，跟一年前比，我有了不少变化，其中最大的变化有两个。"
     ],
     [
      "than",
      "Mỗi thay đổi kể theo “以前 → vì sao đổi → 现在”.",
      "第一，以前我很不爱运动，每天下班就躺在沙发上玩手机。后来因为身体经常不舒服，我开始每天早上跑步。现在，我不但瘦了五公斤，而且精神也好多了。第二，以前我一句汉语也不会说，现在已经能用汉语和中国朋友聊天了。"
     ],
     [
      "ket",
      "Bài học chung từ những thay đổi.",
      "这一年让我明白了：只要坚持，每个人都能变成更好的自己。"
     ]
    ]
   }
  ],
  "open": [
   [
    "人生中有很多经历，有的很快就忘了，有的却像一张照片，永远留在心里。对我来说，……就是这样一次经历。",
    "Trong đời có nhiều trải nghiệm, có cái quên ngay, có cái lại như một tấm ảnh, ở mãi trong tim. Với tôi, … chính là một trải nghiệm như thế.",
    "……对我来说，去年的大叻之旅就是这样一次经历。"
   ],
   [
    "直到今天，我还清清楚楚地记得……的那一天。",
    "Đến tận hôm nay, tôi vẫn nhớ rõ mồn một cái ngày….",
    "直到今天，我还清清楚楚地记得第一次一个人坐飞机的那一天。"
   ],
   [
    "一说起……，我的脑子里马上就会出现……。",
    "Hễ nhắc đến…, trong đầu tôi lập tức hiện ra….",
    "一说起难忘的旅行，我的脑子里马上就会出现大叻的那场大雨。"
   ],
   [
    "时间过得真快，……已经过去……了，可是那件事我到现在还记得。",
    "Thời gian trôi nhanh thật, … đã qua … rồi, vậy mà chuyện đó đến giờ tôi vẫn nhớ.",
    "时间过得真快，高中已经过去五年了，可是那次比赛我到现在还记得。"
   ]
  ],
  "close": [
   [
    "有人说，经历是最好的老师。这次……让我真正明白了这句话的意思。",
    "Có người nói trải nghiệm là người thầy tốt nhất. Lần … này giúp tôi thật sự hiểu câu nói đó.",
    "有人说，经历是最好的老师。这次失败让我真正明白了这句话的意思。"
   ],
   [
    "虽然这件事已经过去很久了，但是它教会我的道理，我会一直记在心里。",
    "Tuy chuyện đã qua lâu rồi, nhưng điều nó dạy tôi, tôi sẽ mãi ghi nhớ.",
    ""
   ],
   [
    "这件事让我明白了一个道理：……。我想，这就是我最大的收获。",
    "Chuyện này giúp tôi hiểu một đạo lý: …. Tôi nghĩ đó chính là thu hoạch lớn nhất của tôi.",
    "……一个道理：只要坚持，就没有做不到的事。我想，这就是我最大的收获。"
   ],
   [
    "现在想起来，我还是会忍不住笑起来。如果有机会，我还想再……一次。",
    "Bây giờ nghĩ lại tôi vẫn không nhịn được cười. Nếu có cơ hội, tôi còn muốn … thêm lần nữa.",
    "……如果有机会，我还想和家人再去一次大叻。"
   ]
  ]
 },
 {
  "id": "dang-2",
  "hz": "介绍类",
  "name": "Giới thiệu người, vật, nơi chốn",
  "signs": [
   "我的……",
   "我最喜欢的……",
   "我最佩服的……",
   "介绍一下……"
  ],
  "focus": "Chọn 2–3 đặc điểm nổi bật, MỖI đặc điểm phải có một ví dụ cụ thể. Tránh chỉ khen chung chung “很好、很漂亮”.",
  "steps": [
   [
    "开头 · Mở (≈15–20 chữ)",
    "Nêu đối tượng: 我最喜欢/佩服的……是…… (là ai/cái gì, ở đâu)."
   ],
   [
    "特点 · Đặc điểm (≈60 chữ)",
    "Đặc điểm 1 + ví dụ; đặc điểm 2 + ví dụ. Dùng 不仅……而且…… / 比如…… / 另外……."
   ],
   [
    "结尾 · Kết (≈15–20 chữ)",
    "Tình cảm hoặc ảnh hưởng: ……对我的影响很大 / 我很感谢…… / 我很喜欢……."
   ]
  ],
  "colloc": [
   [
    "性格很活泼",
    "tính cách hoạt bát",
    "我妹妹性格很活泼，走到哪儿都有朋友。",
    "Em gái tôi tính cách hoạt bát, đi đâu cũng có bạn."
   ],
   [
    "对人很热情",
    "đối xử với mọi người nhiệt tình",
    "我们的房东对人很热情，常常请我们吃水果。",
    "Chủ nhà của chúng tôi rất nhiệt tình, hay mời chúng tôi ăn trái cây."
   ],
   [
    "对工作认真负责",
    "làm việc nghiêm túc, có trách nhiệm",
    "我爸爸对工作认真负责，二十年来从来没迟到过。",
    "Bố tôi làm việc nghiêm túc, có trách nhiệm, hai mươi năm nay chưa từng đi muộn."
   ],
   [
    "给我留下了深刻的印象",
    "để lại cho tôi ấn tượng sâu sắc",
    "第一次见面，她的笑容就给我留下了深刻的印象。",
    "Lần đầu gặp, nụ cười của cô ấy đã để lại cho tôi ấn tượng sâu sắc."
   ],
   [
    "对我的影响很大",
    "ảnh hưởng đến tôi rất lớn",
    "高中老师对我的影响很大，是她让我喜欢上了中文。",
    "Cô giáo cấp ba ảnh hưởng đến tôi rất lớn, chính cô khiến tôi thích tiếng Trung."
   ],
   [
    "值得我学习",
    "đáng để tôi học tập",
    "他每天早上五点起床看书，这一点很值得我学习。",
    "Anh ấy mỗi sáng 5 giờ dậy đọc sách, điểm này rất đáng để tôi học tập."
   ],
   [
    "有很多优点",
    "có nhiều ưu điểm",
    "这个手机有很多优点，比如拍照很清楚。",
    "Chiếc điện thoại này có nhiều ưu điểm, ví dụ chụp ảnh rất rõ nét."
   ],
   [
    "环境很安静",
    "môi trường yên tĩnh",
    "我家附近的环境很安静，很适合看书。",
    "Khu vực quanh nhà tôi rất yên tĩnh, rất hợp để đọc sách."
   ],
   [
    "交通很方便",
    "giao thông thuận tiện",
    "我住的地方离地铁站很近，交通很方便。",
    "Chỗ tôi ở gần ga tàu điện ngầm, giao thông rất thuận tiện."
   ],
   [
    "一年四季",
    "quanh năm, bốn mùa",
    "大叻一年四季都很凉快。",
    "Đà Lạt quanh năm đều mát mẻ."
   ]
  ],
  "patterns": [
   {
    "p": "我最……的人/地方是……",
    "ex": "我最佩服的人是我的爸爸。",
    "vi": "Người tôi khâm phục nhất là bố tôi.",
    "use": "Câu mở bài: giới thiệu ngay đối tượng (người, nơi chốn, đồ vật) mà đề yêu cầu."
   },
   {
    "p": "……不仅……，而且……",
    "ex": "她不仅很有耐心，而且非常幽默。",
    "vi": "Cô ấy không chỉ rất kiên nhẫn mà còn rất hài hước.",
    "use": "Thân bài: nêu 2 đặc điểm/ưu điểm của cùng một đối tượng, đặc điểm sau mạnh hơn đặc điểm trước."
   },
   {
    "p": "比如……",
    "ex": "他很会照顾人，比如同事生病的时候，他总是第一个去帮忙。",
    "vi": "Anh ấy rất biết chăm sóc người khác, ví dụ khi đồng nghiệp ốm, anh luôn là người đầu tiên đến giúp.",
    "use": "Ngay sau khi nêu một đặc điểm: đưa ví dụ cụ thể để chứng minh, tránh khen chung chung."
   },
   {
    "p": "每当……的时候，……就……",
    "ex": "每当我遇到困难的时候，妈妈就会鼓励我。",
    "vi": "Mỗi khi tôi gặp khó khăn, mẹ lại động viên tôi.",
    "use": "Kể một thói quen lặp lại, nhất là chuyện người đó luôn làm gì cho mình trong một tình huống nhất định."
   },
   {
    "p": "除了……以外，……还……",
    "ex": "除了风景美以外，这里的美食也很有名。",
    "vi": "Ngoài phong cảnh đẹp, đồ ăn ở đây cũng rất nổi tiếng.",
    "use": "Khi đã nói một đặc điểm và muốn bổ sung thêm đặc điểm khác (thường dùng cho nơi chốn: phong cảnh + ẩm thực)."
   },
   {
    "p": "……对我的影响很大",
    "ex": "王老师对我的影响很大，让我爱上了中文。",
    "vi": "Cô Vương ảnh hưởng đến tôi rất lớn, khiến tôi yêu tiếng Trung.",
    "use": "Câu kết bài khi giới thiệu người: nói người đó đã thay đổi hoặc tác động đến mình thế nào."
   }
  ],
  "exams": [
   {
    "zh": "你最想感谢的人是谁？为什么？",
    "src": {
     "label": "Đề HSKK H81311",
     "url": "https://hummedia.manchester.ac.uk/schools/salc/centres/confucius/hsk/pastpapers/intermediateoral/H81311-exam-paper.pdf"
    },
    "essay": "我最想感谢的人是我的高中老师王老师，她是一个既严格又温柔的人。上高中的时候，我的成绩很差，对学习一点儿兴趣也没有。王老师没有批评我，而是每天放学后留下来给我补课。有一次我生病了，她还专门来我家看我。在她的帮助下，我的成绩越来越好，最后考上了理想的大学。如果没有王老师，就没有今天的我。我真想对她说一声：“谢谢您！”",
    "inFrame": true
   },
   {
    "zh": "你有什么兴趣和爱好？请谈谈它对你的影响。",
    "src": {
     "label": "Đề HSKK H81001",
     "url": "https://chinesexpert.net/wp-content/uploads/2023/07/H81001.pdf"
    },
    "essay": "我的爱好是跑步，这个爱好我已经坚持了三年。跑步对我的影响非常大。首先，它让我的身体越来越健康，以前我经常感冒，现在很少生病了。其次，它让我的心情变好了，工作压力大的时候，跑半个小时，烦恼就少了一大半。另外，我还通过跑步认识了很多新朋友，周末我们常常一起去公园跑步。总之，跑步已经成了我生活中不能缺少的一部分。",
    "inFrame": true
   },
   {
    "zh": "你喜欢和什么样的人交朋友？为什么？",
    "src": {
     "label": "Đề HSKK H81003",
     "url": "https://www.chinesetest.cn/userfiles/file/HSKK/HSKK2/H81003.pdf"
    },
    "essay": "我喜欢和诚实、幽默的人交朋友。首先，诚实的人值得相信。和他们在一起，我不用担心被骗，有什么话都可以直接说。其次，幽默的人能给别人带来快乐。我的好朋友小林就是这样的人，每次我不开心的时候，他总能讲几个笑话让我笑起来。我觉得，朋友不需要很多，但是一定要真心。有这样的朋友，生活会变得更加精彩。",
    "inFrame": false
   },
   {
    "zh": "你喜欢什么运动？为什么？",
    "src": {
     "label": "Đề HSKK H81106",
     "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H81106.pdf"
    },
    "essay": "我最喜欢的运动是游泳。我从小在海边长大，七岁的时候爸爸就教我游泳了。我喜欢游泳的原因有两个。第一，游泳对身体很好，可以让全身都得到锻炼。第二，夏天天气很热，在水里游一会儿，又凉快又舒服。现在我每个星期至少去游两次泳。我觉得，找到一项自己喜欢的运动，并且一直坚持下去，是一件非常幸福的事。",
    "inFrame": false
   },
   {
    "zh": "介绍一下你的家乡。",
    "src": null,
    "essay": "我的家乡是大叻，它是越南一个很有名的旅游城市。大叻最大的特点是气候好，一年四季都很凉快，所以人们也叫它“春城”。这里到处都是花，空气也特别新鲜。除了风景美以外，大叻的东西也很好吃，特别是这里的草莓和咖啡。每年都有很多游客来这儿旅行。如果你有机会来越南，一定要去大叻看看，我相信你一定会喜欢上这个地方。",
    "inFrame": false
   }
  ],
  "frame": {
   "mo": {
    "len": "1–2 câu, khoảng 20–30 chữ",
    "what": "Nói ngay người/vật/nơi đó là gì và ấn tượng chung về nó, trả lời thẳng câu hỏi của đề.",
    "mau": [
     "我最……的人/东西/地方是……，他/她/它是一个……的……。"
    ],
    "vd": "我最想感谢的人是我的高中老师王老师，她是一个既严格又温柔的人。"
   },
   "than": {
    "len": "3–4 câu, khoảng 60–80 chữ",
    "what": "Nêu 2 đặc điểm hoặc 2 lý do, mỗi cái đi kèm 1 ví dụ cụ thể. Không liệt kê 5–6 tính từ liền nhau.",
    "steps": [
     [
      "Đặc điểm/lý do 1 + ví dụ",
      "首先，……。比如……。"
     ],
     [
      "Đặc điểm/lý do 2 + ví dụ",
      "其次，……。有一次，……。"
     ]
    ],
    "vd": "首先，跑步让我的身体越来越健康，以前我经常感冒，现在很少生病了。"
   },
   "ket": {
    "len": "1–2 câu, khoảng 20–30 chữ",
    "what": "Nói tình cảm của mình hoặc ý nghĩa của người/vật đó.",
    "mau": [
     "……已经成了我生活中不能缺少的一部分。",
     "我真想对他/她说一声：“谢谢！”"
    ],
    "vd": "总之，跑步已经成了我生活中不能缺少的一部分。"
   },
   "variant": ""
  },
  "samples": [
   {
    "title": "你最想感谢的人是谁？为什么？",
    "parts": [
     [
      "mo",
      "Nói ngay người đó là ai + một câu tả tính cách.",
      "我最想感谢的人是我的高中老师王老师，她是一个既严格又温柔的人。"
     ],
     [
      "than",
      "Kể 2 việc cụ thể cô đã làm cho mình (lý do cảm ơn).",
      "上高中的时候，我的成绩很差，对学习一点儿兴趣也没有。王老师没有批评我，而是每天放学后留下来给我补课。有一次我生病了，她还专门来我家看我。在她的帮助下，我的成绩越来越好，最后考上了理想的大学。"
     ],
     [
      "ket",
      "Ý nghĩa của người đó + lời cảm ơn.",
      "如果没有王老师，就没有今天的我。我真想对她说一声：“谢谢您！”"
     ]
    ]
   },
   {
    "title": "你有什么兴趣和爱好？请谈谈它对你的影响。",
    "parts": [
     [
      "mo",
      "Sở thích là gì + đã bao lâu.",
      "我的爱好是跑步，这个爱好我已经坚持了三年。跑步对我的影响非常大。"
     ],
     [
      "than",
      "3 ảnh hưởng, mỗi ảnh hưởng 1 ví dụ (首先 / 其次 / 另外).",
      "首先，它让我的身体越来越健康，以前我经常感冒，现在很少生病了。其次，它让我的心情变好了，工作压力大的时候，跑半个小时，烦恼就少了一大半。另外，我还通过跑步认识了很多新朋友，周末我们常常一起去公园跑步。"
     ],
     [
      "ket",
      "Tổng kết vị trí của sở thích trong cuộc sống.",
      "总之，跑步已经成了我生活中不能缺少的一部分。"
     ]
    ]
   }
  ],
  "open": [
   [
    "一说起……，我首先想到的就是……。",
    "Hễ nhắc đến…, điều đầu tiên tôi nghĩ tới chính là….",
    "一说起家乡，我首先想到的就是大叻凉快的天气和满街的鲜花。"
   ],
   [
    "在我的生活中，有一个人/地方对我特别重要，那就是……。",
    "Trong cuộc sống của tôi có một người/nơi đặc biệt quan trọng, đó chính là….",
    "在我的生活中，有一个人对我特别重要，那就是我的高中老师。"
   ],
   [
    "如果要用一个词来形容……，我会选择“……”。",
    "Nếu phải dùng một từ để miêu tả…, tôi sẽ chọn “…”.",
    "如果要用一个词来形容我的妈妈，我会选择“温柔”。"
   ],
   [
    "每个人都有自己喜欢的……，我最喜欢的是……。",
    "Ai cũng có … mình thích, thứ tôi thích nhất là….",
    "每个人都有自己喜欢的运动，我最喜欢的是游泳。"
   ]
  ],
  "close": [
   [
    "……已经成了我生活中不能缺少的一部分。",
    "… đã trở thành một phần không thể thiếu trong cuộc sống của tôi.",
    ""
   ],
   [
    "如果没有……，就没有今天的我。",
    "Nếu không có …, sẽ không có tôi của ngày hôm nay.",
    "如果没有妈妈的鼓励，就没有今天的我。"
   ],
   [
    "这就是我的……。听了我的介绍，你是不是也有点儿喜欢它了？",
    "Đó chính là … của tôi. Nghe tôi giới thiệu, bạn có thấy hơi thích nó rồi không?",
    ""
   ],
   [
    "如果你有机会，一定要……，我相信你一定会……。",
    "Nếu có cơ hội, bạn nhất định phải…, tôi tin bạn chắc chắn sẽ….",
    "如果你有机会来越南，一定要去大叻看看，我相信你一定会爱上那里。"
   ]
  ]
 },
 {
  "id": "dang-3",
  "hz": "方法类",
  "name": "Trình bày phương pháp, thói quen",
  "signs": [
   "怎样……",
   "怎么……",
   "平时是怎么……的",
   "……的方法"
  ],
  "focus": "Đưa ra 2–3 cách làm. Mỗi cách nói rõ LÀM GÌ (cụ thể: bao lâu, khi nào) và TÁC DỤNG. Dùng từ nối thứ tự để bài mạch lạc.",
  "steps": [
   [
    "开头 · Mở (≈15 chữ)",
    "Nêu mục đích/tầm quan trọng: 为了……，我平时会…… / ……很重要，我有几个方法。"
   ],
   [
    "方法 · Các cách (≈60–70 chữ)",
    "首先…… → 其次…… → 另外/最后……; mỗi cách kèm tác dụng: 这样可以……."
   ],
   [
    "结尾 · Kết (≈15–20 chữ)",
    "Hiệu quả: 坚持了……以后，我…… / 只要……，就……."
   ]
  ],
  "colloc": [
   [
    "养成好习惯",
    "hình thành thói quen tốt",
    "从小养成好习惯，对以后的生活很有帮助。",
    "Hình thành thói quen tốt từ nhỏ rất có ích cho cuộc sống sau này."
   ],
   [
    "坚持锻炼",
    "kiên trì tập luyện",
    "我坚持锻炼了两年，现在很少生病。",
    "Tôi kiên trì tập luyện hai năm, giờ rất ít ốm."
   ],
   [
    "做一个计划",
    "lập một kế hoạch",
    "每个周末，我都会给下一周做一个学习计划。",
    "Mỗi cuối tuần, tôi đều lập kế hoạch học tập cho tuần sau."
   ],
   [
    "合理安排时间",
    "sắp xếp thời gian hợp lý",
    "工作很忙的时候，更要合理安排时间。",
    "Khi công việc bận rộn, càng phải sắp xếp thời gian hợp lý."
   ],
   [
    "提高汉语水平",
    "nâng cao trình độ tiếng Trung",
    "为了提高汉语水平，我每天看半个小时中文视频。",
    "Để nâng cao trình độ tiếng Trung, mỗi ngày tôi xem nửa tiếng video tiếng Trung."
   ],
   [
    "保持健康",
    "giữ gìn sức khỏe",
    "多吃蔬菜、少喝饮料能帮助我们保持健康。",
    "Ăn nhiều rau, ít uống nước ngọt giúp chúng ta giữ sức khỏe."
   ],
   [
    "减少压力",
    "giảm áp lực",
    "累的时候，听音乐能帮我减少压力。",
    "Khi mệt, nghe nhạc giúp tôi giảm áp lực."
   ],
   [
    "按时睡觉",
    "ngủ đúng giờ",
    "不管多忙，我每天晚上都按时睡觉。",
    "Dù bận thế nào, tối nào tôi cũng ngủ đúng giờ."
   ],
   [
    "多听多说多写",
    "nghe nhiều, nói nhiều, viết nhiều",
    "学语言没有别的办法，只能多听多说多写。",
    "Học ngoại ngữ không có cách nào khác, chỉ có nghe nhiều, nói nhiều, viết nhiều."
   ],
   [
    "效果很好",
    "hiệu quả rất tốt",
    "用这个方法背生词，效果很好。",
    "Dùng cách này để học thuộc từ mới, hiệu quả rất tốt."
   ]
  ],
  "patterns": [
   {
    "p": "为了……，我……",
    "ex": "为了提高口语水平，我每天和中国朋友聊天。",
    "vi": "Để nâng cao khẩu ngữ, ngày nào tôi cũng trò chuyện với bạn Trung Quốc.",
    "use": "Câu mở bài: nêu mục đích trước, rồi mới nói mình làm gì để đạt được mục đích đó."
   },
   {
    "p": "首先……，其次……，最后……",
    "ex": "首先要多听，其次要多说，最后要多写。",
    "vi": "Trước hết phải nghe nhiều, tiếp theo phải nói nhiều, cuối cùng phải viết nhiều.",
    "use": "Thân bài: liệt kê 2–3 phương pháp theo thứ tự, giúp bố cục rõ ràng."
   },
   {
    "p": "只要……，就……",
    "ex": "只要每天坚持，就一定能看到效果。",
    "vi": "Chỉ cần kiên trì mỗi ngày thì nhất định sẽ thấy hiệu quả.",
    "use": "Câu kết bài hoặc khi nói về điều kiện: chỉ cần làm việc này là sẽ có kết quả."
   },
   {
    "p": "如果……，我就……",
    "ex": "如果遇到不懂的词，我就马上查词典。",
    "vi": "Nếu gặp từ không hiểu, tôi tra từ điển ngay.",
    "use": "Khi nói cách xử lý một tình huống cụ thể (gặp từ không hiểu, khi thấy mệt…)."
   },
   {
    "p": "这样（一来），……就……",
    "ex": "我每天晚上复习一遍，这样第二天就不容易忘。",
    "vi": "Tối nào tôi cũng ôn một lượt, như vậy hôm sau không dễ quên.",
    "use": "Ngay sau một phương pháp: nói tác dụng/hiệu quả của phương pháp đó."
   },
   {
    "p": "……对……很有帮助",
    "ex": "每天散步对减少压力很有帮助。",
    "vi": "Đi bộ mỗi ngày rất có ích cho việc giảm áp lực.",
    "use": "Câu kết bài hoặc sau mỗi phương pháp: khẳng định cách làm này có ích cho việc gì."
   }
  ],
  "exams": [
   {
    "zh": "周末你一般是怎么安排的？",
    "src": {
     "label": "Đề HSKK H80000 (đề mẫu)",
     "url": "https://chinesexpert.net/wp-content/uploads/2023/07/H80000.pdf"
    },
    "essay": "平时工作很忙，所以我很重视周末，一般会这样安排。周六上午，我会睡个懒觉，然后把房间打扫干净。下午，我常常和朋友一起去咖啡馆聊天，或者去书店看看书。周日上午，我会去附近的公园跑步。下午我在家做饭，顺便准备下周要用的东西。晚上我会早点儿睡觉，这样星期一才有精神。我觉得这样过周末既能放松，又能为新的一周做好准备。",
    "inFrame": true
   },
   {
    "zh": "烦恼的时候，你会怎么办？",
    "src": {
     "label": "Đề HSKK H81210",
     "url": "https://chinesexpert.net/wp-content/uploads/2022/12/H81210.pdf"
    },
    "essay": "每个人都会有烦恼，我也不例外。烦恼的时候，我一般有三个办法。首先，我会戴上耳机听音乐，好听的音乐能让我很快安静下来。其次，我会给好朋友打电话，把心里的话说出来，说完以后心情就轻松多了。最后，如果还是不开心，我就去外面跑步，跑完出一身汗，烦恼好像也跟着汗水一起离开了。总之，遇到烦恼的时候不要一个人难过，要想办法让自己快乐起来。",
    "inFrame": true
   },
   {
    "zh": "如果朋友和你约会时迟到了，你会怎么样？",
    "src": {
     "label": "Đề HSKK H81106",
     "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H81106.pdf"
    },
    "essay": "如果朋友和我约会时迟到了，我一般不会马上生气。首先，我会给他打个电话，问问他是不是遇到了什么事情，比如堵车或者身体不舒服。其次，等他来了以后，如果他有特殊的原因，我会表示理解。但是如果他常常迟到，我就会认真地告诉他：“你迟到会让别人等很久，下次请提前出门。”我觉得，朋友之间要互相理解，也要互相尊重。",
    "inFrame": false
   },
   {
    "zh": "遇到压力时，你一般用哪些办法来缓解它？",
    "src": {
     "label": "Đề HSKK H91001",
     "url": "https://chinesexpert.net/wp-content/uploads/2023/07/H91001.pdf"
    },
    "essay": "现在人们的压力越来越大，我也常常感到压力很大。遇到压力时，我一般用这几个办法。第一，我会把要做的事情写下来，按照重要程度一件一件地完成，这样就不会觉得那么乱了。第二，我会去运动，比如打羽毛球或者游泳。第三，我会保证每天睡够七个小时。我觉得，压力并不可怕，只要找到适合自己的方法，就能把压力变成动力。",
    "inFrame": false
   },
   {
    "zh": "你是怎么学习汉语的？",
    "src": null,
    "essay": "我学汉语已经两年了，我的方法主要有三个。首先，我每天早上花半个小时背生词，并且用新词造句。其次，我经常看中国电影和电视剧，一开始看中文字幕，后来慢慢试着不看字幕。最后，我常常和中国朋友聊天，不怕说错。虽然学汉语很难，但是只要找对方法，每天坚持，就一定能学好。",
    "inFrame": false
   }
  ],
  "frame": {
   "mo": {
    "len": "1–2 câu, khoảng 20–30 chữ",
    "what": "Nêu tình huống (khi nào cần đến cách này) và báo trước có mấy cách.",
    "mau": [
     "……的时候，我一般有……个办法。",
     "每个人都有自己的……方法，我的方法主要有……个。"
    ],
    "vd": "每个人都会有烦恼，我也不例外。烦恼的时候，我一般有三个办法。"
   },
   "than": {
    "len": "3–4 câu, khoảng 60–80 chữ",
    "what": "Kể 2–3 cách theo thứ tự, mỗi cách nói thêm làm cụ thể thế nào hoặc hiệu quả ra sao.",
    "steps": [
     [
      "Cách 1 + hiệu quả",
      "首先，我会……，这样……。"
     ],
     [
      "Cách 2 + hiệu quả",
      "其次，我会……，……以后就……了。"
     ],
     [
      "Cách 3 (nếu cần)",
      "最后，如果还是……，我就……。"
     ]
    ],
    "vd": "首先，我会戴上耳机听音乐，好听的音乐能让我很快安静下来。"
   },
   "ket": {
    "len": "1–2 câu, khoảng 20–30 chữ",
    "what": "Tóm lại + một câu khuyên hoặc nhận xét chung.",
    "mau": [
     "总之，只要找到适合自己的方法，……就……。"
    ],
    "vd": "总之，遇到烦恼的时候不要一个人难过，要想办法让自己快乐起来。"
   },
   "variant": "Đề sắp xếp thời gian (周末、假期): thân bài chia theo thời gian thay cho 首先/其次: 周六上午……，下午……。周日……。"
  },
  "samples": [
   {
    "title": "周末你一般是怎么安排的？",
    "parts": [
     [
      "mo",
      "Lý do coi trọng cuối tuần + báo sẽ kể cách sắp xếp.",
      "平时工作很忙，所以我很重视周末，一般会这样安排。"
     ],
     [
      "than",
      "Chia theo thời gian, mỗi buổi 1 việc cụ thể.",
      "周六上午，我会睡个懒觉，然后把房间打扫干净。下午，我常常和朋友一起去咖啡馆聊天，或者去书店看看书。周日上午，我会去附近的公园跑步。下午我在家做饭，顺便准备下周要用的东西。晚上我会早点儿睡觉，这样星期一才有精神。"
     ],
     [
      "ket",
      "Vì sao thích sắp xếp như vậy.",
      "我觉得这样过周末既能放松，又能为新的一周做好准备。"
     ]
    ]
   },
   {
    "title": "烦恼的时候，你会怎么办？",
    "parts": [
     [
      "mo",
      "Ai cũng có phiền muộn + báo có 3 cách.",
      "每个人都会有烦恼，我也不例外。烦恼的时候，我一般有三个办法。"
     ],
     [
      "than",
      "3 cách theo thứ tự, mỗi cách kèm hiệu quả.",
      "首先，我会戴上耳机听音乐，好听的音乐能让我很快安静下来。其次，我会给好朋友打电话，把心里的话说出来，说完以后心情就轻松多了。最后，如果还是不开心，我就去外面跑步，跑完出一身汗，烦恼好像也跟着汗水一起离开了。"
     ],
     [
      "ket",
      "Tóm lại + lời khuyên.",
      "总之，遇到烦恼的时候不要一个人难过，要想办法让自己快乐起来。"
     ]
    ]
   }
  ],
  "open": [
   [
    "……是很多人都会遇到的问题，我也不例外。每当这个时候，我都会这样做。",
    "… là vấn đề nhiều người gặp phải, tôi cũng không ngoại lệ. Mỗi khi như vậy, tôi đều làm thế này.",
    "压力大是很多人都会遇到的问题，我也不例外。每当这个时候，我都会这样做。"
   ],
   [
    "每个人都有自己的……方法，我的方法很简单，主要有三个。",
    "Mỗi người đều có cách … riêng, cách của tôi rất đơn giản, chủ yếu có ba cách.",
    "每个人都有自己的学习方法，我的方法很简单，主要有三个。"
   ],
   [
    "有人说：“方法比努力更重要。”……也是一样。",
    "Có người nói: “Phương pháp quan trọng hơn cố gắng.” … cũng vậy.",
    "有人说：“方法比努力更重要。”学汉语也是一样。"
   ],
   [
    "关于……，我有几个小办法，效果都还不错。",
    "Về …, tôi có vài mẹo nhỏ, hiệu quả đều khá tốt.",
    "关于怎么缓解压力，我有几个小办法，效果都还不错。"
   ]
  ],
  "close": [
   [
    "总之，只要找到适合自己的方法，……就不再是一件难事了。",
    "Tóm lại, chỉ cần tìm được cách hợp với mình, … sẽ không còn là chuyện khó nữa.",
    "总之，只要找到适合自己的方法，学好汉语就不再是一件难事了。"
   ],
   [
    "这些方法虽然很简单，但是对我来说非常有用，你也可以试一试。",
    "Những cách này tuy đơn giản nhưng với tôi rất hữu ích, bạn cũng có thể thử xem.",
    ""
   ],
   [
    "方法没有最好的，只有最适合自己的。",
    "Không có phương pháp tốt nhất, chỉ có phương pháp hợp với mình nhất.",
    ""
   ],
   [
    "我相信，只要每天坚持，……一定会越来越好。",
    "Tôi tin chỉ cần kiên trì mỗi ngày, … nhất định sẽ ngày càng tốt hơn.",
    "我相信，只要每天坚持，我的汉语一定会越来越好。"
   ]
  ]
 },
 {
  "id": "dang-4",
  "hz": "观点类",
  "name": "Trình bày quan điểm",
  "signs": [
   "你觉得……怎么样",
   "为什么……",
   "……的好处",
   "……带来的变化"
  ],
  "focus": "Nêu rõ quan điểm NGAY câu đầu, đưa 2 lý do có ví dụ, có thể nhắc mặt trái bằng 虽然/当然, rồi khẳng định lại quan điểm ở câu cuối.",
  "steps": [
   [
    "观点 · Quan điểm (≈15 chữ)",
    "我认为/我觉得…… – một câu, rõ ràng, không lưỡng lự."
   ],
   [
    "理由 · Lý do (≈60 chữ)",
    "一方面……另一方面…… / 首先……其次……; mỗi lý do kèm 比如……. Có thể thêm 1 câu 当然……也有坏处."
   ],
   [
    "结论 · Kết luận (≈15–20 chữ)",
    "总之/总的来说/所以我认为…… – nhắc lại quan điểm."
   ]
  ],
  "colloc": [
   [
    "带来很多好处",
    "mang lại nhiều lợi ích",
    "网络给我们的学习带来了很多好处。",
    "Internet mang lại nhiều lợi ích cho việc học của chúng ta."
   ],
   [
    "有好处也有坏处",
    "có lợi cũng có hại",
    "我觉得玩游戏有好处也有坏处。",
    "Tôi thấy chơi game có lợi cũng có hại."
   ],
   [
    "节约时间",
    "tiết kiệm thời gian",
    "网上购物可以节约很多时间。",
    "Mua sắm online có thể tiết kiệm nhiều thời gian."
   ],
   [
    "浪费时间",
    "lãng phí thời gian",
    "一直看手机很浪费时间。",
    "Cứ nhìn điện thoại mãi rất lãng phí thời gian."
   ],
   [
    "影响健康",
    "ảnh hưởng sức khỏe",
    "经常很晚睡觉会影响健康。",
    "Thường xuyên ngủ muộn sẽ ảnh hưởng sức khỏe."
   ],
   [
    "改变了我们的生活",
    "thay đổi cuộc sống của chúng ta",
    "手机完全改变了我们的生活。",
    "Điện thoại đã hoàn toàn thay đổi cuộc sống của chúng ta."
   ],
   [
    "解决问题",
    "giải quyết vấn đề",
    "遇到困难的时候，我们应该想办法解决问题。",
    "Khi gặp khó khăn, chúng ta nên tìm cách giải quyết vấn đề."
   ],
   [
    "越来越多的人",
    "ngày càng nhiều người",
    "越来越多的人喜欢在网上买东西。",
    "Ngày càng nhiều người thích mua đồ trên mạng."
   ],
   [
    "合理使用",
    "sử dụng hợp lý",
    "只要合理使用手机，它就是我们的好帮手。",
    "Chỉ cần dùng điện thoại hợp lý, nó là trợ thủ đắc lực của chúng ta."
   ],
   [
    "对……来说",
    "đối với… mà nói",
    "对学生来说，最重要的是学习。",
    "Đối với học sinh, quan trọng nhất là học tập."
   ]
  ],
  "patterns": [
   {
    "p": "我认为/我觉得……",
    "ex": "我认为网上学习有很多好处。",
    "vi": "Tôi cho rằng học trực tuyến có nhiều lợi ích.",
    "use": "Câu mở bài: nêu thẳng quan điểm của mình ngay câu đầu."
   },
   {
    "p": "这是因为……",
    "ex": "这是因为在家就能上课，不用花时间坐车。",
    "vi": "Đó là vì ở nhà cũng học được, không phải tốn thời gian đi xe.",
    "use": "Ngay sau câu nêu quan điểm: giải thích lý do."
   },
   {
    "p": "一方面……，另一方面……",
    "ex": "一方面，手机让联系更方便；另一方面，它也让我们休息得更少了。",
    "vi": "Một mặt điện thoại giúp liên lạc tiện hơn; mặt khác nó cũng khiến ta nghỉ ngơi ít đi.",
    "use": "Thân bài: trình bày 2 lý do song song, hoặc nhìn vấn đề từ 2 mặt."
   },
   {
    "p": "虽然……，但是……",
    "ex": "虽然大城市压力大，但是机会也多。",
    "vi": "Tuy thành phố lớn áp lực lớn nhưng cơ hội cũng nhiều.",
    "use": "Khi muốn thừa nhận mặt trái/ý kiến ngược lại rồi quay về quan điểm của mình, giúp bài khách quan hơn."
   },
   {
    "p": "对……来说，……",
    "ex": "对年轻人来说，网上购物又快又方便。",
    "vi": "Đối với người trẻ, mua sắm online vừa nhanh vừa tiện.",
    "use": "Khi nói vấn đề đó có ý nghĩa với một nhóm người cụ thể (học sinh, người trẻ, chính mình)."
   },
   {
    "p": "总之/总的来说，……",
    "ex": "总之，只要合理使用，手机就是我们的好帮手。",
    "vi": "Tóm lại, chỉ cần dùng hợp lý, điện thoại là trợ thủ tốt của chúng ta.",
    "use": "Câu kết bài: tóm lại và nhắc lại quan điểm."
   }
  ],
  "exams": [
   {
    "zh": "有人说“过程比结果更重要”，你怎么看？",
    "src": {
     "label": "Đề HSKK H81107",
     "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H81107.pdf"
    },
    "essay": "有人说“过程比结果更重要”，我同意这个看法。首先，结果常常不是我们能决定的，但是过程是我们自己可以努力的。其次，在过程中我们能学到很多东西。比如，我准备HSK考试的时候，每天都背生词、做练习。虽然最后的成绩不是特别高，但是我的汉语水平提高了很多，也养成了每天学习的好习惯。当然，结果也很重要，但是只要过程认真了，我们就没有什么可后悔的。",
    "inFrame": true
   },
   {
    "zh": "你对“失败是成功之母”这句话是怎么理解的？",
    "src": {
     "label": "Đề HSKK H81312",
     "url": "https://hummedia.manchester.ac.uk/schools/salc/centres/confucius/hsk/pastpapers/intermediateoral/H81312-exam-paper.pdf"
    },
    "essay": "“失败是成功之母”的意思是，失败可以帮助我们走向成功。我非常同意这句话。第一，失败能让我们发现自己的问题。比如考试没考好，我们就知道自己哪些地方还没有掌握。第二，失败能让我们变得更加坚强。我第一次参加演讲比赛时紧张得说不出话，但是我没有放弃，第二年终于得了第一名。所以，我们不应该害怕失败，而应该从失败中学习。",
    "inFrame": true
   },
   {
    "zh": "每个人对成功都有自己的理解，请谈谈你的看法。",
    "src": {
     "label": "Đề HSKK H81001",
     "url": "https://chinesexpert.net/wp-content/uploads/2023/07/H81001.pdf"
    },
    "essay": "每个人对成功的理解都不一样。有人认为，有钱、有名就是成功。但是我认为，成功就是做自己喜欢的事情，并且把它做好。首先，只有做喜欢的事，我们才会觉得快乐，也才能坚持下去。其次，成功不一定很大，比如学会一门外语、坚持跑步一年，都是一种成功。所以在我看来，每天都比昨天的自己进步一点儿，就是最大的成功。",
    "inFrame": false
   },
   {
    "zh": "你觉得第一印象重要吗？为什么？",
    "src": {
     "label": "Đề HSKK H91106",
     "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H91106.pdf"
    },
    "essay": "我认为第一印象非常重要。首先，人们常常会根据第一印象来判断一个人。比如找工作面试的时候，如果你穿得干净整齐、说话有礼貌，面试官就会对你很满意。其次，好的第一印象能让我们更容易交到朋友。当然，第一印象不是全部，想真正了解一个人，还需要很长时间。但是不管怎么样，给别人留下一个好印象总是没有错的。",
    "inFrame": false
   },
   {
    "zh": "你认为小孩子该不该有零花钱？为什么？",
    "src": {
     "label": "Đề HSKK H91003",
     "url": "https://www.chinesetest.cn/userfiles/file/HSKK/HSKK3/H91003.pdf"
    },
    "essay": "我认为小孩子应该有零花钱。首先，有了零花钱，孩子可以学习怎么管理自己的钱，知道钱来得不容易。其次，孩子可以用零花钱买自己需要的东西，这样能让他们学会自己做决定。不过，父母给零花钱的时候也要注意，不能给得太多，而且要告诉孩子怎么花钱才合理。只要方法正确，零花钱就能成为孩子成长的好老师。",
    "inFrame": false
   }
  ],
  "frame": {
   "mo": {
    "len": "1–2 câu, khoảng 20–30 chữ",
    "what": "Nêu quan điểm rõ ràng ngay câu đầu (đồng ý / không đồng ý / nên / không nên). Không vòng vo.",
    "mau": [
     "关于……，不同的人有不同的看法。我认为……。",
     "我同意……这个看法。"
    ],
    "vd": "有人说“过程比结果更重要”，我同意这个看法。"
   },
   "than": {
    "len": "3–4 câu, khoảng 60–80 chữ",
    "what": "2 lý do, ít nhất 1 lý do có ví dụ của bản thân. Có thể thêm 1 câu nhượng bộ (当然……，但是……) để bài chặt hơn.",
    "steps": [
     [
      "Lý do 1",
      "首先，……。"
     ],
     [
      "Lý do 2 + ví dụ",
      "其次，……。比如……。"
     ],
     [
      "Nhượng bộ (tùy chọn)",
      "当然，……也很重要，但是……。"
     ]
    ],
    "vd": "其次，在过程中我们能学到很多东西。比如，我准备HSK考试的时候……"
   },
   "ket": {
    "len": "1–2 câu, khoảng 20–30 chữ",
    "what": "Nhắc lại quan điểm bằng câu khác mở bài.",
    "mau": [
     "所以，我认为……。",
     "总之，……不是……，而是……。"
    ],
    "vd": "所以，我们不应该害怕失败，而应该从失败中学习。"
   },
   "variant": ""
  },
  "samples": [
   {
    "title": "有人说“过程比结果更重要”，你怎么看？",
    "parts": [
     [
      "mo",
      "Nhắc lại ý kiến trong đề + nói ngay mình đồng ý.",
      "有人说“过程比结果更重要”，我同意这个看法。"
     ],
     [
      "than",
      "2 lý do, lý do 2 có ví dụ thi HSK.",
      "首先，结果常常不是我们能决定的，但是过程是我们自己可以努力的。其次，在过程中我们能学到很多东西。比如，我准备HSK考试的时候，每天都背生词、做练习。虽然最后的成绩不是特别高，但是我的汉语水平提高了很多，也养成了每天学习的好习惯。"
     ],
     [
      "ket",
      "Thừa nhận kết quả cũng quan trọng, chốt lại quan điểm.",
      "当然，结果也很重要，但是只要过程认真了，我们就没有什么可后悔的。"
     ]
    ]
   },
   {
    "title": "你对“失败是成功之母”这句话是怎么理解的？",
    "parts": [
     [
      "mo",
      "Giải thích nghĩa câu nói + nói mình đồng ý.",
      "“失败是成功之母”的意思是，失败可以帮助我们走向成功。我非常同意这句话。"
     ],
     [
      "than",
      "2 lý do, lý do 2 là ví dụ thất bại của bản thân.",
      "第一，失败能让我们发现自己的问题。比如考试没考好，我们就知道自己哪些地方还没有掌握。第二，失败能让我们变得更加坚强。我第一次参加演讲比赛时紧张得说不出话，但是我没有放弃，第二年终于得了第一名。"
     ],
     [
      "ket",
      "Lời khuyên rút ra.",
      "所以，我们不应该害怕失败，而应该从失败中学习。"
     ]
    ]
   }
  ],
  "open": [
   [
    "关于……这个问题，不同的人有不同的看法。在我看来，……。",
    "Về vấn đề …, mỗi người có cách nhìn khác nhau. Theo tôi, ….",
    "关于小孩子该不该有零花钱这个问题，不同的人有不同的看法。在我看来，应该有。"
   ],
   [
    "有人说……，也有人说……。我更同意前者/后者。",
    "Có người nói …, cũng có người nói …. Tôi đồng ý với ý trước/ý sau hơn.",
    "有人说第一印象很重要，也有人说时间长了才能了解一个人。我更同意前者。"
   ],
   [
    "对于“……”这句话，我非常同意，因为它说出了一个很简单的道理。",
    "Với câu “…”, tôi rất đồng ý, vì nó nói ra một đạo lý rất đơn giản.",
    "对于“失败是成功之母”这句话，我非常同意，因为它说出了一个很简单的道理。"
   ],
   [
    "……是一个大家都很关心的话题。我的看法是……。",
    "… là chủ đề mà mọi người đều quan tâm. Quan điểm của tôi là ….",
    ""
   ]
  ],
  "close": [
   [
    "总之，我认为……。这就是我的看法。",
    "Tóm lại, tôi cho rằng …. Đó là quan điểm của tôi.",
    ""
   ],
   [
    "当然，每个人的看法都不一样，但是我始终相信……。",
    "Đương nhiên mỗi người có cách nhìn khác nhau, nhưng tôi luôn tin rằng ….",
    "当然，每个人的看法都不一样，但是我始终相信，过程比结果更重要。"
   ],
   [
    "所以说，……不是……，而是……。",
    "Cho nên, … không phải là …, mà là ….",
    "所以说，成功不是有多少钱，而是每天都在进步。"
   ],
   [
    "我相信，只要……，就一定能……。",
    "Tôi tin rằng chỉ cần …, nhất định sẽ ….",
    "我相信，只要不怕失败，就一定能走向成功。"
   ]
  ]
 },
 {
  "id": "dang-5",
  "hz": "比较选择类",
  "name": "So sánh và lựa chọn",
  "signs": [
   "A还是B",
   "你更喜欢哪一种……",
   "……和……哪个好"
  ],
  "focus": "Phải CHỌN RÕ một bên ngay câu đầu. So sánh 2 điểm có dùng câu 比; thừa nhận ưu điểm của bên kia bằng 虽然……但是…… rồi quay lại lựa chọn của mình.",
  "steps": [
   [
    "表态 · Chọn (≈15–20 chữ)",
    "比起A，我更喜欢B。(Có thể nhắc lại đề: A还是B？)"
   ],
   [
    "理由 · Lý do (≈50–60 chữ)",
    "一是因为……，二是因为……; dùng câu so sánh: B比A……得多 / A没有B那么……."
   ],
   [
    "让步+结论 · Kết (≈20 chữ)",
    "虽然A也有……的好处，但是…… → 所以，B更适合我。"
   ]
  ],
  "colloc": [
   [
    "更适合我",
    "phù hợp với tôi hơn",
    "在家工作更适合我，因为我喜欢安静。",
    "Làm việc ở nhà hợp với tôi hơn, vì tôi thích yên tĩnh."
   ],
   [
    "各有各的好处",
    "mỗi bên có cái hay riêng",
    "坐火车和坐飞机各有各的好处。",
    "Đi tàu hỏa và đi máy bay mỗi cách có cái hay riêng."
   ],
   [
    "花更少的钱",
    "tốn ít tiền hơn",
    "自己做饭能花更少的钱，也吃得更健康。",
    "Tự nấu ăn tốn ít tiền hơn, ăn cũng lành mạnh hơn."
   ],
   [
    "自由安排时间",
    "tự do sắp xếp thời gian",
    "自己去旅游可以自由安排时间。",
    "Tự đi du lịch có thể tự do sắp xếp thời gian."
   ],
   [
    "省时间",
    "tiết kiệm thời gian",
    "坐飞机比坐火车省时间。",
    "Đi máy bay tiết kiệm thời gian hơn đi tàu."
   ],
   [
    "比较安全",
    "tương đối an toàn",
    "晚上和朋友一起回家比较安全。",
    "Buổi tối về nhà cùng bạn tương đối an toàn."
   ],
   [
    "不用担心",
    "không phải lo",
    "住在学校宿舍，不用担心上课迟到。",
    "Ở ký túc xá thì không phải lo đi học muộn."
   ],
   [
    "有很多选择",
    "có nhiều lựa chọn",
    "在大城市买东西有很多选择。",
    "Ở thành phố lớn mua sắm có nhiều lựa chọn."
   ],
   [
    "做出选择",
    "đưa ra lựa chọn",
    "考虑了很久，我终于做出了选择。",
    "Suy nghĩ rất lâu, cuối cùng tôi đã đưa ra lựa chọn."
   ],
   [
    "便宜得多",
    "rẻ hơn nhiều",
    "网上的衣服比商店里便宜得多。",
    "Quần áo trên mạng rẻ hơn trong cửa hàng nhiều."
   ]
  ],
  "patterns": [
   {
    "p": "比起A，我更喜欢B",
    "ex": "比起坐飞机，我更喜欢坐火车。",
    "vi": "So với đi máy bay, tôi thích đi tàu hỏa hơn.",
    "use": "Câu mở bài: nêu rõ mình chọn bên nào ngay từ đầu."
   },
   {
    "p": "A比B + tính từ（+得多/一点儿）",
    "ex": "在家做饭比在外面吃便宜得多。",
    "vi": "Nấu ăn ở nhà rẻ hơn ăn ngoài nhiều.",
    "use": "Thân bài: so sánh trực tiếp hai lựa chọn ở một điểm cụ thể (giá, tốc độ, sức khỏe…)."
   },
   {
    "p": "A没有B那么……",
    "ex": "坐火车没有坐飞机那么快，但是更舒服。",
    "vi": "Đi tàu không nhanh bằng máy bay nhưng thoải mái hơn.",
    "use": "Khi nói bên kia kém hơn ở một điểm, hoặc khi thừa nhận nhược điểm của lựa chọn của mình."
   },
   {
    "p": "一是因为……，二是因为……",
    "ex": "一是因为比较健康，二是因为比较便宜。",
    "vi": "Một là vì tương đối lành mạnh, hai là vì tương đối rẻ.",
    "use": "Thân bài: nêu 2 lý do cho lựa chọn của mình theo thứ tự."
   },
   {
    "p": "虽然A……，但是我还是选择B",
    "ex": "虽然一个人旅行很自由，但是我还是选择和朋友一起去。",
    "vi": "Tuy đi du lịch một mình rất tự do, nhưng tôi vẫn chọn đi cùng bạn bè.",
    "use": "Gần cuối bài: thừa nhận ưu điểm của bên kia nhưng vẫn giữ lựa chọn của mình."
   },
   {
    "p": "对我来说，……更适合",
    "ex": "对我来说，在家工作更适合。",
    "vi": "Với tôi, làm việc ở nhà phù hợp hơn.",
    "use": "Câu kết bài: khẳng định lại lựa chọn phù hợp với bản thân."
   }
  ],
  "exams": [
   {
    "zh": "对成功而言，能力和运气，哪个更重要？为什么？",
    "src": {
     "label": "Đề HSKK H91107",
     "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H91107.pdf"
    },
    "essay": "对成功来说，能力和运气都很重要，但我认为能力更重要。首先，运气是我们不能控制的，而能力是可以通过努力提高的。其次，就算机会来了，如果没有能力，我们也抓不住它。比如，公司有一个去中国工作的机会，只有汉语好的人才能得到。当然，好运气能帮助我们更快地成功，但是它不会一直跟着我们。所以，与其等待运气，不如努力提高自己的能力。",
    "inFrame": true
   },
   {
    "zh": "你认为电子书会取代纸质图书吗？为什么？",
    "src": {
     "label": "Đề HSKK H91311",
     "url": "https://hummedia.manchester.ac.uk/schools/salc/centres/confucius/hsk/pastpapers/advancedoral/H91311-exam-paper.pdf"
    },
    "essay": "我认为电子书不会完全取代纸质图书。虽然电子书有很多优点，比如又便宜又方便，一个手机里就能放几百本书，但是纸质书也有电子书比不上的地方。首先，看纸质书眼睛不容易累。其次，很多人喜欢把书拿在手里的感觉，还可以在上面写笔记。另外，纸质书还可以作为礼物送给朋友。所以，我觉得将来电子书和纸质书会一起存在，人们可以根据需要来选择。",
    "inFrame": true
   },
   {
    "zh": "你觉得教育孩子时，鼓励和批评哪个更有效？为什么？",
    "src": {
     "label": "Đề HSKK H91209",
     "url": "https://chinesexpert.net/wp-content/uploads/2022/12/H91209.pdf"
    },
    "essay": "我觉得在教育孩子的时候，鼓励比批评更有效。首先，鼓励能让孩子更有信心。孩子做得好的时候，父母说一句“你真棒”，孩子就会更愿意努力。其次，经常被批评的孩子容易变得紧张，甚至讨厌学习。当然，这并不是说孩子做错了事不能批评，而是批评的时候要注意方法，最好先表扬，再指出问题。总之，多鼓励、少批评，孩子才能健康、快乐地成长。",
    "inFrame": false
   },
   {
    "zh": "选择工作时，你更看重什么？福利待遇、发展前景还是其他方面？为什么？",
    "src": {
     "label": "Đề HSKK H91312",
     "url": "https://www.scribd.com/document/509929944/H91312"
    },
    "essay": "选择工作的时候，福利待遇和发展前景都很重要，但是我更看重发展前景。首先，我现在还年轻，最需要的是学习和积累经验，一份有发展的工作能让我不断进步。其次，只要能力提高了，以后的工资自然也会越来越高。虽然待遇好的工作能让现在的生活更舒服，但是如果每天做一样的事情，学不到新东西，时间长了我会觉得很无聊。所以，我会选择发展前景更好的工作。",
    "inFrame": false
   },
   {
    "zh": "你喜欢在城市生活还是在农村生活？为什么？",
    "src": null,
    "essay": "城市生活和农村生活各有各的好处，不过我更喜欢在城市生活。首先，城市的交通很方便，去哪儿都很容易。其次，城市里工作机会多，还有很多大学、医院和商场，生活很方便。当然，农村也有城市比不上的地方，比如空气新鲜、环境安静，生活压力也比较小。但是对现在的我来说，城市能给我更多的机会。所以，我还是选择在城市生活。",
    "inFrame": false
   }
  ],
  "frame": {
   "mo": {
    "len": "1–2 câu, khoảng 20–30 chữ",
    "what": "Nhắc lại 2 lựa chọn trong đề và chọn ngay một bên. Không viết kiểu “cả hai đều tốt” rồi bỏ lửng.",
    "mau": [
     "A和B都很重要/各有各的好处，但是我认为/我更……A。"
    ],
    "vd": "对成功来说，能力和运气都很重要，但我认为能力更重要。"
   },
   "than": {
    "len": "3–4 câu, khoảng 60–80 chữ",
    "what": "2 lý do cho bên mình chọn, rồi 1 câu thừa nhận bên kia cũng có điểm tốt và giải thích vì sao vẫn chọn bên mình.",
    "steps": [
     [
      "Lý do 1",
      "首先，A……，而B……。"
     ],
     [
      "Lý do 2 + ví dụ",
      "其次，……。比如……。"
     ],
     [
      "Thừa nhận bên kia",
      "当然/虽然B也有好处，比如……，但是……。"
     ]
    ],
    "vd": "当然，好运气能帮助我们更快地成功，但是它不会一直跟着我们。"
   },
   "ket": {
    "len": "1–2 câu, khoảng 20–30 chữ",
    "what": "Chốt lại lựa chọn.",
    "mau": [
     "所以，我还是选择……。",
     "与其……，不如……。"
    ],
    "vd": "所以，与其等待运气，不如努力提高自己的能力。"
   },
   "variant": "Đề “có thay thế không” (取代): mở bài trả lời 会/不会, thân bài so sánh ưu điểm của mỗi bên, kết bài nói hai bên sẽ cùng tồn tại hay một bên sẽ thắng."
  },
  "samples": [
   {
    "title": "对成功而言，能力和运气，哪个更重要？为什么？",
    "parts": [
     [
      "mo",
      "Thừa nhận cả hai quan trọng, chọn ngay năng lực.",
      "对成功来说，能力和运气都很重要，但我认为能力更重要。"
     ],
     [
      "than",
      "2 lý do (một cái kiểm soát được, một cái không; có năng lực mới nắm được cơ hội) + ví dụ.",
      "首先，运气是我们不能控制的，而能力是可以通过努力提高的。其次，就算机会来了，如果没有能力，我们也抓不住它。比如，公司有一个去中国工作的机会，只有汉语好的人才能得到。"
     ],
     [
      "ket",
      "Thừa nhận may mắn + chốt bằng 与其……不如…….",
      "当然，好运气能帮助我们更快地成功，但是它不会一直跟着我们。所以，与其等待运气，不如努力提高自己的能力。"
     ]
    ]
   },
   {
    "title": "你认为电子书会取代纸质图书吗？为什么？",
    "parts": [
     [
      "mo",
      "Trả lời thẳng “không”.",
      "我认为电子书不会完全取代纸质图书。"
     ],
     [
      "than",
      "Thừa nhận ưu điểm sách điện tử trước, rồi 3 điểm mạnh của sách giấy.",
      "虽然电子书有很多优点，比如又便宜又方便，一个手机里就能放几百本书，但是纸质书也有电子书比不上的地方。首先，看纸质书眼睛不容易累。其次，很多人喜欢把书拿在手里的感觉，还可以在上面写笔记。另外，纸质书还可以作为礼物送给朋友。"
     ],
     [
      "ket",
      "Hai loại sẽ cùng tồn tại.",
      "所以，我觉得将来电子书和纸质书会一起存在，人们可以根据需要来选择。"
     ]
    ]
   }
  ],
  "open": [
   [
    "A和B各有各的好处，不过对我来说，我更……A。",
    "A và B mỗi cái có cái hay riêng, nhưng với tôi, tôi … A hơn.",
    "城市生活和农村生活各有各的好处，不过对我来说，我更喜欢城市。"
   ],
   [
    "如果让我在A和B之间选择，我会毫不犹豫地选择A。",
    "Nếu để tôi chọn giữa A và B, tôi sẽ không chút do dự mà chọn A.",
    "如果让我在鼓励和批评之间选择，我会毫不犹豫地选择鼓励。"
   ],
   [
    "有人喜欢A，有人喜欢B，而我属于前者/后者，原因有两个。",
    "Có người thích A, có người thích B, còn tôi thuộc nhóm trước/sau, vì hai lý do.",
    "有人喜欢看电子书，有人喜欢看纸质书，而我属于后者，原因有两个。"
   ],
   [
    "很多人都在讨论A和B哪个更好，我的答案是……。",
    "Nhiều người tranh luận A và B cái nào tốt hơn, câu trả lời của tôi là ….",
    ""
   ]
  ],
  "close": [
   [
    "总之，A虽然也不错，但是B更适合我。",
    "Tóm lại, A tuy cũng không tệ, nhưng B hợp với tôi hơn.",
    ""
   ],
   [
    "与其……，不如……。这就是我的选择。",
    "Thay vì …, chi bằng …. Đó là lựa chọn của tôi.",
    "与其羡慕别人运气好，不如自己多努力。这就是我的选择。"
   ],
   [
    "当然，选择没有对错，最重要的是找到最适合自己的。",
    "Đương nhiên, lựa chọn không có đúng sai, quan trọng nhất là tìm được cái hợp với mình nhất.",
    ""
   ],
   [
    "所以，如果再让我选一次，我还是会选择……。",
    "Cho nên, nếu được chọn lại lần nữa, tôi vẫn sẽ chọn ….",
    "所以，如果再让我选一次，我还是会选择发展前景好的工作。"
   ]
  ]
 },
 {
  "id": "dang-6",
  "hz": "计划愿望类",
  "name": "Kế hoạch và mong muốn",
  "signs": [
   "我的计划",
   "我的梦想",
   "将来……",
   "最想……"
  ],
  "focus": "Nêu mục tiêu CỤ THỂ, giải thích vì sao, rồi nói các bước thực hiện theo thời gian (先 → 然后 → 最后). Kết bằng quyết tâm/niềm tin.",
  "steps": [
   [
    "目标 · Mục tiêu (≈15–20 chữ)",
    "我的梦想/计划是……; nếu có 2 kế hoạch: 第一个计划是……第二个……"
   ],
   [
    "原因+步骤 · Lý do và các bước (≈60 chữ)",
    "因为……，所以…… → 为了实现这个目标，我打算先……，然后……."
   ],
   [
    "结尾 · Kết (≈15–20 chữ)",
    "我相信，只要……，就一定能…… / 到时候……."
   ]
  ],
  "colloc": [
   [
    "实现梦想",
    "thực hiện ước mơ",
    "为了实现梦想，她每天学习到很晚。",
    "Để thực hiện ước mơ, ngày nào cô ấy cũng học đến rất khuya."
   ],
   [
    "完成目标",
    "hoàn thành mục tiêu",
    "我希望今年能完成这个目标。",
    "Tôi hy vọng năm nay có thể hoàn thành mục tiêu này."
   ],
   [
    "做好准备",
    "chuẩn bị tốt",
    "去中国留学以前，我要做好准备。",
    "Trước khi sang Trung Quốc du học, tôi phải chuẩn bị tốt."
   ],
   [
    "通过考试",
    "thi đỗ",
    "我打算明年六月通过HSK四级考试。",
    "Tôi dự định tháng 6 năm sau thi đỗ HSK4."
   ],
   [
    "存一笔钱",
    "để dành một khoản tiền",
    "我想存一笔钱，带父母去旅行。",
    "Tôi muốn để dành một khoản tiền, đưa bố mẹ đi du lịch."
   ],
   [
    "学会一门技术",
    "học được một nghề/kỹ thuật",
    "我想学会一门技术，比如做蛋糕。",
    "Tôi muốn học một nghề, ví dụ làm bánh kem."
   ],
   [
    "打好基础",
    "xây nền tảng vững",
    "学中文一定要先打好基础。",
    "Học tiếng Trung nhất định phải xây nền tảng vững trước."
   ],
   [
    "一步一步地",
    "từng bước một",
    "我会一步一步地完成我的计划。",
    "Tôi sẽ từng bước hoàn thành kế hoạch của mình."
   ],
   [
    "积累经验",
    "tích lũy kinh nghiệm",
    "毕业以后，我想先在大公司积累经验。",
    "Sau khi tốt nghiệp, tôi muốn tích lũy kinh nghiệm ở công ty lớn trước."
   ],
   [
    "有机会的话",
    "nếu có cơ hội",
    "有机会的话，我想去北京看看长城。",
    "Nếu có cơ hội, tôi muốn đến Bắc Kinh ngắm Vạn Lý Trường Thành."
   ]
  ],
  "patterns": [
   {
    "p": "我的梦想是……",
    "ex": "我的梦想是当一名中文老师。",
    "vi": "Ước mơ của tôi là trở thành giáo viên tiếng Trung.",
    "use": "Câu mở bài: nêu ước mơ hoặc mục tiêu."
   },
   {
    "p": "我打算/准备……",
    "ex": "明年我打算去中国旅行。",
    "vi": "Năm sau tôi dự định đi du lịch Trung Quốc.",
    "use": "Thân bài: nói việc cụ thể mình định làm trong tương lai (thay cho 想 để câu chắc chắn hơn)."
   },
   {
    "p": "为了实现这个目标，我……",
    "ex": "为了实现这个目标，我每天背二十个生词。",
    "vi": "Để đạt mục tiêu này, mỗi ngày tôi học thuộc 20 từ mới.",
    "use": "Chuyển từ phần mục tiêu sang phần các bước thực hiện."
   },
   {
    "p": "先……，然后……，最后……",
    "ex": "我打算先通过四级考试，然后再准备五级。",
    "vi": "Tôi dự định thi đỗ HSK4 trước, sau đó chuẩn bị HSK5.",
    "use": "Thân bài: trình bày các bước theo trình tự thời gian."
   },
   {
    "p": "只要……，就一定……",
    "ex": "只要坚持下去，就一定能成功。",
    "vi": "Chỉ cần kiên trì thì nhất định sẽ thành công.",
    "use": "Câu kết bài: thể hiện niềm tin, quyết tâm vào việc đạt được mục tiêu."
   },
   {
    "p": "到时候，……",
    "ex": "到时候，我就可以带父母去中国玩了。",
    "vi": "Đến lúc đó, tôi có thể đưa bố mẹ đi Trung Quốc chơi.",
    "use": "Câu kết bài: hình dung kết quả khi mục tiêu đã thành hiện thực."
   }
  ],
  "exams": [
   {
    "zh": "如果给你7天假，你打算怎么安排？",
    "src": {
     "label": "Đề HSKK H81105",
     "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H81105.pdf"
    },
    "essay": "如果给我七天假，我打算这样安排。前两天，我会好好在家休息，把平时没时间看的书看完，再陪父母吃几顿饭。第三天到第六天，我想和朋友一起去岘港旅行，在海边游泳、吃海鲜，好好放松一下。最后一天，我会在家整理房间，准备好上班要用的东西。我觉得假期不只是用来玩儿的，也是给自己“充电”的好机会。希望我能早点儿有这样一个假期！",
    "inFrame": true
   },
   {
    "zh": "你有什么愿望？你打算如何实现它？",
    "src": {
     "label": "Đề HSKK H91312",
     "url": "https://www.scribd.com/document/509929944/H91312"
    },
    "essay": "我的愿望是将来能去中国留学。为了实现这个愿望，我打算分三步走。第一步，今年我要通过HSK四级考试，每天至少学习两个小时汉语。第二步，明年我会开始准备申请奖学金，同时多了解中国大学的情况。第三步，我会一边工作一边存钱，为留学做好准备。虽然这条路不容易，但是我相信，只要一步一步地努力，我的愿望就一定能实现。",
    "inFrame": true
   },
   {
    "zh": "父亲或母亲过生日时，你想送他（她）什么礼物？",
    "src": {
     "label": "Đề HSKK H80000 (đề mẫu)",
     "url": "https://chinesexpert.net/wp-content/uploads/2023/07/H80000.pdf"
    },
    "essay": "下个月就是妈妈的生日了，我打算送她一份特别的礼物。妈妈平时工作很辛苦，而且经常说自己腰疼，所以我想给她买一把按摩椅。为了买这个礼物，我已经开始存钱了，每个月少买一件衣服、少喝几杯奶茶。除了按摩椅，我还打算亲手给她做一个蛋糕，写一张生日卡片。我希望妈妈收到礼物以后能感受到我对她的爱，也希望她身体越来越健康。",
    "inFrame": false
   },
   {
    "zh": "请谈谈你未来5年的计划。",
    "src": {
     "label": "Đề HSKK H91311",
     "url": "https://hummedia.manchester.ac.uk/schools/salc/centres/confucius/hsk/pastpapers/advancedoral/H91311-exam-paper.pdf"
    },
    "essay": "未来五年，我有三个重要的计划。首先，我打算在两年内通过HSK五级考试，让自己的汉语水平更上一层楼。然后，我希望能找到一份和汉语有关的工作，比如当翻译或者汉语老师。最后，我想存一些钱，带父母去中国旅行一次，因为他们一直很想去北京看看。我知道这些计划不容易完成，但是只要每天都朝着目标努力，五年以后的我一定会感谢今天的自己。",
    "inFrame": false
   },
   {
    "zh": "如果可以重新开始，你最想改变什么？",
    "src": {
     "label": "Đề HSKK H91105",
     "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H91105.pdf"
    },
    "essay": "如果可以重新开始，我最想改变的是上大学时的学习态度。那时候我觉得考试及格就行了，所以经常不去上课，把很多时间都花在玩儿游戏上。毕业以后找工作的时候，我才发现自己什么都不会，后悔得不得了。如果能重新开始，我一定会认真上每一节课，多参加社会活动，还会早一点儿开始学汉语。不过，过去的已经没办法改变了，我能做的就是从现在开始努力。",
    "inFrame": false
   }
  ],
  "frame": {
   "mo": {
    "len": "1–2 câu, khoảng 20–30 chữ",
    "what": "Nói ngay kế hoạch / mong muốn là gì. Nếu đề có 如果, nhắc lại giả định đó ở câu đầu.",
    "mau": [
     "如果……，我打算……。",
     "我的愿望是……。"
    ],
    "vd": "如果给我七天假，我打算这样安排。"
   },
   "than": {
    "len": "3–4 câu, khoảng 60–80 chữ",
    "what": "Chia kế hoạch thành 2–3 bước theo thứ tự (hoặc theo thời gian), mỗi bước nói làm gì và vì sao.",
    "steps": [
     [
      "Bước 1",
      "首先/第一步/前两天，我会……。"
     ],
     [
      "Bước 2",
      "然后/第二步，我打算……，因为……。"
     ],
     [
      "Bước 3",
      "最后，我想……。"
     ]
    ],
    "vd": "第一步，今年我要通过HSK四级考试，每天至少学习两个小时汉语。"
   },
   "ket": {
    "len": "1–2 câu, khoảng 20–30 chữ",
    "what": "Nói quyết tâm hoặc điều mình mong đợi.",
    "mau": [
     "我相信，只要……，就一定能……。",
     "希望……。"
    ],
    "vd": "虽然这条路不容易，但是我相信，只要一步一步地努力，我的愿望就一定能实现。"
   },
   "variant": "Đề “nếu được làm lại” (重新开始): thân bài đổi thành 那时候……（chuyện cũ）→ 后来我才发现……（hối tiếc）→ 如果能重新开始，我一定会……。"
  },
  "samples": [
   {
    "title": "如果给你7天假，你打算怎么安排？",
    "parts": [
     [
      "mo",
      "Nhắc lại giả định + báo sẽ kể cách sắp xếp.",
      "如果给我七天假，我打算这样安排。"
     ],
     [
      "than",
      "Chia 7 ngày thành 3 chặng, mỗi chặng 1 việc cụ thể.",
      "前两天，我会好好在家休息，把平时没时间看的书看完，再陪父母吃几顿饭。第三天到第六天，我想和朋友一起去岘港旅行，在海边游泳、吃海鲜，好好放松一下。最后一天，我会在家整理房间，准备好上班要用的东西。"
     ],
     [
      "ket",
      "Ý nghĩa của kỳ nghỉ + mong muốn.",
      "我觉得假期不只是用来玩儿的，也是给自己“充电”的好机会。希望我能早点儿有这样一个假期！"
     ]
    ]
   },
   {
    "title": "你有什么愿望？你打算如何实现它？",
    "parts": [
     [
      "mo",
      "Nói ngay mong ước là gì.",
      "我的愿望是将来能去中国留学。"
     ],
     [
      "than",
      "3 bước thực hiện (第一步 / 第二步 / 第三步).",
      "为了实现这个愿望，我打算分三步走。第一步，今年我要通过HSK四级考试，每天至少学习两个小时汉语。第二步，明年我会开始准备申请奖学金，同时多了解中国大学的情况。第三步，我会一边工作一边存钱，为留学做好准备。"
     ],
     [
      "ket",
      "Quyết tâm.",
      "虽然这条路不容易，但是我相信，只要一步一步地努力，我的愿望就一定能实现。"
     ]
    ]
   }
  ],
  "open": [
   [
    "每个人心里都有一个梦想，我的梦想是……。",
    "Ai cũng có một ước mơ trong lòng, ước mơ của tôi là….",
    "每个人心里都有一个梦想，我的梦想是将来能去中国留学。"
   ],
   [
    "有了计划，才知道该往哪儿走。关于……，我的计划是这样的。",
    "Có kế hoạch mới biết nên đi về đâu. Về …, kế hoạch của tôi như sau.",
    "有了计划，才知道该往哪儿走。关于未来五年，我的计划是这样的。"
   ],
   [
    "如果……，我最想做的事情就是……。",
    "Nếu …, việc tôi muốn làm nhất chính là….",
    "如果有一个月的假期，我最想做的事情就是去中国旅行。"
   ],
   [
    "很多人问过我……，我的回答一直都是……。",
    "Nhiều người từng hỏi tôi …, câu trả lời của tôi trước giờ vẫn là….",
    "很多人问过我以后想做什么，我的回答一直都是当一名汉语老师。"
   ]
  ],
  "close": [
   [
    "我相信，只要一步一步地努力，我的……就一定能实现。",
    "Tôi tin rằng chỉ cần cố gắng từng bước, … của tôi nhất định sẽ thành hiện thực.",
    ""
   ],
   [
    "虽然……不容易，但是我会坚持下去。……以后的我，一定会感谢今天的自己。",
    "Tuy … không dễ, nhưng tôi sẽ kiên trì. Tôi của … sau này nhất định sẽ cảm ơn tôi của hôm nay.",
    "虽然这些计划不容易，但是我会坚持下去。五年以后的我，一定会感谢今天的自己。"
   ],
   [
    "机会总是留给有准备的人，所以我决定从今天就开始行动。",
    "Cơ hội luôn dành cho người có chuẩn bị, nên tôi quyết định bắt đầu hành động từ hôm nay.",
    ""
   ],
   [
    "我真希望……的那一天早点儿到来。",
    "Tôi thật mong ngày … sớm đến.",
    "我真希望拿到中国大学录取通知书的那一天早点儿到来。"
   ]
  ]
 }
];

window.W70_GENERAL = {
 "steps": [
  [
   "1 · 审题",
   "Nhận dạng đề",
   "Đọc đề, nhìn “dấu hiệu đề” để biết thuộc dạng nào trong 6 dạng → chọn khung viết tương ứng."
  ],
  [
   "2 · 列提纲",
   "Lập dàn ý 1–2 phút",
   "Ghi 5–8 từ khóa theo 5W: What – Where – When – Who – Why (+ cảm xúc). Không viết nháp cả bài."
  ],
  [
   "3 · 写",
   "Viết theo khung",
   "Mở – Thân – Kết. Mục tiêu 100–120 chữ để an toàn với yêu cầu tối thiểu 80 chữ. Dùng câu dài có từ nối, tránh câu đơn kiểu HSK3."
  ],
  [
   "4 · 检查",
   "Soát lỗi",
   "Chữ viết sai, vị trí 了, 的/得/地, dấu câu, đủ số chữ, câu kết có trả lời đúng đề không."
  ]
 ],
 "ladder": [
  "Viết câu đúng",
  "Mở rộng câu",
  "Đoạn 40 chữ",
  "Đoạn 80 chữ",
  "Bài 100–120 chữ"
 ],
 "connectors": "首先…其次…最后 · 一开始…后来…最后 · 因为…所以 · 虽然…但是 · 不仅…而且 · 如果…就 · 只要…就 · 为了… · 比如… · 总之…"
};
