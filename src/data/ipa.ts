export interface IpaSound {
  symbol: string;
  group: "monophthong" | "diphthong" | "consonant";
  subGroup: string;
  tipVi: string;
  examples: { word: string; phonetic: string; meaning: string }[];
}

export interface IrregularVerb {
  v1: string;
  v2: string;
  v3: string;
  meaning: string;
}

export const IPA_SOUNDS: IpaSound[] = [
  // 12 Monophthongs (Nguyên âm đơn)
  {
    symbol: "iː",
    group: "monophthong",
    subGroup: "Nguyên âm dài",
    tipVi: "Đọc như 'i' kéo dài, khóe miệng căng sang hai bên như đang cười.",
    examples: [
      { word: "see", phonetic: "/siː/", meaning: "nhìn thấy" },
      { word: "tea", phonetic: "/tiː/", meaning: "trà" },
    ],
  },
  {
    symbol: "ɪ",
    group: "monophthong",
    subGroup: "Nguyên âm ngắn",
    tipVi: "Âm 'i' ngắn và thả lỏng miệng, hơi lai giữa 'i' và 'ê'.",
    examples: [
      { word: "sit", phonetic: "/sɪt/", meaning: "ngồi" },
      { word: "fish", phonetic: "/fɪʃ/", meaning: "con cá" },
    ],
  },
  {
    symbol: "uː",
    group: "monophthong",
    subGroup: "Nguyên âm dài",
    tipVi: "Chu môi tròn và đọc 'u' kéo dài.",
    examples: [
      { word: "food", phonetic: "/fuːd/", meaning: "đồ ăn" },
      { word: "blue", phonetic: "/bluː/", meaning: "màu xanh dương" },
    ],
  },
  {
    symbol: "ʊ",
    group: "monophthong",
    subGroup: "Nguyên âm ngắn",
    tipVi: "Âm 'u' ngắn, môi hơi tròn nhưng thả lỏng (giữa 'u' và 'ư').",
    examples: [
      { word: "book", phonetic: "/bʊk/", meaning: "quyển sách" },
      { word: "good", phonetic: "/ɡʊd/", meaning: "tốt" },
    ],
  },
  {
    symbol: "e",
    group: "monophthong",
    subGroup: "Nguyên âm ngắn",
    tipVi: "Đọc gọn như chữ 'e' trong tiếng Việt.",
    examples: [
      { word: "bed", phonetic: "/bed/", meaning: "cái giường" },
      { word: "pen", phonetic: "/pen/", meaning: "cây bút" },
    ],
  },
  {
    symbol: "ə",
    group: "monophthong",
    subGroup: "Nguyên âm ngắn (Schwa)",
    tipVi: "Âm 'ơ' rất nhẹ và ngắn — âm phổ biến nhất trong tiếng Anh, xuất hiện ở âm tiết không nhấn.",
    examples: [
      { word: "about", phonetic: "/əˈbaʊt/", meaning: "về" },
      { word: "teacher", phonetic: "/ˈtiː.tʃər/", meaning: "giáo viên" },
    ],
  },
  {
    symbol: "ɜː",
    group: "monophthong",
    subGroup: "Nguyên âm dài",
    tipVi: "Đọc như 'ơ' kéo dài, hơi cong đầu lưỡi nhẹ.",
    examples: [
      { word: "bird", phonetic: "/bɜːrd/", meaning: "con chim" },
      { word: "work", phonetic: "/wɜːrk/", meaning: "làm việc" },
    ],
  },
  {
    symbol: "ɔː",
    group: "monophthong",
    subGroup: "Nguyên âm dài",
    tipVi: "Tròn môi và đọc 'o' kéo dài.",
    examples: [
      { word: "door", phonetic: "/dɔːr/", meaning: "cánh cửa" },
      { word: "water", phonetic: "/ˈwɔː.tər/", meaning: "nước" },
    ],
  },
  {
    symbol: "æ",
    group: "monophthong",
    subGroup: "Nguyên âm ngắn (A bẹt)",
    tipVi: "Mở rộng miệng như đọc 'a' nhưng phát ra âm lai giữa 'a' và 'e'.",
    examples: [
      { word: "cat", phonetic: "/kæt/", meaning: "con mèo" },
      { word: "happy", phonetic: "/ˈhæp.i/", meaning: "vui vẻ" },
    ],
  },
  {
    symbol: "ʌ",
    group: "monophthong",
    subGroup: "Nguyên âm ngắn",
    tipVi: "Đọc gọn, dứt khoát như chữ 'ă' hoặc 'ơ' ngắn.",
    examples: [
      { word: "cup", phonetic: "/kʌp/", meaning: "cái cốc" },
      { word: "love", phonetic: "/lʌv/", meaning: "yêu thương" },
    ],
  },
  {
    symbol: "ɑː",
    group: "monophthong",
    subGroup: "Nguyên âm dài",
    tipVi: "Mở miệng rộng và đọc 'a' sâu, kéo dài.",
    examples: [
      { word: "car", phonetic: "/kɑːr/", meaning: "xe ô tô" },
      { word: "father", phonetic: "/ˈfɑː.ðər/", meaning: "bố" },
    ],
  },
  {
    symbol: "ɒ",
    group: "monophthong",
    subGroup: "Nguyên âm ngắn",
    tipVi: "Đọc 'o' ngắn, mở miệng hơi rộng (Anh-Anh đọc rõ 'o', Anh-Mỹ gần /ɑː/).",
    examples: [
      { word: "hot", phonetic: "/hɒt/", meaning: "nóng" },
      { word: "coffee", phonetic: "/ˈkɒf.i/", meaning: "cà phê" },
    ],
  },

  // 8 Diphthongs (Nguyên âm đôi)
  {
    symbol: "eɪ",
    group: "diphthong",
    subGroup: "Nguyên âm đôi",
    tipVi: "Lướt nhanh từ 'e' sang 'i' (gần như 'ây').",
    examples: [
      { word: "day", phonetic: "/deɪ/", meaning: "ngày" },
      { word: "name", phonetic: "/neɪm/", meaning: "tên" },
    ],
  },
  {
    symbol: "aɪ",
    group: "diphthong",
    subGroup: "Nguyên âm đôi",
    tipVi: "Lướt từ 'a' sang 'i' (như 'ai' tiếng Việt).",
    examples: [
      { word: "time", phonetic: "/taɪm/", meaning: "thời gian" },
      { word: "nice", phonetic: "/naɪs/", meaning: "đẹp, tốt" },
    ],
  },
  {
    symbol: "ɔɪ",
    group: "diphthong",
    subGroup: "Nguyên âm đôi",
    tipVi: "Lướt từ 'o' sang 'i' (như 'oi' tiếng Việt).",
    examples: [
      { word: "boy", phonetic: "/bɔɪ/", meaning: "cậu bé" },
      { word: "voice", phonetic: "/vɔɪs/", meaning: "giọng nói" },
    ],
  },
  {
    symbol: "aʊ",
    group: "diphthong",
    subGroup: "Nguyên âm đôi",
    tipVi: "Lướt từ 'a' sang 'u' (như 'ao' tiếng Việt).",
    examples: [
      { word: "house", phonetic: "/haʊs/", meaning: "ngôi nhà" },
      { word: "now", phonetic: "/naʊ/", meaning: "bây giờ" },
    ],
  },
  {
    symbol: "oʊ",
    group: "diphthong",
    subGroup: "Nguyên âm đôi",
    tipVi: "Lướt từ 'ô/ơ' sang 'u' (Anh-Anh ký hiệu /əʊ/).",
    examples: [
      { word: "go", phonetic: "/ɡoʊ/", meaning: "đi" },
      { word: "phone", phonetic: "/foʊn/", meaning: "điện thoại" },
    ],
  },
  {
    symbol: "ɪə",
    group: "diphthong",
    subGroup: "Nguyên âm đôi",
    tipVi: "Lướt từ 'i' sang 'ơ' (gần như 'ia').",
    examples: [
      { word: "near", phonetic: "/nɪər/", meaning: "gần" },
      { word: "hear", phonetic: "/hɪər/", meaning: "nghe" },
    ],
  },
  {
    symbol: "eə",
    group: "diphthong",
    subGroup: "Nguyên âm đôi",
    tipVi: "Lướt từ 'e' sang 'ơ'.",
    examples: [
      { word: "care", phonetic: "/keər/", meaning: "quan tâm" },
      { word: "where", phonetic: "/weər/", meaning: "ở đâu" },
    ],
  },
  {
    symbol: "ʊə",
    group: "diphthong",
    subGroup: "Nguyên âm đôi",
    tipVi: "Lướt từ 'u' sang 'ơ' (gần như 'ua').",
    examples: [
      { word: "tour", phonetic: "/tʊər/", meaning: "chuyến du lịch" },
      { word: "sure", phonetic: "/ʃʊər/", meaning: "chắc chắn" },
    ],
  },

  // 24 Consonants (Phụ âm)
  {
    symbol: "p",
    group: "consonant",
    subGroup: "Vô thanh (bật hơi)",
    tipVi: "Mím hai môi rồi bật mạnh luồng hơi ra, cổ họng không rung.",
    examples: [
      { word: "pen", phonetic: "/pen/", meaning: "cây bút" },
      { word: "happy", phonetic: "/ˈhæp.i/", meaning: "vui vẻ" },
    ],
  },
  {
    symbol: "b",
    group: "consonant",
    subGroup: "Hữu thanh",
    tipVi: "Khẩu hình giống /p/ nhưng cổ họng rung lên (như 'b').",
    examples: [
      { word: "book", phonetic: "/bʊk/", meaning: "sách" },
      { word: "job", phonetic: "/dʒɒb/", meaning: "công việc" },
    ],
  },
  {
    symbol: "t",
    group: "consonant",
    subGroup: "Vô thanh (bật hơi)",
    tipVi: "Đặt đầu lưỡi sau răng cửa trên, bật hơi gọn, không rung cổ họng.",
    examples: [
      { word: "tea", phonetic: "/tiː/", meaning: "trà" },
      { word: "cat", phonetic: "/kæt/", meaning: "con mèo" },
    ],
  },
  {
    symbol: "d",
    group: "consonant",
    subGroup: "Hữu thanh",
    tipVi: "Khẩu hình giống /t/ nhưng rung cổ họng (như 'đ').",
    examples: [
      { word: "day", phonetic: "/deɪ/", meaning: "ngày" },
      { word: "read", phonetic: "/riːd/", meaning: "đọc" },
    ],
  },
  {
    symbol: "k",
    group: "consonant",
    subGroup: "Vô thanh (bật hơi)",
    tipVi: "Nâng cuống lưỡi rồi bật hơi ra như 'kh/c' nhẹ, không rung cổ.",
    examples: [
      { word: "key", phonetic: "/kiː/", meaning: "chìa khóa" },
      { word: "milk", phonetic: "/mɪlk/", meaning: "sữa" },
    ],
  },
  {
    symbol: "ɡ",
    group: "consonant",
    subGroup: "Hữu thanh",
    tipVi: "Khẩu hình giống /k/ nhưng rung cổ họng (như 'g').",
    examples: [
      { word: "go", phonetic: "/ɡoʊ/", meaning: "đi" },
      { word: "big", phonetic: "/bɪɡ/", meaning: "to lớn" },
    ],
  },
  {
    symbol: "f",
    group: "consonant",
    subGroup: "Vô thanh",
    tipVi: "Răng cửa trên chạm nhẹ môi dưới, thổi hơi ra (như 'ph').",
    examples: [
      { word: "food", phonetic: "/fuːd/", meaning: "đồ ăn" },
      { word: "life", phonetic: "/laɪf/", meaning: "cuộc sống" },
    ],
  },
  {
    symbol: "v",
    group: "consonant",
    subGroup: "Hữu thanh",
    tipVi: "Giống /f/ nhưng rung cổ họng (như 'v').",
    examples: [
      { word: "very", phonetic: "/ˈver.i/", meaning: "rất" },
      { word: "love", phonetic: "/lʌv/", meaning: "yêu" },
    ],
  },
  {
    symbol: "θ",
    group: "consonant",
    subGroup: "Vô thanh (TH thổi)",
    tipVi: "Đặt nhẹ đầu lưỡi giữa hai hàm răng rồi thổi hơi ra, không rung cổ.",
    examples: [
      { word: "think", phonetic: "/θɪŋk/", meaning: "suy nghĩ" },
      { word: "thank", phonetic: "/θæŋk/", meaning: "cảm ơn" },
    ],
  },
  {
    symbol: "ð",
    group: "consonant",
    subGroup: "Hữu thanh (TH rung)",
    tipVi: "Đầu lưỡi giữa hai hàm răng giống /θ/ nhưng rung cổ họng.",
    examples: [
      { word: "this", phonetic: "/ðɪs/", meaning: "cái này" },
      { word: "mother", phonetic: "/ˈmʌð.ər/", meaning: "mẹ" },
    ],
  },
  {
    symbol: "s",
    group: "consonant",
    subGroup: "Vô thanh",
    tipVi: "Khép nhẹ hai hàm răng, đẩy hơi xì nhẹ như 'x', không rung cổ.",
    examples: [
      { word: "sun", phonetic: "/sʌn/", meaning: "mặt trời" },
      { word: "bus", phonetic: "/bʌs/", meaning: "xe buýt" },
    ],
  },
  {
    symbol: "z",
    group: "consonant",
    subGroup: "Hữu thanh",
    tipVi: "Giống /s/ nhưng cổ họng rung như tiếng ong kêu.",
    examples: [
      { word: "zoo", phonetic: "/zuː/", meaning: "sở thú" },
      { word: "music", phonetic: "/ˈmjuː.zɪk/", meaning: "âm nhạc" },
    ],
  },
  {
    symbol: "ʃ",
    group: "consonant",
    subGroup: "Vô thanh (SH)",
    tipVi: "Chu môi nhẹ như khi ra hiệu 'suỵt!', đẩy hơi ra.",
    examples: [
      { word: "she", phonetic: "/ʃiː/", meaning: "cô ấy" },
      { word: "english", phonetic: "/ˈɪŋ.ɡlɪʃ/", meaning: "tiếng Anh" },
    ],
  },
  {
    symbol: "ʒ",
    group: "consonant",
    subGroup: "Hữu thanh",
    tipVi: "Chu môi giống /ʃ/ nhưng rung cổ họng.",
    examples: [
      { word: "television", phonetic: "/ˈtel.ɪ.vɪʒ.ən/", meaning: "ti vi" },
      { word: "usually", phonetic: "/ˈjuː.ʒu.ə.li/", meaning: "thường xuyên" },
    ],
  },
  {
    symbol: "tʃ",
    group: "consonant",
    subGroup: "Vô thanh (CH)",
    tipVi: "Chu môi và bật mạnh âm 'ch', không rung cổ họng.",
    examples: [
      { word: "chair", phonetic: "/tʃeər/", meaning: "cái ghế" },
      { word: "watch", phonetic: "/wɒtʃ/", meaning: "xem / đồng hồ" },
    ],
  },
  {
    symbol: "dʒ",
    group: "consonant",
    subGroup: "Hữu thanh",
    tipVi: "Giống /tʃ/ nhưng rung cổ họng (gần như 'gi/tr' nặng).",
    examples: [
      { word: "job", phonetic: "/dʒɒb/", meaning: "công việc" },
      { word: "orange", phonetic: "/ˈɒr.ɪndʒ/", meaning: "quả cam" },
    ],
  },
  {
    symbol: "h",
    group: "consonant",
    subGroup: "Vô thanh",
    tipVi: "Thở nhẹ một luồng hơi ra từ cổ họng như chữ 'h'.",
    examples: [
      { word: "hello", phonetic: "/həˈloʊ/", meaning: "xin chào" },
      { word: "home", phonetic: "/hoʊm/", meaning: "nhà" },
    ],
  },
  {
    symbol: "m",
    group: "consonant",
    subGroup: "Âm mũi",
    tipVi: "Mím hai môi, âm thoát ra đường mũi (như 'm').",
    examples: [
      { word: "man", phonetic: "/mæn/", meaning: "người đàn ông" },
      { word: "time", phonetic: "/taɪm/", meaning: "thời gian" },
    ],
  },
  {
    symbol: "n",
    group: "consonant",
    subGroup: "Âm mũi",
    tipVi: "Đầu lưỡi chạm nướu trên, âm thoát qua mũi (như 'n').",
    examples: [
      { word: "name", phonetic: "/neɪm/", meaning: "tên" },
      { word: "ten", phonetic: "/ten/", meaning: "số mười" },
    ],
  },
  {
    symbol: "ŋ",
    group: "consonant",
    subGroup: "Âm mũi (NG)",
    tipVi: "Đọc như âm 'ng' cuối từ trong tiếng Việt.",
    examples: [
      { word: "sing", phonetic: "/sɪŋ/", meaning: "hát" },
      { word: "morning", phonetic: "/ˈmɔːr.nɪŋ/", meaning: "buổi sáng" },
    ],
  },
  {
    symbol: "l",
    group: "consonant",
    subGroup: "Phụ âm bên",
    tipVi: "Đầu lưỡi chạm nướu răng trên (như 'l', nhớ cong lưỡi khi đứng cuối từ).",
    examples: [
      { word: "like", phonetic: "/laɪk/", meaning: "thích" },
      { word: "small", phonetic: "/smɔːl/", meaning: "nhỏ" },
    ],
  },
  {
    symbol: "r",
    group: "consonant",
    subGroup: "Phụ âm tiếp cận",
    tipVi: "Chu nhẹ môi và cuộn đầu lưỡi vào trong (không chạm vòm miệng).",
    examples: [
      { word: "red", phonetic: "/red/", meaning: "màu đỏ" },
      { word: "right", phonetic: "/raɪt/", meaning: "đúng / bên phải" },
    ],
  },
  {
    symbol: "w",
    group: "consonant",
    subGroup: "Bán nguyên âm",
    tipVi: "Chu môi tròn như âm 'u' rồi mở nhanh sang nguyên âm sau.",
    examples: [
      { word: "water", phonetic: "/ˈwɔː.tər/", meaning: "nước" },
      { word: "week", phonetic: "/wiːk/", meaning: "tuần" },
    ],
  },
  {
    symbol: "j",
    group: "consonant",
    subGroup: "Bán nguyên âm (Y)",
    tipVi: "Đọc lướt như 'd/i' (không đọc như chữ 'j' của job).",
    examples: [
      { word: "yes", phonetic: "/jes/", meaning: "vâng, có" },
      { word: "you", phonetic: "/juː/", meaning: "bạn" },
    ],
  },
];

