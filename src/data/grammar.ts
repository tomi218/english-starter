export interface GrammarFormula {
  label: string;
  formula: string;
  exampleEn: string;
  exampleVi: string;
}

export interface GrammarMistake {
  wrong: string;
  right: string;
  note: string;
}

export type CefrLevel = "A0" | "A1" | "A2" | "B1";

export interface GrammarLesson {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  level: CefrLevel;
  summary: string;
  formulas: GrammarFormula[];
  commonMistakes: GrammarMistake[];
  tips: string[];
}

export const GRAMMAR_LESSONS: GrammarLesson[] = [
  // ================= A0: MẤT GỐC =================
  {
    id: "parts-of-speech-svo",
    order: 1,
    title: "Từ loại & Cấu trúc câu cơ bản (S + V + O)",
    subtitle: "Hiểu bản chất Danh – Động – Tính – Trạng từ và cách ghép câu đúng trật tự",
    level: "A0",
    summary:
      "Mọi câu tiếng Anh cơ bản đều xoay quanh khung S (Chủ ngữ) + V (Động từ) + O (Tân ngữ). Biết phân biệt 4 từ loại chính (Danh từ, Động từ, Tính từ, Trạng từ) giúp bạn ghép câu tự nhiên thay vì dịch từng từ tiếng Việt.",
    formulas: [
      {
        label: "Khung câu chuẩn",
        formula: "Chủ ngữ (S) + Động từ (V) + Tân ngữ (O)",
        exampleEn: "I learn English every day.",
        exampleVi: "Tôi học tiếng Anh mỗi ngày.",
      },
      {
        label: "Vị trí Tính từ (Adj)",
        formula: "Tính từ đứng TRƯỚC Danh từ (ngược tiếng Việt!) hoặc SAU To Be",
        exampleEn: "She has a new blue laptop.",
        exampleVi: "Cô ấy có một chiếc laptop màu xanh mới.",
      },
      {
        label: "Vị trí Trạng từ (Adv)",
        formula: "Bổ nghĩa cho Động từ (thường có đuôi -ly)",
        exampleEn: "He speaks English clearly.",
        exampleVi: "Anh ấy nói tiếng Anh một cách rõ ràng.",
      },
    ],
    commonMistakes: [
      {
        wrong: "This is a car red.",
        right: "This is a red car.",
        note: "Tiếng Anh đặt tính từ ('red') đứng TRƯỚC danh từ ('car').",
      },
      {
        wrong: "She speaks English very good.",
        right: "She speaks English very well.",
        note: "Bổ nghĩa cho động từ 'speaks' phải dùng trạng từ 'well', không dùng tính từ 'good'.",
      },
    ],
    tips: [
      "Danh từ (Noun): người/vật (book, teacher) | Động từ (Verb): hành động (read, work).",
      "Tính từ (Adj): miêu tả danh từ (easy, big) | Trạng từ (Adv): miêu tả cách làm (quickly, easily).",
    ],
  },
  {
    id: "numbers-dates-time",
    order: 2,
    title: "Số đếm, Thứ ngày tháng & Cách đọc giờ",
    subtitle: "Nắm chắc số thứ tự, cách nói ngày sinh, hẹn lịch và hỏi giờ",
    level: "A0",
    summary:
      "Để giao tiếp cơ bản khi hẹn lịch họp, hỏi giá hay đặt vé, bạn cần phân biệt số đếm (one, two, three) với số thứ tự (first, second, third) dùng cho ngày tháng, cùng 2 cách nói giờ thông dụng.",
    formulas: [
      {
        label: "Hỏi & nói giờ (Cách đơn giản nhất)",
        formula: "It is + Giờ + Phút (hoặc o'clock với giờ tròn)",
        exampleEn: "It is seven thirty. / It is nine o'clock.",
        exampleVi: "Bây giờ là 7 giờ 30. / Bây giờ là 9 giờ đúng.",
      },
      {
        label: "Nói giờ kém / giờ hơn",
        formula: "Phút + past (hơn) / to (kém) + Giờ",
        exampleEn: "It is a quarter past eight. (8:15)",
        exampleVi: "Bây giờ là 8 giờ 15 phút.",
      },
      {
        label: "Thứ & Ngày tháng",
        formula: "on + Thứ / Ngày | in + Tháng / Năm",
        exampleEn: "Today is Friday, December twenty-fifth.",
        exampleVi: "Hôm nay là thứ Sáu, ngày 25 tháng 12.",
      },
    ],
    commonMistakes: [
      {
        wrong: "My birthday is on May five.",
        right: "My birthday is on May fifth (5th).",
        note: "Ngày trong tháng luôn đọc bằng số thứ tự (1st first, 2nd second, 3rd third, 5th fifth).",
      },
      {
        wrong: "Now is 8 PM.",
        right: "It is 8 PM now.",
        note: "Khi nói giờ luôn dùng chủ ngữ giả 'It is...'.",
      },
    ],
    tips: [
      "AM: từ 0h đêm đến 11h59 trưa | PM: từ 12h trưa đến 11h59 đêm.",
      "7 thứ trong tuần luôn viết hoa chữ cái đầu: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.",
    ],
  },

  // ================= A1: CƠ BẢN =================
  {
    id: "to-be",
    order: 3,
    title: "Động từ To Be (am / is / are)",
    subtitle: "Nền tảng để giới thiệu bản thân, nghề nghiệp, cảm xúc và vị trí",
    level: "A1",
    summary:
      "Động từ 'to be' có nghĩa là 'thì, là, ở'. Trong thì hiện tại, 'to be' chia thành 3 dạng: am (đi với I), is (đi với he/she/it/danh từ số ít) và are (đi với you/we/they/danh từ số nhiều).",
    formulas: [
      {
        label: "Khẳng định (+)",
        formula: "S + am / is / are + Danh từ / Tính từ / Nơi chốn",
        exampleEn: "She is a friendly teacher.",
        exampleVi: "Cô ấy là một giáo viên thân thiện.",
      },
      {
        label: "Phủ định (-)",
        formula: "S + am not / isn't / aren't + ...",
        exampleEn: "I am not tired today.",
        exampleVi: "Hôm nay tôi không mệt.",
      },
      {
        label: "Câu hỏi (?)",
        formula: "Am / Is / Are + S + ...?",
        exampleEn: "Are you ready for the lesson?",
        exampleVi: "Bạn đã sẵn sàng cho bài học chưa?",
      },
    ],
    commonMistakes: [
      {
        wrong: "I is a student.",
        right: "I am a student.",
        note: "Chủ ngữ 'I' luôn đi với 'am', không dùng 'is'.",
      },
      {
        wrong: "She very happy.",
        right: "She is very happy.",
        note: "Trước tính từ (happy) bắt buộc phải có động từ 'to be'.",
      },
    ],
    tips: [
      "I → am | He, She, It → is | You, We, They → are.",
      "Dạng viết tắt phổ biến khi nói: I'm, you're, he's, she's, isn't, aren't.",
    ],
  },
  {
    id: "pronouns",
    order: 4,
    title: "Đại từ & Tính từ sở hữu",
    subtitle: "Phân biệt I / me / my, he / him / his để ghép câu không bị nhầm",
    level: "A1",
    summary:
      "Đại từ đổi dạng tùy vị trí trong câu: đứng đầu câu làm chủ ngữ (I, you, he, she, we, they), đứng sau động từ/giới từ làm tân ngữ (me, you, him, her, us, them), và đứng trước danh từ để chỉ sở hữu (my, your, his, her, our, their).",
    formulas: [
      {
        label: "Đại từ chủ ngữ",
        formula: "I / You / He / She / It / We / They + Động từ",
        exampleEn: "They live in Ho Chi Minh City.",
        exampleVi: "Họ sống ở Thành phố Hồ Chí Minh.",
      },
      {
        label: "Đại từ tân ngữ",
        formula: "Động từ / Giới từ + me / you / him / her / it / us / them",
        exampleEn: "Can you help me with this exercise?",
        exampleVi: "Bạn có thể giúp tôi bài tập này được không?",
      },
      {
        label: "Tính từ sở hữu",
        formula: "my / your / his / her / its / our / their + Danh từ",
        exampleEn: "This is my new English notebook.",
        exampleVi: "Đây là quyển vở tiếng Anh mới của tôi.",
      },
    ],
    commonMistakes: [
      {
        wrong: "Please call I tomorrow.",
        right: "Please call me tomorrow.",
        note: "Sau động từ 'call' phải dùng đại từ tân ngữ 'me', không dùng 'I'.",
      },
      {
        wrong: "She name is Lan.",
        right: "Her name is Lan.",
        note: "Trước danh từ 'name' phải dùng tính từ sở hữu 'Her'.",
      },
    ],
    tips: [
      "Nhớ theo bộ 3: I–me–my | He–him–his | She–her–her | We–us–our | They–them–their.",
      "Tính từ sở hữu (my, his, her...) luôn bắt buộc có một danh từ đi kèm phía sau.",
    ],
  },
  {
    id: "articles-nouns",
    order: 5,
    title: "Mạo từ (a / an / the) & Danh từ số nhiều",
    subtitle: "Cách gọi đúng một vật bất kỳ, vật xác định và nhiều vật",
    level: "A1",
    summary:
      "Dùng 'a' hoặc 'an' trước danh từ đếm được số ít khi nhắc lần đầu ('an' trước âm nguyên âm u, e, o, a, i). Dùng 'the' khi cả người nói và người nghe đều biết rõ đang nói tới vật nào.",
    formulas: [
      {
        label: "Mạo từ A / AN",
        formula: "a + âm phụ âm | an + âm nguyên âm (u, e, o, a, i)",
        exampleEn: "I eat an apple and a banana every morning.",
        exampleVi: "Tôi ăn một quả táo và một quả chuối mỗi sáng.",
      },
      {
        label: "Mạo từ THE",
        formula: "the + Danh từ đã xác định / duy nhất",
        exampleEn: "The sun rises in the east.",
        exampleVi: "Mặt trời mọc ở hướng đông.",
      },
      {
        label: "Danh từ số nhiều",
        formula: "Danh từ + -s / -es (hoặc bất quy tắc: child → children)",
        exampleEn: "I have two notebooks and three pens.",
        exampleVi: "Tôi có hai quyển vở và ba cây bút.",
      },
    ],
    commonMistakes: [
      {
        wrong: "He is an university student.",
        right: "He is a university student.",
        note: "'university' đọc bắt đầu bằng âm /juː/ (phụ âm), nên dùng 'a'. Ngược lại 'an hour' vì âm 'h' câm.",
      },
      {
        wrong: "I have two childs.",
        right: "I have two children.",
        note: "'child' là danh từ bất quy tắc: số nhiều là 'children' (person → people, man → men).",
      },
    ],
    tips: [
      "Xét theo ÂM ĐỌC chứ không chỉ nhìn chữ cái: an hour (/ˈaʊər/), a uniform (/ˈjuː.nɪ.fɔːrm/).",
      "Không dùng a/an với danh từ không đếm được (water, coffee, advice, luggage).",
    ],
  },
  {
    id: "present-simple",
    order: 6,
    title: "Thì Hiện Tại Đơn (Present Simple)",
    subtitle: "Diễn tả thói quen hằng ngày, sở thích và sự thật hiển nhiên",
    level: "A1",
    summary:
      "Dùng thì Hiện tại đơn khi nói về việc lặp đi lặp lại mỗi ngày (every day, usually, always) hoặc sự thật luôn đúng. Với chủ ngữ số ít (He/She/It), động từ thường cần thêm -s hoặc -es.",
    formulas: [
      {
        label: "Khẳng định (+)",
        formula: "S + V(nguyên mẫu) / V-s,es",
        exampleEn: "He drinks coffee every morning.",
        exampleVi: "Anh ấy uống cà phê mỗi buổi sáng.",
      },
      {
        label: "Phủ định (-)",
        formula: "S + do not (don't) / does not (doesn't) + V(nguyên mẫu)",
        exampleEn: "They do not like spicy food.",
        exampleVi: "Họ không thích đồ ăn cay.",
      },
      {
        label: "Câu hỏi (?)",
        formula: "Do / Does + S + V(nguyên mẫu)?",
        exampleEn: "Does she live near here?",
        exampleVi: "Cô ấy có sống gần đây không?",
      },
    ],
    commonMistakes: [
      {
        wrong: "He doesn't likes coffee.",
        right: "He doesn't like coffee.",
        note: "Khi đã mượn trợ động từ 'doesn't', động từ chính trở về nguyên mẫu (bỏ 's').",
      },
      {
        wrong: "She go to work by bus.",
        right: "She goes to work by bus.",
        note: "Chủ ngữ 'She' số ít nên động từ 'go' phải thêm '-es' thành 'goes'.",
      },
    ],
    tips: [
      "Dấu hiệu nhận biết: always, usually, often, sometimes, every day/week.",
      "Thêm -es với động từ kết thúc bằng: o, s, ch, x, sh, z (go → goes, watch → watches).",
    ],
  },
  {
    id: "present-continuous",
    order: 7,
    title: "Thì Hiện Tại Tiếp Diễn (Present Continuous)",
    subtitle: "Diễn tả hành động đang diễn ra ngay tại thời điểm nói",
    level: "A1",
    summary:
      "Dùng thì Hiện tại tiếp diễn khi muốn nói ai đó ĐANG làm gì ngay lúc này (now, right now, at the moment) hoặc kế hoạch đã sắp xếp chắc chắn trong tương lai gần.",
    formulas: [
      {
        label: "Khẳng định (+)",
        formula: "S + am / is / are + V-ing",
        exampleEn: "I am learning English right now.",
        exampleVi: "Ngay lúc này tôi đang học tiếng Anh.",
      },
      {
        label: "Phủ định (-)",
        formula: "S + am / is / are + not + V-ing",
        exampleEn: "He is not watching TV at the moment.",
        exampleVi: "Lúc này anh ấy không đang xem TV.",
      },
      {
        label: "Câu hỏi (?)",
        formula: "Am / Is / Are + S + V-ing?",
        exampleEn: "What are you doing?",
        exampleVi: "Bạn đang làm gì thế?",
      },
    ],
    commonMistakes: [
      {
        wrong: "I learning English now.",
        right: "I am learning English now.",
        note: "Luôn phải có 'am/is/are' trước V-ing.",
      },
      {
        wrong: "She is writeing an email.",
        right: "She is writing an email.",
        note: "Động từ kết thúc bằng 'e' câm thì bỏ 'e' trước khi thêm '-ing' (write → writing).",
      },
    ],
    tips: [
      "Dấu hiệu nhận biết: now, right now, at the moment, Look!, Listen!.",
      "Một số động từ chỉ trạng thái thường không dùng V-ing: know, like, want, understand.",
    ],
  },
  {
    id: "wh-questions",
    order: 8,
    title: "Câu hỏi với từ để hỏi (Wh- Questions)",
    subtitle: "Đặt câu hỏi tự nhiên với What, Where, When, Why, Who, How",
    level: "A1",
    summary:
      "Muốn hỏi thông tin cụ thể (cái gì, ở đâu, khi nào, tại sao, như thế nào), ta đặt từ để hỏi lên đầu câu, theo sau là trợ động từ (do/does/did/can) hoặc động từ to be (am/is/are).",
    formulas: [
      {
        label: "Với động từ To Be",
        formula: "Wh-word + am / is / are + S + ...?",
        exampleEn: "Where is the nearest pharmacy?",
        exampleVi: "Hiệu thuốc gần nhất ở đâu?",
      },
      {
        label: "Với động từ thường",
        formula: "Wh-word + do / does / did + S + V(nguyên mẫu)?",
        exampleEn: "What time do you finish work?",
        exampleVi: "Mấy giờ bạn tan làm?",
      },
      {
        label: "Hỏi giá / số lượng",
        formula: "How much (không đếm được / giá tiền) | How many (đếm được số nhiều)",
        exampleEn: "How much does this shirt cost?",
        exampleVi: "Chiếc áo sơ mi này giá bao nhiêu?",
      },
    ],
    commonMistakes: [
      {
        wrong: "Where you live?",
        right: "Where do you live?",
        note: "Câu hỏi với động từ thường ('live') bắt buộc phải mượn trợ động từ 'do/does'.",
      },
      {
        wrong: "How many water do you drink?",
        right: "How much water do you drink?",
        note: "'Water' là danh từ không đếm được nên phải dùng 'How much'.",
      },
    ],
    tips: [
      "What (cái gì) • Where (ở đâu) • When (khi nào) • Why (tại sao) • Who (ai) • How (như thế nào).",
      "Mẹo đặt câu hỏi: luôn đảo trợ động từ / to be lên trước chủ ngữ.",
    ],
  },
  {
    id: "there-is-quantifiers",
    order: 9,
    title: "There is / There are & Some / Any",
    subtitle: "Diễn tả sự tồn tại ('có cái gì đó ở đâu') và số lượng cơ bản",
    level: "A1",
    summary:
      "Dùng 'There is' với danh từ số ít hoặc không đếm được, và 'There are' với danh từ số nhiều. Dùng 'some' trong câu khẳng định / lời mời lịch sự, và 'any' trong câu phủ định / câu hỏi.",
    formulas: [
      {
        label: "There is (Số ít / Không đếm được)",
        formula: "There is + a/an + N(số ít) / N(không đếm được)",
        exampleEn: "There is a nice coffee shop near my house.",
        exampleVi: "Có một quán cà phê khá đẹp gần nhà tôi.",
      },
      {
        label: "There are (Số nhiều)",
        formula: "There are + số đếm / some / many + N(số nhiều)",
        exampleEn: "There are ten lessons in this course.",
        exampleVi: "Có mười bài học trong khóa học này.",
      },
      {
        label: "Some vs Any",
        formula: "Khẳng định (+) → some | Phủ định (-) & Hỏi (?) → any",
        exampleEn: "I do not have any cash right now.",
        exampleVi: "Lúc này tôi không có chút tiền mặt nào.",
      },
    ],
    commonMistakes: [
      {
        wrong: "Have a restaurant near here.",
        right: "There is a restaurant near here.",
        note: "Trong tiếng Anh, 'có một cái gì đó ở đâu' dùng 'There is/are', không dịch thẳng là 'Have'.",
      },
      {
        wrong: "There is many people here.",
        right: "There are many people here.",
        note: "'People' là danh từ số nhiều nên phải dùng 'There are'.",
      },
    ],
    tips: [
      "Ngoại lệ của 'some': dùng 'some' trong câu mời hoặc nhờ lịch sự (Would you like some water?).",
      "A lot of / Lots of dùng được cho cả danh từ đếm được và không đếm được.",
    ],
  },
  {
    id: "modal-verbs",
    order: 10,
    title: "Động từ khuyết thiếu (Can / Should / Must)",
    subtitle: "Nói về khả năng, lời khuyên và điều bắt buộc",
    level: "A1",
    summary:
      "Can (có thể), Should (nên) và Must (phải) là 3 động từ khuyết thiếu thông dụng nhất. Điểm dễ nhớ nhất: sau chúng, động từ chính LUÔN ở dạng nguyên mẫu (không chia -s/-es, không có 'to').",
    formulas: [
      {
        label: "CAN (Khả năng / Xin phép)",
        formula: "S + can / cannot (can't) + V(nguyên mẫu)",
        exampleEn: "I can speak a little English.",
        exampleVi: "Tôi có thể nói một chút tiếng Anh.",
      },
      {
        label: "SHOULD (Lời khuyên)",
        formula: "S + should / shouldn't + V(nguyên mẫu)",
        exampleEn: "You should practice English every day.",
        exampleVi: "Bạn nên luyện tập tiếng Anh mỗi ngày.",
      },
      {
        label: "MUST (Bắt buộc / Quy định)",
        formula: "S + must / mustn't + V(nguyên mẫu)",
        exampleEn: "You must wear a helmet when riding a motorbike.",
        exampleVi: "Bạn phải đội mũ bảo hiểm khi đi xe máy.",
      },
    ],
    commonMistakes: [
      {
        wrong: "She can to swim very well.",
        right: "She can swim very well.",
        note: "Sau 'can / should / must' KHÔNG thêm 'to'.",
      },
      {
        wrong: "He musts finish the report today.",
        right: "He must finish the report today.",
        note: "Động từ khuyết thiếu không bao giờ thêm '-s' dù chủ ngữ là He/She/It.",
      },
    ],
    tips: [
      "Để nhờ vả lịch sự hơn 'Can you...?', bạn hãy dùng 'Could you...?' (Could you help me?).",
      "'Mustn't' nghĩa là CẤM làm, còn 'don't have to' nghĩa là không cần thiết phải làm.",
    ],
  },

  // ================= A2: SƠ TRUNG CẤP =================
  {
    id: "prepositions-in-on-at",
    order: 11,
    title: "Giới từ In / On / At",
    subtitle: "Quy tắc hình tam giác giúp nhớ nhanh thời gian & địa điểm",
    level: "A2",
    summary:
      "Nhớ theo kích thước từ RỘNG đến HẸP: IN (rộng nhất: năm, tháng, thành phố) → ON (vừa: ngày, thứ, bề mặt) → AT (cụ thể nhất: giờ chính xác, địa điểm cụ thể).",
    formulas: [
      {
        label: "IN (Rộng)",
        formula: "Tháng, năm, mùa, buổi trong ngày / Đất nước, thành phố",
        exampleEn: "My birthday is in May. I live in Vietnam.",
        exampleVi: "Sinh nhật tôi vào tháng 5. Tôi sống ở Việt Nam.",
      },
      {
        label: "ON (Trung bình)",
        formula: "Thứ trong tuần, ngày cụ thể / Trên bề mặt, tên đường",
        exampleEn: "We have a meeting on Monday.",
        exampleVi: "Chúng tôi có cuộc họp vào thứ Hai.",
      },
      {
        label: "AT (Cụ thể)",
        formula: "Giờ cụ thể, ban đêm / Địa điểm xác định (home, work, school)",
        exampleEn: "The class starts at 8:00 AM.",
        exampleVi: "Lớp học bắt đầu lúc 8 giờ sáng.",
      },
    ],
    commonMistakes: [
      {
        wrong: "See you in Monday!",
        right: "See you on Monday!",
        note: "Thứ trong tuần luôn dùng 'on', không dùng 'in'.",
      },
      {
        wrong: "I wake up in 7 AM.",
        right: "I wake up at 7 AM.",
        note: "Giờ cụ thể luôn dùng 'at'.",
      },
    ],
    tips: [
      "Ngoại lệ hay gặp: in the morning / afternoon / evening, nhưng lại dùng AT night.",
      "Mẹo nhớ nhanh: IN năm tháng — ON thứ ngày — AT giờ giấc.",
    ],
  },
  {
    id: "past-simple",
    order: 12,
    title: "Thì Quá Khứ Đơn (Past Simple)",
    subtitle: "Kể lại sự việc đã xảy ra và kết thúc trong quá khứ",
    level: "A2",
    summary:
      "Dùng khi nói về sự việc đã xong trong quá khứ (yesterday, last week, two days ago). Động từ có quy tắc thêm '-ed' (work → worked); động từ bất quy tắc cần nhớ cột 2 (go → went, eat → ate).",
    formulas: [
      {
        label: "Khẳng định (+)",
        formula: "S + V-ed / V2",
        exampleEn: "We visited Da Nang last summer.",
        exampleVi: "Mùa hè năm ngoái chúng tôi đã đi thăm Đà Nẵng.",
      },
      {
        label: "Phủ định (-)",
        formula: "S + did not (didn't) + V(nguyên mẫu)",
        exampleEn: "I did not go to work yesterday.",
        exampleVi: "Hôm qua tôi đã không đi làm.",
      },
      {
        label: "Câu hỏi (?)",
        formula: "Did + S + V(nguyên mẫu)?",
        exampleEn: "Did you finish your homework?",
        exampleVi: "Bạn đã làm xong bài tập về nhà chưa?",
      },
    ],
    commonMistakes: [
      {
        wrong: "Did you went to the party?",
        right: "Did you go to the party?",
        note: "Đã có trợ động từ 'Did' thì động từ chính luôn ở dạng nguyên mẫu ('go').",
      },
      {
        wrong: "I buyed a new book yesterday.",
        right: "I bought a new book yesterday.",
        note: "'buy' là động từ bất quy tắc, quá khứ là 'bought'.",
      },
    ],
    tips: [
      "Dấu hiệu nhận biết: yesterday, last night/week/year, ... ago, in 2020.",
      "To be ở quá khứ: I/He/She/It → was | You/We/They → were.",
    ],
  },
  {
    id: "past-continuous",
    order: 13,
    title: "Quá Khứ Tiếp Diễn (Past Continuous)",
    subtitle: "Diễn tả hành động đang diễn ra tại 1 thời điểm trong quá khứ",
    level: "A2",
    summary:
      "Dùng để kể một việc ĐANG xảy ra trong quá khứ (at 8 PM yesterday) hoặc một việc đang diễn ra (Past Continuous) thì việc khác xen vào (Past Simple) với 'when / while'.",
    formulas: [
      {
        label: "Khẳng định (+)",
        formula: "S + was / were + V-ing",
        exampleEn: "I was studying English at 9 PM last night.",
        exampleVi: "Lúc 9 giờ tối qua tôi đang học tiếng Anh.",
      },
      {
        label: "Hành động xen vào (When / While)",
        formula: "S + was/were + V-ing + when + S + V-ed/V2",
        exampleEn: "I was cooking dinner when my friend called.",
        exampleVi: "Tôi đang nấu bữa tối thì bạn tôi gọi điện.",
      },
      {
        label: "Hai việc song song",
        formula: "While + S + was/were + V-ing, S + was/were + V-ing",
        exampleEn: "While I was reading, my sister was listening to music.",
        exampleVi: "Trong lúc tôi đang đọc sách thì em gái tôi đang nghe nhạc.",
      },
    ],
    commonMistakes: [
      {
        wrong: "They was playing football at 5 PM.",
        right: "They were playing football at 5 PM.",
        note: "Chủ ngữ số nhiều 'They' luôn đi với 'were', không dùng 'was'.",
      },
      {
        wrong: "I was sleep when you arrived.",
        right: "I was sleeping when you arrived.",
        note: "Quá khứ tiếp diễn luôn dùng V-ing ('was sleeping').",
      },
    ],
    tips: [
      "Hành động nền kéo dài → Past Continuous (was/were + V-ing); hành động ngắn cắt ngang → Past Simple.",
      "I/He/She/It → was | You/We/They → were.",
    ],
  },
  {
    id: "future-will-going-to",
    order: 14,
    title: "Tương lai: Will vs Be Going To",
    subtitle: "Phân biệt quyết định tức thì và kế hoạch đã dự định trước",
    level: "A2",
    summary:
      "Cả 'will' và 'be going to' đều nói về tương lai, nhưng khác nhau về ngữ cảnh: dùng 'will' cho quyết định nảy ra ngay lúc nói, lời hứa hoặc dự đoán; dùng 'be going to' cho kế hoạch đã lên lịch từ trước.",
    formulas: [
      {
        label: "WILL (Quyết định tức thì / Lời hứa)",
        formula: "S + will / won't + V(nguyên mẫu)",
        exampleEn: "Do not worry, I will help you carry that bag.",
        exampleVi: "Đừng lo, tôi sẽ giúp bạn xách chiếc túi đó.",
      },
      {
        label: "BE GOING TO (Kế hoạch có sẵn)",
        formula: "S + am / is / are + going to + V(nguyên mẫu)",
        exampleEn: "We are going to travel to Phu Quoc next month.",
        exampleVi: "Tháng tới chúng tôi dự định đi du lịch Phú Quốc.",
      },
      {
        label: "Câu hỏi tương lai",
        formula: "Will + S + V? | Am/Is/Are + S + going to + V?",
        exampleEn: "What are you going to do this weekend?",
        exampleVi: "Cuối tuần này bạn định làm gì?",
      },
    ],
    commonMistakes: [
      {
        wrong: "I going to visit my parents tomorrow.",
        right: "I am going to visit my parents tomorrow.",
        note: "Luôn phải có 'am / is / are' trước 'going to'.",
      },
      {
        wrong: "She will goes to the meeting.",
        right: "She will go to the meeting.",
        note: "Sau 'will', động từ luôn ở dạng nguyên mẫu ('go').",
      },
    ],
    tips: [
      "Dạng viết tắt phổ biến: I will → I'll | will not → won't.",
      "Nhìn trời mây đen sắp mưa (có dấu hiệu rõ ràng): dùng 'It is going to rain'.",
    ],
  },
  {
    id: "comparatives-superlatives",
    order: 15,
    title: "So sánh hơn & So sánh nhất",
    subtitle: "So sánh 2 sự vật (bigger / more expensive) và nhất trong nhóm",
    level: "A2",
    summary:
      "Tính từ ngắn (1 âm tiết như tall, cheap, fast) thêm '-er' (so sánh hơn) và 'the ...-est' (so sánh nhất). Tính từ dài (2 âm tiết trở lên như expensive, important) dùng 'more ...' và 'the most ...'.",
    formulas: [
      {
        label: "So sánh hơn (2 đối tượng)",
        formula: "Adj ngắn + -er + than | more + Adj dài + than",
        exampleEn: "This laptop is faster and more useful than my old one.",
        exampleVi: "Chiếc laptop này nhanh hơn và hữu ích hơn chiếc cũ của tôi.",
      },
      {
        label: "So sánh nhất (từ 3 đối tượng trở lên)",
        formula: "the + Adj ngắn + -est | the most + Adj dài",
        exampleEn: "English is one of the most popular languages in the world.",
        exampleVi: "Tiếng Anh là một trong những ngôn ngữ phổ biến nhất thế giới.",
      },
      {
        label: "Bất quy tắc hay gặp",
        formula: "good → better → the best | bad → worse → the worst",
        exampleEn: "Practice is the best way to improve.",
        exampleVi: "Luyện tập là cách tốt nhất để tiến bộ.",
      },
    ],
    commonMistakes: [
      {
        wrong: "This phone is more cheaper than that one.",
        right: "This phone is cheaper than that one.",
        note: "Không dùng đồng thời cả 'more' và đuôi '-er'.",
      },
      {
        wrong: "He is the most good player.",
        right: "He is the best player.",
        note: "'good' là tính từ bất quy tắc → so sánh nhất là 'the best'.",
      },
    ],
    tips: [
      "Tính từ kết thúc bằng '-y' (easy, happy, busy) đổi 'y' thành 'i' rồi thêm -er/-est: easier, happiest.",
      "So sánh nhất luôn có 'the' đứng trước (the biggest, the most expensive).",
    ],
  },

  // ================= B1: TRUNG CẤP =================
  {
    id: "present-perfect",
    order: 16,
    title: "Thì Hiện Tại Hoàn Thành (Present Perfect)",
    subtitle: "Nói về trải nghiệm, việc kéo dài tới hiện tại và kết quả vừa xảy ra",
    level: "B1",
    summary:
      "Thì Hiện tại hoàn thành nối quá khứ với hiện tại: diễn tả trải nghiệm (ever/never), hành động bắt đầu từ quá khứ và vẫn tiếp diễn đến nay (for/since), hoặc việc vừa xảy ra còn ảnh hưởng tới hiện tại (just/already/yet).",
    formulas: [
      {
        label: "Khẳng định (+)",
        formula: "S + have / has + V3 / V-ed",
        exampleEn: "I have lived in Hanoi for five years.",
        exampleVi: "Tôi đã sống ở Hà Nội được năm năm rồi (và hiện vẫn sống ở đó).",
      },
      {
        label: "Phủ định (-)",
        formula: "S + haven't / hasn't + V3 / V-ed",
        exampleEn: "She has not finished her report yet.",
        exampleVi: "Cô ấy vẫn chưa hoàn thành báo cáo.",
      },
      {
        label: "Câu hỏi trải nghiệm (?)",
        formula: "Have / Has + S + ever + V3 / V-ed?",
        exampleEn: "Have you ever visited Japan?",
        exampleVi: "Bạn đã từng đến thăm Nhật Bản bao giờ chưa?",
      },
    ],
    commonMistakes: [
      {
        wrong: "I have seen him yesterday.",
        right: "I saw him yesterday.",
        note: "Khi có mốc thời gian cụ thể đã kết thúc ('yesterday', 'in 2022'), phải dùng Quá khứ đơn, không dùng Hiện tại hoàn thành.",
      },
      {
        wrong: "She has work here since 2021.",
        right: "She has worked here since 2021.",
        note: "Sau 'have/has' bắt buộc dùng phân từ 2 (V3 / V-ed).",
      },
    ],
    tips: [
      "FOR + khoảng thời gian (for 3 years, for 2 weeks) | SINCE + mốc thời gian (since 2020, since Monday).",
      "Phân biệt nhanh: Quá khứ đơn = đã chấm dứt | Hiện tại hoàn thành = còn liên quan đến hiện tại.",
    ],
  },
  {
    id: "gerund-vs-infinitive",
    order: 17,
    title: "Danh động từ (V-ing) vs To-V",
    subtitle: "Biết khi nào động từ theo sau là doing (enjoy doing) hay to do (want to do)",
    level: "B1",
    summary:
      "Khi hai động từ đứng liền nhau, động từ thứ hai phải chia dạng V-ing hoặc To-V tùy thuộc vào động từ đứng trước (hoặc đứng sau giới từ thì luôn dùng V-ing).",
    formulas: [
      {
        label: "Nhóm đi với V-ing",
        formula: "enjoy / finish / avoid / keep / suggest / mind + V-ing",
        exampleEn: "I enjoy listening to English podcasts.",
        exampleVi: "Tôi thích nghe các podcast tiếng Anh.",
      },
      {
        label: "Nhóm đi với To-V",
        formula: "want / decide / plan / hope / promise / need + to + V",
        exampleEn: "She decided to study abroad next year.",
        exampleVi: "Cô ấy đã quyết định đi du học vào năm sau.",
      },
      {
        label: "Sau giới từ luôn là V-ing",
        formula: "in / on / at / of / about / before / after + V-ing",
        exampleEn: "Thank you for helping me today.",
        exampleVi: "Cảm ơn bạn vì đã giúp đỡ tôi hôm nay.",
      },
    ],
    commonMistakes: [
      {
        wrong: "I enjoy to read books.",
        right: "I enjoy reading books.",
        note: "Động từ 'enjoy' luôn đi với V-ing.",
      },
      {
        wrong: "I am interested in learn English.",
        right: "I am interested in learning English.",
        note: "Sau giới từ ('in', 'for', 'about'...) động từ luôn phải thêm '-ing'.",
      },
    ],
    tips: [
      "Mẹo hay: 'stop doing' = dừng hẳn việc đó lại | 'stop to do' = dừng lại để làm việc khác.",
      "V-ing cũng có thể đứng đầu câu làm chủ ngữ: 'Learning English is fun.'",
    ],
  },
  {
    id: "conditionals",
    order: 18,
    title: "Câu điều kiện (Loại 0, 1, 2)",
    subtitle: "Diễn tả giả thiết 'Nếu... thì...' cho sự thật, tương lai và điều không có thật",
    level: "B1",
    summary:
      "Câu điều kiện gồm 2 vế: vế điều kiện (If...) và vế kết quả. Loại 0 nói về sự thật hiển nhiên, Loại 1 nói về khả năng có thật ở tương lai, Loại 2 nói về giả định trái với hiện tại.",
    formulas: [
      {
        label: "Loại 0 (Sự thật hiển nhiên)",
        formula: "If + Hiện tại đơn, Hiện tại đơn",
        exampleEn: "If you heat ice, it melts.",
        exampleVi: "Nếu bạn đun nóng đá, nó sẽ tan chảy.",
      },
      {
        label: "Loại 1 (Có thể xảy ra ở tương lai)",
        formula: "If + Hiện tại đơn, S + will / can + V",
        exampleEn: "If it rains tomorrow, we will stay at home.",
        exampleVi: "Nếu ngày mai trời mưa, chúng tôi sẽ ở nhà.",
      },
      {
        label: "Loại 2 (Giả định không có thật ở hiện tại)",
        formula: "If + Quá khứ đơn (were), S + would / could + V",
        exampleEn: "If I had more free time, I would travel more.",
        exampleVi: "Nếu tôi có nhiều thời gian rảnh hơn, tôi sẽ đi du lịch nhiều hơn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "If it will rain tomorrow, I will stay home.",
        right: "If it rains tomorrow, I will stay home.",
        note: "Trong mệnh đề 'If' của câu điều kiện loại 1 KHÔNG dùng 'will', chỉ chia Hiện tại đơn.",
      },
      {
        wrong: "If I am you, I would take that job.",
        right: "If I were you, I would take that job.",
        note: "Câu điều kiện loại 2 dùng 'were' cho mọi chủ ngữ ('If I were you...').",
      },
    ],
    tips: [
      "Khi mệnh đề 'If' đứng đầu câu thì có dấu phẩy (,) ngăn cách; nếu đặt 'If' ở giữa thì không cần dấu phẩy.",
      "Unless = If ... not (trừ khi).",
    ],
  },
  {
    id: "passive-voice",
    order: 19,
    title: "Câu bị động (Passive Voice)",
    subtitle: "Nhấn mạnh vào đối tượng chịu tác động — rất hay gặp trong đọc hiểu & công việc",
    level: "B1",
    summary:
      "Dùng câu bị động khi bạn muốn nhấn mạnh vào hành động hoặc kết quả hơn là ai đã làm việc đó. Công thức cốt lõi ở mọi thì chỉ cần nhớ đúng 1 quy tắc: BE (chia theo thì) + V3/V-ed.",
    formulas: [
      {
        label: "Bị động Hiện tại đơn",
        formula: "S + am / is / are + V3 / V-ed",
        exampleEn: "English is spoken all over the world.",
        exampleVi: "Tiếng Anh được nói trên khắp thế giới.",
      },
      {
        label: "Bị động Quá khứ đơn",
        formula: "S + was / were + V3 / V-ed",
        exampleEn: "This website was built with Next.js.",
        exampleVi: "Trang web này được xây dựng bằng Next.js.",
      },
      {
        label: "Bị động Tương lai / Modal",
        formula: "S + will / can / must + be + V3 / V-ed",
        exampleEn: "The report will be sent before Friday.",
        exampleVi: "Báo cáo sẽ được gửi trước thứ Sáu.",
      },
    ],
    commonMistakes: [
      {
        wrong: "The email sent yesterday.",
        right: "The email was sent yesterday.",
        note: "Email không tự gửi được → phải dùng bị động 'was sent' (có 'be' + V3).",
      },
      {
        wrong: "English is speak in many countries.",
        right: "English is spoken in many countries.",
        note: "Bị động luôn dùng cột 3 (V3: speak → spoken).",
      },
    ],
    tips: [
      "Nếu muốn nêu người thực hiện hành động, thêm 'by + tác nhân' ở cuối câu.",
      "Nhớ công thức vàng: BỊ ĐỘNG = BE + V3/V-ed (chỉ đổi thì của chữ BE).",
    ],
  },
  {
    id: "relative-clauses-connectors",
    order: 20,
    title: "Mệnh đề quan hệ & Từ nối (Connectors)",
    subtitle: "Ghép 2 câu đơn thành 1 câu mạch lạc với who, which, that, because, although",
    level: "B1",
    summary:
      "Để nói và viết tiếng Anh tự nhiên như người bản xứ, bạn cần biết nối ý bằng đại từ quan hệ (who cho người, which cho vật, that cho cả hai, where cho nơi chốn) và từ nối chỉ nguyên nhân/tương phản.",
    formulas: [
      {
        label: "Đại từ quan hệ (Who / Which / That)",
        formula: "Danh từ + who (người) / which (vật) / that + mệnh đề bổ nghĩa",
        exampleEn: "The teacher who taught us yesterday is very kind.",
        exampleVi: "Cô giáo người đã dạy chúng tôi hôm qua rất tốt bụng.",
      },
      {
        label: "Nguyên nhân – Kết quả",
        formula: "because + mệnh đề | so + kết quả | because of + Danh từ",
        exampleEn: "I stayed home because it was raining heavily.",
        exampleVi: "Tôi đã ở nhà vì trời đang mưa rất to.",
      },
      {
        label: "Tương phản (Mặc dù / Tuy nhiên)",
        formula: "Although + mệnh đề, mệnh đề | Câu 1. However, Câu 2.",
        exampleEn: "Although English was hard at first, I kept practicing.",
        exampleVi: "Mặc dù tiếng Anh ban đầu khó, tôi vẫn tiếp tục luyện tập.",
      },
    ],
    commonMistakes: [
      {
        wrong: "Although it rained, but we still went out.",
        right: "Although it rained, we still went out.",
        note: "Trong tiếng Anh KHÔNG dùng đồng thời cả 'Although' và 'but' trong cùng 1 câu.",
      },
      {
        wrong: "The book who I bought is very useful.",
        right: "The book which (that) I bought is very useful.",
        note: "'The book' là vật → dùng 'which' hoặc 'that', không dùng 'who'.",
      },
    ],
    tips: [
      "Tương tự 'Although/but', cũng KHÔNG dùng đồng thời cả 'Because' và 'so' trong cùng 1 câu.",
      "Dùng 'where' cho nơi chốn: 'This is the cafe where we first met.'",
    ],
  },
];
