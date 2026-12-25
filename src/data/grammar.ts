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
    id: "present-simple",
    order: 2,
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
    order: 3,
    title: "Thì Hiện Tại Tiếp Diễn (Present Continuous)",
    subtitle: "Diễn tả hành động đang diễn ra ngay tại thời điểm nói",
    level: "A1",
    summary:
      "Dùng thì Hiện tại tiếp diễn khi muốn nói ai đó ĐANG làm gì ngay lúc này (now, right now, at the moment) hoặc kế hoạch chắc chắn trong tương lai gần.",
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
      "Một số từ chỉ cảm xúc/nhận thức thường không dùng V-ing: know, like, want, understand.",
    ],
  },
  {
    id: "past-simple",
    order: 4,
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
    id: "prepositions-in-on-at",
    order: 5,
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
];
