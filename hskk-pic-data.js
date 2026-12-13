/* Nội dung mục "Mô tả ảnh HSKK" (看图说话: 3 tranh → 1 câu chuyện).
   Mỗi bộ: 3 ảnh images/hskk-anh-<so>-1..3.webp, nháp pinyin, bài mẫu theo 4 bước. */
window.HSKK_PIC_SETS = [
  {
    id:'1', bai:2, title:'Tìm phòng trọ', hz:'租房子',
    plot:'Phòng cũ, ồn → bà chủ nhà cho xem phòng sáng sủa → dọn vào, học tập thoải mái.',
    vocab:[
      ['房东','fángdōng','chủ nhà'],['房租','fángzū','tiền thuê nhà'],['搬家','bān jiā','chuyển nhà'],
      ['又旧又脏','yòu jiù yòu zāng','vừa cũ vừa bẩn'],['吵','chǎo','ồn ào'],['施工','shīgōng','thi công'],
      ['受不了','shòu bu liǎo','không chịu nổi'],['干净','gānjìng','sạch sẽ'],['热情','rèqíng','nhiệt tình'],
      ['合适','héshì','phù hợp'],['阳光','yángguāng','ánh nắng'],['舒服','shūfu','dễ chịu']
    ],
    draft:{
      bj:'qu nian 9 yue, xin cheng shi shang da xue → su she bu gou → wai mian zu fang',
      qy:'pian yi de fang jian → you xiao you jiu, chuang hu zang → wai mian shi gong, chao → shui bu hao, mei ban fa xue xi',
      jg:'tong xue jie shao → fang dong a yi, re qing → gan jing, liang, chuang hu da → li xue xiao jin, fang zu bu gui → zu xia lai',
      jh:'ban jin xin jia → yang guang, shu fu → yi bian he cha yi bian xue xi → ming bai: xian qu kan, he shi zui zhong yao'
    },
    story:[
      ['bj','去年九月，我来到一个新的城市上大学。因为学校宿舍不够，我只好在外面租房子。','Qùnián jiǔ yuè, wǒ láidào yí ge xīn de chéngshì shàng dàxué. Yīnwèi xuéxiào sùshè bú gòu, wǒ zhǐhǎo zài wàimiàn zū fángzi.','Tháng 9 năm ngoái, tôi đến một thành phố mới để học đại học. Vì ký túc xá không đủ chỗ, tôi đành thuê nhà bên ngoài.'],
      ['bj','一开始，我在网上找到了一个很便宜的房间，就马上搬了进去。','Yì kāishǐ, wǒ zài wǎngshang zhǎodào le yí ge hěn piányi de fángjiān, jiù mǎshàng bān le jìnqu.','Lúc đầu, tôi tìm được trên mạng một căn phòng rất rẻ và dọn vào ngay.'],
      ['qy','没想到，这个房间又小又旧，墙上的墙皮都掉了，窗户也很脏。','Méi xiǎngdào, zhège fángjiān yòu xiǎo yòu jiù, qiáng shang de qiángpí dōu diào le, chuānghu yě hěn zāng.','Không ngờ căn phòng vừa nhỏ vừa cũ, tường bong tróc hết, cửa sổ cũng rất bẩn.'],
      ['qy','更让我受不了的是，外面每天都在施工，吵得我根本没办法学习，晚上也睡不好觉。','Gèng ràng wǒ shòu bu liǎo de shì, wàimiàn měi tiān dōu zài shīgōng, chǎo de wǒ gēnběn méi bànfǎ xuéxí, wǎnshang yě shuì bu hǎo jiào.','Điều khiến tôi không chịu nổi hơn là bên ngoài ngày nào cũng thi công, ồn đến mức tôi hoàn toàn không học được, buổi tối cũng ngủ không ngon.'],
      ['qy','我捂着耳朵，心里想：“不行，我一定要换个房子。”','Wǒ wǔzhe ěrduo, xīnli xiǎng: “Bù xíng, wǒ yídìng yào huàn ge fángzi.”','Tôi bịt tai, nghĩ thầm: “Không được, mình nhất định phải đổi chỗ ở.”'],
      ['jg','于是，我请同学帮我介绍，周末去看了另一个房子。','Yúshì, wǒ qǐng tóngxué bāng wǒ jièshào, zhōumò qù kàn le lìng yí ge fángzi.','Thế là tôi nhờ bạn học giới thiệu, cuối tuần đi xem một căn nhà khác.'],
      ['jg','房东是一位很热情的阿姨，她笑着打开门说：“你看看，这个房间怎么样？”','Fángdōng shì yí wèi hěn rèqíng de āyí, tā xiàozhe dǎkāi mén shuō: “Nǐ kànkan, zhège fángjiān zěnmeyàng?”','Chủ nhà là một cô rất nhiệt tình, cô cười mở cửa nói: “Cháu xem thử, phòng này thế nào?”'],
      ['jg','我一进去就特别惊喜：房间又干净又亮，窗户很大，外面还有很多绿树。','Wǒ yí jìnqu jiù tèbié jīngxǐ: fángjiān yòu gānjìng yòu liàng, chuānghu hěn dà, wàimiàn hái yǒu hěn duō lǜ shù.','Vừa bước vào tôi đã rất bất ngờ vui mừng: phòng vừa sạch vừa sáng, cửa sổ to, bên ngoài còn nhiều cây xanh.'],
      ['jg','床、书桌、台灯都有，而且离学校只有十分钟，房租也不贵。','Chuáng, shūzhuō, táidēng dōu yǒu, érqiě lí xuéxiào zhǐ yǒu shí fēnzhōng, fángzū yě bú guì.','Giường, bàn học, đèn bàn đều có, hơn nữa cách trường chỉ mười phút, tiền thuê cũng không đắt.'],
      ['jg','我觉得这正是我想要的房子，当天就决定租下来了。','Wǒ juéde zhè zhèng shì wǒ xiǎng yào de fángzi, dàngtiān jiù juédìng zū xiàlai le.','Tôi thấy đây đúng là căn nhà mình muốn, ngay hôm đó quyết định thuê.'],
      ['jh','搬进新家以后，我在窗台上放了一盆小植物。','Bān jìn xīn jiā yǐhòu, wǒ zài chuāngtái shang fàng le yì pén xiǎo zhíwù.','Sau khi dọn vào nhà mới, tôi đặt một chậu cây nhỏ trên bậu cửa sổ.'],
      ['jh','每天早上，阳光照进房间，感觉特别舒服。','Měi tiān zǎoshang, yángguāng zhào jìn fángjiān, gǎnjué tèbié shūfu.','Mỗi sáng ánh nắng chiếu vào phòng, cảm giác rất dễ chịu.'],
      ['jh','我常常一边喝茶，一边看书、写作业，学习效率比以前高多了。','Wǒ chángcháng yìbiān hē chá, yìbiān kàn shū, xiě zuòyè, xuéxí xiàolǜ bǐ yǐqián gāo duō le.','Tôi thường vừa uống trà vừa đọc sách, làm bài tập, hiệu quả học tập cao hơn trước nhiều.'],
      ['jh','这件事让我明白了：租房子不能只看价格，一定要先去看一看，找到合适的才最重要。','Zhè jiàn shì ràng wǒ míngbai le: zū fángzi bù néng zhǐ kàn jiàgé, yídìng yào xiān qù kàn yi kàn, zhǎodào héshì de cái zuì zhòngyào.','Chuyện này giúp tôi hiểu: thuê nhà không thể chỉ nhìn giá, nhất định phải đến xem trước, tìm được chỗ phù hợp mới là quan trọng nhất.']
    ]
  }
];