export const IRREGULAR_VERBS: IrregularVerb[] = [
  { v1: "be", v2: "was / were", v3: "been", meaning: "thì, là, ở" },
  { v1: "become", v2: "became", v3: "become", meaning: "trở thành" },
  { v1: "begin", v2: "began", v3: "begun", meaning: "bắt đầu" },
  { v1: "break", v2: "broke", v3: "broken", meaning: "làm vỡ, phá vỡ" },
  { v1: "bring", v2: "brought", v3: "brought", meaning: "mang theo" },
  { v1: "build", v2: "built", v3: "built", meaning: "xây dựng" },
  { v1: "buy", v2: "bought", v3: "bought", meaning: "mua" },
  { v1: "catch", v2: "caught", v3: "caught", meaning: "bắt lấy" },
  { v1: "choose", v2: "chose", v3: "chosen", meaning: "lựa chọn" },
  { v1: "come", v2: "came", v3: "come", meaning: "đến" },
  { v1: "cost", v2: "cost", v3: "cost", meaning: "trị giá" },
  { v1: "cut", v2: "cut", v3: "cut", meaning: "cắt" },
  { v1: "do", v2: "did", v3: "done", meaning: "làm" },
  { v1: "drink", v2: "drank", v3: "drunk", meaning: "uống" },
  { v1: "drive", v2: "drove", v3: "driven", meaning: "lái xe" },
  { v1: "eat", v2: "ate", v3: "eaten", meaning: "ăn" },
  { v1: "fall", v2: "fell", v3: "fallen", meaning: "ngã, rơi" },
  { v1: "feel", v2: "felt", v3: "felt", meaning: "cảm thấy" },
  { v1: "find", v2: "found", v3: "found", meaning: "tìm thấy" },
  { v1: "fly", v2: "flew", v3: "flown", meaning: "bay" },
  { v1: "forget", v2: "forgot", v3: "forgotten", meaning: "quên" },
  { v1: "get", v2: "got", v3: "gotten / got", meaning: "nhận được, trở nên" },
  { v1: "give", v2: "gave", v3: "given", meaning: "cho, tặng" },
  { v1: "go", v2: "went", v3: "gone", meaning: "đi" },
  { v1: "grow", v2: "grew", v3: "grown", meaning: "lớn lên, trồng" },
  { v1: "have", v2: "had", v3: "had", meaning: "có" },
  { v1: "hear", v2: "heard", v3: "heard", meaning: "nghe thấy" },
  { v1: "hold", v2: "held", v3: "held", meaning: "cầm, nắm, tổ chức" },
  { v1: "keep", v2: "kept", v3: "kept", meaning: "giữ" },
  { v1: "know", v2: "knew", v3: "known", meaning: "biết" },
  { v1: "leave", v2: "left", v3: "left", meaning: "rời đi, để lại" },
  { v1: "lose", v2: "lost", v3: "lost", meaning: "làm mất, thua" },
  { v1: "make", v2: "made", v3: "made", meaning: "tạo ra, làm" },
  { v1: "meet", v2: "met", v3: "met", meaning: "gặp gỡ" },
  { v1: "pay", v2: "paid", v3: "paid", meaning: "trả tiền" },
  { v1: "put", v2: "put", v3: "put", meaning: "đặt, để" },
  { v1: "read", v2: "read", v3: "read", meaning: "đọc (V2/V3 đọc /red/)" },
  { v1: "run", v2: "ran", v3: "run", meaning: "chạy" },
  { v1: "say", v2: "said", v3: "said", meaning: "nói" },
  { v1: "see", v2: "saw", v3: "seen", meaning: "nhìn thấy" },
  { v1: "sell", v2: "sold", v3: "sold", meaning: "bán" },
  { v1: "send", v2: "sent", v3: "sent", meaning: "gửi" },
  { v1: "sit", v2: "sat", v3: "sat", meaning: "ngồi" },
  { v1: "sleep", v2: "slept", v3: "slept", meaning: "ngủ" },
  { v1: "speak", v2: "spoke", v3: "spoken", meaning: "nói (ngôn ngữ)" },
  { v1: "spend", v2: "spent", v3: "spent", meaning: "chi tiêu, dành thời gian" },
  { v1: "take", v2: "took", v3: "taken", meaning: "lấy, mang, tốn" },
  { v1: "teach", v2: "taught", v3: "taught", meaning: "dạy học" },
  { v1: "tell", v2: "told", v3: "told", meaning: "kể, bảo" },
  { v1: "think", v2: "thought", v3: "thought", meaning: "suy nghĩ" },
  { v1: "understand", v2: "understood", v3: "understood", meaning: "hiểu" },
  { v1: "wear", v2: "wore", v3: "worn", meaning: "mặc, đeo" },
  { v1: "win", v2: "won", v3: "won", meaning: "chiến thắng" },
  { v1: "write", v2: "wrote", v3: "written", meaning: "viết" },
];
