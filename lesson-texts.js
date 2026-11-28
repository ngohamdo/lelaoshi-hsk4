/* Nội dung bài khóa trong sách (课文), mỗi bài khóa theo thứ tự: 生词 → 课文 → 小语讲堂.
   Thêm bài mới: thêm một khóa số bài vào window.LESSON_TEXTS theo đúng cấu trúc của bài 6. */
window.LESSON_TEXTS = {
  "6": {
    speakers: { '白家月': ['月', 'a', 'Bạch Gia Nguyệt'], '李文': ['文', 'b', 'Lý Văn'], '护士': ['护', 'c', 'Y tá'] },
    /* File nghe trong thư mục audio/, theo từng bài khóa: [bài khóa, từ mới] */
    audio: [['6-1', '6-2'], ['6-3', '6-4'], ['6-5', '6-6'], ['6-7', '6-8']],
    /* Hình minh hoạ trong thư mục images/, hiện bên phải bài khóa: [đường dẫn, mô tả] */
    images: [
      [['images/l6-t1-om.webp', 'Cô gái bị ốm nằm trên giường, tay đặt lên trán']],
      [['images/l6-t2-quay-y-ta.png', 'Y tá hướng dẫn bệnh nhân ở quầy sảnh bệnh viện']],
      [['images/l6-t3-cam.png', 'Cô gái bị cảm cúm quấn chăn, hắt hơi'], ['images/l6-t3-tiem.webp', 'Tiêm vào cánh tay']],
      [['images/l6-t4.avif', 'Khám bệnh tại bệnh viện ở Trung Quốc']]
    ],
    texts: [
      { kind:'Hội thoại',
        ctx:['在家里，白家月躺在床上给李文打电话。','Ở nhà, Bạch Gia Nguyệt nằm trên giường gọi điện cho Lý Văn.'],
        words:[[1,'咳嗽','késou','v.','ho'],[2,'咳','ké','v.','ho'],[3,'厉害','lìhai','adj.','dữ dội, ghê gớm'],[4,'严重','yánzhòng','adj.','nghiêm trọng'],
               [5,'赶快','gǎnkuài','adv.','mau, nhanh chóng'],[6,'陪','péi','v.','đi cùng, ở bên'],[7,'翻译','fānyì','v./n.','phiên dịch; người phiên dịch']],
        lines:[
          ['白家月','喂，李文，我身体不舒服。','Wéi, Lǐ Wén, wǒ shēntǐ bù shūfu.','Alô, Lý Văn, mình thấy trong người không khỏe.'],
          ['李文','你怎么了？听你的声音，好像感冒了。','Nǐ zěnme le? Tīng nǐ de shēngyīn, hǎoxiàng gǎnmào le.','Bạn sao thế? Nghe giọng bạn thì hình như bị cảm rồi.'],
          ['白家月','对，我还发烧，一直咳嗽，咳得很厉害。','Duì, wǒ hái fāshāo, yìzhí késou, ké de hěn lìhai.','Ừ, mình còn bị sốt, ho suốt, ho dữ lắm.'],
          ['李文','那挺严重的，最好赶快去医院检查一下。','Nà tǐng yánzhòng de, zuìhǎo gǎnkuài qù yīyuàn jiǎnchá yíxià.','Thế thì khá nghiêm trọng đấy, tốt nhất là mau đến bệnh viện kiểm tra.'],
          ['白家月','我也这么想，不过我来中国后还没去过医院，不知道怎么在中国的医院看病。','Wǒ yě zhème xiǎng, búguò wǒ lái Zhōngguó hòu hái méi qùguo yīyuàn, bù zhīdào zěnme zài Zhōngguó de yīyuàn kànbìng.','Mình cũng nghĩ vậy, nhưng từ khi sang Trung Quốc mình chưa đi bệnh viện lần nào, không biết khám bệnh ở bệnh viện Trung Quốc thế nào.'],
          ['李文','没关系，我陪你一起去，还能帮你翻译。你在家等一下，我现在就去接你。','Méi guānxi, wǒ péi nǐ yìqǐ qù, hái néng bāng nǐ fānyì. Nǐ zài jiā děng yíxià, wǒ xiànzài jiù qù jiē nǐ.','Không sao, mình đi cùng bạn, còn phiên dịch giúp bạn được. Bạn ở nhà đợi chút, mình qua đón bạn ngay.'],
          ['白家月','太好了！有你陪着，我就放心多了。','Tài hǎo le! Yǒu nǐ péizhe, wǒ jiù fàngxīn duō le.','Tốt quá! Có bạn đi cùng, mình yên tâm hơn nhiều rồi.']],
        gram:{ no:1, zh:'形容词“厉害”', vi:'Tính từ “厉害”',
          note:'“厉害” đặt sau động từ hoặc tính từ để chỉ mức độ rất cao.',
          f:['Động từ + 得 + (phó từ) + 厉害','Tính từ + 得 + 厉害'], mark:'得很?厉害',
          hints:['刮风','咳嗽','肚子疼'],
          ex:[['我还发烧，一直咳嗽，咳得很厉害。','Wǒ hái fāshāo, yìzhí késou, ké de hěn lìhai.','Mình còn bị sốt, ho suốt, ho dữ lắm.'],
              ['我昨天跑步跑多了，今天腿疼得厉害。','Wǒ zuótiān pǎobù pǎo duō le, jīntiān tuǐ téng de lìhai.','Hôm qua mình chạy bộ nhiều quá, hôm nay chân đau dữ lắm.'],
              ['这道菜辣得厉害，我吃了一口就不敢再吃了。','Zhè dào cài là de lìhai, wǒ chīle yì kǒu jiù bù gǎn zài chī le.','Món này cay khủng khiếp, mình ăn một miếng là không dám ăn nữa.']],
          task:'完成对话 · Hoàn thành hội thoại',
          drill:[['A：外面刮风了，咱们是现在走还是过一会儿再走？','B：我看____，咱们等会儿再走吧。'],
                 ['A：我已经咳嗽好几天了，今天还有点儿发烧。','B：我看你____，快去医院看看吧。'],
                 ['A：你怎么了？哪儿不舒服吗？','B：我刚吃完冰激凌，现在____。']] } },
      { kind:'Hội thoại',
        ctx:['在医院大厅，李文帮白家月办理看病手续。','Ở sảnh bệnh viện, Lý Văn giúp Bạch Gia Nguyệt làm thủ tục khám bệnh.'],
        words:[[8,'护士','hùshi','n.','y tá'],[9,'表','biǎo','n.','mẫu đơn; bảng'],[10,'性别','xìngbié','n.','giới tính'],[11,'国籍','guójí','n.','quốc tịch'],
               [12,'家庭','jiātíng','n.','gia đình'],[13,'地址','dìzhǐ','n.','địa chỉ'],[14,'挂号','guàhào','v.','đăng ký khám, lấy số'],[15,'排队','páiduì','v.','xếp hàng'],[16,'大厅','dàtīng','n.','sảnh']],
        lines:[
          ['李文','护士，您好，我的这位外国朋友生病了，第一次来这里看病，需要怎么做？','Hùshi, nín hǎo, wǒ de zhè wèi wàiguó péngyou shēngbìng le, dì yī cì lái zhèlǐ kànbìng, xūyào zěnme zuò?','Chào chị y tá, người bạn nước ngoài này của tôi bị ốm, lần đầu đến đây khám, cần làm thế nào ạ?'],
          ['护士','请在这张表上写上病人的姓名、性别、国籍、年龄、电话号码和家庭地址。','Qǐng zài zhè zhāng biǎo shang xiěshang bìngrén de xìngmíng, xìngbié, guójí, niánlíng, diànhuà hàomǎ hé jiātíng dìzhǐ.','Anh ghi vào tờ đơn này họ tên, giới tính, quốc tịch, tuổi, số điện thoại và địa chỉ nhà của bệnh nhân nhé.'],
          ['李文','我写好了，您看看，这样可以吗？','Wǒ xiěhǎo le, nín kànkan, zhèyàng kěyǐ ma?','Tôi viết xong rồi, chị xem giúp, thế này được chưa ạ?'],
          ['护士','没问题，您拿着病人的护照去挂号吧。','Méi wèntí, nín názhe bìngrén de hùzhào qù guàhào ba.','Được rồi, anh cầm hộ chiếu của bệnh nhân đi đăng ký khám nhé.'],
          ['李文','家月，我去排队挂号，你先在大厅休息，别着急。','Jiāyuè, wǒ qù páiduì guàhào, nǐ xiān zài dàtīng xiūxi, bié zháojí.','Gia Nguyệt, mình đi xếp hàng lấy số, bạn ngồi nghỉ ở sảnh trước đi, đừng sốt ruột.'],
          ['白家月','好的，真是太谢谢你了！','Hǎo de, zhēnshi tài xièxie nǐ le!','Ừ, thật sự cảm ơn bạn nhiều lắm!'],
          ['李文','你跟我有什么好客气的。','Nǐ gēn wǒ yǒu shénme hǎo kèqi de.','Với mình thì có gì mà phải khách sáo.']],
        gram:{ no:2, zh:'固定格式“（没）有什么（好）×的”', vi:'Cấu trúc cố định “（没）有什么（好）×的”',
          note:'Biểu thị không cần thiết phải làm việc gì đó, hoặc không có cảm giác, trạng thái nào đó.',
          f:['(没)有什么(好) + Động từ / Tính từ + 的'], mark:'(?:没)?有什么(?:好)?\\S*?的(?=。)',
          hints:['打扫','担心','怕'],
          ex:[['你跟我有什么好客气的。','Nǐ gēn wǒ yǒu shénme hǎo kèqi de.','Với mình thì có gì mà phải khách sáo.'],
              ['这种事在网上有很多，没有什么奇怪的。','Zhè zhǒng shì zài wǎng shang yǒu hěn duō, méiyǒu shénme qíguài de.','Chuyện này trên mạng nhiều lắm, chẳng có gì lạ cả.'],
              ['我觉得这家商场里的东西都很一般，没有什么好买的。','Wǒ juéde zhè jiā shāngchǎng li de dōngxi dōu hěn yìbān, méiyǒu shénme hǎo mǎi de.','Mình thấy đồ trong trung tâm thương mại này đều bình thường, chẳng có gì đáng mua.']],
          task:'完成对话 · Hoàn thành hội thoại',
          drill:[['A：你怎么这么快就打扫完房间了？','B：前天刚打扫过，还很干净，____。'],
                 ['A：你的病严重吗？我特别担心。','B：放心吧，我得的只是小感冒，____。'],
                 ['A：你敢一个人看这个电影吗？我陪你一起看吧。','B：谢谢你，____。']] } },
      { kind:'Đoạn văn', title:['一次看病的经历','Yí cì kànbìng de jīnglì','Một lần đi khám bệnh'],
        words:[[17,'偶尔','ǒu\'ěr','adv./adj.','thỉnh thoảng'],[18,'身','shēn','n./m.','cơ thể; bộ (quần áo)'],[19,'结果','jiéguǒ','n./conj.','kết quả; kết cục là'],
               [20,'性','xìng','suf.','tính (hậu tố chỉ tính chất, phạm vi)'],[21,'体温','tǐwēn','n.','nhiệt độ cơ thể'],[22,'降','jiàng','v.','hạ, giảm'],[23,'光','guāng','adv.','chỉ, mỗi'],
               [24,'打针','dǎzhēn','v.','tiêm'],[25,'有效','yǒuxiào','v.','có hiệu quả'],[26,'按时','ànshí','adv.','đúng giờ'],[27,'汗','hàn','n.','mồ hôi'],
               [28,'醒','xǐng','v.','tỉnh dậy, thức dậy'],[29,'感觉','gǎnjué','v./n.','cảm thấy; cảm giác'],[30,'低','dī','adj.','thấp'],[31,'难受','nánshòu','adj.','khó chịu']],
        paras:[
          [['下午白家月去看病了，她告诉医生，自己平时身体不错，偶尔才会生一次病。','Xiàwǔ Bái Jiāyuè qù kànbìng le, tā gàosu yīshēng, zìjǐ píngshí shēntǐ búcuò, ǒu\'ěr cái huì shēng yí cì bìng.','Buổi chiều Bạch Gia Nguyệt đi khám bệnh. Cô ấy nói với bác sĩ rằng bình thường mình khá khỏe, thỉnh thoảng mới ốm một lần.'],
           ['这次她病得很厉害，头也一直疼，身上一点儿力气都没有。','Zhè cì tā bìng de hěn lìhai, tóu yě yìzhí téng, shēn shang yìdiǎnr lìqi dōu méiyǒu.','Lần này cô ấy ốm rất nặng, đầu cũng đau suốt, người không còn chút sức lực nào.'],
           ['医生给她做了检查，检查结果出来后，发现她得了比较严重的流行性感冒。','Yīshēng gěi tā zuòle jiǎnchá, jiǎnchá jiéguǒ chūlai hòu, fāxiàn tā déle bǐjiào yánzhòng de liúxíngxìng gǎnmào.','Bác sĩ khám cho cô ấy. Khi có kết quả, bác sĩ phát hiện cô ấy bị cúm khá nặng.']],
          [['医生告诉她，现在需要把体温降下来，光吃药恐怕不够，打针会更有效。','Yīshēng gàosu tā, xiànzài xūyào bǎ tǐwēn jiàng xiàlai, guāng chī yào kǒngpà bú gòu, dǎzhēn huì gèng yǒuxiào.','Bác sĩ nói bây giờ cần hạ nhiệt độ cơ thể xuống, chỉ uống thuốc e là không đủ, tiêm sẽ hiệu quả hơn.'],
           ['医生还让她回家以后按时吃药，多喝水，多休息。','Yīshēng hái ràng tā huí jiā yǐhòu ànshí chī yào, duō hē shuǐ, duō xiūxi.','Bác sĩ còn dặn cô ấy về nhà uống thuốc đúng giờ, uống nhiều nước, nghỉ ngơi nhiều.']],
          [['晚上，白家月睡觉时出了一身汗。','Wǎnshang, Bái Jiāyuè shuìjiào shí chūle yì shēn hàn.','Buổi tối, lúc ngủ Bạch Gia Nguyệt ra mồ hôi khắp người.'],
           ['第二天醒来时，她感觉头不那么疼了，体温也低了一些，身体不那么难受了。','Dì-èr tiān xǐnglái shí, tā gǎnjué tóu bú nàme téng le, tǐwēn yě dīle yìxiē, shēntǐ bú nàme nánshòu le.','Hôm sau tỉnh dậy, cô ấy thấy đầu không còn đau như trước, nhiệt độ cũng hạ bớt, người không còn khó chịu như thế nữa.']]],
        gram:{ no:3, zh:'频率副词“偶尔”', vi:'Phó từ tần suất “偶尔”',
          note:'“偶尔” biểu thị hành động hoặc tình huống xảy ra rất ít lần.',
          f:['偶尔 + (才 / 会) + Động từ'], mark:'偶尔(?:才|会)?',
          hints:['自行车','甜','商场'],
          ex:[['她告诉医生，自己平时身体不错，偶尔才会生一次病。','Tā gàosu yīshēng, zìjǐ píngshí shēntǐ búcuò, ǒu\'ěr cái huì shēng yí cì bìng.','Cô ấy nói với bác sĩ rằng bình thường mình khá khỏe, thỉnh thoảng mới ốm một lần.'],
              ['他经常在家看电影，偶尔才去电影院看。','Tā jīngcháng zài jiā kàn diànyǐng, ǒu\'ěr cái qù diànyǐngyuàn kàn.','Anh ấy hay xem phim ở nhà, thỉnh thoảng mới ra rạp xem.'],
              ['我一般都在学校食堂吃饭，偶尔会跟朋友一起出去吃。','Wǒ yìbān dōu zài xuéxiào shítáng chīfàn, ǒu\'ěr huì gēn péngyou yìqǐ chūqu chī.','Mình thường ăn ở căng tin trường, thỉnh thoảng đi ăn ngoài với bạn.']],
          task:'完成句子 · Hoàn thành câu',
          drill:[['我一般坐公交车，____来学校。'],['我喜欢吃辣的菜，不过____。'],['我一般在网上买东西，____。']] } },
      { kind:'Đoạn văn', title:['怎么在中国看病','Zěnme zài Zhōngguó kànbìng','Đi khám bệnh ở Trung Quốc như thế nào'],
        words:[[32,'通','tōng','v.','thông, hiểu'],[33,'过程','guòchéng','n.','quá trình'],[34,'部','bù','n.','khoa, bộ phận'],[35,'收费','shōufèi','v.','thu phí'],
               [36,'情况','qíngkuàng','n.','tình hình, tình trạng'],[37,'好','hǎo','v.','để (mà)'],[38,'治疗','zhìliáo','v.','điều trị'],[39,'步','bù','n.','bước']],
        paras:[
          [['外国人第一次在中国看病，可能会担心语言不通，或者觉得看病的过程和自己的国家不同。','Wàiguó rén dì yī cì zài Zhōngguó kànbìng, kěnéng huì dānxīn yǔyán bù tōng, huòzhě juéde kànbìng de guòchéng hé zìjǐ de guójiā bùtóng.','Người nước ngoài lần đầu khám bệnh ở Trung Quốc có thể lo không hiểu ngôn ngữ, hoặc thấy quy trình khám khác với nước mình.'],
           ['其实，这些问题都有办法解决。','Qíshí, zhèxiē wèntí dōu yǒu bànfǎ jiějué.','Thật ra những vấn đề này đều có cách giải quyết.']],
          [['有的医院有国际部，那里的医生一般会说英文，交流比较方便，但是国际部的收费比较高。','Yǒu de yīyuàn yǒu guójìbù, nàlǐ de yīshēng yìbān huì shuō Yīngwén, jiāoliú bǐjiào fāngbiàn, dànshì guójìbù de shōufèi bǐjiào gāo.','Có bệnh viện có khoa quốc tế, bác sĩ ở đó thường nói được tiếng Anh, giao tiếp khá tiện, nhưng khoa quốc tế thu phí khá cao.'],
           ['如果没有特别需要，可以选择普通部，用简单的中文和医生交流。','Rúguǒ méiyǒu tèbié xūyào, kěyǐ xuǎnzé pǔtōngbù, yòng jiǎndān de Zhōngwén hé yīshēng jiāoliú.','Nếu không có nhu cầu đặc biệt, có thể chọn khoa thường và nói chuyện với bác sĩ bằng tiếng Trung đơn giản.']],
          [['在中国看病要先挂号，然后再去找医生。','Zài Zhōngguó kànbìng yào xiān guàhào, ránhòu zài qù zhǎo yīshēng.','Khám bệnh ở Trung Quốc phải đăng ký lấy số trước, sau đó mới đến gặp bác sĩ.'],
           ['医生会问病人的情况，有时还会做一些检查，好给出合适的治疗方法。','Yīshēng huì wèn bìngrén de qíngkuàng, yǒushí hái huì zuò yìxiē jiǎnchá, hǎo gěichū héshì de zhìliáo fāngfǎ.','Bác sĩ sẽ hỏi tình trạng của bệnh nhân, có khi còn làm một số xét nghiệm để đưa ra cách điều trị phù hợp.'],
           ['只要按照医生说的一步一步来，一般都可以顺利得到治疗。','Zhǐyào ànzhào yīshēng shuō de yí bù yí bù lái, yìbān dōu kěyǐ shùnlì dédào zhìliáo.','Chỉ cần làm theo lời bác sĩ từng bước một, thường đều được điều trị suôn sẻ.']]],
        gram:{ no:4, zh:'目的复句“……，好……”', vi:'Câu phức chỉ mục đích “……，好……”',
          note:'Vế trước nêu một hành động hoặc tình huống, vế sau (bắt đầu bằng “好”) nêu mục đích của nó.',
          f:['Vế 1 (hành động / tình huống)，好 + Động từ (mục đích)'], mark:'好(?=给出|做出|联系)',
          hints:['放心','面试','旅行'],
          ex:[['医生有时还会做一些检查，好给出合适的治疗方法。','Yīshēng yǒushí hái huì zuò yìxiē jiǎnchá, hǎo gěichū héshì de zhìliáo fāngfǎ.','Bác sĩ có khi còn làm một số xét nghiệm để đưa ra cách điều trị phù hợp.'],
              ['你们先了解一下情况，好做出决定。','Nǐmen xiān liǎojiě yíxià qíngkuàng, hǎo zuòchū juédìng.','Các bạn tìm hiểu tình hình trước đã, để còn đưa ra quyết định.'],
              ['我把电话号码告诉你，以后有什么事好联系我。','Wǒ bǎ diànhuà hàomǎ gàosu nǐ, yǐhòu yǒu shénme shì hǎo liánxì wǒ.','Mình cho bạn số điện thoại, sau này có việc gì thì tiện liên lạc với mình.']],
          task:'完成句子 · Hoàn thành câu',
          drill:[['我每天都给家人打电话，____。'],['你要早点儿准备好材料，____。'],['我今天就把工作做完，明天____。']] } }
    ]
  },

  "7": {
    speakers: { '王一雪': ['雪', 'a', 'Vương Nhất Tuyết'], '杨同乐': ['乐', 'b', 'Dương Đồng Lạc'], '同事': ['同', 'c', 'Đồng nghiệp'] },
    audio: [['7-1', '7-2'], ['7-3', '7-4'], ['7-5', '7-6'], ['7-7', '7-8']],
    images: [
      [['images/l7-t1.jpg', 'Trao đổi công việc với quản lý trong văn phòng']],
      [['images/l7-t2-cong-tac.jpg', 'Đồng nghiệp kéo vali đi công tác ở sân bay']],
      [['images/l7-t3.jpg', 'Bắt tay chốt hợp đồng']],
      [['images/l7-t4.jpg', 'Nhóm nhân viên trẻ cùng học hỏi bên máy tính']]
    ],
    texts: [
      { kind:'Hội thoại',
        ctx:['在王一雪办公室，同事向她汇报工作。'],
        words:[[1,'打扰','dǎrǎo','v.','làm phiền'],[2,'市场','shìchǎng','n.','thị trường'],[3,'调查','diàochá','v.','điều tra, khảo sát'],[4,'计划','jìhuà','n./v.','kế hoạch; lên kế hoạch'],
               [5,'内容','nèiróng','n.','nội dung'],[6,'改','gǎi','v.','sửa, thay đổi'],[7,'细心','xìxīn','adj.','cẩn thận, tỉ mỉ'],[8,'客户','kèhù','n.','khách hàng'],
               [9,'真正','zhēnzhèng','adj./adv.','thật sự'],[10,'想法','xiǎngfǎ','n.','suy nghĩ, ý tưởng'],[11,'任务','rènwu','n.','nhiệm vụ'],[12,'及时','jíshí','adv./adj.','kịp thời']],
        lines:[
          ['同事','经理，打扰您一下。市场调查的计划书我昨天发到您邮箱了。在内容方面，您觉得有需要改的吗？'],
          ['王一雪','我看过了，写得不错，就是调查的地点只有超市，不太够。'],
          ['同事','好的，那我再加一些网店。'],
          ['王一雪','行。做调查的时候要细心，注意了解客户真正的想法。'],
          ['同事','明白了，我会认真准备，按时完成任务。'],
          ['王一雪','嗯，如果遇到什么问题，及时跟我联系。']],
        gram:{ no:1, zh:'固定格式“在……方面”', vi:'Cấu trúc cố định “在……方面”',
          note:'Dùng để giới hạn phạm vi hoặc lĩnh vực đang bàn đến (về mặt…).',
          f:['在 + Danh từ / Động từ + 方面，…'], mark:'在[^，。？]*?方面',
          hints:['收费','出行','学习'],
          ex:[['在内容方面，您觉得有需要改的吗？'],['在时间安排方面，你可以再想一想。'],['他才来中国两个月，在生活方面，还不太习惯。']],
          task:'完成对话 · Hoàn thành hội thoại',
          drill:[['A：你建议我去医院的国际部看病吗？','B：____。'],
                 ['A：为什么现在很多人都喜欢骑电动车？','B：____。'],
                 ['A：老师，我儿子最近在学校的表现怎么样？','B：____。']] } },
      { kind:'Hội thoại',
        ctx:['在公司，同事向杨同乐征求建议。'],
        words:[[13,'出差','chūchāi','v.','đi công tác'],[14,'经验','jīngyàn','n.','kinh nghiệm'],[15,'采访','cǎifǎng','v.','phỏng vấn'],[16,'产品','chǎnpǐn','n.','sản phẩm'],
               [17,'看法','kànfǎ','n.','quan điểm, cách nhìn'],[18,'提前','tíqián','v.','làm trước, sớm hơn'],[19,'便于','biànyú','v.','tiện cho'],[20,'既然','jìrán','conj.','đã… thì']],
        lines:[
          ['同事','杨哥，经理让我下周去上海出差，做市场调查，你有这方面的经验吗？'],
          ['杨同乐','你要去几天？主要调查什么内容？'],
          ['同事','去四天，打算采访一些客户，了解他们对新产品的看法。'],
          ['杨同乐','那你要提前准备好问题，便于和客户交流。'],
          ['同事','好的，我已经准备了一些问题。'],
          ['杨同乐','很好。既然出差时间不长，就要安排好时间，多获得有用的信息。']],
        gram:{ no:2, zh:'因果复句“既然……，就……”', vi:'Câu phức nhân quả “既然……，就……”',
          note:'Vế trước nêu tiền đề (điều đã chắc chắn), vế sau nêu kết luận rút ra từ tiền đề đó.',
          f:['既然 + Tiền đề，(Chủ ngữ) + 就 + Kết luận'], mark:'既然|就',
          hints:['回家休息','在家','换工作'],
          ex:[['既然出差时间不长，就要安排好时间，多获得有用的信息。'],['既然大家都同意，我们就这么做吧。'],['既然你们已经决定了，就不要再改了。']],
          task:'完成对话 · Hoàn thành hội thoại',
          drill:[['A：老师，我有点儿不舒服。','B：____，____。'],
                 ['A：外面下雨了，咱们还出去吗？','B：____，____。'],
                 ['A：我觉得这个工作没什么发展机会。','B：____，____。']] } },
      { kind:'Đoạn văn', title:['不同客户，不同方法'],
        words:[[21,'谈','tán','v.','bàn bạc, nói chuyện'],[22,'笔','bǐ','m.','khoản, vụ (tiền, làm ăn)'],[23,'生意','shēngyi','n.','việc làm ăn, kinh doanh'],[24,'困难','kùnnan','n./adj.','khó khăn'],
               [25,'优点','yōudiǎn','n.','ưu điểm'],[26,'缺点','quēdiǎn','n.','khuyết điểm'],[27,'实际','shíjì','adj./n.','thực tế'],[28,'效果','xiàoguǒ','n.','hiệu quả'],
               [29,'点','diǎn','n.','điểm'],[30,'一下','yíxià','adv.','ngay lập tức']],
        paras:[
          [['前段时间，杨同乐的同事谈成了一笔不错的生意。刚开始，这位同事也遇到了一些困难。拿和客户交流来说，虽然她能把产品的优缺点说得很清楚，但实际效果并不理想。杨同乐告诉她，这是因为她介绍的方式都一样。其实，不同年龄、不同性别的客户对产品的关注点是不一样的。']],
          [['于是，这位同事又认真地进行了几次市场调查，了解不同客户的想法。后来她在面对不同客户时，能根据他们的情况介绍产品，效果一下就好了很多。']]],
        gram:{ no:3, zh:'固定格式“拿……来说”', vi:'Cấu trúc cố định “拿……来说”',
          note:'Dùng để đưa ra một phương diện hoặc ví dụ cụ thể (lấy … làm ví dụ).',
          f:['拿 + Ví dụ cụ thể + 来说，…'], mark:'拿[^，。]*?来说',
          hints:['环境','网购','学习'],
          ex:[['拿和客户交流来说，虽然她能把产品的优缺点说得很清楚，但实际效果并不理想。'],['现在的生活很方便。拿购物来说，人们不出门就能买到想要的东西。'],['在中国，南北方的生活习惯不同。拿吃饭来说，一般南方人更爱吃米饭。']],
          task:'完成句子 · Hoàn thành câu',
          drill:[['我很喜欢这个小区。____。'],['现在快递的速度很快。____。'],['我们班同学之间经常互相帮助。____。']] } },
      { kind:'Đoạn văn', title:['工作的选择与发展'],
        words:[[31,'份','fèn','m.','phần, bản (lượng từ)'],[32,'积累','jīlěi','v.','tích lũy'],[33,'使','shǐ','v.','khiến, làm cho'],[34,'进入','jìnrù','v.','đi vào, bước vào'],
               [35,'社会','shèhuì','n.','xã hội'],[36,'管理','guǎnlǐ','v.','quản lý'],[37,'基础','jīchǔ','n.','nền tảng'],[38,'能力','nénglì','n.','năng lực'],[39,'今后','jīnhòu','n.','sau này, từ nay về sau']],
        paras:[
          [['有的年轻人经常换工作，总觉得下一份工作会更好。但是，适应新工作往往需要比较长的时间。如果总是换工作，不但很难积累经验，还可能会使自己的发展受到影响。']],
          [['我认为，年轻人刚进入社会时，不能只关心工资的高低，更要重视学习。比如，学习课本中没有的专业知识，了解公司的管理方式，学会和同事有效交流，等等。只有把这些基础打好，提高工作能力，今后才会有更好的发展机会。']]],
        gram:{ no:4, zh:'兼语句“主语+使+宾语+动词短语”', vi:'Câu kiêm ngữ “Chủ ngữ + 使 + Tân ngữ + Cụm động từ”',
          note:'Diễn tả một tình huống hoặc nguyên nhân khiến người hay sự vật thay đổi, hoặc tạo ra kết quả nào đó.',
          f:['Chủ ngữ + 使 + Tân ngữ + Động từ / Tính từ'], mark:'使',
          hints:['关系','身体','客户'],
          ex:[['如果总是换工作，可能会使自己的发展受到影响。'],['这个新方法使工作变得更加简单了。'],['参加这些交流活动使留学生更快适应了大学生活。']],
          task:'完成句子 · Hoàn thành câu',
          drill:[['和同事多交流____。'],['长时间不休息____。'],['这次市场调查____。']] } }
    ]
  },

  "8": {
    speakers: { '安妮': ['妮', 'a', 'Annie'], '白家月': ['月', 'b', 'Bạch Gia Nguyệt'], '李文': ['文', 'a', 'Lý Văn'], '杨同乐': ['乐', 'b', 'Dương Đồng Lạc'] },
    audio: [['8-1', '8-2'], ['8-3', '8-4'], ['8-5', '8-6'], ['8-7', '8-8']],
    images: [
      [['images/l8-t1.jpg', 'Hai người ngồi nghỉ trên Vạn Lý Trường Thành']],
      [['images/l8-t2.jpg', 'Nhân viên tăng ca mệt mỏi bên chồng tài liệu']],
      [['images/l8-t3.jpg', 'Đi dạo giữa thiên nhiên để thư giãn']],
      [['images/l8-t4.jpg', 'Tượng sư tử đồng ở Cố Cung']]
    ],
    texts: [
      { kind:'Hội thoại',
        ctx:['周五晚上，安妮给白家月打电话。'],
        words:[[1,'紧张','jǐnzhāng','adj.','căng thẳng; khan hiếm'],[2,'放松','fàngsōng','v.','thư giãn'],[3,'呀','yā','int.','ơ, ồ (thán từ)'],[4,'不管','bùguǎn','conj.','bất kể'],
               [5,'郊区','jiāoqū','n.','ngoại ô'],[6,'游玩','yóuwán','v.','đi chơi, du ngoạn'],[7,'主意','zhǔyi','n.','ý kiến, chủ ý'],[8,'外出','wàichū','v.','ra ngoài'],
               [9,'戴','dài','v.','đội, đeo'],[10,'帽子','màozi','n.','mũ'],['专名','长城','Chángchéng','Danh từ riêng','Vạn Lý Trường Thành']],
        lines:[
          ['安妮','家月，最近学习太紧张了，咱们明天出去放松放松吧。'],
          ['白家月','呀，正好我也想出去呢。咱们去哪儿好呢？'],
          ['安妮','不管去哪儿，能放松的地方都行。'],
          ['白家月','郊区怎么样？'],
          ['安妮','天中说，下周王老师要带咱们去郊区游玩呢。'],
          ['白家月','是吗？那咱们明天去爬长城吧，不是说“不到长城非好汉”吗？'],
          ['安妮','好主意！不过明天是个大晴天，外出记得戴帽子。']],
        gram:{ no:1, zh:'条件复句“不管……，都/也……”', vi:'Câu phức điều kiện “不管……，都/也……”',
          note:'Vế trước nêu điều kiện có thể thay đổi, vế sau cho biết kết quả vẫn không đổi. Vế 不管 phải có từ để hỏi hoặc cách nói lựa chọn (A还是B, V不V).',
          f:['不管 + Điều kiện / Tình huống，(Chủ ngữ) + 都 / 也 + Kết quả'], mark:'不管|都|也',
          hints:['租','下雨','多晚'],
          ex:[['不管去哪儿，能放松的地方都行。'],['不管有什么想法，你都要说出来，让我们知道。'],['不管遇到多大困难，我们也要坚持，最后一定能完成任务。']],
          task:'完成对话 · Hoàn thành hội thoại',
          drill:[['A：这个房子不太大，你还租吗？','B：不管这个房子大还是小，我____，因为这里离我的公司最近。'],
                 ['A：外边雨特别大，你们还去看电影吗？','B：票都买了，所以____，我们都____。'],
                 ['A：时间不早了，你还要回家吃晚饭吗？','B：____，____。']] } },
      { kind:'Hội thoại',
        ctx:['周末，李文、杨同乐等人去郊区游玩。'],
        words:[[11,'项目','xiàngmù','n.','dự án'],[12,'加班','jiābān','v.','tăng ca'],[13,'熬夜','áoyè','v.','thức khuya'],[14,'否则','fǒuzé','conj.','nếu không thì'],
               [15,'失去','shīqù','v.','mất đi'],[16,'值得','zhídé','v.','đáng, xứng đáng'],[17,'暂停','zàntíng','v.','tạm dừng'],[18,'之后','zhīhòu','n.','sau khi, sau đó'],[19,'风景','fēngjǐng','n.','phong cảnh']],
        lines:[
          ['李文','同乐哥，你们平时工作忙吗？'],
          ['杨同乐','挺忙的。以前我总觉得年轻时要多学多干，所以参加了公司里的很多项目，经常加班、熬夜，身体也亮起了红灯。'],
          ['李文','还是别给自己太大压力，否则，失去健康就不值得了。'],
          ['杨同乐','是啊，后来我就不接那么多项目了。我发现暂停下来、好好休息之后，我能把工作做得更快更好。'],
          ['李文','对，该工作时就工作，该放松时就要放松。'],
          ['杨同乐','是的，现在我周末常来郊区，在好山好水好风景中放松自己。']],
        gram:{ no:2, zh:'假设复句“……，否则……”', vi:'Câu phức giả thiết “……，否则……”',
          note:'Vế trước nêu yêu cầu, lời khuyên hoặc điều kiện; vế sau nói hậu quả sẽ xảy ra nếu điều ở vế trước không được thực hiện (nếu không thì…).',
          f:['Yêu cầu / Lời khuyên，否则 + Hậu quả'], mark:'否则',
          hints:['病','来不及','肚子疼'],
          ex:[['还是别给自己太大压力，否则，失去健康就不值得了。'],['今晚早点儿睡吧，否则明天早上起不来，又该迟到了。'],['吃不完的菜要放进冰箱，否则很容易坏。']],
          task:'完成对话 · Hoàn thành hội thoại',
          drill:[['A：妈妈，我不想吃药。','B：快吃吧，否则____。'],
                 ['A：你们一定要今天下午出发吗？','B：对，____。'],
                 ['A：咱们吃完饭就出去跑步吧。','B：刚吃完饭应该先休息半小时再运动，____。']] } },
      { kind:'Đoạn văn', title:['学会放松'],
        words:[[20,'效率','xiàolǜ','n.','hiệu suất'],[21,'下降','xiàjiàng','v.','giảm xuống'],[22,'相比','xiāngbǐ','v.','so sánh'],[23,'因此','yīncǐ','conj.','vì vậy'],
               [24,'提醒','tíxǐng','v.','nhắc nhở'],[25,'与','yǔ','prep./conj.','với; và'],[26,'大自然','dàzìrán','n.','thiên nhiên'],[27,'美丽','měilì','adj.','đẹp'],[28,'景色','jǐngsè','n.','cảnh sắc']],
        paras:[
          [['以前杨同乐总觉得自己年轻，就应该多学多干、积累经验。很多年轻人和他想法一样。但是，由于工作紧张，他们经常加班、熬夜，休息不够，结果工作效率下降，健康也受到了影响。']],
          [['现在越来越多的人认识到，跟一直加班相比，休息好了再工作，效率更高。因此，很多人开始做出改变，提醒自己减轻压力、多多放松。比如，杨同乐周末时或者与朋友们去郊区游玩，在大自然美丽的景色中好好放松自己；或者就在家里安安静静地看看书。休息好了，再回去上班时，心情愉快，工作效率也更高。']]],
        gram:{ no:3, zh:'比较句“跟……相比”', vi:'Câu so sánh “跟……相比”',
          note:'Cấu trúc dùng để so sánh. 跟 thường dùng trong khẩu ngữ, hoàn cảnh thân mật; văn viết và hoàn cảnh trang trọng thường dùng 与.',
          f:['跟 / 与 + A + 相比，B + …'], mark:'跟[^，。]*?相比',
          hints:['大自然','法律','工资'],
          ex:[['跟一直加班相比，休息好了再工作，效率更高。'],['跟读研究生相比，我更想直接工作。'],['跟用现金相比，手机支付更方便些。']],
          task:'完成句子 · Hoàn thành câu',
          drill:[['跟在家里看电视相比，____。'],['____，我更爱读和历史有关的书。'],['____相比，第一份工作更重要的是积累经验。']] } },
      { kind:'Đoạn văn', title:['去哪儿放松好'],
        words:[[29,'首都','shǒudū','n.','thủ đô'],[30,'市区','shìqū','n.','nội thành'],[31,'眼前','yǎnqián','n.','trước mắt'],[32,'美景','měijǐng','n.','cảnh đẹp'],
               [33,'参观','cānguān','v.','tham quan'],[34,'景点','jǐngdiǎn','n.','điểm du lịch'],[35,'交通','jiāotōng','n.','giao thông'],[36,'乘坐','chéngzuò','v.','đi (xe, tàu…)'],
               [37,'十分','shífēn','adv.','rất'],[38,'实际上','shíjìshàng','adv.','thực tế là'],['专名','故宫','Gùgōng','Danh từ riêng','Cố Cung (Bắc Kinh)']],
        paras:[
          [['一到周末，很多人都喜欢外出游玩。你一般去哪里呢？']],
          [['我生活在中国的首都——北京。在北京，周末的时候，有人会在市区公园走走，看看眼前的美景；有人喜欢去参观长城、故宫等有名的景点，放松心情的同时，也能了解历史文化。北京交通很方便，所以我和家人更爱乘坐公交车去郊区，偶尔也会自己开车。郊区有山有水，还有很多农家乐，吃、玩、住都十分方便。']],
          [['在我看来，不管去哪里玩，实际上都是为了放松。也可以说，只要能放松，去哪儿都合适。']]],
        gram:{ no:4, zh:'固定短语“有A有B”', vi:'Cụm cố định “有A有B”',
          note:'A và B thường là từ một âm tiết (ít khi hai âm tiết), có nghĩa liên quan, gần nhau hoặc trái ngược nhau.',
          f:['有 + A + 有 + B'], mark:'有[一-龥]{1,2}?有[一-龥]{1,2}',
          hints:['红 / 绿','说 / 笑','苦 / 甜'],
          ex:[['郊区有山有水，还有很多农家乐。'],['超市里的苹果有大有小，有红有绿，看起来都非常好吃。'],['春天，公园里到处都是人，有男有女，有大人有孩子，特别热闹。']],
          task:'完成句子 · Hoàn thành câu',
          drill:[['小花园里____，非常漂亮。'],['他们在一起____，特别开心。'],['每个人的生活都不是一直顺顺利利的，总是____。']] } }
    ]
  },

  "9": {
    speakers: { '李文': ['文', 'a', 'Lý Văn'], '白家月': ['月', 'b', 'Bạch Gia Nguyệt'], '王一雪': ['雪', 'b', 'Vương Nhất Tuyết'], '刘明': ['明', 'a', 'Lưu Minh'] },
    audio: [['9-1', '9-2'], ['9-3', '9-4'], ['9-5', '9-6'], ['9-7', '9-8']],
    images: [
      [['images/l9-t1.jpg', 'Lẵng hoa và bóng bay chúc mừng sinh nhật']],
      [['images/l9-t2.jpg', 'Vợ chồng ngồi trò chuyện trên ghế sofa']],
      [['images/l9-t3.jpg', 'Đồng nghiệp cười nói vui vẻ']],
      [['images/l9-t4.jpg', 'Hai người nắm tay nhau trước hoàng hôn']]
    ],
    texts: [
      { kind:'Hội thoại',
        ctx:['在餐馆里，李文给白家月过生日。'],
        words:[[1,'祝','zhù','v.','chúc'],[2,'巧克力','qiǎokèlì','n.','sô-cô-la'],[3,'感动','gǎndòng','adj./v.','cảm động'],[4,'浪漫','làngmàn','adj.','lãng mạn'],
               [5,'幽默','yōumò','adj.','hài hước'],[6,'耐心','nàixīn','adj./n.','kiên nhẫn; sự kiên nhẫn'],[7,'吸引','xīyǐn','v.','thu hút'],[8,'当时','dāngshí','n.','lúc đó'],
               [9,'错过','cuòguò','v.','bỏ lỡ'],[10,'幸运','xìngyùn','adj./n.','may mắn']],
        lines:[
          ['李文','家月，给你的，祝你生日快乐！'],
          ['白家月','啊，好漂亮的花！还有巧克力！你怎么知道我喜欢这个巧克力？'],
          ['李文','上次咱们去超市，看你拿起来看了看又放下了，我就记住了。'],
          ['白家月','好感动！我不说你也懂我在想什么，你真是细心又浪漫。其实刚认识不久，你的幽默与耐心就很吸引我，不过我当时也只把你当普通朋友。如果你没有一直找我聊天儿，我们可能就错过了。'],
          ['李文','我终于遇见了对的人，哪能错过呢？'],
          ['白家月','遇见你，我也觉得很幸运。']],
        gram:{ no:1, zh:'紧缩复句“不……也……”', vi:'Câu phức rút gọn “不……也……”',
          note:'Diễn tả dù trong điều kiện phủ định thì kết quả phía sau vẫn chắc chắn như vậy (dù không… cũng…). Thường dùng trong khẩu ngữ.',
          f:['(Chủ ngữ) + 不 + Động từ，(Chủ ngữ) + 也 + Kết quả'], mark:'不[一-龥]{1,3}?也',
          hints:['吃','查','困'],
          ex:[['我不说你也懂我在想什么。'],['他不复习也能考出好成绩。'],['我很清楚他为什么生气，不问我也知道。']],
          task:'完成对话 · Hoàn thành hội thoại',
          drill:[['A：昨天你怎么没吃晚饭？','B：我中午吃得太饱了，晚上____也不饿。'],
                 ['A：你不用查一下地址吗？','B：____，我上个月刚去过，还记得。'],
                 ['A：你中午不休息一会儿吗？','B：我早上喝了一杯咖啡，____。']] } },
      { kind:'Hội thoại',
        ctx:['在家里，王一雪和刘明谈论王一飞和杨同乐的婚姻。'],
        words:[[11,'幸福','xìngfú','adj./n.','hạnh phúc'],[12,'尽管','jǐnguǎn','conj.','mặc dù'],[13,'性格','xìnggé','n.','tính cách'],[14,'共同','gòngtóng','adj.','chung'],
               [15,'责任','zérèn','n.','trách nhiệm'],[16,'相互','xiānghù','adv.','lẫn nhau'],[17,'理解','lǐjiě','v.','thấu hiểu'],[18,'支持','zhīchí','v.','ủng hộ']],
        lines:[
          ['王一雪','看到一飞和同乐结婚后这么幸福，我这个介绍人也特别开心。'],
          ['刘明','是啊，同乐是你的好朋友，一飞是你妹妹，你都很了解。'],
          ['王一雪','嗯，他们尽管性格不同，但是有很多共同爱好。特别是同乐人好，性格也好，很有责任感。'],
          ['刘明','是的，一飞也算在对的时间遇到了对的人。后边的路还很长，希望他们能一直相互理解、相互支持。'],
          ['王一雪','我了解同乐，更了解一飞，相信他们会一直走下去的。'],
          ['刘明','祝他们越来越幸福。']],
        gram:{ no:2, zh:'转折复句“尽管……，但是/可是……”', vi:'Câu phức chuyển ý “尽管……，但是/可是……”',
          note:'尽管 nghĩa là “mặc dù”, nêu ra một sự thật; 但是 / 可是 dẫn ra tình huống hoặc kết quả ngược lại.',
          f:['尽管 + Sự thật，但是 / 可是 + Kết quả ngược lại'], mark:'尽管|但是|可是',
          hints:['聊得来','堵车','贵'],
          ex:[['他们尽管性格不同，但是有很多共同爱好。'],['尽管时间紧张、压力很大，但是他们还是完成了任务。'],['尽管她已经很累了，可是还是很耐心地给女儿读睡前故事。']],
          task:'完成对话 · Hoàn thành hội thoại',
          drill:[['A：今天和老同学的聚餐怎么样？','B：尽管很久没见了，____。'],
                 ['A：你们坐上飞机了吧？','B：是的，____，但是我们最后还是坐上了飞机。'],
                 ['A：你最后买那台电脑了吗？','B：____，____。']] } },
      { kind:'Đoạn văn', title:['杨同乐的双份幸运'],
        words:[[19,'印象','yìnxiàng','n.','ấn tượng'],[20,'实在','shízài','adj./adv.','thật thà; thật sự'],[21,'阳光','yángguāng','adj./n.','tươi sáng; ánh nắng'],[22,'负责','fùzé','adj./v.','có trách nhiệm; phụ trách'],
               [23,'积极','jījí','adj.','tích cực'],[24,'此','cǐ','pron.','này'],[25,'从此','cóngcǐ','adv.','từ đó, từ nay'],[26,'产生','chǎnshēng','v.','nảy sinh'],
               [27,'爱情','àiqíng','n.','tình yêu'],[28,'间','jiān','n.','giữa'],[29,'友情','yǒuqíng','n.','tình bạn'],[30,'美好','měihǎo','adj.','tốt đẹp']],
        paras:[
          [['王一雪比杨同乐更早进入公司。杨同乐刚来不久，王一雪对他印象就非常好：人很实在，性格阳光，工作负责，表现积极……后来他们一起出了次差，此次出差，让两人熟悉了起来，从此成了好朋友。一次聊天儿时，王一雪了解到杨同乐还没女朋友，正好自己的妹妹王一飞也没有男朋友，于是王一雪就把王一飞介绍给了他。']],
          [['杨同乐和王一飞认识后，很聊得来，两人之间慢慢产生了爱情，最后成了夫妻。杨同乐说自己很幸运，和王一雪这份同事间的友情，给他带来了美好的爱情。']]],
        gram:{ no:3, zh:'指示代词“此”', vi:'Đại từ chỉ thị “此”',
          note:'“此” nghĩa là “这、这个” (này), thường dùng trong văn viết hoặc hoàn cảnh trang trọng.',
          f:['此 + (Lượng từ) + Danh từ','此次 / 此人 / 从此'], mark:'此',
          hints:['负责','错过','活动'],
          ex:[['此次出差，让两人熟悉了起来，从此成了好朋友。'],['此人聪明、有能力，一定能顺利完成任务。'],['此材料很重要，必须直接交给他。']],
          task:'完成句子 · Hoàn thành câu',
          drill:[['此项（xiàng, item）工作交给你，____。'],['很幸运此生____，____。'],['____地点是校图书馆。']] } },
      { kind:'Đoạn văn', title:['爱更需要经营'],
        words:[[31,'人生','rénshēng','n.','cuộc đời'],[32,'精彩','jīngcǎi','adj.','đặc sắc, tuyệt vời'],[33,'感情','gǎnqíng','n.','tình cảm'],[34,'深','shēn','adj.','sâu sắc'],
               [35,'经营','jīngyíng','v.','vun đắp, gây dựng'],[36,'对方','duìfāng','n.','đối phương'],[37,'感受','gǎnshòu','n./v.','cảm nhận'],[38,'尤其','yóuqí','adv.','đặc biệt là'],
               [39,'日子','rìzi','n.','cuộc sống, ngày tháng'],[40,'从来','cónglái','adv.','từ trước đến nay']],
        paras:[
          [['李文在校园里遇见白家月，从此，他们的人生变得更加精彩；王一飞和杨同乐通过王一雪介绍认识后，感情越来越深，最后两人幸福地走到了一起。']],
          [['在我看来，遇见爱情的方式并不重要，重要的是在合适的时间遇到了合适的人。遇见你，刚刚好。不过美好的遇见只是爱的开始，爱更需要经营。在一段感情中，两个人要多关注对方的感受，尤其是结婚后，更要共同经营好家庭，日子才能越过越好。爱，从来都是相互尊重、理解与支持，不是吗？']]],
        gram:{ no:4, zh:'时间副词“从来”', vi:'Phó từ thời gian “从来”',
          note:'Chỉ việc từ trước đến nay luôn như vậy. Thường dùng trong câu phủ định (从来不…, 从来没…过), đôi khi dùng trong câu khẳng định.',
          f:['从来 + 不 / 没(有) + Động từ','从来 + 都 + …'], mark:'从来[都不没]?',
          hints:['生气','迟到','放弃'],
          ex:[['爱，从来都是相互尊重、理解与支持，不是吗？'],['我从来没见过这个颜色的花，它叫什么名字啊？'],['我从来不喜欢一个人旅游，每次都要和家人或朋友一起去。']],
          task:'完成句子 · Hoàn thành câu',
          drill:[['她性格很好，____。'],['我住的地方离公司很近，____。'],['这个习惯他一直坚持到现在，____。']] } }
    ]
  },

  "10": {
    speakers: { '刘明': ['明', 'a', 'Lưu Minh'], '王一雪': ['雪', 'b', 'Vương Nhất Tuyết'], '王一飞': ['飞', 'b', 'Vương Nhất Phi'], '陈天中': ['中', 'a', 'Trần Thiên Trung'], '白家月': ['月', 'c', 'Bạch Gia Nguyệt'] },
    audio: [['10-1', '10-2'], ['10-3', '10-4'], ['10-5', '10-6'], ['10-7', '10-8']],
    images: [
      [['images/l10-t1.jpg', 'Người co ro trong giá rét mùa đông']],
      [['images/l10-t2.jpg', 'Lâu đài băng ở lễ hội băng tuyết Cáp Nhĩ Tân']],
      [['images/l10-t3-quang-chau.jpg', 'Quảng Châu về đêm với tháp Quảng Châu'], ['images/l10-t3-cap-nhi-tan.jpg', 'Cáp Nhĩ Tân phủ tuyết trắng']],
      [['images/l10-t4.jpg', 'Thùng rác phân loại để tái chế']]
    ],
    texts: [
      { kind:'Hội thoại',
        ctx:['在家里，刘明和王一雪说他在网上看到的一条信息。'],
        words:[[1,'小伙子','xiǎohuǒzi','n.','chàng trai trẻ'],[2,'气温','qìwēn','n.','nhiệt độ (không khí)'],[3,'零下','líng xià','','âm, dưới 0 độ'],[4,'度','dù','m.','độ'],
               [5,'冻','dòng','v.','lạnh cóng; đóng băng'],[6,'后悔','hòuhuǐ','v.','hối hận'],[7,'就是','jiùshì','adv.','đúng vậy'],[8,'温度','wēndù','n.','nhiệt độ'],
               [9,'差别','chābié','n.','sự khác biệt'],[10,'厚','hòu','adj.','dày'],
               ['专名','广州','Guǎngzhōu','Danh từ riêng','Quảng Châu'],['专名','哈尔滨','Hā\'ěrbīn','Danh từ riêng','Cáp Nhĩ Tân']],
        lines:[
          ['刘明','你看，这个小伙子从广州去哈尔滨出差，没想到哈尔滨的气温降到了零下二十几度，把他冻坏了。'],
          ['王一雪','他一定后悔自己穿少了吧？'],
          ['刘明','是啊，这就叫南方不懂北方的冷。'],
          ['王一雪','就是呢，冬天北方和南方的温度差别还是很大的。'],
          ['刘明','所以冬天来北方，尤其是东北，一定要提前查好目的地的天气，看看下不下雪，气温怎么样。'],
          ['王一雪','对。更重要的是，说什么也得穿上厚一点儿的衣服。']],
        gram:{ no:1, zh:'固定格式“说什么/怎么（着）也得×”', vi:'Cấu trúc cố định “说什么/怎么（着）也得×”',
          note:'Diễn tả nhất định phải, dù thế nào cũng phải làm. Thường dùng trong khẩu ngữ.',
          f:['说什么 / 怎么(着) + 也得 + Động từ'], mark:'(?:说什么|怎么着?)也得',
          hints:['跑步','尝','回家'],
          ex:[['更重要的是，说什么也得穿上厚一点儿的衣服。'],['假期还有两天就结束了，我明天说什么也得把作业做完了。'],['我很后悔上次没参加这个活动，这次怎么着也得去。']],
          task:'完成对话 · Hoàn thành hội thoại',
          drill:[['A：你要出去跑步吗？','B：是的，我已经好几天没运动了，今天____。'],
                 ['A：我这个蛋糕做得不好吃，你别吃了。','B：那怎么行？这是你专门为我做的，____。'],
                 ['A：火车票和飞机票都卖完了，我们只能坐汽车回家过年了。','B：那也行。我们平时没时间，过年____。']] } },
      { kind:'Hội thoại',
        ctx:['在校园里，王一飞下课后遇到陈天中和白家月。'],
        words:[[11,'寒假','hánjià','n.','kỳ nghỉ đông'],[12,'暖和','nuǎnhuo','adj./v.','ấm áp; làm ấm'],[13,'低于','dīyú','v.','thấp hơn'],[14,'摄氏度','shèshìdù','m.','độ C'],
               [15,'受不了','shòubuliǎo','v.','không chịu nổi'],[16,'举办','jǔbàn','v.','tổ chức'],[17,'各种','gèzhǒng','pron.','các loại'],[18,'植物','zhíwù','n.','thực vật']],
        lines:[
          ['王一飞','寒假你们打算做什么呢？'],
          ['陈天中','我们刚刚还说呢，家月春节时要去广州，我计划去哈尔滨。'],
          ['王一飞','那时候广州暖和，但哈尔滨特别冷，气温一般都低于零下十摄氏度甚至零下二十摄氏度，这么低的温度你受不了吧？'],
          ['陈天中','没问题，受得了，我有的是厚衣服。我去哈尔滨主要是想看雪，听说春节时那里会举办很多活动。'],
          ['白家月','我想在广州过年，那里冬天比较暖和。而且我喜欢看花，听说广州的鲜花市场很有名，里面有各种植物。'],
          ['王一飞','真不错！听你们这么一说，我也想外出旅游了。']],
        gram:{ no:2, zh:'固定短语“有的是”', vi:'Cụm cố định “有的是”',
          note:'Thường dùng trong khẩu ngữ, nghĩa là có rất nhiều, nhấn mạnh số lượng nhiều (thiếu gì).',
          f:['有的是 + Danh từ','Danh từ + 有的是'], mark:'有的是',
          hints:['时间','人','机会'],
          ex:[['没问题，受得了，我有的是厚衣服。'],['过年时，家里有的是好吃的、好喝的，孩子们特别开心。'],['这个市场特别大，有的是水果和菜，你想买什么菜都能买到。']],
          task:'完成对话 · Hoàn thành hội thoại',
          drill:[['A：今天上午你能陪孩子出去玩吗？','B：没问题，我____。'],
                 ['A：我的房子都一个多月了还没租出去呢。','B：别急，你的房子位置好，一定____。'],
                 ['A：我这次没有申请到出国交流的机会。','B：没事，____。']] } },
      { kind:'Đoạn văn', title:['广州与哈尔滨的不同'],
        words:[[19,'公里','gōnglǐ','m.','ki-lô-mét'],[20,'气候','qìhòu','n.','khí hậu'],[21,'而','ér','conj.','mà, còn, nhưng'],[22,'此外','cǐwài','conj.','ngoài ra'],
               [23,'方言','fāngyán','n.','phương ngữ'],[24,'普通话','pǔtōnghuà','n.','tiếng phổ thông'],[25,'较','jiào','adv.','tương đối, khá'],[26,'使用','shǐyòng','v.','sử dụng'],
               [27,'引起','yǐnqǐ','v.','gây ra'],[28,'误会','wùhuì','n./v.','hiểu lầm']],
        paras:[
          [['广州和哈尔滨，一个在南方，一个在北方，两个城市之间的距离有三千多公里，气候也大不相同。广州基本上没有冬天，而哈尔滨的冬天一般会从十月开始，到第二年的三四月才结束。广州四季开满鲜花，所以又叫“花城”；哈尔滨冬天冰雪多，所以也叫“冰城”。']],
          [['此外，两地的方言也不一样。哈尔滨方言和普通话听起来比较像，而广州方言和普通话差别较大。如果广州人和哈尔滨人都只使用自己的方言，那么交流就很困难，甚至还可能引起误会。其实，中国很多地方都有自己的方言，所以，为了顺利交流，中国人从小都要学习普通话。']]],
        gram:{ no:3, zh:'连词“而”', vi:'Liên từ “而”',
          note:'而 nối động từ, tính từ, cụm từ hoặc phân câu, có ba cách dùng: (1) chuyển ý, nối hai thành phần trái nghĩa (còn, nhưng); (2) nối tiếp ý (mà, và); (3) chỉ quan hệ nhân quả (因为…而…).',
          f:['A，而 B (trái ngược)','Tính từ 1 + 而 + Tính từ 2','因为 + Nguyên nhân + 而 + Kết quả'], mark:'而',
          hints:['气温','表现','安静'],
          ex:[['广州基本上没有冬天，而哈尔滨的冬天一般会从十月开始，到第二年的三四月才结束。'],['在这个紧张而兴奋（xīngfèn, exciting）的日子里，我们都走出教室，为运动员们加油。'],['冬天，这个城市因为天气暖和而吸引了很多游客。']],
          task:'完成句子 · Hoàn thành câu',
          drill:[['今天____特别高，____，下午三点才结束。'],['他____，客户对他非常满意。'],['热闹的校园因为放寒假____。']] } },
      { kind:'Đoạn văn',
        ctx:['“世界环境日”那天，刘小雪学校学生会发布了一份活动发起书。'],
        words:[[29,'亲爱','qīn\'ài','adj.','thân mến'],[30,'再次','zàicì','adv.','lần nữa'],[31,'开展','kāizhǎn','v.','triển khai'],[32,'绿色','lǜsè','adj.','xanh (thân thiện môi trường)'],
               [33,'环保','huánbǎo','n./adj.','bảo vệ môi trường; thân thiện môi trường'],[34,'拒绝','jùjué','v.','từ chối'],[35,'浪费','làngfèi','v.','lãng phí'],[36,'节约','jiéyuē','v.','tiết kiệm'],
               [37,'资源','zīyuán','n.','tài nguyên'],[38,'光','guāng','adj.','hết sạch'],[39,'垃圾','lājī','n.','rác'],[40,'分类','fēnlèi','v.','phân loại'],[41,'日常','rìcháng','adj.','hằng ngày']],
        paras:[
          { t:'亲爱的同学们：', cls:'flat' },
          [['今年的“世界环境日”，我们再次开展“绿色生活”活动，希望同学们做到：']],
          { t:'一、绿色出行', cls:'flat' },
          [['绿色一小步，环保一大步。根据距离选择绿色交通方式。距离短时可以走路或者骑自行车，距离长时多乘坐公交车或者地铁。']],
          { t:'二、拒绝浪费', cls:'flat' },
          [['节约资源，坚持一水多用、人走灯关、餐餐都“光盘”。']],
          { t:'三、垃圾分类', cls:'flat' },
          [['积极参加校园、小区环保活动，学习垃圾分类知识，从小事做起，做好垃圾分类。']],
          [['保护环境是每一个人的责任。同学们，让我们共同努力，让绿色生活成为我们的日常习惯！']],
          { t:'校学生会', cls:'right' },
          { t:'2026年6月5日', cls:'right' }],
        gram:{ no:4, zh:'频率副词“再次”', vi:'Phó từ tần suất “再次”',
          note:'“再次” đứng trước động từ, nghĩa là lần thứ hai, thêm một lần nữa.',
          f:['再次 + Động từ'], mark:'再次',
          hints:['来','见到','检查'],
          ex:[['今年的“世界环境日”，我们再次开展“绿色生活”活动。'],['我去年冬天去过一次哈尔滨，很喜欢那里的雪；今年冬天，我计划再次去哈尔滨看雪。'],['再次感谢您的支持与关心！']],
          task:'完成句子 · Hoàn thành câu',
          drill:[['欢迎您____。'],['____老同学，大家都特别高兴。'],['他出门前____，看看东西都带好了没有。']] } }
    ]
  },
  "11": {
    speakers: {"白家月": ["月", "a", "Bạch Gia Nguyệt"], "李文": ["文", "b", "Lý Văn"], "安妮": ["妮", "c", "Annie"]},
    audio: [["11-1", "11-2"], ["11-3", "11-4"], ["11-5", "11-6"], ["11-7", "11-8"]],
    images: [
      [['images/l11-t1.jpg', 'Lý Văn và Bạch Gia Nguyệt đi dạo trong công viên, người già tập thái cực quyền']],
      [['images/l11-t2.jpg', 'Ba bạn ăn cơm ở nhà hàng, xem video bài học trên điện thoại']],
      [['images/l11-t3.jpg', 'Hai đứa trẻ đá bóng trong công viên, mẹ ngồi đọc sách']],
      [['images/l11-t4.jpg', 'Ông bà học máy tính ở trường đại học người cao tuổi']]
    ],
    texts: [
      {"kind": "Hội thoại", "ctx": ["李文和白家月在公园里散步聊天儿。"], "words": [[1, "老年", "lǎonián", "n.", "tuổi già; người già"], [2, "散步", "sànbù", "v.", "đi dạo"], [3, "丰富", "fēngfù", "adj.", "phong phú"], [4, "羡慕", "xiànmù", "v.", "ngưỡng mộ, ao ước"], [5, "即使", "jíshǐ", "conj.", "cho dù, dù cho"], [6, "活", "huó", "v./adj./n.", "sống; sinh động; công việc"], [7, "继续", "jìxù", "v.", "tiếp tục"], [8, "网友", "wǎngyǒu", "n.", "bạn trên mạng"], [9, "无聊", "wúliáo", "adj.", "nhàm chán, buồn tẻ"], ["专名", "太极拳", "Tàijíquán", "Danh từ riêng", "Thái cực quyền"]], "lines": [["白家月", "这里的老年人真不少。"], ["李文", "嗯，住在附近的老年人都会来这儿，有的散步，有的唱歌、跳舞，还有的打太极拳。"], ["白家月", "他们的生活真丰富，让人羡慕。"], ["李文", "是的。有些人即使年龄大了，也坚持去老年班学习。"], ["白家月", "真是活到老学到老啊。"], ["李文", "对，我爷爷就每周都去老年班学电脑。他总说，老年人也要继续学习，“你看，我都七八十岁了，还上网和网友们聊天儿呢，生活一点儿都不无聊。”"]], "gram": {"no": 1, "zh": "让步复句“即使……，也……”", "vi": "Câu phức nhượng bộ “即使……，也……”", "note": "Vế đầu nêu một giả định, thường là tình huống bất lợi hoặc cực đoan; vế sau cho biết kết quả vẫn không thay đổi, không bị ảnh hưởng.", "f": ["即使 + giả định，(chủ ngữ) + 也 + kết quả không đổi"], "mark": "即使|也", "ex": [["有些人即使年龄大了，也坚持去老年班学习。"], ["即使明天下大雨，我们也会按时出发。"], ["即使大家都说很难，我也要试一试。"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：门前的花长得真不错！", "B：是的，即使缺（quē, thiếu）水，____。"], ["A：即使不在一个学校了，____。", "B：当然！平时没时间，假期也要多聚聚。"], ["A：任务这么重，你们能完成吗？", "B：____，____。"]]}},
      {"kind": "Hội thoại", "ctx": ["在餐馆，李文请白家月、安妮一起吃饭。"], "words": [[10, "数字", "shùzì", "adj./n.", "số, kỹ thuật số; con số"], [11, "点名", "diǎnmíng", "v.", "điểm danh"], [12, "教授", "jiàoshòu", "n.", "giáo sư"], [13, "线上", "xiànshàng", "n.", "trực tuyến"], [14, "线下", "xiànxià", "n.", "trực tiếp, ngoại tuyến"], [15, "视频", "shìpín", "n.", "video"], [16, "记录", "jìlù", "n.", "bản ghi, ghi chép"], [17, "资料", "zīliào", "n.", "tài liệu"], [18, "自学", "zìxué", "v.", "tự học"], [19, "口语", "kǒuyǔ", "n.", "khẩu ngữ, nói"], [20, "科技", "kējì", "n.", "khoa học kỹ thuật"], [21, "获取", "huòqǔ", "v.", "thu được, tiếp nhận"]], "lines": [["安妮", "家月，我们今天的课是在数字教室上的，感觉挺不一样的。"], ["白家月", "是的，数字教室可以拍照点名，教授在线上点名，不用像线下那样一个个叫名字，特别节约时间。"], ["李文", "最方便的是，课上没听明白时，课后还能在学校网站上找到视频记录看。"], ["安妮", "对，上课我都不用着急记笔记了。"], ["李文", "不仅数字教室很方便，现在网上到处是学习资料，想查什么都能查到，自学也更方便了。"], ["白家月", "是的，只要有手机或电脑，我就是不在教室，也可以学习中文，和同学一起练口语。"], ["安妮", "科技真是让获取知识变得简单多了。"]], "gram": {"no": 2, "zh": "让步复句“就是……，也……”", "vi": "Câu phức nhượng bộ “就是……，也……”", "note": "“就是” ở đây là liên từ, thường dùng trong khẩu ngữ. Vế đầu nêu giả định hoặc điều kiện nhượng bộ cực đoan; vế sau cho biết trong điều kiện đó kết quả vẫn không đổi, hoặc vẫn giữ thái độ, hành động nào đó.", "f": ["就是 + giả định，(chủ ngữ) + 也 + kết quả không đổi"], "mark": "就是|也", "ex": [["我就是不在教室，也可以学习中文，和同学一起练口语。"], ["锻炼身体很重要，就是再忙，也要坚持运动。"], ["明天开会需要这份材料，我就是今晚不睡觉，也要把它改完。"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：经理不来，我们怎么办呢？", "B：经理就是不来，____。"], ["A：外边下小雨呢，我们还去吗？", "B：____，我们也得去。"], ["A：李教授不在北京，这个问题咱们怎么解决呢？", "B：____，____。咱们可以和他在线上交流。"]]}},
      {"kind": "Nhật ký", "ctx": ["周六，白家月和李文去王一雪家玩。回来后，白家月在家写日记。"], "words": [[22, "礼貌", "lǐmào", "n./adj.", "phép lịch sự; lễ phép"], [23, "打招呼", "dǎ zhāohu", "", "chào hỏi"], [24, "家长", "jiāzhǎng", "n.", "phụ huynh"], [25, "成功", "chénggōng", "adj./v.", "thành công"], [26, "分数", "fēnshù", "n.", "điểm số"], [27, "目的", "mùdì", "n.", "mục đích"], [28, "养成", "yǎngchéng", "v.", "hình thành, tập thành (thói quen)"], [29, "留", "liú", "v.", "để dành; ở lại"], [30, "做法", "zuòfǎ", "n.", "cách làm"], [31, "棒", "bàng", "adj.", "giỏi, tuyệt"]], "paras": [[["今天星期六，我们去了一雪姐姐家。姐姐家的两个孩子很有礼貌，我们一进门，就马上和我们打招呼。"]], [["在姐姐家，我们也聊到了孩子的教育。姐姐说，以前他们和很多家长一样，觉得孩子上个好大学，人生才是成功的。所以，他们只关心孩子的分数，结果孩子压力特别大，每天都很不开心。后来，他们认识到，教育的目的不是让孩子考高分，而是帮助孩子养成好习惯。于是，他们做出改变，每天都给孩子留出时间外出锻炼身体，或者看些自己感兴趣的书。"]], [["我觉得他们的做法真棒。"]]], "gram": {"no": 3, "zh": "并列复句“不是……，而是……”", "vi": "Câu phức song song “不是……，而是……”", "note": "Phủ định vế trước, khẳng định vế sau, nhấn mạnh sự khác biệt hoặc đối lập giữa hai vế.", "f": ["不是 + A，而是 + B"], "mark": "不是|而是", "hints": ["线上会议", "游戏", "礼貌"], "ex": [["教育的目的不是让孩子考高分，而是帮助孩子养成好习惯。"], ["我不是想喝茶，而是想喝水。"], ["我放学后不是直接回家，而是先去超市买笔。"]], "task": "完成句子 · Hoàn thành câu", "drill": [["他们不是在聊天儿，____。"], ["他____，而是在练口语。"], ["____，而是____。"]]}},
      {"kind": "Đoạn văn", "title": ["学习，让生活更有意义"], "words": [[32, "一生", "yìshēng", "n.", "cả đời"], [33, "快速", "kuàisù", "adj.", "nhanh chóng"], [34, "优秀", "yōuxiù", "adj.", "xuất sắc, ưu tú"], [35, "律师", "lǜshī", "n.", "luật sư"], [36, "仍", "réng", "adv.", "vẫn"], [37, "准时", "zhǔnshí", "adj.", "đúng giờ"], [38, "网页", "wǎngyè", "n.", "trang web"], [39, "弹", "tán", "v.", "đánh, chơi (đàn)"], [40, "钢琴", "gāngqín", "n.", "đàn piano"], [41, "重新", "chóngxīn", "adv.", "lại, làm lại từ đầu"], ["专名", "孔子", "Kǒngzǐ", "Danh từ riêng", "Khổng Tử"]], "paras": [[["“学而不厌”是两千多年前中国教育家孔子说过的话，意思是人要一直坚持学习，就是说，学习是人一生的事情，要活到老学到老。在世界快速变化的今天，“学而不厌”变得更加重要。"]], [["我有一位很优秀的律师朋友，他一直在学习新的法律知识。他说，这不仅是律师的要求和责任，也是提高自己能力的重要方法。"]], [["同时我也认为，人就是不再工作了，坚持学习仍很重要。就像我爷爷，虽然七十多岁了，每天还准时去老年大学上课，学习做网页、弹钢琴。他说，重新当一回学生，生活更有意思了，也感觉自己变年轻了。"]]], "gram": {"no": 4, "zh": "固定短语“就是说”", "vi": "Cụm cố định “就是说”", "note": "Dùng để giải thích thêm, nói rõ hơn nội dung phía trước bằng một cách diễn đạt khác (nghĩa là, tức là).", "f": ["Nội dung A，就是说，giải thích A"], "mark": "就是说", "ex": [["人要一直坚持学习，就是说，学习是人一生的事情，要活到老学到老。"], ["别着急写，就是说，别着急动笔，想好后再写。"], ["这份工作的工资是根据你工作的完成情况来发的，就是说，你完成得越多，工资越高。"]], "task": "完成句子 · Hoàn thành câu", "drill": [["他想了想才回答，就是说，____。"], ["____，____，我们要注意学习方法。"], ["____，____，休息好，你的病才能快点儿好起来。"]]}}
    ]
  },
  "12": {
    speakers: {"王一飞": ["飞", "a", "Vương Nhất Phi"], "杨同乐": ["乐", "b", "Dương Đồng Lạc"], "售货员": ["售", "c", "Nhân viên bán hàng"], "刘明": ["明", "b", "Lưu Minh"], "王一雪": ["雪", "a", "Vương Nhất Tuyết"]},
    audio: [["12-1", "12-2"], ["12-3", "12-4"], ["12-5", "12-6"], ["12-7", "12-8"]],
    images: [
      [['images/l12-t1.jpg', 'Chọn áo len cho mẹ ở cửa hàng quần áo']],
      [['images/l12-t2.jpg', 'Lưu Minh vừa đi làm về, nghe Vương Nhất Tuyết kể chuyện']],
      [['images/l12-t3.jpg', 'Vợ chồng con trai chăm sóc bố mẹ già bên bàn ăn']],
      [['images/l12-t4.jpg', 'Cô gái hâm nóng nồi canh gà bố mẹ gửi từ quê']]
    ],
    texts: [
      {"kind": "Hội thoại", "ctx": ["在商场，杨同乐和王一飞在给父母买衣服。"], "words": [[1, "毛衣", "máoyī", "n.", "áo len"], [2, "样子", "yàngzi", "n.", "kiểu dáng"], [3, "适合", "shìhé", "v.", "hợp, phù hợp"], [4, "售货员", "shòuhuòyuán", "n.", "nhân viên bán hàng"], [5, "质量", "zhìliàng", "n.", "chất lượng"], [6, "强", "qiáng", "adj.", "hơn; mạnh"], [7, "年底", "niándǐ", "n.", "cuối năm"], [8, "全", "quán", "adj./adv.", "toàn bộ; hoàn toàn"], [9, "打折", "dǎzhé", "v.", "giảm giá"], [10, "值", "zhí", "adj./v.", "đáng giá; đáng"]], "lines": [["王一飞", "你觉得老妈穿这件毛衣怎么样？"], ["杨同乐", "样子不错，就是颜色好像不怎么适合她。"], ["售货员", "老年人穿这种颜色的衣服正合适，颜色不深，质量还特别好。您看那位阿姨正试着呢，是不是很好看？"], ["王一飞", "嗯，是挺不错的。同乐，我印象中，老妈也常穿这种颜色的衣服，她应该会喜欢的，买一件吧。"], ["杨同乐", "好的，老妈高兴比什么都强。"], ["售货员", "就是，老人开心最重要。我们店正好年底有活动，全场打七折呢，挺值的。"]], "gram": {"no": 1, "zh": "固定短语“不怎么”", "vi": "Cụm cố định “不怎么”", "note": "Biểu thị mức độ thấp, nghĩa là “不太、不很、不常” (không… lắm, ít khi).", "f": ["不怎么 + Động từ / Tính từ"], "mark": "不怎么", "ex": [["样子不错，就是颜色好像不怎么适合她。"], ["他总是在图书馆看书，不怎么出去玩。"], ["我爱吃饺子、包子，不怎么喜欢吃米饭。"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：今天天气怎么样了？", "B：挺不错的，____。"], ["A：你看起来好像____。", "B：是的，____。"], ["A：你常去体育馆打球吗？", "B：____。"]]}},
      {"kind": "Hội thoại", "ctx": ["刘明下班回到家中，和王一雪聊天儿。"], "words": [[11, "估计", "gūjì", "v.", "ước tính, đoán"], [12, "期", "qī", "m.", "khóa, kỳ, đợt"], [13, "听力", "tīnglì", "n.", "thính lực, khả năng nghe"], [14, "烦", "fán", "adj./v.", "bực bội, phiền; làm phiền"], [15, "脱", "tuō", "v.", "cởi"], [16, "挂", "guà", "v.", "treo"], [17, "脾气", "píqi", "n.", "tính khí; nổi nóng"], [18, "伤心", "shāngxīn", "adj.", "đau lòng, buồn"], [19, "批评", "pīpíng", "v.", "phê bình"], [20, "道歉", "dàoqiàn", "v.", "xin lỗi"]], "lines": [["刘明", "爷爷、奶奶还没回来呢？"], ["王一雪", "没呢，估计快了。下午老年班举办一期听力保护活动，他们去参加活动了。"], ["刘明", "他们的活动还挺丰富的！"], ["王一雪", "嗯。小明最近要考试，心里有点儿烦，昨天因为脱、挂衣服这点儿小事，就对奶奶发脾气了。"], ["刘明", "是吗？他这样做老人该伤心了。"], ["王一雪", "就是啊。他也不是不知道自己错了，我批评他以后，他马上说放学回来就向奶奶道歉。"], ["刘明", "好的，我也再跟他聊聊。"], ["王一雪", "那就更好了。"]], "gram": {"no": 2, "zh": "双重否定", "vi": "Phủ định kép", "note": "Phủ định kép biểu thị ý khẳng định, nhưng ngữ khí mạnh hơn câu khẳng định thông thường. Các dạng thường gặp: 不是不、不能不、不得不…", "f": ["不是不 + V", "不能不 + V", "不得不 + V"], "mark": "不是不|不能不|不得不", "ex": [["他也不是不知道自己错了，我批评他以后，他马上说放学回来就向奶奶道歉。"], ["今天是我们毕业后第一次同学聚餐，你又是班长，不能不来啊！"], ["由于天气不好，飞机不能起飞，爸爸不得不改变计划，明天再去上海。"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：家里的东西太多了，____。", "B：是啊，搬家是很不容易。"], ["A：这么重要的活动你不参加吗？", "B：____，是实在没有时间。"], ["A：你们学校真大啊！楼与楼之间距离那么远。", "B：是啊，为了能准时上课，____。"]]}},
      {"kind": "Đoạn văn", "title": ["为幸福而努力"], "words": [[21, "老家", "lǎojiā", "n.", "quê nhà"], [22, "自", "zì", "prep.", "từ (khi)"], [23, "父母", "fùmǔ", "n.", "bố mẹ"], [24, "父子", "fùzǐ", "n.", "cha con"], [25, "母子", "mǔzǐ", "n.", "mẹ con"], [26, "无论", "wúlùn", "conj.", "bất kể, dù"], [27, "条件", "tiáojiàn", "n.", "điều kiện"], [28, "允许", "yǔnxǔ", "v.", "cho phép"], [29, "另外", "lìngwài", "adv./pron./conj.", "riêng, thêm; khác; ngoài ra"], [30, "卫生", "wèishēng", "n./adj.", "vệ sinh; sạch sẽ"], [31, "母亲", "mǔqīn", "n.", "mẹ"], [32, "待", "dāi", "v.", "ở, lưu lại"]], "paras": [[["杨同乐的老家在上海，他自毕业后一直在北京工作。虽然没和父母生活在一起，但父子、母子关系特别好。杨同乐很关心父母，无论平时工作有多忙，他每个周末都会给父母打电话。条件允许时，他会回上海看父母。"]], [["刘明和王一雪结婚后，一直没有和父母生活在一起，他们平时会另外找时间去看父母，帮父母做做饭，打扫打扫卫生。这两年，刘明的母亲身体不太好，他们很担心，就把父母接到了自己家里照顾。父母待在他们身边，他们也终于能放心地去工作了。"]]], "gram": {"no": 3, "zh": "条件复句“无论……，都/也……”", "vi": "Câu phức điều kiện “无论……，都/也……”", "note": "Biểu thị trong bất kỳ điều kiện nào, kết quả cũng không thay đổi. Sau 无论 thường có từ nghi vấn (什么、多、怎么…) hoặc cấu trúc lựa chọn.", "f": ["无论 + từ nghi vấn / A还是B，chủ ngữ + 都 / 也 + V"], "mark": "无论|都", "hints": ["待", "陪", "条件"], "ex": [["杨同乐很关心父母，无论平时工作有多忙，他每个周末都会给父母打电话。"], ["只要你努力了，无论你考多少分，你在我们眼里都是最优秀的。"], ["无论你遇到什么困难，我都会在你身边。"]], "task": "完成句子 · Hoàn thành câu", "drill": [["她很爱读书，____，都要带上一本书。"], ["父亲无论多忙，周末____。"], ["____，我都相信我们能成功。"]]}},
      {"kind": "Đoạn văn", "title": ["幸福的味道"], "words": [[33, "将", "jiāng", "prep.", "đem, lấy (giống 把)"], [34, "闻", "wén", "v.", "ngửi"], [35, "味道", "wèidao", "n.", "mùi vị"], [36, "冷静", "lěngjìng", "adj.", "bình tĩnh"], [37, "鼻子", "bízi", "n.", "mũi"], [38, "父亲", "fùqīn", "n.", "bố, cha"], [39, "城", "chéng", "n.", "thành phố"], [40, "鲜", "xiān", "adj.", "tươi, ngon"], [41, "暖", "nuǎn", "adj.", "ấm"], [42, "勇敢", "yǒnggǎn", "adj.", "dũng cảm"], [43, "商量", "shāngliang", "v.", "bàn bạc"]], "paras": [[["下班回家，林静静将父母从老家寄来的鸡汤热了热，当闻到从小就熟悉的味道时，平时冷静的她鼻子还是酸了。"]], [["林静静一个人来北京工作三年了，父母总是担心她为了节约时间而不好好吃饭，所以每个月都给她寄各种好吃的。这次母亲专门做了林静静最爱喝的鸡汤，为了让食物新鲜，父亲选择了城里最快的快递，上午寄出，下午就能收到。"]], [["鸡汤很鲜，林静静心里更暖，她觉得父母好像就在身边。都说“儿行千里母担忧”，父母总对她说：“遇到困难别害怕，要勇敢面对，任何时候都可以和父母商量。”尽管在大城市生活压力有些大，但每当想到父母的这些话，尝到来自老家熟悉的味道，她就觉得又能笑着面对生活了。"]]], "gram": {"no": 4, "zh": "固定格式“为了……而……”", "vi": "Cấu trúc cố định “为了……而……”", "note": "“为了……” nêu mục đích hoặc mục tiêu, “而……” nêu hành động được thực hiện để đạt mục đích đó.", "f": ["为了 + mục đích + 而 + hành động"], "mark": "为了|而", "ex": [["父母总是担心她为了节约时间而不好好吃饭。"], ["我们都在为了生活幸福而努力工作着。"], ["他们为了保护环境而拒绝使用纸杯。"]], "task": "完成句子 · Hoàn thành câu", "drill": [["我为了这次比赛____。"], ["他____而努力学中文。"], ["____努力练习。"]]}}
    ]
  },
  "13": {
    speakers: {"刘小明": ["小", "c", "Lưu Tiểu Minh"], "王一雪": ["雪", "a", "Vương Nhất Tuyết"], "刘明": ["明", "b", "Lưu Minh"], "王一飞": ["飞", "a", "Vương Nhất Phi"], "杨同乐": ["乐", "b", "Dương Đồng Lạc"], "陈天中": ["中", "b", "Trần Thiên Trung"], "白家月": ["月", "c", "Bạch Gia Nguyệt"], "安妮": ["妮", "c", "Annie"]},
    audio: [["13-1", "13-2"], ["13-3", "13-4"], ["13-5", "13-6"], ["13-7", "13-8"]],
    images: [
      [['images/l13-t1.jpg', 'Gia đình ngồi xe tham quan, cậu bé chỉ con hổ Đông Bắc']],
      [['images/l13-t2.jpg', 'Các bạn ăn bánh trung thu, uống trà đêm Trung thu']],
      [['images/l13-t3.jpg', 'Bố mẹ xuống tàu cao tốc gặp con trai làm nhân viên đường sắt']],
      [['images/l13-t4.jpg', 'Cả nhà ba thế hệ ăn cơm tất niên đêm giao thừa']]
    ],
    texts: [
      {"kind": "Hội thoại", "ctx": ["六一儿童节，刘明、王一雪带刘小明到北京野生动物园看动物，他们先坐车进入猛兽区。"], "words": [[1, "熊", "xióng", "n.", "con gấu"], [2, "老虎", "lǎohǔ", "n.", "con hổ"], [3, "喊", "hǎn", "v.", "hét, gọi to"], [4, "级", "jí", "m.", "cấp, bậc"], [5, "树林", "shùlín", "n.", "rừng cây"], [6, "景区", "jǐngqū", "n.", "khu du lịch, khu thắng cảnh"], [7, "区", "qū", "n.", "khu, khu vực"], [8, "美", "měi", "adj.", "đẹp"], [9, "节假日", "jiéjiàrì", "n.", "ngày lễ, ngày nghỉ"], [10, "千万", "qiānwàn", "adv.", "nhất định, ngàn vạn lần (phải/đừng)"], [11, "开玩笑", "kāi wánxiào", "", "đùa, nói đùa"], ["专名", "东北虎", "Dōngběihǔ", "Danh từ riêng", "hổ Đông Bắc (hổ Siberia)"], ["专名", "北京野生动物园", "Běijīng Yěshēng Dòngwùyuán", "Danh từ riêng", "Vườn thú hoang dã Bắc Kinh"]], "lines": [["刘小明", "爸爸、妈妈，快看，熊和老虎都在这儿呢！"], ["王一雪", "小明，注意安全，不要一直大喊！"], ["刘明", "你们看，那个叫东北虎，是国家一级保护动物。那边树林里还有很多动物呢。"], ["刘小明", "咱们都能看到吧？"], ["王一雪", "对。景区的车每到一个动物区都会停一会儿，让人们能近距离看看这些动物。"], ["刘明", "真不错，这景区真大、真美！我知道北京野生动物园很大，可怎么也没想到这么大！"], ["王一雪", "这里有几千只动物呢，能不大吗？现在是节假日，人多。小明，一会儿千万别跑丢了，我可不是开玩笑呢。"]], "gram": {"no": 1, "zh": "固定格式“怎么都/也+不/没……”", "vi": "Cấu trúc cố định “怎么都/也+不/没……”", "note": "Biểu thị dù nghĩ mọi cách cũng không đạt được kết quả nào đó; đôi khi dùng để diễn tả sự ngạc nhiên, không ngờ tới.", "f": ["怎么 + 都 / 也 + 不 / 没 + V"], "mark": "怎么(?:都|也)(?:不|没)", "ex": [["我知道北京野生动物园很大，可怎么也没想到这么大！"], ["她在包里找了半天，怎么都没找到，真奇怪。"], ["我们想看那只熊猫，在动物园等了两个多小时，可是它怎么都不出来。"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：我一直想买这种茶，去店里买了几次，____。", "B：最近天热，买这种茶的人太多了。"], ["A：我想了半天，____。", "B：你们好长时间没见了，突然想不起来他叫什么也能理解。"], ["A：这道题太难了，我做了好久，____。", "B：是吗？我来试试，看能不能做出来。"]]}},
      {"kind": "Hội thoại", "ctx": ["在王一飞家，王一飞夫妇邀请白家月、安妮和陈天中过中秋节。"], "words": [[12, "月饼", "yuèbing", "n.", "bánh trung thu"], [13, "葡萄", "pútao", "n.", "quả nho"], [14, "香", "xiāng", "adj.", "thơm"], [15, "街道", "jiēdào", "n.", "đường phố"], [16, "剧院", "jùyuàn", "n.", "nhà hát"], [17, "演出", "yǎnchū", "v.", "biểu diễn"], [18, "赶", "gǎn", "v.", "trùng vào, gặp đúng lúc"], [19, "巧", "qiǎo", "adj.", "khéo, trùng hợp"], ["专名", "中秋节", "Zhōngqiūjié", "Danh từ riêng", "Tết Trung thu"], ["专名", "加拿大", "Jiānádà", "Danh từ riêng", "Canada"]], "lines": [["王一飞", "来，大家快吃月饼，这儿还有葡萄、西瓜。"], ["杨同乐", "这是今年的新茶，你们也尝尝。"], ["陈天中", "好的。这茶闻着真香！"], ["白家月", "我还是第一次在中国过中秋节呢。"], ["安妮", "我在加拿大时和中国朋友一起过过中秋节。我记得那天，外面的街道、剧院有很多演出活动。"], ["王一飞", "在中国，每年中秋节都会举办很多活动，而且这几年一年比一年热闹。对了，家月，今天是李文爷爷的生日，李文来不了了，你就多吃一块月饼吧。"], ["白家月", "谢谢，那我就不客气了。"], ["杨同乐", "中秋节和生日赶在了一块儿，真巧、真好！中秋节多陪陪家人也是应该的。"]], "gram": {"no": 2, "zh": "固定格式“一+量词+比+一+量词”", "vi": "Cấu trúc cố định “一+lượng từ+比+一+lượng từ”", "note": "Dùng để so sánh hai hoặc nhiều sự vật, nhấn mạnh cái sau hơn cái trước về mức độ. Thường kết hợp với tính từ: 一 + lượng từ + 比 + 一 + lượng từ + tính từ.", "f": ["一 + lượng từ + 比 + 一 + lượng từ + Tính từ"], "mark": "一[^，。！？]比一[^，。！？]", "ex": [["在中国，每年中秋节都会举办很多活动，而且这几年一年比一年热闹。"], ["夏天快到了，天气也一天比一天热。"], ["这家店里的杯子一个比一个漂亮，我都不知道选哪个了。"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：这儿的衣服怎么样？", "B：很不错，可以说，____漂亮。"], ["A：你那里的天气怎么样？", "B：现在进入冬天了，____。"], ["A：他们中文学得怎么样？", "B：不错，感觉____。"]]}},
      {"kind": "Đoạn văn", "title": ["中秋节的“反向团圆”"], "words": [[20, "之中", "zhīzhōng", "n.", "trong số"], [21, "铁路", "tiělù", "n.", "đường sắt"], [22, "人员", "rényuán", "n.", "nhân viên, nhân sự"], [23, "反向", "fǎnxiàng", "v.", "ngược chiều"], [24, "团圆", "tuányuán", "v.", "đoàn tụ"], [25, "左右", "zuǒyòu", "n.", "khoảng, chừng"], [26, "大约", "dàyuē", "adv.", "khoảng, chừng"], [27, "烤", "kǎo", "v.", "nướng"], [28, "西红柿", "xīhóngshì", "n.", "cà chua"], [29, "出现", "chūxiàn", "v.", "xuất hiện"]], "paras": [[["中秋节时中国人一般都会回家过节。但是有些人由于工作需要，不能回家，只能一个人留在工作的地方过节。周力就是这些人之中的一位。他是一名铁路工作人员，今年中秋假期，要负责铁路安全检查。"]], [["周力的父母知道儿子这次不能回家后，就决定来一次“反向团圆”。早上五点左右他们就坐上了高铁，大约七点就来到了儿子工作的城市。在儿子家，他们做了一桌儿子爱吃的饭菜，有烤肉、烤鱼、饺子等等，还有西红柿鸡蛋汤。周力下班回家，看到一桌子饭菜和突然出现的父母，他感觉特别幸福。"]], [["这个中秋节，地点变了，但爱没变。"]]], "gram": {"no": 3, "zh": "用“大约”“左右”表示概数", "vi": "Dùng “大约”“左右” để biểu thị số ước lượng", "note": "“大约”“左右” biểu thị khoảng chừng, không chắc chắn. Trong bài này dùng với từ chỉ thời gian: “大约” đứng trước từ chỉ thời gian, “左右” đứng sau.", "f": ["大约 + thời gian", "thời gian + 左右"], "mark": "大约|左右", "hints": ["剧院", "出现", "千万"], "ex": [["早上五点左右他们就坐上了高铁，大约七点就来到了儿子工作的城市。"], ["我中午十二点左右到你们学校，和大家一起去食堂吃饭。"], ["昨天飞机晚点，我晚上大约十点半才到家。"]], "task": "完成句子 · Hoàn thành câu", "drill": [["咱们____门口见吧，然后一起进去看演出。"], ["这只老虎____。"], ["我们明天晚上____，____。"]]}},
      {"kind": "Đoạn văn", "title": ["节日的美好记忆"], "words": [[30, "作为", "zuòwéi", "prep./v.", "với tư cách là; coi là"], [31, "传统", "chuántǒng", "adj./n.", "truyền thống"], [32, "有着", "yǒuzhe", "v.", "có"], [33, "意义", "yìyì", "n.", "ý nghĩa"], [34, "到来", "dàolái", "v.", "đến"], [35, "美食", "měishí", "n.", "món ngon"], [36, "年夜饭", "niányèfàn", "n.", "bữa cơm tất niên"], [37, "回忆", "huíyì", "v.", "nhớ lại, hồi tưởng"], [38, "童年", "tóngnián", "n.", "tuổi thơ"], [39, "记忆", "jìyì", "n.", "ký ức"], [40, "已", "yǐ", "adv.", "đã"], [41, "中年", "zhōngnián", "n.", "trung niên"], [42, "仍然", "réngrán", "adv.", "vẫn"], [43, "兄弟", "xiōngdì", "n.", "anh em"], ["专名", "元宵节", "Yuánxiāojié", "Danh từ riêng", "Tết Nguyên tiêu"], ["专名", "端午节", "Duānwǔjié", "Danh từ riêng", "Tết Đoan ngọ"], ["专名", "除夕", "Chúxī", "Danh từ riêng", "đêm giao thừa"], ["专名", "春晚", "Chūnwǎn", "Danh từ riêng", "Gala chào xuân (Xuân vãn)"]], "paras": [[["中国有很多节日，比如春节、元宵节、端午节、中秋节等。"]], [["作为一年里最重要的传统节日，春节对中国人来说有着特别的意义。春节到来时，人们不管在哪里，都想回家过年。春节前也最忙，既要收拾房子、打扫卫生，又要准备各种美食。除夕这天晚上，一家人一边吃年夜饭，一边看春晚。零点一到，大家互相祝新年快乐，到处都是幸福的笑声。"]], [["每当回忆起童年，我最美好的记忆很多也发生在过年时。虽然现在已人到中年，离开了家，但是春节仍然是我最喜欢的节日，过年时也更想父母、兄弟姐妹。"]]], "gram": {"no": 4, "zh": "介词“作为”", "vi": "Giới từ “作为”", "note": "“作为” chỉ một thân phận nào đó của người hoặc một tính chất nào đó của sự vật (với tư cách là, là). Không đứng một mình làm thành phần câu, phải kết hợp với từ ngữ phía sau.", "f": ["作为 + danh từ (thân phận / tính chất)，…"], "mark": "作为", "ex": [["作为一年里最重要的传统节日，春节对中国人来说有着特别的意义。"], ["作为新产品，这个手机不仅样子好看，价格也不高。"], ["作为好朋友，我们一直互相关心、互相帮助。"]], "task": "完成句子 · Hoàn thành câu", "drill": [["作为父母，____。"], ["____，我必须请你尝尝北京烤鸭。"], ["____，我支持你的决定。"]]}}
    ]
  },
  "14": {
    speakers: {"售货员": ["售", "c", "Nhân viên bán hàng"], "安妮": ["妮", "a", "Annie"], "广播员": ["播", "c", "Phát thanh viên"], "王一雪": ["雪", "a", "Vương Nhất Tuyết"], "王一飞": ["飞", "b", "Vương Nhất Phi"]},
    audio: [["14-1", "14-2"], ["14-3", "14-4"], ["14-5", "14-6"], ["14-7", "14-8"]],
    images: [
      [['images/l14-t1.jpg', 'Annie mua trà, người bán cân trà và giới thiệu hộp quà']],
      [['images/l14-t2.jpg', 'Chọn giày thể thao trong đợt khuyến mãi ở trung tâm thương mại']],
      [['images/l14-t3.jpg', 'Giới trẻ mở hộp mù trong tiệm nhỏ có máy chơi game cũ']],
      [['images/l14-t4.jpg', 'Cô gái xem kỹ giá và chất liệu áo khoác trước khi mua']]
    ],
    texts: [
      {"kind": "Hội thoại", "ctx": ["周六上午，安妮到茶叶店买茶叶。"], "words": [[1, "茶叶", "cháyè", "n.", "lá trà, chè"], [2, "究竟", "jiūjìng", "adv.", "rốt cuộc"], [3, "分为", "fēnwéi", "v.", "chia thành"], [4, "抱歉", "bàoqiàn", "adj.", "xin lỗi, áy náy"], [5, "暂时", "zànshí", "adj.", "tạm thời"], [6, "满", "mǎn", "v./adj.", "đủ, đạt mức; đầy"], [7, "两", "liǎng", "m.", "lạng (50 gam)"], [8, "超过", "chāoguò", "v.", "vượt quá"], [9, "盒子", "hézi", "n.", "hộp"], [10, "装", "zhuāng", "v.", "đựng, đóng gói; lắp"]], "lines": [["售货员", "您要什么茶？"], ["安妮", "我先看看。这里茶叶这么多，究竟买哪种好呢？"], ["售货员", "茶叶主要分为红茶、绿茶等，看您喜欢喝哪种。"], ["安妮", "我想买一些自己喝，再买些送人。这种绿茶还有吗？"], ["售货员", "抱歉，暂时没有。如果自己喝，可以买这个绿茶，今天满二两送半两，超过半斤再送小礼物；如果送人，可以买个盒子装进去。"], ["安妮", "嗯。那就先买六两这种绿茶吧，再买一个盒子。请帮我分着装，盒子里装半斤，剩下的用纸包一下就行。"]], "gram": {"no": 1, "zh": "语气副词“究竟”", "vi": "Phó từ ngữ khí “究竟”", "note": "“究竟” dùng trong câu hỏi, biểu thị truy hỏi đến cùng (rốt cuộc).", "f": ["究竟 + câu hỏi (từ nghi vấn / A还是B)"], "mark": "究竟", "ex": [["这里茶叶这么多，究竟买哪种好呢？"], ["我一直没找到他，他究竟去哪里了呢？"], ["究竟是对还是错？我现在也不清楚。"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：这件衣服她究竟____呢？", "B：她说她很喜欢。"], ["A：你____？", "B：我快写完了，请再等两天。"], ["A：____？", "B：我还没决定，我再想想吧。"]]}},
      {"kind": "Hội thoại", "ctx": ["周日下午，王一雪想买运动鞋，王一飞陪她去商场。"], "words": [[11, "各位", "gèwèi", "pron.", "các vị, mọi người"], [12, "顾客", "gùkè", "n.", "khách hàng"], [13, "本", "běn", "pron.", "(của) mình, này"], [14, "假日", "jiàrì", "n.", "ngày nghỉ"], [15, "低价", "dījià", "n.", "giá thấp"], [16, "促销", "cùxiāo", "v.", "khuyến mãi"], [17, "广播", "guǎngbō", "n./v.", "loa phát thanh; phát thanh"], [18, "减", "jiǎn", "v.", "giảm, trừ"], [19, "广告", "guǎnggào", "n.", "quảng cáo"], [20, "首先", "shǒuxiān", "adv.", "trước hết"], [21, "牌子", "páizi", "n.", "nhãn hiệu"], [22, "降价", "jiàngjià", "v.", "giảm giá"], [23, "样式", "yàngshì", "n.", "kiểu dáng"], [24, "价钱", "jiàqián", "n.", "giá tiền"]], "lines": [["广播员", "各位顾客，本商场正在举办运动鞋假日低价促销活动，全场五折。"], ["王一雪", "一飞，广播里说价格减了一半呢，咱们过去看看？"], ["王一飞", "好的。不过咱们也不能只听广告说什么，还得看质量。"], ["王一雪", "对，首先看样子喜不喜欢，然后再看质量怎么样、价格合适不合适。"], ["售货员", "二位看看喜欢哪双？这个牌子质量很好，今天又降价，一双减300块。"], ["王一雪", "嗯，我知道这个牌子。一飞，你喜欢吗？你看，这个鞋的样式很新，价钱也不高。"], ["王一飞", "你喜欢就买吧。我再看看别的。"], ["王一雪", "好的。请给我拿一双37号的吧。"]], "gram": {"no": 2, "zh": "承接复句“首先……，然后/其次……”", "vi": "Câu phức nối tiếp “首先……，然后/其次……”", "note": "Biểu thị trình tự trước sau, hoặc phân biệt cái chính và cái phụ. 其次 (qícì): tiếp theo, thứ hai.", "f": ["首先 + việc 1，然后 / 其次 + việc 2"], "mark": "首先|然后|其次", "ex": [["首先看样子喜不喜欢，然后再看质量怎么样、价格合适不合适。"], ["遇到问题，首先想想问题为什么出现，然后再积极想办法解决。"], ["请大家首先读一遍课文，然后根据课文完成课后练习。"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：请说说你们的计划。", "B：我们的计划是，首先去做市场调查，____。"], ["A：你们寒假是怎么安排的？", "B：____；其次，____。"], ["A：能谈谈你为什么觉得自己适合这份工作吗？", "B：好的。首先我的专业是儿童教育，____。"]]}},
      {"kind": "Đoạn văn", "title": ["适合，就受欢迎"], "words": [[25, "商业", "shāngyè", "n.", "thương mại"], [26, "商品", "shāngpǐn", "n.", "hàng hóa"], [27, "种类", "zhǒnglèi", "n.", "chủng loại"], [28, "盲盒", "mánghé", "n.", "hộp mù (túi mù)"], [29, "缺", "quē", "v.", "thiếu"], [30, "许多", "xǔduō", "num.", "nhiều"], [31, "表示", "biǎoshì", "v.", "bày tỏ, cho biết"], [32, "加上", "jiāshàng", "conj.", "thêm vào đó, cộng thêm"], [33, "态度", "tàidu", "n.", "thái độ"], [34, "友好", "yǒuhǎo", "adj.", "thân thiện"], [35, "使得", "shǐde", "v.", "khiến cho"]], "paras": [[["李文的朋友徐前在商业区开了家小店，专门卖年轻人喜欢的东西。他的店里商品种类不少，既有几十年前的老游戏机，也有最近流行的盲盒等等，很吸引年轻人。"]], [["徐前说，自己就是年轻人，知道年轻人喜欢什么。他也常和来店里的年轻顾客聊天儿，了解他们的兴趣爱好。前段时间刚进的盲盒很快就卖到了缺货。许多年轻人表示，在徐前的店里能感受到快乐。小店虽然小，但东西适合年轻人，加上店员态度友好，使得小店的生意越来越好。李文觉得自己的朋友真会做生意。"]]], "gram": {"no": 3, "zh": "连词“加上”", "vi": "Liên từ “加上”", "note": "“加上” nối tiếp câu trước, biểu thị thêm một bước (thêm vào đó, cộng thêm); câu sau thường nêu kết quả.", "f": ["Lý do 1，加上 + lý do 2，(所以 / 使得) + kết quả"], "mark": "加上", "hints": ["促销", "超过", "态度"], "ex": [["小店虽然小，但东西适合年轻人，加上店员态度友好，使得小店的生意越来越好。"], ["虽然这里是郊区，但周围交通很方便，加上房租便宜，所以很多年轻人都在这里租房子。"], ["他很聪明，加上一直非常努力，所以最后考上了理想的大学。"]], "task": "完成句子 · Hoàn thành câu", "drill": [["这些茶叶闻着很香，____，我一下就买了两斤。"], ["这个话剧（huàjù, kịch nói）很有名，____，来剧院看演出的观众____。"], ["这位售货员很专业，____，很快就卖出去了好几个手机。"]]}},
      {"kind": "Đoạn văn", "title": ["合适的才是最好的"], "words": [[36, "者", "zhě", "part.", "người (làm việc gì), -giả"], [37, "仔细", "zǐxì", "adj.", "tỉ mỉ, cẩn thận"], [38, "对于", "duìyú", "prep.", "đối với"], [39, "不光", "bùguāng", "conj./adv.", "không chỉ"], [40, "外套", "wàitào", "n.", "áo khoác"], [41, "袜子", "wàzi", "n.", "tất, vớ"]], "paras": [[["关于购物，你是一位冷静购物者，还是不冷静购物者？一般来说，冷静购物者往往是真正需要一件东西时才买。购买时，还会从质量、价格等各方面仔细比较。不冷静购物者看见一个东西时，只要感觉喜欢就买，不管需要不需要，结果常常买完就后悔，买的东西也成了“垃圾”，还不环保。王一飞说，她从来不随便买东西。对于想买的东西，她不光看质量，还看价格。无论是一件外套，还是一条裤子，甚至一双袜子，都是仔细比较后才决定买不买。"]], [["其实，不仅是买东西，人生的很多事情都一样，选择合适的才是最好的。"]]], "gram": {"no": 4, "zh": "介词“对于”", "vi": "Giới từ “对于”", "note": "“对于” dẫn ra đối tượng cụ thể (người, việc, vật) mà hành động liên quan đến.", "f": ["对于 + đối tượng，chủ ngữ + V…"], "mark": "对于", "ex": [["对于想买的东西，她不光看质量，还看价格。"], ["对于他的做法，大家都很支持。"], ["对于你们提的这个建议，我们一定好好研究。"]], "task": "完成句子 · Hoàn thành câu", "drill": [["对于这份工作，____？"], ["____，你们觉得怎么样？"], ["____购物，你是想____，还是____？"]]}}
    ]
  },
  "15": {
    speakers: {"陈天中": ["中", "a", "Trần Thiên Trung"], "李文": ["文", "b", "Lý Văn"]},
    audio: [["15-1", "15-2"], ["15-3", "15-4"], ["15-5", "15-6"], ["15-7", "15-8"]],
    images: [
      [['images/l15-t1.jpg', 'Lý Văn và Trần Thiên Trung vừa đi vừa nói chuyện trong trường']],
      [['images/l15-t2.jpg', 'Lý Văn phỏng vấn xin việc trong phòng họp công ty']],
      [['images/l15-t3.jpg', 'Lý Văn vui mừng khi nhận tin nhắn đỗ phỏng vấn']],
      [['images/l15-t4.jpg', 'Sinh viên thực tập cùng người hướng dẫn thảo luận công việc']]
    ],
    texts: [
      {"kind": "Hội thoại", "ctx": ["李文来到陈天中的学校，跟他边走边聊。"], "words": [[1, "期中", "qīzhōng", "n.", "giữa kỳ"], [2, "医药", "yīyào", "n.", "y dược"], [3, "应聘", "yìngpìn", "v.", "ứng tuyển"], [4, "招聘", "zhāopìn", "v.", "tuyển dụng"], [5, "实习", "shíxí", "v.", "thực tập"], [6, "考虑", "kǎolǜ", "v.", "cân nhắc, suy nghĩ"], [7, "单位", "dānwèi", "n.", "đơn vị, cơ quan"], [8, "毕业生", "bìyèshēng", "n.", "sinh viên tốt nghiệp"], [9, "经历", "jīnglì", "n./v.", "trải nghiệm; trải qua"], [10, "消息", "xiāoxi", "n.", "tin tức"]], "lines": [["陈天中", "李文，期中考试后就再也没见过你了，你这段时间在忙什么呢？"], ["李文", "我最近去一家医药公司应聘了，他们正在招聘实习生。"], ["陈天中", "你这么早就考虑实习了？"], ["李文", "现在很多单位在招聘毕业生时，都很重视有没有实习经历，所以我想提前去锻炼一下，积累一些经验。"], ["陈天中", "那现在有结果了吗？"], ["李文", "我还在等消息，希望能有好结果。"]], "gram": {"no": 1, "zh": "固定格式“再也不/没……”", "vi": "Cấu trúc cố định “再也不/没……”", "note": "“再也不” biểu thị việc gì đó sẽ không bao giờ xảy ra nữa trong tương lai; “再也没” biểu thị từ quá khứ đến nay việc đó không xảy ra lại nữa.", "f": ["再也不 + V (tương lai)", "再也没(有) + V (+过) (quá khứ đến nay)"], "mark": "再也(?:不|没)", "ex": [["期中考试后就再也没见过你了。"], ["对不起，我以后再也不迟到了。"], ["我出国以后就再也没给他打过电话。"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：你和小王还有联系吗？", "B：毕业以后，____。"], ["A：你以后千万要注意保护好眼睛。", "B：知道了，我以后____。"], ["A：你还常去太阳公园散步吗？", "B：搬家以后离公园太远了，____。"]]}},
      {"kind": "Hội thoại", "ctx": ["在校园，陈天中和李文边走边聊。"], "words": [[11, "报名", "bàomíng", "v.", "đăng ký"], [12, "填写", "tiánxiě", "v.", "điền (thông tin)"], [13, "笔试", "bǐshì", "v.", "thi viết"], [14, "面试", "miànshì", "v.", "phỏng vấn"], [15, "答", "dá", "v.", "trả lời, làm (bài)"], [16, "由", "yóu", "prep.", "do, bởi"], [17, "部门", "bùmén", "n.", "bộ phận, phòng ban"], [18, "负责人", "fùzérén", "n.", "người phụ trách"], [19, "不论", "búlùn", "conj.", "bất kể"], [20, "肯定", "kěndìng", "adv./adj.", "chắc chắn; khẳng định"]], "lines": [["陈天中", "李文，你是怎么应聘的？"], ["李文", "我先在网上报名，填写个人信息，然后等公司通知我去参加笔试。"], ["陈天中", "笔试都考些什么？"], ["李文", "主要是一些专业知识。考完没多久，他们就让我去面试了。"], ["陈天中", "看来你笔试答得不错，那你面试得怎么样？"], ["李文", "那天是由部门负责人来面试的，我有点儿紧张。他让我介绍了自己的学习经历、兴趣爱好和对工作的想法。"], ["陈天中", "听起来挺正式的。"], ["李文", "是啊，我觉得这次经历很有用。不论结果怎么样，对我以后找工作肯定有帮助。"]], "gram": {"no": 2, "zh": "介词“由”", "vi": "Giới từ “由”", "note": "Trong bài này, giới từ “由” dùng để dẫn ra người thực hiện hành động (do, bởi ai).", "f": ["(是) 由 + người thực hiện + (来) + V (+ 的)"], "mark": "由", "ex": [["那天是由部门负责人来面试的，我有点儿紧张。"], ["这个问题究竟由谁来负责解决？"], ["这次活动是由他们公司来安排的。"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：这个工作是谁完成的？", "B：____。"], ["A：这些节目是谁准备的？", "B：____。"], ["A：这期交流活动是谁举办的？", "B：____。"]]}},
      {"kind": "Đoạn văn", "ctx": ["在家里，李文收到了公司发来的短信。"], "words": [[21, "短信", "duǎnxìn", "n.", "tin nhắn"], [22, "激动", "jīdòng", "adj./v.", "xúc động, phấn khích"], [23, "扔", "rēng", "v.", "ném, vứt"], [24, "理发", "lǐfà", "v.", "cắt tóc"], [25, "镜子", "jìngzi", "n.", "gương"], [26, "自我", "zìwǒ", "pron.", "bản thân, tự mình"], [27, "能够", "nénggòu", "v.", "có thể"], [28, "运用", "yùnyòng", "v.", "vận dụng"]], "paras": [[["一天下午，李文突然收到一条短信，说他通过了面试，让他下周一到公司实习。李文看到信息后，激动得把手机扔到床上，在屋子里跳了起来。之后的几天，李文忙着做各种准备。为了给大家留个好印象，他去理发店把头发理了理，又去商店买了一身正式的衣服，还打算在镜子前把自我介绍练一练。"]], [["在他看来，这次实习是一个新的开始。他希望不仅能够运用专业知识完成任务，还能够积累更多经验，为将来找工作打下基础。"]]], "gram": {"no": 3, "zh": "“把”字句“主语+把+宾语+动词（+一/了）+动词”", "vi": "Câu chữ “把”: Chủ ngữ + 把 + tân ngữ + động từ (+一/了) + động từ", "note": "Trong câu chữ “把” này, động từ có thể lặp lại theo dạng “VV”, “V一V” hoặc “V了V”, biểu thị hành động diễn ra trong thời gian ngắn, mức độ nhẹ.", "f": ["Chủ ngữ + 把 + tân ngữ + VV / V一V / V了V"], "mark": "把|([\\u4e00-\\u9fff]{1,2})(?:一|了)?\\1", "hints": ["想", "扫", "复习"], "ex": [["他去理发店把头发理了理。"], ["你先把作业检查检查，然后再交给老师。"], ["上课前，我把今天要学习的内容看了看。"]], "task": "完成句子 · Hoàn thành câu", "drill": [["我____，也说出了自己的看法。"], ["看到办公室有点儿脏，他打算____。"], ["我建议你每次先____，然后再开始写作业。"]]}},
      {"kind": "Đoạn văn", "title": ["实习的收获"], "words": [[29, "工厂", "gōngchǎng", "n.", "nhà máy"], [30, "规定", "guīdìng", "n./v.", "quy định"], [31, "课堂", "kètáng", "n.", "lớp học, giờ học"], [32, "完全", "wánquán", "adv./adj.", "hoàn toàn; đầy đủ"], [33, "例如", "lìrú", "v.", "ví dụ như"], [34, "不如", "bùrú", "v.", "không bằng; chi bằng"], [35, "细节", "xìjié", "n.", "chi tiết"], [36, "答案", "dá'àn", "n.", "đáp án"], [37, "职业", "zhíyè", "n.", "nghề nghiệp"]], "paras": [[["在中国，很多大学生在毕业前都会去实习。实习的地方有公司、工厂，也有学校和医院。学生们通过实习，可以积累工作经验，熟悉工作内容和单位的管理规定，提前了解并适应社会。"]], [["在实习中，学生常常会发现，课堂上学到的知识和实际工作并不完全一样。例如：有些事情，在课本上学不如自己做一遍，因为只有在做的时候，才会发现有很多细节需要注意；还有一些问题，在书上找不到答案，只能通过日常工作慢慢理解。在这样的过程中，学生能够对学到的知识有更好的认识，也更清楚自己的职业发展方向。"]]], "gram": {"no": 4, "zh": "比较句“A不如B（+形容词）”", "vi": "Câu so sánh “A不如B（+tính từ）”", "note": "Biểu thị A không bằng B. Nếu trong câu có tính từ thì biểu thị A kém B về mặt đó.", "f": ["A + 不如 + B", "A + 不如 + B + Tính từ"], "mark": "不如", "ex": [["有些事情，在课本上学不如自己做一遍。"], ["这家店不如那家店环境好。"], ["我觉得坐公交不如坐地铁方便。"]], "task": "完成句子 · Hoàn thành câu", "drill": [["你多走走吧，坐车____。"], ["不知道怎么解决问题时，自己想____。"], ["我更愿意在家做饭，因为在外面吃饭____。"]]}}
    ]
  },
  "16": {
    speakers: {"王一雪": ["雪", "a", "Vương Nhất Tuyết"], "白家月": ["月", "c", "Bạch Gia Nguyệt"], "杨同乐": ["乐", "b", "Dương Đồng Lạc"]},
    audio: [["16-1", "16-2"], ["16-3", "16-4"], ["16-5", "16-6"], ["16-7", "16-8"]],
    images: [],
    texts: [
      {"kind": "Hội thoại", "ctx": ["在王一雪家，王一雪和白家月在聊天儿。"], "words": [[1, "本来", "běnlái", "adv./adj.", "vốn dĩ, ban đầu"], [2, "只好", "zhǐhǎo", "adv.", "đành phải"], [3, "赶上", "gǎnshàng", "v.", "đuổi kịp, theo kịp"], [4, "旅行", "lǚxíng", "v.", "du lịch"], [5, "推迟", "tuīchí", "v.", "hoãn lại"], [6, "取消", "qǔxiāo", "v.", "hủy bỏ"], [7, "可惜", "kěxī", "adj.", "đáng tiếc"], [8, "确实", "quèshí", "adv.", "quả thật"], [9, "等到", "děngdào", "prep.", "đợi đến khi"]], "lines": [["王一雪", "家月，周末你还打算去南京旅游吗？我去年去过那里，可以给你介绍一下。"], ["白家月", "本来都计划好了，可是昨天突然接到通知，下周学校要安排一次考试，所以周末只好在家复习了。"], ["王一雪", "真是计划赶不上变化啊！看来你的旅行计划只能推迟了。"], ["白家月", "是的，我已经把机票和酒店取消了。虽然有点儿可惜，但学习更重要。"], ["王一雪", "学习确实要放在第一位。等到考试结束后，你再找个时间去。"], ["白家月", "我也是这么想的，以后肯定还有很多机会。"]], "gram": {"no": 1, "zh": "“把”字句“主语+把+宾语+动词+了”", "vi": "Câu chữ “把”: Chủ ngữ + 把 + tân ngữ + động từ + 了", "note": "Biểu thị xử lý một người hoặc sự vật xác định và tạo ra một kết quả nào đó.", "f": ["Chủ ngữ + 把 + tân ngữ (xác định) + Động từ + 了"], "mark": "把", "ex": [["我已经把机票和酒店取消了。"], ["你把灯关了吧，我想睡觉了。"], ["你别忘了把衣服洗了，明天还得穿呢。"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：____。", "B：好，我也觉得房间里挺热的。"], ["A：____。", "B：放心吧，我一会儿就去图书馆。"], ["A：快____，这样你才能快点儿好。", "B：好的，吃完药我再睡一觉。"]]}},
      {"kind": "Hội thoại", "ctx": ["在公司，王一雪和杨同乐在谈论工作。"], "words": [[10, "早晨", "zǎochen", "n.", "buổi sáng sớm"], [11, "忽然", "hūrán", "adv.", "bỗng nhiên"], [12, "增加", "zēngjiā", "v.", "tăng thêm"], [13, "调整", "tiáozhěng", "v.", "điều chỉnh"], [14, "错误", "cuòwù", "n./adj.", "lỗi sai; sai"], [15, "并且", "bìngqiě", "conj.", "và, hơn nữa"], [16, "例子", "lìzi", "n.", "ví dụ"], [17, "关键", "guānjiàn", "n./adj.", "mấu chốt; then chốt"]], "lines": [["杨同乐", "刚接到通知，明天早晨的会议，时间改到下周了。"], ["王一雪", "啊？时间都安排好了，怎么说变就变了？"], ["杨同乐", "是啊，没想到忽然要改时间。"], ["王一雪", "好吧，那再看看有没有新的安排，或者增加的会议内容。"], ["杨同乐", "好的。会议材料还需要调整吗？"], ["王一雪", "再检查一下有没有细节上的错误，并且试着增加一些例子，把内容准备得更全一些。"], ["杨同乐", "没问题，这样效果肯定会更好。"], ["王一雪", "看来有时候变化不一定是坏事，关键是我们怎么去适应变化。"]], "gram": {"no": 2, "zh": "递进复句“……，并且……”", "vi": "Câu phức tăng tiến “……，并且……”", "note": "“并且” nối các hành động hoặc tình huống, biểu thị nói thêm một bước (và, hơn nữa).", "f": ["Hành động / tình huống 1，并且 + hành động / tình huống 2"], "mark": "并且", "ex": [["再检查一下有没有细节上的错误，并且试着增加一些例子。"], ["他按时完成了任务，并且做得很好。"], ["人们的生活水平提高了，并且生活方式也发生了很大的变化。"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：你觉得小王这个人怎么样？", "B：____。"], ["A：为什么你建议我看这本书？", "B：____。"], ["A：明天的会议，你做好准备了吗？", "B：____。"]]}},
      {"kind": "Đoạn văn", "ctx": ["在课堂上，白家月表达自己对做计划的看法。"], "words": [[18, "详细", "xiángxì", "adj.", "chi tiết"], [19, "时间表", "shíjiānbiǎo", "n.", "thời gian biểu"], [20, "把握", "bǎwò", "n.", "sự chắc chắn, nắm chắc"], [21, "相反", "xiāngfǎn", "conj./adj.", "ngược lại; trái ngược"], [22, "部分", "bùfen", "n.", "bộ phận, phần"], [23, "轻松", "qīngsōng", "adj.", "thoải mái, nhẹ nhàng"], [24, "标准", "biāozhǔn", "adj./n.", "chuẩn; tiêu chuẩn"], [25, "严格", "yángé", "adj./v.", "nghiêm ngặt; thực hiện nghiêm"], [26, "取得", "qǔdé", "v.", "đạt được"], [27, "说不定", "shuōbudìng", "adv.", "không chừng, biết đâu"], [28, "灵活", "línghuó", "adj.", "linh hoạt"]], "paras": [[["在生活和工作中，有的人喜欢做计划，他们会提前安排好每天要做的事情，然后按照详细的时间表去完成任务，觉得这样做更有把握。相反，也有一部分人不爱做计划，他们认为随意一些也很好，想到什么就去做什么，感觉这样比较轻松。"]], [["其实，事前做计划是好是坏没有标准答案。严格按照计划做事，常常能取得不错的效果；而不做计划，说不定也会带来新的发现。无论做不做计划，只要既能按时完成任务，又能根据情况灵活调整，就是适合自己的方式。"]]], "gram": {"no": 3, "zh": "固定短语“说不定”", "vi": "Cụm cố định “说不定”", "note": "Biểu thị sự suy đoán, ước đoán về tình huống hoặc kết quả có thể xảy ra (không chừng, biết đâu).", "f": ["说不定 + khả năng có thể xảy ra"], "mark": "说不定", "hints": ["有事", "路上", "同意"], "ex": [["不做计划，说不定也会带来新的发现。"], ["今天这么阴，说不定会下雨。"], ["你再试一次，说不定就成功了。"]], "task": "完成句子 · Hoàn thành câu", "drill": [["他今天没来，____。"], ["____，再等一会儿吧。"], ["这件事你找经理说吧，____。"]]}},
      {"kind": "Đoạn văn", "title": ["计划与变化"], "words": [[29, "一切", "yíqiè", "pron.", "tất cả"], [30, "却", "què", "adv.", "nhưng lại"], [31, "不得不", "bùdébù", "adv.", "buộc phải, đành phải"], [32, "约", "yuē", "v./adv.", "hẹn; khoảng"], [33, "不便", "búbiàn", "adj./v.", "bất tiện; không tiện"], [34, "失望", "shīwàng", "adj./v.", "thất vọng"], [35, "也许", "yěxǔ", "adv.", "có lẽ"], [36, "逛", "guàng", "v.", "dạo, đi dạo"], [37, "有趣", "yǒuqù", "adj.", "thú vị"], [38, "观看", "guānkàn", "v.", "xem"], [39, "部", "bù", "m.", "bộ (phim, sách)"], [40, "无法", "wúfǎ", "v.", "không có cách nào"], [41, "接受", "jiēshòu", "v.", "chấp nhận, tiếp nhận"]], "paras": [[["人们常说“计划赶不上变化”。有时候，你准备好了一切，却突然出现了新情况，让你不得不改变计划。比如准备出去旅行，可能因为有事而取消；约好见朋友，可能因为天气不好而推迟。"]], [["虽然变化经常打乱计划，给我们带来不便，甚至让人感到失望，但这些变化也许会给生活带来新的可能。比如没去成旅行，于是在家门口的小公园逛了逛，发现那里也很有趣；没见到朋友，于是在家观看了一部电影，心情也变得很愉快。"]], [["生活中很多变化是无法提前知道的，我们要做的就是学会接受变化、适应变化，在变化中找到新的解决办法。这样不仅能锻炼自己在面对不同情况时解决问题的能力，也能让我们的生活更轻松。"]]], "gram": {"no": 4, "zh": "关联副词“却”", "vi": "Phó từ quan hệ “却”", "note": "“却” biểu thị chuyển ý (nhưng lại, thế mà lại). 却 là phó từ, đứng sau chủ ngữ, trước động từ.", "f": ["A，(chủ ngữ) + 却 + V / Adj (trái với A)"], "mark": "却", "ex": [["你准备好了一切，却突然出现了新情况，让你不得不改变计划。"], ["他通过了面试，却一点儿也不激动。"], ["她长得很像她姐姐，性格却完全不同。"]], "task": "完成句子 · Hoàn thành câu", "drill": [["他没有做太多准备，____。"], ["我觉得这个电影很有趣，____。"], ["这些打折的商品虽然便宜，____。"]]}}
    ]
  },
  "17": {
    speakers: {"王一雪": ["雪", "a", "Vương Nhất Tuyết"], "杨同乐": ["乐", "b", "Dương Đồng Lạc"]},
    audio: [["17-1", "17-2"], ["17-3", "17-4"], ["17-5", "17-6"], ["17-7", "17-8"]],
    images: [],
    texts: [
      {"kind": "Hội thoại", "ctx": ["在公司，王一雪准备下班，跟杨同乐打了个招呼。"], "words": [[1, "路过", "lùguò", "v.", "đi ngang qua"], [2, "趟", "tàng", "m.", "chuyến, lượt"], [3, "健身房", "jiànshēnfáng", "n.", "phòng tập gym"], [4, "健身", "jiànshēn", "v.", "tập thể hình, rèn luyện"], [5, "体重", "tǐzhòng", "n.", "cân nặng"], [6, "会员", "huìyuán", "n.", "hội viên"]], "lines": [["王一雪", "下班了！同乐，我今天正好要路过你们家那边，用不用我开车送你？"], ["杨同乐", "谢谢一雪姐，不过您走您的吧，我一会儿还要去一趟健身房。"], ["王一雪", "去健身房？你什么时候开始健身的？"], ["杨同乐", "我上个星期发现单位旁边新开了一家健身房。我最近体重增加了不少，正好想运动一下，就进去看了看。"], ["王一雪", "感觉怎么样？"], ["杨同乐", "挺不错的。当时正好有打折活动，我就办了一张会员卡。"]], "gram": {"no": 1, "zh": "固定格式“你×你的吧”", "vi": "Cấu trúc cố định “你×你的吧”", "note": "Biểu thị ai làm việc nấy, không cần cùng làm; thường dùng để từ chối một cách lịch sự.", "f": ["你 / 您 / 你们 + V + 你 / 您 / 你们 + 的吧"], "mark": "(?:你们|你|您)[\\u4e00-\\u9fff](?:你们|你|您)的吧", "ex": [["您走您的吧，我一会儿还要去一趟健身房。"], ["你忙你的吧，我自己就能完成。"], ["你们玩你们的吧，我今天想在家休息。"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：你几点回来？我等你一起吃饭吧。", "B：____。"], ["A：我有点儿累了，不想继续看这个电影了。", "B：好，____。"], ["A：你____，我去接个电话。", "B：好，我写完告诉你。"]]}},
      {"kind": "Hội thoại", "ctx": ["在公司，王一雪和杨同乐下班后在聊天儿。"], "words": [[7, "饼干", "bǐnggān", "n.", "bánh quy"], [8, "酸奶", "suānnǎi", "n.", "sữa chua"], [9, "果汁", "guǒzhī", "n.", "nước ép trái cây"], [10, "教练", "jiàoliàn", "n.", "huấn luyện viên"], [11, "动作", "dòngzuò", "n.", "động tác"], [12, "科学", "kēxué", "adj./n.", "khoa học"], [13, "受伤", "shòushāng", "v.", "bị thương"]], "lines": [["王一雪", "同乐，你晚上不吃饭就去健身，不会饿吗？"], ["杨同乐", "我带了饼干、酸奶和果汁，一会儿吃完了再去。"], ["王一雪", "那你为什么不在家附近找健身房？吃完晚饭，休息一下再去，不是更好吗？"], ["杨同乐", "离我家最近的健身房也要坐两站公交车，一来一回得半个小时，太浪费时间了。"], ["王一雪", "确实。那这家健身房的教练怎么样？"], ["杨同乐", "教练很热情，也非常专业，动作讲得很清楚。"], ["王一雪", "听你这么一说，我也想试试了。我现在都是在家看着视频练，动作不一定标准。"], ["杨同乐", "好啊，那您也来吧。锻炼要科学，否则容易受伤。"]], "gram": {"no": 2, "zh": "固定短语“一A一B”", "vi": "Cụm cố định “一A一B”", "note": "Biểu thị tình huống đối xứng hoặc hai phương diện; A và B là từ đơn âm tiết.", "f": ["一 + A + 一 + B (A, B là từ một chữ)"], "mark": "一[\\u4e00-\\u9fff]一[\\u4e00-\\u9fff]", "ex": [["一来一回得半个小时，太浪费时间了。"], ["她说话的声音不大，但是一字一句说得很清楚。"], ["记者（jìzhě, phóng viên）和运动员一问一答，谈到了很多比赛中的事情。"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：你怎么没去医院看病？", "B：只是点儿小问题，而且____，所以就没去。"], ["A：这两个房间怎么安排？", "B：____，你们两个人住大的，我自己住小的。"], ["A：您看这条裤子，怎么左腿和右腿____？", "B：实在抱歉，我现在就给您换一条。"]]}},
      {"kind": "Đoạn văn", "title": ["杨同乐的健身情况"], "words": [[14, "操场", "cāochǎng", "n.", "sân vận động (trường)"], [15, "其中", "qízhōng", "n.", "trong đó"], [16, "之", "zhī", "part.", "của (văn viết)"], [17, "火", "huǒ", "adj./n.", "thịnh hành, hot; lửa"], [18, "好处", "hǎochù", "n.", "lợi ích"], [19, "设备", "shèbèi", "n.", "thiết bị"], [20, "全身", "quánshēn", "n.", "toàn thân"], [21, "准确", "zhǔnquè", "adj.", "chính xác"], [22, "仅仅", "jǐnjǐn", "adv.", "chỉ, vẻn vẹn"], [23, "表扬", "biǎoyáng", "v.", "khen ngợi"], [24, "进步", "jìnbù", "v./adj.", "tiến bộ"], [25, "鼓励", "gǔlì", "v.", "khích lệ"], [26, "帅", "shuài", "adj.", "đẹp trai"]], "paras": [[["有人爱在操场跑步，有人喜欢通过打球锻炼身体，还有一部分人愿意去健身房健身，杨同乐就是其中之一。"]], [["杨同乐认为健身房火起来是因为它有很多好处——环境好、设备全，可以锻炼全身。另外，健身房里一般还有专业教练，能帮助大家把动作做准确，练习的效果也更好。"]], [["仅仅经过一个月左右的锻炼，杨同乐就感觉自己的身体比以前更健康了。教练也表扬他取得了很大的进步，并鼓励他坚持下去，还说随着身体越来越好，人看起来也会更帅。"]]], "gram": {"no": 3, "zh": "兼语句“主语+表扬/批评+宾语1+动词+宾语2”", "vi": "Câu kiêm ngữ “Chủ ngữ + 表扬/批评 + tân ngữ 1 + động từ + tân ngữ 2”", "note": "Dùng để đánh giá (khen hoặc phê bình) việc mà ai đó đã làm. Tân ngữ 1 đồng thời là chủ thể của hành động phía sau.", "f": ["Chủ ngữ + 表扬 / 批评 + người + V + tân ngữ"], "mark": "表扬|批评", "hints": ["细心", "成绩", "房间"], "ex": [["教练也表扬他取得了很大的进步。"], ["老师表扬白家月坚持每天学习中文。"], ["经理批评他没有按时完成工作。"]], "task": "完成句子 · Hoàn thành câu", "drill": [["经理表扬他____。"], ["今天老师表扬我____。"], ["妈妈总是批评我____。"]]}},
      {"kind": "Đoạn văn", "title": ["中国的“国球”"], "words": [[27, "乒乓球", "pīngpāngqiú", "n.", "bóng bàn"], [28, "队", "duì", "n.", "đội"], [29, "项", "xiàng", "m.", "hạng mục, môn"], [30, "赢得", "yíngdé", "v.", "giành được"], [31, "叫作", "jiàozuò", "v.", "được gọi là"], [32, "梦", "mèng", "n./v.", "giấc mơ; mơ"], [33, "不断", "búduàn", "adv./v.", "không ngừng"], [34, "队员", "duìyuán", "n.", "đội viên"], [35, "训练", "xùnliàn", "v.", "huấn luyện, tập luyện"], [36, "球队", "qiúduì", "n.", "đội bóng"], [37, "球迷", "qiúmí", "n.", "người hâm mộ (bóng)"], [38, "梦想", "mèngxiǎng", "n./v.", "ước mơ; mơ ước"], [39, "大赛", "dàsài", "n.", "giải đấu lớn"], [40, "赢", "yíng", "v.", "thắng"], [41, "连", "lián", "prep.", "ngay cả"]], "paras": [[["中国乒乓球队非常有名，常在各项比赛中赢得第一名，被叫作“梦之队”。为了不断提高自己的水平，队员们每天都要进行严格的训练。正因为这样，球队才能在比赛中取得更好的成绩，获得更多球迷的喜爱。许多年轻的乒乓球运动员都有一个梦想，那就是进入国家队，参加世界大赛，为球队赢下比赛。"]], [["在中国，除了专业运动员，喜欢打乒乓球的普通人也特别多。连一些年龄比较大的老人都坚持打球，年轻人更是把它作为一种日常锻炼的方式。可以说，乒乓球是中国人生活中最常见的运动之一。"]]], "gram": {"no": 4, "zh": "递进复句“连……也/都……，……更……”", "vi": "Câu phức tăng tiến “连……也/都……，……更……”", "note": "Nhấn mạnh một ví dụ cực đoan (ngay cả… cũng…) để làm rõ một tình huống, vế sau dùng 更 để tiến thêm một bước.", "f": ["连 + ví dụ cực đoan + 也 / 都 + V，… + 更 + …"], "mark": "连|更", "ex": [["连一些年龄比较大的老人都坚持打球，年轻人更是把它作为一种日常锻炼的方式。"], ["我有时候连老师说的话也听不懂，听广播就更难了。"], ["今天早上他连脸都没来得及洗，更没有时间准备早饭了。"]], "task": "完成句子 · Hoàn thành câu", "drill": [["受伤以后，他连走路都困难，____。"], ["他连这么难的事情都能解决，____。"], ["他____，硕士研究生课程就更难了。"]]}}
    ]
  },
  "18": {
    speakers: {"白家月": ["月", "c", "Bạch Gia Nguyệt"], "安妮": ["妮", "a", "Annie"], "陈天中": ["中", "b", "Trần Thiên Trung"]},
    audio: [["18-1", "18-2"], ["18-3", "18-4"], ["18-5", "18-6"], ["18-7", "18-8"]],
    images: [],
    texts: [
      {"kind": "Hội thoại", "ctx": ["周末下午，安妮骑共享单车到白家月、陈天中所在的学校，三人在学校咖啡馆聊天儿。"], "words": [[1, "猜", "cāi", "v.", "đoán"], [2, "共享单车", "gòngxiǎng dānchē", "", "xe đạp công cộng"], [3, "出口", "chūkǒu", "n.", "lối ra"], [4, "推", "tuī", "v.", "đẩy"], [5, "对", "duì", "v.", "nhắm vào, hướng vào"], [6, "二维码", "èrwéimǎ", "n.", "mã QR"], [7, "注册", "zhùcè", "v.", "đăng ký"], [8, "费用", "fèiyong", "n.", "chi phí"], [9, "说明", "shuōmíng", "n./v.", "hướng dẫn; giải thích"], [10, "办事", "bànshì", "v.", "làm việc, lo việc"]], "lines": [["白家月", "安妮，我们在这儿呢。"], ["安妮", "天中、家月，你们猜我是怎么过来的？"], ["白家月", "坐公交车吗？"], ["安妮", "我先坐的公交车，然后骑共享单车，快到那边那个出口时又推了一小段。"], ["白家月", "我看很多人都骑共享单车，我还没骑过呢。"], ["陈天中", "我骑过，很方便的。第一次骑的时候，你打开微信，对着共享单车上的二维码扫一下，在App上完成注册就可以了，怎么使用、费用标准什么的App上都有说明。"], ["白家月", "好啊！哪天我出去办事时也试试。"]], "gram": {"no": 1, "zh": "“数词+形容词+量词”结构", "vi": "Cấu trúc “số từ + tính từ + lượng từ”", "note": "Mang ngữ khí phóng đại, chủ quan nhấn mạnh lượng lớn hay nhỏ. Số từ thường là “一”, tính từ thường là từ đơn âm như “大、小”, lượng từ thường là danh lượng từ tạm thời. Hay dùng trong khẩu ngữ.", "f": ["一 + 大 / 小 + lượng từ (+ danh từ)"], "mark": "一(?:大|小)[\\u4e00-\\u9fff]", "ex": [["快到那边那个出口时又推了一小段。"], ["今天早上我没吃饭就去上班了，中午饿极了，吃了一大碗面条儿。"], ["我今天又收到了妈妈寄来的快递，打开一看，除了衣服外，里边还有一大包巧克力。"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：这____，够热闹的。", "B：今天是我生日，请朋友们来家里一起聚聚，热闹热闹。"], ["A：最近天气有些热，我天天喝绿茶。", "B：我也是，昨天又买了____。"], ["A：您太客气了，怎么做了____。", "B：不客气，你们好不容易来一次，我特别开心。"]]}},
      {"kind": "Hội thoại", "ctx": ["安妮和白家月、陈天中在学校咖啡馆继续聊天儿。"], "words": [[11, "差点儿", "chàdiǎnr", "adv.", "suýt nữa"], [12, "拍", "pāi", "v.", "quay, chụp"], [13, "各个", "gègè", "pron./adv.", "mỗi, các; từng cái một"], [14, "小组", "xiǎozǔ", "n.", "nhóm"], [15, "讨论", "tǎolùn", "v.", "thảo luận"], [16, "演", "yǎn", "v.", "đóng (vai), diễn"], [17, "厨师", "chúshī", "n.", "đầu bếp"], [18, "各地", "gèdì", "n.", "các nơi"], [19, "著名", "zhùmíng", "adj.", "nổi tiếng"], [20, "小吃", "xiǎochī", "n.", "món ăn vặt"], [21, "互联网", "hùliánwǎng", "n.", "internet"], [22, "点赞", "diǎnzàn", "v.", "bấm thích (like)"]], "lines": [["安妮", "差点儿忘了，我给你们看个短视频。"], ["白家月", "啊？你们拍的？真不错！"], ["安妮", "对！前段时间老师留了个作业，叫各个小组拍个短视频，介绍中国美食。我们小组讨论后决定，由AI小语演厨师，做出中国各地的著名小吃。拍完后，老师说很不错。"], ["陈天中", "嗯，语言也很幽默！"], ["安妮", "后来这个视频让我同学放到了互联网上，很多人都来点赞。"], ["白家月", "看来大家都喜欢这个视频。"], ["安妮", "后边我们打算拍第二个、第三个，让小语带大家到中国各地走一走、看一看。"], ["陈天中", "这样大家就能通过你们的视频了解中国了，我支持你们！"]], "gram": {"no": 2, "zh": "被动句“主语+让/叫+宾语+动词+其他成分”", "vi": "Câu bị động “Chủ ngữ + 让/叫 + tân ngữ + động từ + thành phần khác”", "note": "Biểu thị bị động. Chủ ngữ là đối tượng chịu tác động; “让” hoặc “叫” dẫn ra người thực hiện. Hay dùng trong khẩu ngữ. Động từ phía sau thường kèm “给”, bổ ngữ hoặc trợ từ động thái.", "f": ["Đối tượng chịu tác động + 让 / 叫 + người thực hiện + V + thành phần khác"], "mark": "让|叫", "ex": [["后来这个视频让我同学放到了互联网上。"], ["门叫小明给关上了。"], ["不好意思，月饼都让我吃了。"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：那双鞋你没买到吗？", "B：对，____买去了。"], ["A：杯子在哪儿呢？", "B：杯子____。"], ["A：你的手机呢？", "B：____。"]]}},
      {"kind": "Đoạn văn", "title": ["科技正在改变我们的生活"], "words": [[23, "AI眼镜", "AI yǎnjìng", "", "kính AI"], [24, "3D打印机", "3D dǎyìnjī", "", "máy in 3D"], [25, "上门", "shàngmén", "v.", "đến tận nhà"], [26, "到底", "dàodǐ", "adv.", "rốt cuộc"], [27, "仅", "jǐn", "adv.", "chỉ"], [28, "多样", "duōyàng", "adj.", "đa dạng"], [29, "推出", "tuīchū", "v.", "tung ra, ra mắt"]], "paras": [[["安妮骑共享单车到了白家月、陈天中的学校，三人从共享单车聊到AI眼镜和3D打印机，从绿色经济聊到上门经济。科技到底对世界产生了怎样的影响？他们都认为，科技确实改变了人们的生活。"]], [["接着，安妮给大家看了她和同学们拍的短视频。安妮说，短视频是用手机拍的，他们装了一些免费的App，仅用几天就拍完了。视频里，小语做的小吃丰富多样，看起来好吃极了。短视频推出后，大家认为非常精彩，白家月和陈天中看后也特别喜欢，并且表示支持他们拍更多的视频。"]]], "gram": {"no": 3, "zh": "语气副词“到底”", "vi": "Phó từ ngữ khí “到底”", "note": "“到底” dùng trong câu hỏi, biểu thị truy hỏi, hỏi sâu (rốt cuộc). Thường dùng trong khẩu ngữ.", "f": ["到底 + câu hỏi (từ nghi vấn / V不V / A还是B)"], "mark": "到底", "hints": ["点赞", "说明", "费用"], "ex": [["科技到底对世界产生了怎样的影响？"], ["你们到底还来不来？"], ["你到底是怎么想的？为什么不同意？"]], "task": "完成句子 · Hoàn thành câu", "drill": [["你们____呢？"], ["这个AI眼镜____？还是请他____。"], ["这次旅行____？咱们还是一起算一下吧。"]]}},
      {"kind": "Đoạn văn", "title": ["当代新经济——上门经济"], "words": [[30, "预约", "yùyuē", "v.", "đặt hẹn, đặt trước"], [31, "取", "qǔ", "v.", "lấy"], [32, "原因", "yuányīn", "n.", "nguyên nhân"], [33, "然而", "rán'ér", "conj.", "tuy nhiên"], [34, "不必", "búbì", "adv.", "không cần"], [35, "亲戚", "qīnqi", "n.", "họ hàng"], [36, "按", "àn", "prep./v.", "theo; ấn"], [37, "提出", "tíchū", "v.", "đưa ra, đề xuất"], [38, "大大", "dàdà", "adv.", "rất nhiều, đáng kể"], [39, "现有", "xiànyǒu", "adj.", "hiện có"]], "paras": [[["随着互联网技术的发展，现在又出现了一种新的服务方式——上门经济，就是预约者通过网上预约，让服务人员在合适的时间到家里或者约好的地点服务，服务内容有上门做饭、照顾小动物、取东西等。赵女士养了一只猫，由于工作等原因，她需要经常出差，然而又很担心猫的安全。有了上门服务后，她觉得方便多了，不必再找亲戚帮忙。每次出差，在网上预约并支付费用后，服务人员就会按她提出的要求上门照顾小猫，大大减轻了她的压力，赵女士也特别满意。"]], [["当然，上门经济也有一些问题，特别是现有服务人员有些还不够专业，需要重新学习，提高服务质量。"]]], "gram": {"no": 4, "zh": "转折复句“……，然而……”", "vi": "Câu phức chuyển ý “……，然而……”", "note": "“然而” đứng đầu phân câu sau, biểu thị chuyển ý. Tình huống sau “然而” tương phản với vế trước hoặc không giống như dự đoán.", "f": ["A，然而 + B (tương phản / trái dự đoán)"], "mark": "然而", "ex": [["由于工作等原因，她需要经常出差，然而又很担心猫的安全。"], ["毕业旅行现在越来越流行，然而由于学生没什么社会和生活经验，可能会遇到各种问题。"], ["春天应该是花开的季节，然而由于前一段时间下大雪，现在花都没开。"]], "task": "完成句子 · Hoàn thành câu", "drill": [["我们计划了一周，____，天却下起了大雨。"], ["他想站起来，____，怎么也站不起来。"], ["他很想出去旅行，____。"]]}}
    ]
  },
  "19": {
    speakers: {"王一雪": ["雪", "a", "Vương Nhất Tuyết"], "刘小雪": ["小", "c", "Lưu Tiểu Tuyết"], "李文": ["文", "b", "Lý Văn"], "安妮": ["妮", "a", "Annie"], "陈天中": ["中", "b", "Trần Thiên Trung"], "白家月": ["月", "c", "Bạch Gia Nguyệt"]},
    audio: [["19-1", "19-2"], ["19-3", "19-4"], ["19-5", "19-6"], ["19-7", "19-8"]],
    images: [],
    texts: [
      {"kind": "Hội thoại", "ctx": ["在家里，王一雪和刘小雪谈小雪学校艺术节节目排练情况。"], "words": [[1, "话剧", "huàjù", "n.", "kịch nói"], [2, "排", "pái", "v.", "tập dượt (biểu diễn)"], [3, "艺术", "yìshù", "n.", "nghệ thuật"], [4, "内心", "nèixīn", "n.", "trong lòng, nội tâm"], [5, "自信", "zìxìn", "adj./n./v.", "tự tin; sự tự tin"], [6, "少年", "shàonián", "n.", "thiếu niên"], [7, "歌手", "gēshǒu", "n.", "ca sĩ"], [8, "歌声", "gēshēng", "n.", "tiếng hát"]], "lines": [["王一雪", "小雪，你们的话剧排好了吗？"], ["刘小雪", "差不多了，妈妈。艺术节周五下午开始，我内心还是有些紧张，有时候不是忘词，就是忘记做动作。"], ["王一雪", "没事，妈妈相信你一定可以。放松些，再自信些！"], ["刘小雪", "好的，我同学演少年歌手，他的歌声美极了。我演他的妈妈，不知道像不像呢。"], ["王一雪", "没问题的，努力做最好的自己就好。演出时，我和你爸都去给你加油。"], ["刘小雪", "好的，谢谢妈妈！"]], "gram": {"no": 1, "zh": "选择复句“不是……，就是……”", "vi": "Câu phức lựa chọn “不是……，就是……”", "note": "Biểu thị quan hệ lựa chọn, nghĩa là một trong hai tình huống (không phải… thì là…).", "f": ["不是 + A，就是 + B"], "mark": "不是|就是", "ex": [["有时候不是忘词，就是忘记做动作。"], ["周末的时候，小文不是在家看书，就是出去看演出。"], ["杨同乐最近很忙，不是去外地出差，就是在公司加班。"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：明天天气看起来不太好啊。", "B：是啊，估计____，就是下雨。"], ["A：听说老张病好了以后，开始天天锻炼身体了。", "B：是的，他____，____。"], ["A：你明天去哪儿？", "B：我明天____，____。"]]}},
      {"kind": "Hội thoại", "ctx": ["周六，李文和白家月、安妮、陈天中视频通话。"], "words": [[9, "度假", "dùjià", "v.", "đi nghỉ"], [10, "演员", "yǎnyuán", "n.", "diễn viên"], [11, "演唱", "yǎnchàng", "v.", "biểu diễn (hát)"], [12, "留下", "liúxià", "v.", "để lại"], [13, "青年", "qīngnián", "n.", "thanh niên"], [14, "观众", "guānzhòng", "n.", "khán giả"], [15, "功课", "gōngkè", "n.", "bài vở; sự chuẩn bị"], [16, "转发", "zhuǎnfā", "v.", "chuyển tiếp, chia sẻ lại"], [17, "入口", "rùkǒu", "n.", "lối vào"], ["专名", "国家大剧院", "Guójiā Dàjùyuàn", "Danh từ riêng", "Nhà hát lớn Quốc gia"], ["专名", "京剧", "Jīngjù", "Danh từ riêng", "Kinh kịch"], ["专名", "梅兰芳", "Méi Lánfāng", "Danh từ riêng", "Mai Lan Phương"]], "lines": [["李文", "下周六晚上，我请大家去国家大剧院看京剧，怎么样？"], ["安妮", "好啊。我小时候在加拿大度假时，在宾馆的电视上看过一次，是梅兰芳等演员演的，演员们都非常棒，他们演唱得好听极了，给我留下的印象特别深。"], ["李文", "梅兰芳先生是中国著名京剧艺术家。咱们要看的这个京剧是青年演员们演的，要去看的观众也特别多。"], ["陈天中", "不知道我们能不能看懂。"], ["白家月", "咱们先做做功课，提前了解下，能懂一点儿是一点儿。"], ["陈天中", "对，我先去网上查资料，查完后也转发给你们。"], ["安妮", "谢谢天中！"], ["李文", "那我就在网上订票了，到时候咱们在大剧院入口见。"]], "gram": {"no": 2, "zh": "固定格式“动词+一×是一×”", "vi": "Cấu trúc cố định “Động từ + 一× 是 一×”", "note": "Nhấn mạnh trong điều kiện nhất định thì cố gắng làm được bao nhiêu hay bấy nhiêu.", "f": ["Động từ + 一 + lượng từ + 是 + 一 + lượng từ"], "mark": "一[\\u4e00-\\u9fff]{1,2}是一[\\u4e00-\\u9fff]{1,2}", "ex": [["咱们先做做功课，提前了解下，能懂一点儿是一点儿。"], ["虽然这本书很厚，但是我还是要看，看一页是一页，最后一定能看完。"], ["你能多吃一点儿是一点儿，这样身体才能好起来。"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：我们____，最后一定都能学会。", "B：是的，现在就开始吧。"], ["A：事情实在太多了，你能做完吗？", "B：慢慢做，____。"], ["A：这么多问题能解决完吗？", "B：____，____。"]]}},
      {"kind": "Đoạn văn", "title": ["精彩的演出"], "words": [[18, "入", "rù", "v.", "vào"], [19, "指", "zhǐ", "v.", "chỉ"], [20, "功夫", "gōngfu", "n.", "công phu, tay nghề"], [21, "获奖", "huòjiǎng", "v.", "đoạt giải"], [22, "奖", "jiǎng", "n.", "giải thưởng"], [23, "期待", "qīdài", "v.", "mong đợi"], [24, "鼓掌", "gǔzhǎng", "v.", "vỗ tay"], [25, "邀请", "yāoqǐng", "v.", "mời"], [26, "庆祝", "qìngzhù", "v.", "chúc mừng"], [27, "点头", "diǎntóu", "v.", "gật đầu"]], "paras": [[["周六晚上，李文等四人来到国家大剧院观看京剧演出。入座后，李文指着节目表说：“这些演员很专业，功夫很深，在京剧比赛中获过很多奖，有的还是国家、国际大奖。我特别期待这场演出。”"]], [["演出开始后，他们看到演员们做的动作很难，但是做得都特别好，观众们不断鼓掌。因为李文他们提前把故事了解了一遍，所以差不多都看懂了。演出结束后，演员们邀请观众和他们一起庆祝演出成功。"]], [["回来的路上，大家特别激动，觉得京剧很有意思，演员演得很精彩。李文点头说：“是啊，以后咱们还来看。”"]]], "gram": {"no": 3, "zh": "“把”字句“主语+把+宾语+动词+动量补语”", "vi": "Câu chữ “把”: Chủ ngữ + 把 + tân ngữ + động từ + bổ ngữ động lượng", "note": "Nhấn mạnh số lần hoặc tần suất hành động tác động lên tân ngữ. Bổ ngữ động lượng là cấu trúc “số từ + động lượng từ” (一遍、几次…) đứng sau động từ.", "f": ["Chủ ngữ + 把 + tân ngữ + V (+了) + số từ + 遍 / 次 / 下…"], "mark": "把|[一二两三几好]+[遍次下回]", "hints": ["讨论", "计划书", "排"], "ex": [["因为李文他们提前把故事了解了一遍，所以差不多都看懂了。"], ["他把这个动作做了好几次，最后终于做对了。"], ["白家月又把这本书看了几遍，越看越喜欢。"]], "task": "完成句子 · Hoàn thành câu", "drill": [["他们小组特别认真，____，最后才定下来。"], ["我____，还是不满意。"], ["我们____，最后所有人都记住了。"]]}},
      {"kind": "Nhật ký", "title": ["白家月的日记"], "words": [[28, "作品", "zuòpǐn", "n.", "tác phẩm"], [29, "作者", "zuòzhě", "n.", "tác giả"], [30, "世纪", "shìjì", "n.", "thế kỷ"], [31, "读者", "dúzhě", "n.", "độc giả"], [32, "作家", "zuòjiā", "n.", "nhà văn"], [33, "版", "bǎn", "n.", "phiên bản, bản"], [34, "文章", "wénzhāng", "n.", "bài văn, bài viết"], [35, "全部", "quánbù", "n.", "toàn bộ"], [36, "整理", "zhěnglǐ", "v.", "sắp xếp, chỉnh lý"], [37, "文字", "wénzì", "n.", "chữ viết, văn bản"], [38, "图片", "túpiàn", "n.", "hình ảnh"], [39, "报考", "bàokǎo", "v.", "đăng ký dự thi"], [40, "文学", "wénxué", "n.", "văn học"], ["专名", "马可·波罗", "Mǎkě·Bōluó", "Danh từ riêng", "Marco Polo"], ["专名", "意大利", "Yìdàlì", "Danh từ riêng", "Ý (Italia)"], ["专名", "马可·波罗游记", "Mǎkě·Bōluó Yóujì", "Danh từ riêng", "Du ký Marco Polo"], ["专名", "东方旅行日记", "Dōngfāng Lǚxíng Rìjì", "Danh từ riêng", "Nhật ký du hành phương Đông"]], "paras": [[["马可·波罗是意大利旅行家，在1275年和家人来到中国，在中国大约生活了17年，最后完成了一部作品——《马可·波罗游记》。在这部影响很大的作品中，作者向世界介绍了13世纪时的中国。"]], [["作为读者，读完这部作品后，我也很想成为作家，更想来中国看看。来到中国后，我发现现在的中国和书里的中国已有很大不同。"]], [["前两天，我去书店看到了中文版的《马可·波罗游记》，马上买了一本，到家后又把这本书看了两天。看完后，我决定把自己来中国后写的文章、日记等全部整理出来，完成一部文字加图片的作品——《东方旅行日记》，再次把中国介绍给世界。同时我也想继续学习中文和中国文化，报考中国语言文学专业的研究生。"]]], "gram": {"no": 4, "zh": "“把”字句“主语+把+宾语+动词+时量补语”", "vi": "Câu chữ “把”: Chủ ngữ + 把 + tân ngữ + động từ + bổ ngữ thời lượng", "note": "Nhấn mạnh độ dài thời gian chủ ngữ thực hiện hành động lên tân ngữ. Từ chỉ khoảng thời gian làm bổ ngữ gọi là bổ ngữ thời lượng.", "f": ["Chủ ngữ + 把 + tân ngữ + V (+了) + khoảng thời gian"], "mark": "把|[一两二三几十]+(?:个)?(?:天|小时|分钟|年|月|周)", "ex": [["（我）到家后又把这本书看了两天。"], ["王老师把这个问题又讲了十分钟，大家才明白。"], ["陈天中把这个动作又练了一小时。"]], "task": "完成句子 · Hoàn thành câu", "drill": [["桌子上的东西太多、太乱了，____。"], ["同学们____，终于都会写了。"], ["这本历史书太厚了，____才看完。"]]}}
    ]
  },
  "20": {
    speakers: {"安妮": ["妮", "a", "Annie"], "白家月": ["月", "c", "Bạch Gia Nguyệt"], "陈天中": ["中", "b", "Trần Thiên Trung"], "李文": ["文", "b", "Lý Văn"], "值机员": ["值", "c", "Nhân viên làm thủ tục"]},
    audio: [["20-1", "20-2"], ["20-3", "20-4"], ["20-5", "20-6"], ["20-7", "20-8"]],
    images: [],
    texts: [
      {"kind": "Hội thoại", "ctx": ["白家月、安妮和陈天中坐动车去杭州、苏州游玩。"], "words": [[1, "堵车", "dǔchē", "v.", "tắc đường"], [2, "乘", "chéng", "v.", "đi, ngồi (xe, tàu)"], [3, "难道", "nándào", "adv.", "lẽ nào, chẳng lẽ"], [4, "无", "wú", "v.", "không có"], [5, "动车", "dòngchē", "n.", "tàu cao tốc (EMU)"], [6, "车速", "chēsù", "n.", "tốc độ xe"], [7, "列", "liè", "m.", "chuyến, đoàn (tàu)"], [8, "晚餐", "wǎncān", "n.", "bữa tối"], [9, "夜", "yè", "n./m.", "đêm"], [10, "大巴", "dàbā", "n.", "xe khách lớn"], ["专名", "杭州", "Hángzhōu", "Danh từ riêng", "Hàng Châu"], ["专名", "西湖", "Xī Hú", "Danh từ riêng", "Tây Hồ"], ["专名", "苏州", "Sūzhōu", "Danh từ riêng", "Tô Châu"], ["专名", "苏州园林", "Sūzhōu Yuánlín", "Danh từ riêng", "Lâm viên Tô Châu"]], "lines": [["安妮", "终于上车了，刚刚路上堵车，差点儿晚了。"], ["白家月", "没关系，晚了就改乘下一趟。天中，你坐哪儿？看你一直不坐下，我还在想，难道你买的是无座票吗？"], ["陈天中", "我的座位就在前边，我想先站这儿跟你们说说话。"], ["安妮", "动车车速也挺快啊！对了，这列车晚上七点多到杭州，咱们在车上吃晚餐，到站后就先去西湖吧，夜里的西湖更美。"], ["陈天中", "好！后天我们坐大巴去苏州，看苏州园林。"], ["白家月", "嗯。中国太大了！真是看也看不完啊。"]], "gram": {"no": 1, "zh": "语气副词“难道”", "vi": "Phó từ ngữ khí “难道”", "note": "“难道” có thể biểu thị ngữ khí suy đoán, cũng có thể dùng trong câu phản vấn “难道……吗？” để tăng cường ngữ khí phủ định hoặc khẳng định: hình thức khẳng định mang nghĩa phủ định, hình thức phủ định mang nghĩa khẳng định.", "f": ["难道 + … + 吗？"], "mark": "难道", "ex": [["难道你买的是无座票吗？"], ["车快开了他还没到，难道他不去了？"], ["难道我们不应该保护环境吗？"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：你应该向她道歉。", "B：为什么要道歉？____？"], ["A：这个东西不是你的。", "B：____？它就是我的。"], ["A：他为什么不在？____？", "B：对，____。"]]}},
      {"kind": "Hội thoại", "ctx": ["在机场，李文和白家月、安妮、陈天中安检后准备登机去西双版纳，他们先在西安转机。"], "words": [[11, "安检", "ānjiǎn", "v.", "kiểm tra an ninh"], [12, "登机", "dēngjī", "v.", "lên máy bay"], [13, "小说", "xiǎoshuō", "n.", "tiểu thuyết"], [14, "航班", "hángbān", "n.", "chuyến bay"], [15, "值机", "zhíjī", "v.", "làm thủ tục lên máy bay (check-in)"], [16, "旅客", "lǚkè", "n.", "hành khách"], [17, "牌", "pái", "n.", "thẻ, biển"], [18, "靠", "kào", "v.", "sát, dựa vào"], [19, "窗户", "chuānghu", "n.", "cửa sổ"], [20, "转机", "zhuǎnjī", "v.", "chuyển chuyến bay"], ["专名", "老舍", "Lǎoshě", "Danh từ riêng", "Lão Xá"], ["专名", "唐诗", "Tángshī", "Danh từ riêng", "thơ Đường"], ["专名", "泼水节", "Pōshuǐjié", "Danh từ riêng", "Tết té nước"], ["专名", "西双版纳", "Xīshuāngbǎnnà", "Danh từ riêng", "Tây Song Bản Nạp"]], "lines": [["李文", "安检完就等着登机了。你们在看什么？"], ["白家月", "我在读老舍的小说。"], ["陈天中", "我读的是一本中国历史书。"], ["安妮", "我读唐诗呢。几千年的中国文化，真是读也读不完。"], ["李文", "谁说不是呢？不过，现在咱们得去排队，航班的值机员在叫大家登机呢——"], ["值机员", "去西安的旅客开始登机，请拿好登机牌按顺序排队。"], ["白家月", "终于上来了，我的座位靠窗户。"], ["安妮", "我在最外边。这么多人，是不是跟咱们一样，都是去感受泼水节的啊？"], ["李文", "应该不是。很多人的目的地是西安，你别忘了，咱们是在西安转机，然后再飞西双版纳。"]], "gram": {"no": 2, "zh": "反问句：由疑问代词构成的反问句", "vi": "Câu phản vấn tạo bởi đại từ nghi vấn", "note": "Câu phản vấn tạo bởi các đại từ nghi vấn “谁、什么、怎么、哪里、为什么”… có tác dụng tăng cường ngữ khí. Hình thức khẳng định mang nghĩa phủ định; hình thức phủ định mang nghĩa khẳng định.", "f": ["谁 / 什么 / 怎么 / 哪里 / 为什么 + … ？(phản vấn)"], "mark": "谁|什么|怎么|哪里|为什么", "ex": [["谁说不是呢？"], ["这里离苏州这么近，我们为什么不去苏州玩玩呢？"], ["我们连手机都没有，怎么能查到这些信息啊？"]], "task": "完成对话 · Hoàn thành hội thoại", "drill": [["A：你看看，是不是出错了？", "B：我已经检查好几遍了，____？"], ["A：你头发也不长，别理发了。", "B：____？____。"], ["A：____？这片树林里有熊，你们不能去！", "B：没关系，我们会非常小心的。"]]}},
      {"kind": "Đoạn văn", "title": ["旅行经验谈"], "words": [[21, "从中", "cóngzhōng", "adv.", "từ đó, trong đó"], [22, "总结", "zǒngjié", "v.", "tổng kết"], [23, "道路", "dàolù", "n.", "đường sá"], [24, "特点", "tèdiǎn", "n.", "đặc điểm"], [25, "所有", "suǒyǒu", "adj.", "tất cả"], [26, "意见", "yìjiàn", "n.", "ý kiến (phản đối); ý kiến"], [27, "细", "xì", "adj.", "tỉ mỉ; mảnh"], [28, "烦恼", "fánnǎo", "adj.", "phiền não, buồn phiền"], [29, "百分之", "bǎi fēn zhī", "", "phần trăm"], [30, "节省", "jiéshěng", "v.", "tiết kiệm"], [31, "当", "dàng", "v.", "coi như"], [32, "红包", "hóngbāo", "n.", "bao lì xì"]], "paras": [[["来中国留学后，白家月、安妮和陈天中常外出旅行，从中了解中国。他们还总结出几点旅行经验："]], [["第一，好计划是成功的一半。旅行前，要了解目的地天气、道路交通特点等，安排好每天的活动，保证所有人对计划都没意见。准备越细，烦恼越少。"]], [["第二，节假日早点儿订机票、酒店和各种门票，否则很难订到。"]], [["第三，转机会比直飞更便宜。此次去西双版纳，在西安转机，机票价格比直飞便宜了百分之四十多。虽然有些累，但累就累点儿吧，花更少的钱去看更多的地方，很值得，节省下来的钱就当是给自己的大“红包”了。"]]], "gram": {"no": 3, "zh": "固定格式“×就×（点儿）吧”", "vi": "Cấu trúc cố định “×就×（点儿）吧”", "note": "Biểu thị sự thỏa hiệp, nhượng bộ, nghĩa là tạm chấp nhận được. Thường dùng trong khẩu ngữ.", "f": ["Tính từ / Động từ + 就 + Tính từ / Động từ (+点儿) + 吧"], "mark": "([\\u4e00-\\u9fff])就\\1(?:点儿)?吧", "hints": ["堵车", "所有", "意见"], "ex": [["累就累点儿吧，花更少的钱去看更多的地方，很值得。"], ["我租的房子离公司有些远，我想，远就远吧，至少房租便宜。"], ["慢就慢点儿吧，安全最重要。"]], "task": "完成句子 · Hoàn thành câu", "drill": [["别着急，下班时间路上车多，____。"], ["____都要在这周末前完成，____，至少能换来下个星期的休假。"], ["他对这件事____，我们觉得这是大家共同的决定，____。"]]}},
      {"kind": "Đoạn văn", "title": ["读万卷书，行万里路"], "words": [[33, "卷", "juàn", "m.", "quyển, cuốn"], [34, "里", "lǐ", "m.", "dặm (đơn vị độ dài)"], [35, "要是", "yàoshi", "conj.", "nếu"], [36, "少数", "shǎoshù", "n.", "thiểu số"], [37, "民族", "mínzú", "n.", "dân tộc"], [38, "导游", "dǎoyóu", "n./v.", "hướng dẫn viên; dẫn tour"], [39, "解释", "jiěshì", "v.", "giải thích"], [40, "泼", "pō", "v.", "té, hắt (nước)"], [41, "流利", "liúlì", "adj.", "lưu loát"], ["专名", "唐装", "Tángzhuāng", "Danh từ riêng", "áo Đường trang"]], "paras": [[["王一飞常对她的学生说：“读万卷书，行万里路。你们要是想多了解中国，就不能只通过读书，还要多出门旅行，否则只能认识课本里的中国。”"]], [["旅行，不仅能看到自然美景，还能近距离感受不同的历史文化。比如，白家月等人想了解少数民族泼水节，就去了西双版纳。泼水节上，导游向他们解释说，被泼的水越多，新的一年就会越健康、幸福。安妮喜欢唐诗，就来到了西安，在那里遇到身穿唐装的“对诗人”，对诗人说上句，游客就能流利地说出下句。安妮觉得在西安，唐诗活了。"]], [["虽然已经去了很多地方，但是白家月他们觉得还不够。他们也认为，美丽中国，不只是在书中，更是在脚下。"]]], "gram": {"no": 4, "zh": "假设复句“要是……，（就）……，否则……”", "vi": "Câu phức giả định “要是……，（就）……，否则……”", "note": "“要是……，（就）……” nêu hành động nên làm hoặc kết quả trong một điều kiện giả định; “否则” cho biết nếu không như vậy thì sẽ dẫn đến hậu quả nào đó.", "f": ["要是 + giả định，(就) + hành động，否则 + hậu quả"], "mark": "要是|就|否则", "ex": [["你们要是想多了解中国，就不能只通过读书，还要多出门旅行，否则只能认识课本里的中国。"], ["要是出去的话，咱们就爬山，否则我哪儿都不去。"], ["要是你同意的话，这个计划就通过，否则可能需要重新讨论。"]], "task": "完成句子 · Hoàn thành câu", "drill": [["要是路上堵车，你们就改乘地铁，否则____。"], ["要是____，____，否则就在家学习。"], ["____，你们就关上窗户，否则____。"]]}}
    ]
  }
};

(function () {
  const css = `
.lt{display:grid;gap:16px}
.lt-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.lt-tools .btn[aria-pressed="false"]{opacity:.55;text-decoration:line-through}
.lt.no-py .lt-py,.lt.no-vi .lt-vi{visibility:hidden}
.lt-text{scroll-margin-top:90px}
.lt-text>summary{align-items:center}
.lt-head{display:grid;gap:2px;min-width:0}
.lt-head .hz{font-size:19px;font-weight:700;line-height:1.45}
.lt-block{display:grid;gap:10px}
.lt-block+.lt-block{padding-top:16px;border-top:1px solid var(--line)}
.lt-audio{width:100%;max-width:420px;height:40px}
.lt-vocab{display:grid}
.lt-vrow{display:grid;grid-template-columns:5.5em 8.5em minmax(0,1fr);gap:4px 16px;align-items:start;padding:12px 4px;border-bottom:1px solid var(--line)}
.lt-vrow:first-child{border-top:1px solid var(--line)}
.lt-vrow .w{font-family:var(--hz);font-size:30px;font-weight:700;line-height:1.2;white-space:nowrap}
.lt-vrow .w small{display:block;font-family:var(--ui);font-size:11px;font-weight:600;color:var(--ink-2)}
.lt-vrow .lt-py{color:var(--seal);font-size:19px;font-weight:600;line-height:1.3}
.lt-vrow .pos{font-size:13px;color:var(--ink-2)}
.lt-vrow .lt-vi{font-size:17px;font-weight:700;line-height:1.35}
.lt-vrow .ex{font-family:var(--hz);font-size:17px;color:var(--ink-2);line-height:1.6;margin-top:2px}
.lt-use{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 10px;margin:8px 0 0;font-size:14px;line-height:1.5}
.lt-use dt{font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--accent);background:var(--accent-soft);border-radius:6px;padding:2px 7px;align-self:start;margin-top:2px;white-space:nowrap}
.lt-use dd{margin:0;color:var(--ink)}
.lt-use dd .hz{font-size:16px}
.lt-use .ex{display:block;margin:0;color:var(--ink)}
.lt-exvi{display:block;font-size:13px;color:var(--ink-2)}
.lt.no-vi .lt-vi2{visibility:hidden}
.lt-zh{font-family:var(--hz);font-size:20px;line-height:1.7}
.lt-dialog{display:grid;gap:10px}
.lt-line{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px;align-items:start}
.lt-who{display:grid;justify-items:center;gap:2px;width:52px;font-size:11px;font-weight:650;color:var(--ink-2);white-space:nowrap}
.lt-who i{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-family:var(--hz);font-style:normal;font-weight:700;font-size:15px}
.lt-who.a i{background:var(--accent);color:var(--accent-ink)}
.lt-who.b i{background:var(--seal);color:#fff}
.lt-who.c i{background:var(--surface-2);color:var(--ink-2)}
.lt-bubble{background:var(--surface-2);border-radius:4px 14px 14px 14px;padding:8px 14px;font-family:var(--hz);font-size:21px;line-height:1.7}
.lt-ctx{font-family:var(--hz);font-size:17px;color:var(--ink-2)}
.lt-textgrid{display:grid;grid-template-columns:minmax(0,1fr) minmax(220px,36%);gap:20px;align-items:start}
.lt-textgrid>div{display:grid;gap:10px;min-width:0}
.lt-pics{display:grid;gap:12px;position:sticky;top:24px}
.lt-pics img{display:block;width:100%;height:auto;border-radius:16px;box-shadow:0 1px 0 rgba(31,31,47,.06)}
@media(max-width:760px){.lt-textgrid{grid-template-columns:1fr}.lt-pics{position:static;grid-template-columns:repeat(auto-fit,minmax(160px,1fr))}}
.lt-passage{background:var(--surface-2);border-radius:14px;padding:18px 22px;display:grid;gap:10px}
.lt-passage p{margin:0;font-family:var(--hz);font-size:21px;line-height:1.9;text-indent:2em}
.lt-passage p.flat{text-indent:0}
.lt-passage p.right{text-indent:0;text-align:right}
@media(max-width:620px){.lt-vrow{grid-template-columns:auto minmax(0,1fr)}.lt-vrow .lt-mean{grid-column:1/-1}.lt-bubble,.lt-passage p{font-size:19px}}
.lt-gbox{background:var(--good-soft);border:2px solid var(--good);border-radius:20px;padding:20px 22px;display:grid;gap:14px}
.lt-gtag{justify-self:start;background:var(--good);color:#fff;font-weight:700;font-size:13px;letter-spacing:.04em;padding:4px 12px;border-radius:999px}
.lt-gtitle{font-family:var(--hz);font-size:30px;font-weight:700;line-height:1.3}
.lt-gnote{font-size:15px;color:var(--ink)}
.lt-gnote b{color:var(--good)}
.lt-formula{display:flex;flex-wrap:wrap;gap:10px}
.lt-f{background:var(--surface);border-radius:12px;padding:10px 16px;font-size:18px;font-weight:650;box-shadow:0 1px 0 rgba(31,31,47,.06)}
.lt-f .hz{font-size:22px;font-weight:700;color:var(--good)}
.lt-gex{background:var(--surface);border-radius:14px;padding:14px 18px 14px 44px;margin:0;display:grid;gap:8px}
.lt-gex li{font-family:var(--hz);font-size:21px;line-height:1.7;padding-left:4px}
.lt-gex li::marker{font-family:var(--ui);font-size:14px;color:var(--ink-2)}
.lt-gex mark,.lt-drill mark{background:var(--good-soft);color:var(--good);font-weight:700;border-radius:4px;padding:0 2px}
.lt-drill{border:1px dashed var(--line);border-radius:14px;padding:14px 16px;display:grid;gap:8px}
.lt-drill ol{margin:0;padding-left:24px;display:grid;gap:14px}
.lt-drow{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;justify-content:space-between}
.lt-drill .lt-zh{font-size:19px;line-height:1.9}
.lt-hint{flex:none;display:inline-flex;align-items:center;gap:6px;background:var(--warn-soft);color:var(--warn);border-radius:999px;padding:4px 12px;font-size:13px;font-weight:650}
.lt-hint .hz{font-size:18px;font-weight:700;color:var(--ink)}
.lt-blank{display:inline-block;width:8em;max-width:50vw;border-bottom:2px solid var(--accent);margin:0 4px;height:1.3em;vertical-align:bottom}
`;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);


  window.renderLessonTexts = function renderLessonTexts(lessonNumber, h) {
    const data = window.LESSON_TEXTS[String(lessonNumber)];
    if (!data) return '';
    const blanks = s => h(s).replace(/____/g, '<span class="lt-blank"></span>');
    /* Tô đậm phần chữ Hán trong công thức, và tô màu phần ngữ pháp trong câu ví dụ. */
    const hanzi = s => h(s).replace(/[㐀-鿿]+/g, m => `<span class="hz">${m}</span>`);
    const mark = (s, re) => re ? h(s).replace(new RegExp(re, 'g'), m => `<mark>${m}</mark>`) : h(s);

    /* Nghĩa và câu ví dụ lấy từ kho từ vựng của trang (vocab-data.js) nếu có, không thì dùng nghĩa trong sách. */
    const vocab = typeof VOCAB !== 'undefined' && Array.isArray(VOCAB) ? VOCAB : [];
    const lookup = word => vocab.find(v => v.tu === word && v.bai === +lessonNumber) || vocab.find(v => v.tu === word) || {};
    const audio = (name, label) => name
      ? `<audio class="lt-audio" controls preload="none" src="audio/${h(name)}.mp3" aria-label="${h(label)}"></audio>` : '';

    const text = (t, i) => {
      const id = `lt-t${i + 1}`, g = t.gram, files = (data.audio || [])[i] || [], pics = (data.images || [])[i] || [];
      const head = `<span class="hz">${h(t.title ? t.title[0] : t.ctx[0])}</span>`;
      const body = t.lines
        ? `<div class="lt-ctx">${h(t.ctx[0])}</div>
          <div class="lt-dialog">${t.lines.map(l => {
            const w = data.speakers[l[0]] || [l[0].slice(0, 1), 'c', l[0]];
            return `<div class="lt-line"><span class="lt-who ${w[1]}"><i>${h(w[0])}</i>${h(l[0])}</span><div class="lt-bubble">${h(l[1])}</div></div>`;
          }).join('')}</div>`
        : `${t.ctx ? `<div class="lt-ctx">${h(t.ctx[0])}</div>` : ''}
          <div class="lt-passage">${t.paras.map(p => Array.isArray(p)
            ? `<p>${h(p.map(s => s[0]).join(''))}</p>`
            : `<p class="${h(p.cls || '')}">${h(p.t)}</p>`).join('')}</div>`;
      return `<details class="reference-card lt-text" id="${id}" open>
        <summary><span class="reference-number">课文 ${i + 1}</span><span class="lt-head">${head}</span><span class="chip">${h(t.kind)}</span></summary>
        <div class="reference-body">
          <div class="lt-block" data-ink="${id}-words">
            <div class="eyebrow">生词 · Từ mới</div>
            ${audio(files[1], 'Nghe từ mới bài khóa ' + (i + 1))}
            <div class="lt-vocab">${t.words.map(w => {
              const v = lookup(w[1]);
              return `<div class="lt-vrow">
                <div class="w">${h(w[1])}<small>${w[0]}</small></div>
                <div><div class="lt-py">${h(v.pinyin || w[2])}</div><div class="pos">${h(v.tuLoai || w[3])}</div></div>
                <div class="lt-mean"><div class="lt-vi">${h(v.nghia || w[4])}</div>${v.viTri
                  ? `<dl class="lt-use"><dt>Vị trí</dt><dd>${hanzi(v.viTri)}</dd><dt>Dùng khi</dt><dd>${h(v.ngucanh)}</dd><dt>Ví dụ</dt><dd><span class="ex">${h(v.viDu)}</span>${v.viDuVi ? `<span class="lt-exvi lt-vi2">${h(v.viDuVi)}</span>` : ''}</dd></dl>`
                  : (v.viDu ? `<div class="ex">${h(v.viDu)}</div>` : '')}</div>
              </div>`;
            }).join('')}</div>
          </div>
          <div class="lt-block" data-ink="${id}-text">
            <div class="eyebrow">课文 · ${h(t.kind)}</div>
            ${audio(files[0], 'Nghe bài khóa ' + (i + 1))}
            ${pics.length
              ? `<div class="lt-textgrid"><div>${body}</div><div class="lt-pics">${pics.map(p => `<img src="${h(p[0])}" alt="${h(p[1])}" loading="lazy">`).join('')}</div></div>`
              : body}
          </div>
          <div class="lt-block" data-ink="${id}-gram">
            <div class="eyebrow">小语讲堂 · Ngữ pháp ${g.no}</div>
            <div class="lt-gbox">
              <span class="lt-gtag">Ngữ pháp ${g.no}</span>
              <div class="lt-gtitle">${h(g.zh)}</div>
              <div class="lt-gnote"><b>${h(g.vi)}.</b> ${h(g.note)}</div>
              <div class="lt-formula">${g.f.map(f => `<span class="lt-f">${hanzi(f)}</span>`).join('')}</div>
              <ol class="lt-gex">${g.ex.map(s => `<li>${mark(s[0], g.mark)}</li>`).join('')}</ol>
            </div>
            <div class="lt-drill">
              <div class="eyebrow">${h(g.task)}</div>
              <ol>${g.drill.map((d, k) => `<li><div class="lt-drow"><div>${d.map(x => `<div class="lt-zh">${blanks(x)}</div>`).join('')}</div>
                ${g.hints && g.hints[k] ? `<span class="lt-hint">Gợi ý <span class="hz">${h(g.hints[k])}</span></span>` : ''}</div></li>`).join('')}</ol>
            </div>
          </div>
        </div>
      </details>`;
    };

    return `<details class="lesson-collapsible" open>
      <summary><div><div class="eyebrow">Nội dung bài học trong sách</div><h2>Bài khóa · ${data.texts.length} phần</h2></div><span class="collapse-label" aria-hidden="true"></span></summary>
      <div class="lesson-collapsible-body lt" data-ink="lt-top">
        <div class="lt-tools">
          ${data.texts.map((t, i) => `<button class="btn" type="button" data-lt-jump="lt-t${i + 1}">课文 ${i + 1} <span class="muted small">${h(t.kind)}</span></button>`).join('')}
          <span class="sp"></span>
          <button class="btn" type="button" data-lt-toggle="no-py" aria-pressed="true">Pinyin</button>
          <button class="btn" type="button" data-lt-toggle="no-vi" aria-pressed="true">Nghĩa</button>
        </div>
        ${data.texts.map(text).join('')}
      </div>
    </details>`;
  };

  document.addEventListener('click', e => {
    const jump = e.target.closest('[data-lt-jump]');
    if (jump) {
      const el = document.getElementById(jump.dataset.ltJump);
      if (el) { el.open = true; el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      return;
    }
    const tg = e.target.closest('[data-lt-toggle]');
    if (tg) {
      const on = tg.getAttribute('aria-pressed') !== 'true';
      tg.setAttribute('aria-pressed', on);
      tg.closest('.lt').classList.toggle(tg.dataset.ltToggle, !on);
    }
  });
})();
