export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizSet {
  id: string;
  title: string;
  description: string;
  category: "Từ vựng" | "Ngữ pháp";
  level: "A1" | "A2";
  questions: QuizQuestion[];
}

export const QUIZ_SETS: QuizSet[] = [
  {
    id: "vocab-basic",
    title: "Trắc nghiệm Từ vựng Cơ bản",
    description: "Kiểm tra khả năng nhớ nghĩa và cách dùng các từ giao tiếp, gia đình, đồ ăn.",
    category: "Từ vựng",
    level: "A1",
    questions: [
      {
        id: "vb1",
        question: 'Từ "Delicious" có nghĩa tiếng Việt là gì?',
        options: ["Đói bụng", "Ngon miệng", "Thân thiện", "Quan trọng"],
        correctIndex: 1,
        explanation: '"Delicious" (/dɪˈlɪʃ.əs/) là tính từ có nghĩa là "ngon miệng".',
      },
      {
        id: "vb2",
        question: 'Chọn từ điền vào chỗ trống: "Could you say that _____, please?" (Bạn có thể nói lại được không?)',
        options: ["together", "again", "welcome", "hungry"],
        correctIndex: 1,
        explanation: '"Again" có nghĩa là "một lần nữa / lại". Cụm "say that again" = nói lại điều đó.',
      },
      {
        id: "vb3",
        question: '"My _____ are very kind." (Bố mẹ tôi rất tốt bụng.)',
        options: ["parents", "neighbors", "menus", "weekends"],
        correctIndex: 0,
        explanation: '"Parents" (số nhiều) có nghĩa là "bố mẹ / cha mẹ".',
      },
      {
        id: "vb4",
        question: 'Khi muốn xin phép hỏi đường một cách lịch sự, bạn nên mở đầu bằng cụm nào?',
        options: ["Goodbye", "You are welcome", "Excuse me", "Good night"],
        correctIndex: 2,
        explanation: '"Excuse me" dùng để mở lời lịch sự khi muốn hỏi thăm hoặc thu hút sự chú ý.',
      },
      {
        id: "vb5",
        question: 'Động từ "Improve" trong câu "Reading helps improve your English" nghĩa là gì?',
        options: ["Ghi nhớ", "Hoàn thành", "Cải thiện", "Luyện tập"],
        correctIndex: 2,
        explanation: '"Improve" (/ɪmˈpruːv/) nghĩa là "cải thiện, nâng cao".',
      },
      {
        id: "vb6",
        question: 'Từ nào sau đây có nghĩa là "Lịch trình / Thời gian biểu"?',
        options: ["Meeting", "Schedule", "Breakfast", "Practice"],
        correctIndex: 1,
        explanation: '"Schedule" (/ˈskedʒ.uːl/) nghĩa là "lịch trình, thời gian biểu".',
      },
    ],
  },
  {
    id: "grammar-present",
    title: "Ngữ pháp: To Be & Hiện tại đơn",
    description: "Luyện chia động từ am/is/are, thêm -s/-es và dùng do/does chính xác.",
    category: "Ngữ pháp",
    level: "A1",
    questions: [
      {
        id: "gp1",
        question: "She _____ a software engineer.",
        options: ["am", "is", "are", "be"],
        correctIndex: 1,
        explanation: 'Chủ ngữ số ít "She" luôn đi với động từ to be "is".',
      },
      {
        id: "gp2",
        question: "He _____ coffee every morning.",
        options: ["drink", "drinks", "drinking", "is drink"],
        correctIndex: 1,
        explanation: 'Thì Hiện tại đơn (có "every morning") với chủ ngữ "He" → động từ thêm "-s" thành "drinks".',
      },
      {
        id: "gp3",
        question: "My brother _____ like spicy food.",
        options: ["don't", "doesn't", "isn't", "aren't"],
        correctIndex: 1,
        explanation: '"My brother" là số ít (tương đương He) và "like" là động từ thường → dùng trợ động từ phủ định "doesn\'t".',
      },
      {
        id: "gp4",
        question: "_____ you live in Hanoi?",
        options: ["Are", "Is", "Do", "Does"],
        correctIndex: 2,
        explanation: '"Live" là động từ thường, chủ ngữ là "you" → câu hỏi hiện tại đơn dùng trợ động từ "Do".',
      },
      {
        id: "gp5",
        question: "Look! The children _____ in the park right now.",
        options: ["play", "plays", "are playing", "is playing"],
        correctIndex: 2,
        explanation: 'Có dấu hiệu "Look!" và "right now" → dùng Hiện tại tiếp diễn. "The children" là số nhiều nên dùng "are playing".',
      },
      {
        id: "gp6",
        question: "Câu nào sau đây viết ĐÚNG ngữ pháp?",
        options: [
          "He doesn't works on Sunday.",
          "He doesn't work on Sunday.",
          "He don't work on Sunday.",
          "He isn't work on Sunday.",
        ],
        correctIndex: 1,
        explanation: 'Sau trợ động từ "doesn\'t", động từ chính luôn ở dạng nguyên mẫu ("work", không thêm "s").',
      },
    ],
  },
  {
    id: "grammar-past-prep",
    title: "Ngữ pháp: Quá khứ đơn & Giới từ in/on/at",
    description: "Phân biệt quá khứ đơn (V-ed / did) và cách dùng giới từ chỉ thời gian, nơi chốn.",
    category: "Ngữ pháp",
    level: "A2",
    questions: [
      {
        id: "gpp1",
        question: "I _____ a new English book yesterday.",
        options: ["buy", "buyed", "bought", "buying"],
        correctIndex: 2,
        explanation: 'Có "yesterday" → dùng Quá khứ đơn. Quá khứ bất quy tắc của "buy" là "bought".',
      },
      {
        id: "gpp2",
        question: "Did you _____ your homework last night?",
        options: ["finish", "finished", "finishing", "finishes"],
        correctIndex: 0,
        explanation: 'Trong câu hỏi Quá khứ đơn đã có "Did", động từ chính luôn giữ nguyên mẫu ("finish").',
      },
      {
        id: "gpp3",
        question: "Our English class starts _____ 8:00 AM.",
        options: ["in", "on", "at", "to"],
        correctIndex: 2,
        explanation: 'Giờ cụ thể (8:00 AM) luôn đi với giới từ "at".',
      },
      {
        id: "gpp4",
        question: "We have a team meeting _____ Monday.",
        options: ["in", "on", "at", "by"],
        correctIndex: 1,
        explanation: 'Các thứ trong tuần (Monday, Tuesday...) luôn đi với giới từ "on".',
      },
      {
        id: "gpp5",
        question: "My birthday is _____ May.",
        options: ["in", "on", "at", "from"],
        correctIndex: 0,
        explanation: 'Tháng và năm (May, 2026...) luôn đi với giới từ "in".',
      },
      {
        id: "gpp6",
        question: "They _____ at home yesterday evening.",
        options: ["was", "were", "did", "are"],
        correctIndex: 1,
        explanation: 'Quá khứ của "to be" với chủ ngữ số nhiều "They" là "were".',
      },
    ],
  },
];
