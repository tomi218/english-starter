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

export interface GrammarLesson {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  level: "A1" | "A2";
  summary: string;
  formulas: GrammarFormula[];
  commonMistakes: GrammarMistake[];
  tips: string[];
}

export const GRAMMAR_LESSONS: GrammarLesson[] = [
  {
    id: "to-be",
    order: 1,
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
    order: 2,
    title: "Đại từ & Tính từ sở hữu",
    subtitle: "Phân biệt I / me / my, he / him / his để ghép câu không bị nhầm",
    level: "A1",
    summary:
      "Trong tiếng Anh, đại từ đổi dạng tùy vị trí trong câu: đứng đầu câu làm chủ ngữ (I, you, he, she, we, they), đứng sau động từ/giới từ làm tân ngữ (me, you, him, her, us, them), và đứng trước danh từ để chỉ sở hữu (my, your, his, her, our, their).",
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
    order: 3,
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
        note: "'child' là danh từ bất quy tắc: số nhiều là 'children' (tương tự: person → people, man → men).",
      },
    ],
    tips: [
      "Xét theo ÂM ĐỌC chứ không chỉ nhìn chữ cái: an hour (/ˈaʊər/), a uniform (/ˈjuː.nɪ.fɔːrm/).",
      "Không dùng a/an với danh từ không đếm được (water, coffee, advice, luggage).",
    ],
  },
  {
    id: "present-simple",
    order: 4,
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
    order: 5,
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
    order: 6,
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
    order: 7,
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
    order: 8,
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
  {
    id: "prepositions-in-on-at",
    order: 9,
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
    order: 10,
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
    id: "future-will-going-to",
    order: 11,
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
    order: 12,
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
];
