/* Luyện viết câu 70 – HSK4 3.0: 根据给定的话题，写一篇不少于80字的短文.
   Mỗi dạng gồm:
   - signs: dấu hiệu nhận biết đề      - exams: đề đã xuất hiện {zh, vi, src, label, url, hint}
   - sample (tùy chọn): bài mẫu {title, sents:[[vai, câu, ghi chú]], vi}   - vocab (tùy chọn): [{g: nhóm, w: [[chữ, pinyin, nghĩa]]}]
   - steps: các bước triển khai         - colloc: [cụm từ, nghĩa, câu ví dụ, dịch câu ví dụ]
   - patterns: mẫu câu {p, ex, vi, use = khi nào dùng}                  - open / close: mở bài / kết bài vạn năng [mẫu, nghĩa, ví dụ áp dụng]
   - template: khung viết ("mo" = mở bài, "than" = thân bài, "ket" = kết bài) */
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
  "open": [
   [
    "在我的生活中，有很多难忘的经历，其中让我印象最深的是……。",
    "Trong cuộc sống của tôi có nhiều trải nghiệm khó quên, trong đó ấn tượng nhất là…",
    "……其中让我印象最深的是去年夏天的大叻之旅。"
   ],
   [
    "……的时候，我和……一起……，那是我第一次……。",
    "Khi…, tôi cùng… …, đó là lần đầu tiên tôi…",
    "十岁的时候，我和爸爸一起去河内，那是我第一次坐飞机。"
   ],
   [
    "每个人都有过……的经历，我也有过一次。",
    "Ai cũng từng có trải nghiệm…, tôi cũng từng có một lần.",
    "每个人都有过迟到的经历，我也有过一次。"
   ]
  ],
  "close": [
   [
    "这次经历让我明白了……，我永远也忘不了。",
    "Trải nghiệm này giúp tôi hiểu rằng…, tôi mãi mãi không quên được.",
    "这次经历让我明白了做事要提前准备，我永远也忘不了。"
   ],
   [
    "虽然已经过去很久了，但是现在想起来，我还是觉得……。",
    "Tuy đã qua rất lâu rồi, nhưng bây giờ nghĩ lại, tôi vẫn thấy…",
    "虽然已经过去很久了，但是现在想起来，我还是觉得很开心。"
   ],
   [
    "从那以后，我……。",
    "Từ đó về sau, tôi…",
    "从那以后，我每天都提前半个小时出门。"
   ]
  ],
  "template": [
   [
    "mo",
    "去年/……的时候，我和……一起去/做了……。"
   ],
   [
    "than",
    "一开始，……。后来，……。没想到……，我们只好……。最后，……。"
   ],
   [
    "ket",
    "这次经历让我……，我永远也忘不了。"
   ]
  ],
  "templateTip": "Đề “第一次……” thì mở bằng 我第一次……是在……的时候; đề “一件让我……的事” thì kết bằng cảm xúc đó (感动 / 后悔 / 开心).",
  "exams": [
   {
    "zh": "请写一篇不少于80字的短文，介绍一下你最难忘的一次旅行。",
    "vi": "Viết đoạn văn ≥80 chữ, giới thiệu chuyến du lịch đáng nhớ nhất của bạn.",
    "src": "cti",
    "label": "Đề mẫu chính thức HSK4 3.0 (汉考国际, 12/2025)",
    "url": "https://indopanda.co.id/wp-content/uploads/2026/01/HSK-3.0-HSK-4-Model-Test.pdf",
    "hint": "Đề dùng chữ 介绍 nhưng thực chất là KỂ một chuyến đi. Chọn 1 sự cố/điểm nhấn (mưa, lạc đường, gặp người tốt…), không kể lịch trình từng ngày."
   },
   {
    "zh": "请介绍一件值得你骄傲的事情。",
    "vi": "Hãy kể một việc khiến bạn tự hào.",
    "src": "hskk",
    "label": "HSKK trung cấp · H81004 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H81004.pdf",
    "hint": "Chọn 1 việc cụ thể (thi đỗ, tự nấu bữa cơm cho gia đình, chạy hết 5km…). Kể: khó khăn lúc đầu → cố gắng thế nào → kết quả → vì sao tự hào."
   },
   {
    "zh": "请简单介绍一下，跟一年前比，你有哪些变化？",
    "vi": "So với một năm trước, bạn đã thay đổi những gì?",
    "src": "hskk",
    "label": "HSKK trung cấp · H81312 · phần 回答问题",
    "url": "https://hummedia.manchester.ac.uk/schools/salc/centres/confucius/hsk/pastpapers/intermediateoral/H81312-exam-paper.pdf",
    "hint": "Dùng 以前……，现在……. Chọn 1–2 thay đổi, mỗi thay đổi gắn với 1 sự việc làm mình thay đổi (từ đó mới có chất 经历)."
   }
  ],
  "sample": {
   "title": "请写一篇不少于80字的短文，介绍一下你最难忘的一次旅行。",
   "sents": [
    [
     "mo",
     "去年夏天，我和家人一起去大叻旅行，那是我第一次去那儿。",
     "Mở bài: trả lời khi nào – với ai – đi đâu. Dùng mẫu “……的时候，我和……一起……，那是我第一次……”."
    ],
    [
     "than",
     "我们本来打算第二天去爬山，没想到早上突然下起了大雨。",
     "Điểm nhấn: 本来……，没想到…… + cụm 下起了大雨."
    ],
    [
     "than",
     "一开始大家都很失望，后来服务员告诉我们，附近有一家有名的咖啡馆。",
     "Diễn biến theo thời gian: 一开始……，后来……; có cảm xúc 失望."
    ],
    [
     "than",
     "我们只好去那儿，一边喝咖啡一边听雨。",
     "Cách xử lý: 只好……; câu dài với 一边……一边……."
    ],
    [
     "ket",
     "虽然没能去爬山，但是这次旅行让我明白了：计划常常会变，最重要的是和家人在一起。",
     "Kết bài: bài học với 这次经历/旅行让我明白了…… và 虽然……但是……."
    ],
    [
     "ket",
     "这次旅行，我永远也忘不了。",
     "Câu chốt: 永远也忘不了 – trả lời đúng chữ 难忘 trong đề."
    ]
   ],
   "vi": "Mùa hè năm ngoái, tôi cùng gia đình đi du lịch Đà Lạt, đó là lần đầu tiên tôi đến đó. Chúng tôi vốn định hôm sau đi leo núi, không ngờ buổi sáng trời đột nhiên đổ mưa to. Lúc đầu mọi người đều rất thất vọng, sau đó nhân viên phục vụ nói với chúng tôi gần đây có một quán cà phê nổi tiếng. Chúng tôi đành đến đó, vừa uống cà phê vừa nghe mưa. Tuy không leo núi được, nhưng chuyến đi này giúp tôi hiểu: kế hoạch thường thay đổi, quan trọng nhất là được ở bên gia đình. Chuyến đi này, tôi mãi mãi không quên được."
  },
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
  "open": [
   [
    "说到……，我最先想到的是……。",
    "Nhắc đến…, điều/người đầu tiên tôi nghĩ đến là…",
    "说到好朋友，我最先想到的是小红。"
   ],
   [
    "我最喜欢/佩服的……是……，他/它对我的影响很大。",
    "… mà tôi thích/khâm phục nhất là…, người/nó ảnh hưởng đến tôi rất lớn.",
    "我最佩服的人是我的妈妈，她对我的影响很大。"
   ],
   [
    "我想给大家介绍一下……。",
    "Tôi muốn giới thiệu với mọi người về…",
    "我想给大家介绍一下我的家乡——会安。"
   ]
  ],
  "close": [
   [
    "这就是我最……的……，我真的很喜欢……。",
    "Đó chính là … tôi … nhất, tôi thật sự rất thích…",
    "这就是我最喜欢的季节，我真的很喜欢秋天。"
   ],
   [
    "……不仅……，而且……，所以我非常感谢/喜欢……。",
    "… không chỉ… mà còn…, nên tôi rất biết ơn/thích…",
    "王老师不仅教我知识，而且教我做人，所以我非常感谢她。"
   ],
   [
    "如果有机会，欢迎大家也来……。",
    "Nếu có cơ hội, mời mọi người cũng đến…",
    "如果有机会，欢迎大家也来我的家乡看看。"
   ]
  ],
  "template": [
   [
    "mo",
    "我最喜欢/佩服的……是……。"
   ],
   [
    "than",
    "他/它不仅……，而且……。比如，……。另外，……。"
   ],
   [
    "ket",
    "所以，……对我的影响很大 / 我非常喜欢……。"
   ]
  ],
  "templateTip": "Giới thiệu người: tính cách + 1 câu chuyện nhỏ. Giới thiệu nơi chốn: vị trí + phong cảnh/ẩm thực + cảm xúc. Giới thiệu đồ vật: ai tặng/mua khi nào + công dụng + ý nghĩa.",
  "exams": [
   {
    "zh": "你最想感谢的人是谁？为什么？",
    "vi": "Người bạn muốn cảm ơn nhất là ai? Vì sao?",
    "src": "hskk",
    "label": "HSKK trung cấp · H81311 · phần 回答问题",
    "url": "https://hummedia.manchester.ac.uk/schools/salc/centres/confucius/hsk/pastpapers/intermediateoral/H81311-exam-paper.pdf",
    "hint": "Giới thiệu người đó (quan hệ, tính cách) + 1 việc người đó đã giúp mình."
   },
   {
    "zh": "你有什么兴趣和爱好？请谈谈它对你的影响。",
    "vi": "Bạn có sở thích gì? Hãy nói về ảnh hưởng của nó đối với bạn.",
    "src": "hskk",
    "label": "HSKK trung cấp · H81001 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2023/07/H81001.pdf",
    "hint": "Sở thích là gì, bắt đầu từ khi nào, 2 ảnh hưởng tốt (sức khỏe, bạn bè…)."
   },
   {
    "zh": "你喜欢和什么样的人交朋友？为什么？",
    "vi": "Bạn thích kết bạn với kiểu người nào? Vì sao?",
    "src": "hskk",
    "label": "HSKK trung cấp · H81003 · phần 回答问题",
    "url": "https://www.chinesetest.cn/userfiles/file/HSKK/HSKK2/H81003.pdf",
    "hint": "2 đặc điểm (诚实, 幽默…), mỗi đặc điểm 1 lý do hoặc ví dụ một người bạn."
   },
   {
    "zh": "你喜欢做什么样的工作？为什么？",
    "vi": "Bạn thích làm công việc như thế nào? Vì sao?",
    "src": "hskk",
    "label": "HSKK trung cấp · H81004 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H81004.pdf",
    "hint": "Nêu công việc/đặc điểm công việc + 2 lý do (hợp tính cách, có cơ hội học hỏi)."
   },
   {
    "zh": "你喜欢看新闻吗？为什么？",
    "vi": "Bạn có thích xem tin tức không? Vì sao?",
    "src": "hskk",
    "label": "HSKK trung cấp · H81105 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H81105.pdf",
    "hint": "Trả lời rõ thích/không, thường xem ở đâu, lúc nào, 2 lý do."
   },
   {
    "zh": "你喜欢什么运动？为什么？",
    "vi": "Bạn thích môn thể thao nào? Vì sao?",
    "src": "hskk",
    "label": "HSKK trung cấp · H81106 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H81106.pdf",
    "hint": "Môn gì, chơi với ai, bao lâu một lần, lợi ích."
   },
   {
    "zh": "你喜欢唱歌吗？为什么？",
    "vi": "Bạn có thích hát không? Vì sao?",
    "src": "hskk",
    "label": "HSKK trung cấp · H81107 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H81107.pdf",
    "hint": "Thích/không + thường hát khi nào, hát bài gì, hát giúp mình thế nào."
   }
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
  "open": [
   [
    "……对每个人来说都很重要，我有几个好方法。",
    "… rất quan trọng với mỗi người, tôi có vài cách hay.",
    "健康对每个人来说都很重要，我有几个好方法。"
   ],
   [
    "为了……，我平时会做这几件事。",
    "Để…, ngày thường tôi làm mấy việc sau.",
    "为了提高中文水平，我平时会做这几件事。"
   ],
   [
    "很多人问我怎样……，其实方法很简单。",
    "Nhiều người hỏi tôi làm sao để…, thật ra cách rất đơn giản.",
    "很多人问我怎样省钱，其实方法很简单。"
   ]
  ],
  "close": [
   [
    "只要坚持这些方法，就一定能……。",
    "Chỉ cần kiên trì những cách này thì nhất định sẽ…",
    "只要坚持这些方法，就一定能看到进步。"
   ],
   [
    "坚持了……以后，我发现……。",
    "Sau khi kiên trì …, tôi nhận thấy…",
    "坚持了半年以后，我发现自己的听力好多了。"
   ],
   [
    "总之，……最重要的是坚持。",
    "Tóm lại, điều quan trọng nhất khi … là kiên trì.",
    "总之，锻炼身体最重要的是坚持。"
   ]
  ],
  "template": [
   [
    "mo",
    "为了……，我平时会做这几件事。"
   ],
   [
    "than",
    "首先，……，这样可以……。其次，……。另外，如果……，我就……。"
   ],
   [
    "ket",
    "坚持了……以后，我……。我觉得最重要的是……。"
   ]
  ],
  "templateTip": "Đề “我平时是怎么……的” viết ở ngôi “tôi” (我平时……); đề “怎样……” có thể viết khuyên chung (我们应该/要……). Mỗi cách nên có con số cụ thể (二十分钟、每周三次) để bài có sức thuyết phục.",
  "exams": [
   {
    "zh": "周末你一般是怎么安排的？",
    "vi": "Cuối tuần bạn thường sắp xếp thế nào?",
    "src": "hskk",
    "label": "HSKK trung cấp · H80000 – đề mẫu · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2023/07/H80000.pdf",
    "hint": "Dùng 首先/然后/最后 hoặc 上午/下午/晚上, cuối bài nói vì sao thích sắp xếp như vậy."
   },
   {
    "zh": "烦恼的时候，你会怎么办？",
    "vi": "Khi phiền muộn, bạn sẽ làm gì?",
    "src": "hskk",
    "label": "HSKK trung cấp · H81210 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2022/12/H81210.pdf",
    "hint": "2–3 cách (nghe nhạc, nói chuyện với bạn, chạy bộ), mỗi cách kèm hiệu quả."
   },
   {
    "zh": "如果朋友和你约会时迟到了，你会怎么样？",
    "vi": "Nếu bạn bè đến muộn khi hẹn với bạn, bạn sẽ thế nào?",
    "src": "hskk",
    "label": "HSKK trung cấp · H81106 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H81106.pdf",
    "hint": "Cách xử lý theo thứ tự: hỏi lý do → thông cảm/nhắc nhở → lần sau làm gì."
   },
   {
    "zh": "遇到压力时，你一般用哪些办法来缓解它？",
    "vi": "Khi gặp áp lực, bạn thường dùng cách nào để giải tỏa?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91001 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2023/07/H91001.pdf",
    "hint": "2–3 cách giảm áp lực + tác dụng. Đề cao cấp, nhưng HSK4 viết được bằng 首先…其次…."
   },
   {
    "zh": "如果别人误会了你，你会怎么办？",
    "vi": "Nếu người khác hiểu lầm bạn, bạn sẽ làm gì?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91210 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2022/12/H91210.pdf",
    "hint": "Bình tĩnh → giải thích → nếu vẫn hiểu lầm thì để thời gian chứng minh."
   }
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
  "open": [
   [
    "现在，越来越多的人……。我认为……。",
    "Hiện nay, ngày càng nhiều người… Tôi cho rằng…",
    "现在，越来越多的人在网上学习。我认为网上学习有很多好处。"
   ],
   [
    "关于……，每个人的看法都不一样。我觉得……。",
    "Về…, mỗi người có cách nhìn khác nhau. Tôi thấy…",
    "关于住在大城市，每个人的看法都不一样。我觉得好处更多。"
   ],
   [
    "……有好处也有坏处，但是我认为好处更多。",
    "… có lợi cũng có hại, nhưng tôi cho rằng lợi nhiều hơn.",
    "手机有好处也有坏处，但是我认为好处更多。"
   ]
  ],
  "close": [
   [
    "总之，我认为……。",
    "Tóm lại, tôi cho rằng…",
    "总之，我认为网上学习让学习变得更简单了。"
   ],
   [
    "总的来说，只要……，……就能……。",
    "Nhìn chung, chỉ cần…, … sẽ có thể…",
    "总的来说，只要合理使用，手机就能让生活更方便。"
   ],
   [
    "所以，我们应该……。",
    "Vì vậy, chúng ta nên…",
    "所以，我们应该少看手机，多陪家人。"
   ]
  ],
  "template": [
   [
    "mo",
    "我认为……。"
   ],
   [
    "than",
    "一方面，……。比如，……。另一方面，……。当然，……也有一些坏处，比如……。"
   ],
   [
    "ket",
    "总之，我认为……。"
   ]
  ],
  "templateTip": "HSK4 không cần lập luận xã hội phức tạp: lấy ví dụ từ chính cuộc sống của bạn (gia đình, công việc, việc học) là đủ thuyết phục.",
  "exams": [
   {
    "zh": "每个人对成功都有自己的理解，请谈谈你的看法。",
    "vi": "Mỗi người hiểu thành công một kiểu, hãy nói quan điểm của bạn.",
    "src": "hskk",
    "label": "HSKK trung cấp · H81001 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2023/07/H81001.pdf",
    "hint": "Nêu định nghĩa của mình về thành công + 2 lý do/ví dụ + nhắc lại quan điểm."
   },
   {
    "zh": "你对减肥是什么态度？为什么？",
    "vi": "Bạn có thái độ thế nào với việc giảm cân? Vì sao?",
    "src": "hskk",
    "label": "HSKK trung cấp · H81003 · phần 回答问题",
    "url": "https://www.chinesetest.cn/userfiles/file/HSKK/HSKK2/H81003.pdf",
    "hint": "Ủng hộ có điều kiện: giảm cân vì sức khỏe, nhưng phản đối nhịn ăn."
   },
   {
    "zh": "有人说“过程比结果更重要”，你怎么看？",
    "vi": "Có người nói “quá trình quan trọng hơn kết quả”, bạn nghĩ sao?",
    "src": "hskk",
    "label": "HSKK trung cấp · H81107 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H81107.pdf",
    "hint": "Đồng ý/không đồng ý rõ ràng + ví dụ học tiếng Trung/thi cử."
   },
   {
    "zh": "你对中学生出国留学怎么看？",
    "vi": "Bạn nghĩ sao về việc học sinh trung học đi du học?",
    "src": "hskk",
    "label": "HSKK trung cấp · H81210 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2022/12/H81210.pdf",
    "hint": "Nêu 1 mặt tốt, 1 mặt chưa tốt, rồi kết luận quan điểm của mình."
   },
   {
    "zh": "你对自己现在的生活满意吗？为什么？",
    "vi": "Bạn có hài lòng với cuộc sống hiện tại không? Vì sao?",
    "src": "hskk",
    "label": "HSKK trung cấp · H81311 · phần 回答问题",
    "url": "https://hummedia.manchester.ac.uk/schools/salc/centres/confucius/hsk/pastpapers/intermediateoral/H81311-exam-paper.pdf",
    "hint": "Hài lòng/chưa + 2 lý do (công việc, gia đình…) + mong muốn."
   },
   {
    "zh": "你对“失败是成功之母”这句话是怎么理解的？",
    "vi": "Bạn hiểu câu “thất bại là mẹ thành công” thế nào?",
    "src": "hskk",
    "label": "HSKK trung cấp · H81312 · phần 回答问题",
    "url": "https://hummedia.manchester.ac.uk/schools/salc/centres/confucius/hsk/pastpapers/intermediateoral/H81312-exam-paper.pdf",
    "hint": "Giải thích câu nói → 1 ví dụ thất bại của mình → bài học."
   },
   {
    "zh": "你认为理想的生活状态是什么样的？请简单说说。",
    "vi": "Theo bạn, trạng thái sống lý tưởng là thế nào?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H90000 – đề mẫu · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2023/07/H90000.pdf",
    "hint": "2–3 yếu tố (sức khỏe, công việc thích, có thời gian cho gia đình)."
   },
   {
    "zh": "有人认为辩论可以让双方取得一致的意见，有人认为辩论会使双方更对立。你怎么看？",
    "vi": "Có người cho rằng tranh luận giúp hai bên thống nhất, có người cho rằng nó khiến hai bên đối lập hơn. Bạn nghĩ sao?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H90000 – đề mẫu · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2023/07/H90000.pdf",
    "hint": "Chọn 1 phía, nói điều kiện: tranh luận có ích khi hai bên tôn trọng nhau."
   },
   {
    "zh": "要成为一名合格的领导，需要具备哪些基本素质？为什么？",
    "vi": "Để làm một người lãnh đạo đạt chuẩn cần những tố chất gì? Vì sao?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91001 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2023/07/H91001.pdf",
    "hint": "2–3 tố chất (有责任心, 会沟通, 公平) mỗi cái 1 lý do."
   },
   {
    "zh": "你认为小孩子该不该有零花钱？为什么？",
    "vi": "Trẻ con có nên có tiền tiêu vặt không? Vì sao?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91003 · phần 回答问题",
    "url": "https://www.chinesetest.cn/userfiles/file/HSKK/HSKK3/H91003.pdf",
    "hint": "Nên, nhưng bố mẹ cần hướng dẫn cách tiêu: 2 lý do + 1 điều kiện."
   },
   {
    "zh": "有人认为“沉默是金”，你怎么看？为什么？",
    "vi": "Có người cho rằng “im lặng là vàng”, bạn nghĩ sao?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91004 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H91004.pdf",
    "hint": "Có lúc đúng, có lúc không: khi nào nên im lặng, khi nào phải nói."
   },
   {
    "zh": "你觉得一个人成熟的标志有哪些？",
    "vi": "Theo bạn, dấu hiệu một người trưởng thành là gì?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91106 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H91106.pdf",
    "hint": "2–3 dấu hiệu (biết chịu trách nhiệm, kiểm soát cảm xúc, hiểu người khác)."
   },
   {
    "zh": "你觉得第一印象重要吗？为什么？",
    "vi": "Ấn tượng đầu tiên có quan trọng không? Vì sao?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91106 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H91106.pdf",
    "hint": "Quan trọng (phỏng vấn, gặp bạn mới) nhưng không phải tất cả."
   },
   {
    "zh": "你认为互联网在哪些方面影响了你的生活？",
    "vi": "Internet ảnh hưởng đến cuộc sống của bạn ở những mặt nào?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91209 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2022/12/H91209.pdf",
    "hint": "Học tập, mua sắm, liên lạc: 2 mặt tốt + 1 mặt cần chú ý."
   },
   {
    "zh": "在选择专业时，应该考虑哪些因素？为什么？",
    "vi": "Khi chọn ngành học nên cân nhắc những yếu tố nào? Vì sao?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91210 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2022/12/H91210.pdf",
    "hint": "Sở thích, năng lực, cơ hội việc làm: dùng 首先…其次…最后."
   },
   {
    "zh": "如果你是老板，你希望雇佣什么样的员工？",
    "vi": "Nếu bạn là ông chủ, bạn muốn tuyển nhân viên thế nào?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91107 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H91107.pdf",
    "hint": "2–3 phẩm chất (认真, 有责任心, 会合作) + lý do."
   }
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
  "open": [
   [
    "A还是B？每个人的选择都不一样。比起A，我更喜欢B。",
    "A hay B? Mỗi người lựa chọn khác nhau. So với A, tôi thích B hơn.",
    "坐飞机还是坐火车？每个人的选择都不一样。比起坐飞机，我更喜欢坐火车。"
   ],
   [
    "A和B各有各的好处，但是对我来说，B更适合。",
    "A và B mỗi bên có cái hay riêng, nhưng với tôi, B phù hợp hơn.",
    "城市和农村各有各的好处，但是对我来说，农村更适合。"
   ],
   [
    "如果让我选择，我会选……。",
    "Nếu để tôi chọn, tôi sẽ chọn…",
    "如果让我选择，我会选和朋友一起旅行。"
   ]
  ],
  "close": [
   [
    "所以，对我来说，……更适合我。",
    "Vì vậy, với tôi, … phù hợp với tôi hơn.",
    "所以，对我来说，在家做饭更适合我。"
   ],
   [
    "当然，A也有它的好处，但是我还是会选择B。",
    "Tất nhiên A cũng có cái hay của nó, nhưng tôi vẫn sẽ chọn B.",
    "当然，电子书也有它的好处，但是我还是会选择纸质书。"
   ],
   [
    "总之，选择什么要看自己的情况，而我更喜欢……。",
    "Tóm lại, chọn gì phải tùy hoàn cảnh của mình, còn tôi thích … hơn.",
    "总之，选择什么要看自己的情况，而我更喜欢住在城市。"
   ]
  ],
  "template": [
   [
    "mo",
    "A还是B？比起A，我更喜欢B。"
   ],
   [
    "than",
    "一是因为B比A……。二是因为……，而A……。"
   ],
   [
    "ket",
    "虽然A也有……的好处，但是……。所以，对我来说B更适合。"
   ]
  ],
  "templateTip": "Có thể chọn “tùy tình huống” nhưng vẫn phải nói rõ bình thường bạn chọn bên nào. Đừng viết hai bên dài bằng nhau rồi không kết luận.",
  "exams": [
   {
    "zh": "你觉得自己和父母那一代人有什么相同和不同的地方？",
    "vi": "Bạn và thế hệ bố mẹ có điểm gì giống và khác nhau?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91004 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H91004.pdf",
    "hint": "1 điểm giống (quan tâm gia đình) + 2 điểm khác (công việc, cách giải trí)."
   },
   {
    "zh": "有人选择贷款买房，有人选择存款买房，你会选择哪种方式？为什么？",
    "vi": "Người vay tiền mua nhà, người tiết kiệm rồi mua. Bạn chọn cách nào? Vì sao?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91105 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H91105.pdf",
    "hint": "Nêu lựa chọn ngay câu đầu, so sánh ưu/nhược mỗi cách, kết lại lựa chọn."
   },
   {
    "zh": "对成功而言，能力和运气，哪个更重要？为什么？",
    "vi": "Với thành công, năng lực và may mắn cái nào quan trọng hơn? Vì sao?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91107 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H91107.pdf",
    "hint": "A比B更重要 + lý do + 虽然B也……，但是……."
   },
   {
    "zh": "你觉得教育孩子时，鼓励和批评哪个更有效？为什么？",
    "vi": "Khi dạy con, khen ngợi và phê bình cái nào hiệu quả hơn? Vì sao?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91209 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2022/12/H91209.pdf",
    "hint": "Chọn 1, thừa nhận cái kia cũng cần, ví dụ từ bản thân."
   },
   {
    "zh": "你认为电子书会取代纸质图书吗？为什么？",
    "vi": "Sách điện tử có thay thế sách giấy không? Vì sao?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91311 · phần 回答问题",
    "url": "https://hummedia.manchester.ac.uk/schools/salc/centres/confucius/hsk/pastpapers/advancedoral/H91311-exam-paper.pdf",
    "hint": "So sánh tiện lợi vs cảm giác đọc → kết luận: 不会完全取代."
   },
   {
    "zh": "选择工作时，你更看重什么？福利待遇、发展前景还是其他方面？为什么？",
    "vi": "Khi chọn việc, bạn coi trọng gì hơn: đãi ngộ, triển vọng phát triển hay điều khác? Vì sao?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91312 · phần 回答问题",
    "url": "https://www.scribd.com/document/509929944/H91312",
    "hint": "Chọn 1 tiêu chí, so với tiêu chí còn lại, 2 lý do."
   }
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
  "open": [
   [
    "每个人都有自己的梦想，我的梦想是……。",
    "Ai cũng có ước mơ của riêng mình, ước mơ của tôi là…",
    "每个人都有自己的梦想，我的梦想是当一名中文老师。"
   ],
   [
    "新的一年/将来，我有……个计划。",
    "Năm mới / trong tương lai, tôi có … kế hoạch.",
    "新的一年，我有两个计划。"
   ],
   [
    "我从小就希望……。",
    "Từ nhỏ tôi đã mong…",
    "我从小就希望能去中国看看。"
   ]
  ],
  "close": [
   [
    "我相信，只要一步一步地努力，我的……就一定能实现。",
    "Tôi tin rằng chỉ cần nỗ lực từng bước, … của tôi nhất định sẽ thành hiện thực.",
    "我相信，只要一步一步地努力，我的梦想就一定能实现。"
   ],
   [
    "到时候，我就可以……了。",
    "Đến lúc đó, tôi có thể … rồi.",
    "到时候，我就可以带父母去北京旅行了。"
   ],
   [
    "虽然……不容易，但是我会坚持下去。",
    "Tuy … không dễ, nhưng tôi sẽ kiên trì đến cùng.",
    "虽然这个计划不容易，但是我会坚持下去。"
   ]
  ],
  "template": [
   [
    "mo",
    "我的梦想/计划是……。"
   ],
   [
    "than",
    "因为……，所以……。为了实现这个目标，我打算先……，然后……，最后……。"
   ],
   [
    "ket",
    "我相信，只要……，就一定能……。"
   ]
  ],
  "templateTip": "Mục tiêu phải đo được (通过HSK四级、每周跑步三次、存十万…), tránh chung chung như “我要努力学习”. Động từ chỉ tương lai: 要、打算、准备、希望; không dùng 了 cho việc chưa xảy ra.",
  "exams": [
   {
    "zh": "父亲或母亲过生日时，你想送他（她）什么礼物？",
    "vi": "Khi bố hoặc mẹ sinh nhật, bạn muốn tặng quà gì?",
    "src": "hskk",
    "label": "HSKK trung cấp · H80000 – đề mẫu · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2023/07/H80000.pdf",
    "hint": "Quà gì + vì sao chọn + định chuẩn bị thế nào + mong bố/mẹ cảm thấy gì."
   },
   {
    "zh": "如果给你7天假，你打算怎么安排？",
    "vi": "Nếu được nghỉ 7 ngày, bạn định sắp xếp thế nào?",
    "src": "hskk",
    "label": "HSKK trung cấp · H81105 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H81105.pdf",
    "hint": "Chia thời gian: 前两天…，然后…，最后…; nói lý do của kế hoạch."
   },
   {
    "zh": "如果现在你有一个月的假期，你打算做什么？",
    "vi": "Nếu bây giờ có một tháng nghỉ, bạn định làm gì?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91003 · phần 回答问题",
    "url": "https://www.chinesetest.cn/userfiles/file/HSKK/HSKK3/H91003.pdf",
    "hint": "2–3 việc theo thứ tự + điều mình mong đạt được."
   },
   {
    "zh": "如果可以重新开始，你最想改变什么？",
    "vi": "Nếu được bắt đầu lại, bạn muốn thay đổi điều gì nhất?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91105 · phần 回答问题",
    "url": "https://chinesexpert.net/wp-content/uploads/2020/11/H91105.pdf",
    "hint": "1 điều + vì sao tiếc + nếu làm lại sẽ làm thế nào."
   },
   {
    "zh": "请谈谈你未来5年的人生规划。",
    "vi": "Hãy nói về kế hoạch cuộc đời 5 năm tới của bạn.",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91311 · phần 回答问题",
    "url": "https://hummedia.manchester.ac.uk/schools/salc/centres/confucius/hsk/pastpapers/advancedoral/H91311-exam-paper.pdf",
    "hint": "Mục tiêu học tập/công việc/cá nhân, dùng 首先…然后…到时候."
   },
   {
    "zh": "你有什么愿望？你打算如何实现它？",
    "vi": "Bạn có mong ước gì? Bạn định thực hiện nó thế nào?",
    "src": "hskk-cc",
    "label": "HSKK cao cấp · H91312 · phần 回答问题",
    "url": "https://www.scribd.com/document/509929944/H91312",
    "hint": "Mong ước + 2–3 bước thực hiện + quyết tâm."
   }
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
