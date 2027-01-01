/**
 * DỮ LIỆU CHƯƠNG TRÌNH HỌC TẬP (LỚP 5 & LỚP 7)
 * ---------------------------------------------------
 * Bạn có thể dễ dàng thêm bài học mới bằng cách copy một object bài học
 * trong mảng `LESSONS` bên dưới và chỉnh sửa nội dung.
 *
 * Các môn học hiện có:
 * - "math": Toán
 * - "van": Văn / Tiếng Việt
 * - "eng": Tiếng Anh
 * - "chem": Hóa học / Khoa học (Nền tảng Hóa)
 * - "info": Tin học
 */

window.CURRICULUM = {
  subjects: [
    { id: "all", name: "Tất cả môn", icon: "📚" },
    { id: "math", name: "Toán học", icon: "📐" },
    { id: "van", name: "Văn / Tiếng Việt", icon: "✍️" },
    { id: "eng", name: "Tiếng Anh", icon: "🌍" },
    { id: "chem", name: "Hóa học", icon: "⚗️" },
    { id: "info", name: "Tin học", icon: "💻" }
  ],

  gradeInfo: {
    "5": {
      badge: "Chương trình Lớp 5 🌸",
      title: "Góc học tập của Em (Lớp 5)",
      desc: "Học qua hình ảnh sinh động, ví dụ gần gũi và làm trắc nghiệm vui mỗi ngày — gồm Toán, Tiếng Việt, Tiếng Anh, Khoa học & Tin học."
    },
    "7": {
      badge: "Chương trình Lớp 7 🚀",
      title: "Góc học tập của Chị (Lớp 7)",
      desc: "Nắm chắc kiến thức nền tảng Toán, Ngữ Văn, Tiếng Anh, Hóa học (KHTN 7) và Tin học để bứt phá."
    }
  },

  lessons: [
    // =========================================================
    // LỚP 5 - TOÁN
    // =========================================================
    {
      id: "g5-math-1",
      grade: "5",
      subject: "math",
      title: "Phân số, Hỗn số & Quy đồng mẫu số",
      summary: "Hiểu bản chất phân số qua hình ảnh chia bánh và cách đổi hỗn số cực nhanh.",
      duration: "15 phút",
      sections: [
        {
          icon: "🍕",
          heading: "1. Hiểu phân số bằng hình ảnh",
          text: "Phân số biểu diễn một phần của cái bánh được chia đều. Tử số (ở trên) là số phần lấy đi, Mẫu số (ở dưới) là tổng số phần bằng nhau.",
          fractionBar: {
            label: "Ví dụ minh họa phân số 3/4 (tô màu 3 phần trong 4 phần bằng nhau):",
            filled: 3,
            total: 4
          }
        },
        {
          icon: "🔢",
          heading: "2. Hỗn số là gì?",
          text: "Hỗn số gồm 2 phần: Phần nguyên + Phần phân số (luôn nhỏ hơn 1).",
          formula: "Hỗn số  a b/c  =  (a × c + b) / c",
          grid: [
            { title: "Ví dụ: 2 1/3", detail: "Có 2 cái bánh nguyên và 1/3 cái bánh nữa." },
            { title: "Đổi ra phân số", detail: "(2 × 3 + 1) / 3 = 7/3" }
          ]
        },
        {
          icon: "💡",
          heading: "Mẹo nhớ nhanh khi cộng trừ phân số",
          tip: "Muốn cộng hoặc trừ hai phân số khác mẫu, bước bắt buộc đầu tiên là QUY ĐỒNG MẪU SỐ cho giống nhau rồi mới cộng/trừ tử số (giữ nguyên mẫu số)."
        }
      ],
      parentGuide: {
        goal: "Giúp con không học vẹt công thức mà hình dung được phân số là 'chia đều đồ vật thật'.",
        steps: [
          "Lấy 1 tờ giấy hoặc 1 quả cam, cắt làm 4 phần bằng nhau để con tự tay cầm 3 phần và gọi tên '3/4'.",
          "Khi dạy đổi hỗn số sang phân số, giải thích: '2 cái bánh nguyên, mỗi cái cắt làm 3 miếng thì được 6 miếng, cộng thêm 1 miếng lẻ là 7/3'."
        ],
        mistakes: [
          "Con hay cộng cả tử với tử VÀ mẫu với mẫu (ví dụ: 1/2 + 1/3 = 2/5 là SAI).",
          "Quên rút gọn phân số kết quả cuối cùng."
        ],
        realLife: "Khi ăn pizza hoặc cắt bánh chưng, hãy hỏi con: 'Cả nhà ăn hết 5/8 cái bánh thì còn lại mấy phần?'"
      },
      quiz: [
        {
          question: "Một chiếc bánh chia làm 8 phần bằng nhau, em ăn 3 phần. Phân số chỉ số phần bánh CÒN LẠI là:",
          options: ["3/8", "5/8", "8/5", "3/5"],
          correctIndex: 1,
          explanation: "Cả chiếc bánh là 8/8. Đã ăn 3/8 thì còn lại: 8/8 - 3/8 = 5/8 chiếc bánh."
        },
        {
          question: "Đổi hỗn số 3 2/5 thành phân số ta được:",
          options: ["17/5", "10/5", "13/5", "11/5"],
          correctIndex: 0,
          explanation: "Ta lấy phần nguyên nhân mẫu rồi cộng tử: (3 × 5 + 2) / 5 = 17/5."
        },
        {
          question: "Kết quả của phép tính 1/2 + 1/4 là:",
          options: ["2/6", "1/6", "3/4", "2/4"],
          correctIndex: 2,
          explanation: "Quy đồng 1/2 = 2/4. Sau đó cộng: 2/4 + 1/4 = 3/4."
        },
        {
          question: "Trong các phân số sau, phân số nào lớn hơn 1?",
          options: ["4/5", "7/7", "9/8", "1/2"],
          correctIndex: 2,
          explanation: "Phân số có tử số lớn hơn mẫu số thì lớn hơn 1. Vì 9 > 8 nên 9/8 > 1."
        }
      ]
    },
    {
      id: "g5-math-2",
      grade: "5",
      subject: "math",
      title: "Tỉ số phần trăm (%) trong đời sống",
      summary: "Cách tính phần trăm khi đi siêu thị giảm giá và giải toán có lời văn.",
      duration: "15 phút",
      sections: [
        {
          icon: "💯",
          heading: "1. Tỉ số phần trăm nghĩa là gì?",
          text: "Ký hiệu % đọc là 'phần trăm', nghĩa là chia một thứ ra làm 100 phần bằng nhau. Ví dụ 50% tức là 50/100 = 1/2 (một nửa).",
          fractionBar: {
            label: "Minh họa 50% (một nửa thanh):",
            filled: 5,
            total: 10
          }
        },
        {
          icon: "🧮",
          heading: "2. Ba dạng toán phần trăm hay gặp",
          grid: [
            { title: "Tìm tỉ số % của A và B", detail: "Lấy A : B rồi nhân 100, viết thêm %." },
            { title: "Tìm m% của số A", detail: "Lấy A × m : 100." },
            { title: "Tìm số biết m% là B", detail: "Lấy B × 100 : m." }
          ]
        },
        {
          icon: "🛍️",
          heading: "Ví dụ thực tế",
          tip: "Một chiếc ba lô giá 200.000đ được giảm giá 20%. Số tiền được giảm là: 200.000 × 20 : 100 = 40.000đ. Giá phải trả: 160.000đ."
        }
      ],
      parentGuide: {
        goal: "Giúp con phân biệt rõ khi nào nhân, khi nào chia 100 thông qua tình huống mua sắm.",
        steps: [
          "Cho con xem các bảng giảm giá 10%, 20%, 50% khi đi siêu thị hoặc xem trên web.",
          "Luôn nhắc con quy về '1% là bao nhiêu' trước khi nhân lên nếu con hay quên công thức."
        ],
        mistakes: [
          "Nhầm lẫn giữa số tiền ĐƯỢC GIẢM và số tiền PHẢI TRẢ sau khi giảm.",
          "Quên viết ký hiệu % ở đáp số dạng 1."
        ],
        realLife: "Hỏi con: 'Pin điện thoại của bố còn 25%, nghĩa là đã dùng hết bao nhiêu phần trăm?'"
      },
      quiz: [
        {
          question: "Lớp 5A có 40 học sinh, trong đó có 24 học sinh nữ. Tỉ số phần trăm học sinh nữ là:",
          options: ["40%", "50%", "60%", "24%"],
          correctIndex: 2,
          explanation: "Ta tính: 24 : 40 = 0,6 = 60%."
        },
        {
          question: "Tìm 25% của 80kg:",
          options: ["20kg", "25kg", "40kg", "16kg"],
          correctIndex: 0,
          explanation: "80 × 25 : 100 = 20kg (hoặc nhớ nhanh 25% là 1/4 của 80 = 20kg)."
        },
        {
          question: "Một quyển truyện giá 50.000đ được giảm 10%. Hỏi mua quyển truyện đó hết bao nhiêu tiền?",
          options: ["5.000đ", "40.000đ", "45.000đ", "55.000đ"],
          correctIndex: 2,
          explanation: "Tiền giảm: 50.000 × 10 : 100 = 5.000đ. Giá mua: 50.000 - 5.000 = 45.000đ."
        },
        {
          question: "Biết 30% của một số là 15. Số đó là:",
          options: ["45", "50", "4,5", "30"],
          correctIndex: 1,
          explanation: "Số đó là: 15 × 100 : 30 = 50."
        }
      ]
    },
    {
      id: "g5-math-3",
      grade: "5",
      subject: "math",
      title: "Hình học: Hình thang & Hình tròn",
      summary: "Nhận diện đáy lớn, đáy nhỏ, chiều cao hình thang và tính chu vi, diện tích hình tròn qua hình vẽ.",
      duration: "15 phút",
      sections: [
        {
          icon: "📐",
          heading: "1. Diện tích Hình thang",
          text: "Hình thang có 1 cặp cạnh đối diện song song gọi là đáy lớn (a) và đáy nhỏ (b). Chiều cao (h) là đoạn vuông góc nối hai đáy.",
          diagram: {
            caption: "Hình thang với đáy nhỏ b, đáy lớn a và chiều cao h vuông góc",
            svg: `<svg viewBox="0 0 320 150" width="300" xmlns="http://www.w3.org/2000/svg">
              <polygon points="80,30 220,30 275,120 35,120" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>
              <line x1="80" y1="30" x2="80" y2="120" stroke="#e11d48" stroke-width="2" stroke-dasharray="5,4"/>
              <rect x="80" y="108" width="12" height="12" fill="none" stroke="#e11d48" stroke-width="1.5"/>
              <text x="145" y="22" font-size="14" font-weight="700" fill="#1e40af">b (đáy nhỏ)</text>
              <text x="140" y="140" font-size="14" font-weight="700" fill="#1e40af">a (đáy lớn)</text>
              <text x="88" y="80" font-size="14" font-weight="700" fill="#e11d48">h</text>
            </svg>`
          },
          formula: "S = (a + b) × h : 2   (Tổng độ dài hai đáy nhân chiều cao rồi chia 2)"
        },
        {
          icon: "⭕",
          heading: "2. Chu vi & Diện tích Hình tròn",
          text: "Bán kính (r) nối từ tâm O ra mép đường tròn. Đường kính (d) đi qua tâm và gấp đôi bán kính (d = 2 × r). Số Pi (π) lấy xấp xỉ 3,14.",
          diagram: {
            caption: "Hình tròn tâm O, bán kính r và đường kính d = 2 × r",
            svg: `<svg viewBox="0 0 260 160" width="240" xmlns="http://www.w3.org/2000/svg">
              <circle cx="130" cy="80" r="62" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2.5"/>
              <line x1="68" y1="80" x2="192" y2="80" stroke="#2563eb" stroke-width="2"/>
              <line x1="130" y1="80" x2="174" y2="36" stroke="#e11d48" stroke-width="2.2"/>
              <circle cx="130" cy="80" r="4" fill="#1e293b"/>
              <text x="124" y="98" font-size="13" font-weight="700" fill="#1e293b">O</text>
              <text x="155" y="54" font-size="13" font-weight="700" fill="#e11d48">r</text>
              <text x="90" y="73" font-size="13" font-weight="700" fill="#2563eb">d = 2 × r</text>
            </svg>`
          },
          formula: "Chu vi: C = d × 3,14 = r × 2 × 3,14   |   Diện tích: S = r × r × 3,14",
          workedExample: {
            title: "Ví dụ giải chi tiết: Tính diện tích hình tròn có đường kính d = 10 cm",
            steps: [
              "Bước 1: Tìm bán kính r = d : 2 = 10 : 2 = 5 (cm).",
              "Bước 2: Áp dụng công thức S = r × r × 3,14 = 5 × 5 × 3,14 = 78,5 (cm²)."
            ]
          }
        }
      ],
      parentGuide: {
        goal: "Giúp con không bị nhầm lẫn giữa bán kính (r) và đường kính (d) khi tính diện tích hình tròn.",
        steps: [
          "Cho con dùng compa hoặc úp ngược cái bát để vẽ hình tròn, đánh dấu tâm O và đo đoạn từ tâm ra mép (bán kính).",
          "Nhắc con mẹo: Đề bài cho đường kính d mà muốn tính DIỆN TÍCH thì bước 1 luôn phải chia 2 để tìm bán kính r."
        ],
        mistakes: [
          "Lấy đường kính nhân đường kính rồi nhân 3,14 (quên chia 2 tìm bán kính).",
          "Quên chia 2 trong công thức diện tích hình thang."
        ],
        realLife: "Đo thử đường kính chiếc đĩa ăn cơm hoặc bánh xe đạp của con rồi cùng tính chu vi (quãng đường lăn được 1 vòng)."
      },
      quiz: [
        {
          question: "Một hình thang có đáy lớn 12 cm, đáy nhỏ 8 cm, chiều cao 5 cm. Diện tích hình thang là:",
          options: ["100 cm²", "50 cm²", "40 cm²", "25 cm²"],
          correctIndex: 1,
          explanation: "S = (12 + 8) × 5 : 2 = 20 × 5 : 2 = 50 cm²."
        },
        {
          question: "Hình tròn có bán kính r = 4 cm. Chu vi của hình tròn đó là:",
          options: ["12,56 cm", "25,12 cm", "50,24 cm", "16 cm"],
          correctIndex: 1,
          explanation: "Chu vi C = r × 2 × 3,14 = 4 × 2 × 3,14 = 25,12 cm."
        },
        {
          question: "Hình tròn có đường kính d = 6 cm. Diện tích của hình tròn là:",
          options: ["113,04 cm²", "18,84 cm²", "28,26 cm²", "9,42 cm²"],
          correctIndex: 2,
          explanation: "Bán kính r = 6 : 2 = 3 cm. Diện tích S = 3 × 3 × 3,14 = 28,26 cm²."
        },
        {
          question: "Nếu bán kính hình tròn tăng gấp đôi thì diện tích hình tròn tăng gấp mấy lần?",
          options: ["2 lần", "3 lần", "4 lần", "8 lần"],
          correctIndex: 2,
          explanation: "Vì S = r × r × 3,14 nên khi r tăng 2 lần thì r × r tăng 2 × 2 = 4 lần."
        }
      ]
    },

    // =========================================================
    // LỚP 5 - TIẾNG VIỆT / VĂN
    // =========================================================
    {
      id: "g5-van-1",
      grade: "5",
      subject: "van",
      title: "Từ đồng nghĩa & Từ trái nghĩa",
      summary: "Mở rộng vốn từ phong phú giúp con viết văn hay và miêu tả sinh động hơn.",
      duration: "12 phút",
      sections: [
        {
          icon: "🤝",
          heading: "1. Từ đồng nghĩa",
          text: "Là những từ có nghĩa giống nhau hoặc gần giống nhau.",
          grid: [
            { title: "Đồng nghĩa hoàn toàn", detail: "Thay thế được cho nhau: ba - bố - cha; quả - trái; heo - lợn." },
            { title: "Đồng nghĩa không hoàn toàn", detail: "Khác sắc thái: ăn - xơi - chén; chết - hi sinh - qua đời." }
          ]
        },
        {
          icon: "⚖️",
          heading: "2. Từ trái nghĩa",
          text: "Là những từ có nghĩa trái ngược nhau, thường dùng để làm nổi bật sự vật trong câu văn.",
          bullets: [
            "Ví dụ: cao ↔ thấp, chăm chỉ ↔ lười biếng, đoàn kết ↔ chia rẽ.",
            "Thành ngữ hay dùng từ trái nghĩa: 'Lá lành đùm lá rách', 'Gần mực thì đen, gần đèn thì sáng'."
          ]
        },
        {
          icon: "✨",
          heading: "Bí quyết dùng từ khi viết văn",
          tip: "Khi tả cảnh hay tả người, tránh lặp lại một từ nhiều lần (ví dụ lặp từ 'đẹp'). Hãy thay bằng: xinh xắn, rực rỡ, lộng lẫy, lung linh!"
        }
      ],
      parentGuide: {
        goal: "Biến việc học từ vựng thành trò chơi nối từ vui nhộn thay vì học thuộc lòng.",
        steps: [
          "Chơi trò 'Đố nhanh': Bố nói 'to lớn', con tìm 3 từ đồng nghĩa (khổng lồ, vĩ đại, đồ sộ) và 2 từ trái nghĩa (bé nhỏ, tí hon).",
          "Nhắc con chú ý ngữ cảnh: Không dùng từ 'hi sinh' cho con vật, không dùng từ 'chén' khi nói với ông bà."
        ],
        mistakes: [
          "Nhầm lẫn từ đồng nghĩa với từ đồng âm (ví dụ: đường đi và đường ăn)."
        ],
        realLife: "Khi đọc truyện cùng con, dừng lại ở một câu hay và hỏi: 'Nếu thay từ này bằng từ khác cùng nghĩa thì có hay hơn không?'"
      },
      quiz: [
        {
          question: "Nhóm từ nào dưới đây gồm toàn các từ ĐỒNG NGHĨA với từ 'chăm chỉ'?",
          options: [
            "siêng năng, cần cù, chịu khó",
            "siêng năng, lười biếng, cần cù",
            "thông minh, nhanh nhẹn, hoạt bát",
            "hiền lành, thật thà, chịu khó"
          ],
          correctIndex: 0,
          explanation: "'Siêng năng, cần cù, chịu khó' đều chỉ thái độ làm việc, học tập tích cực giống 'chăm chỉ'."
        },
        {
          question: "Cặp từ trái nghĩa trong câu tục ngữ 'Lá lành đùm lá rách' là:",
          options: ["lá - đùm", "lành - rách", "lá lành - đùm", "đùm - rách"],
          correctIndex: 1,
          explanation: "'Lành' (nguyên vẹn) trái nghĩa với 'rách' (hư hỏng, thiếu thốn)."
        },
        {
          question: "Từ nào thích hợp nhất để thay cho từ 'ăn' khi mời người lớn tuổi một cách trang trọng?",
          options: ["chén", "nhai", "xơi / dùng bữa", "nuốt"],
          correctIndex: 2,
          explanation: "'Xơi' hoặc 'dùng bữa' thể hiện sắc thái kính trọng, lễ phép với người lớn."
        },
        {
          question: "Tìm từ trái nghĩa với từ 'dũng cảm':",
          options: ["gan dạ", "anh hùng", "hèn nhát", "kiên cường"],
          correctIndex: 2,
          explanation: "'Hèn nhát' trái nghĩa với 'dũng cảm'; các từ còn lại là từ đồng nghĩa."
        }
      ]
    },
    {
      id: "g5-van-2",
      grade: "5",
      subject: "van",
      title: "Câu ghép & Cách nối bằng quan hệ từ",
      summary: "Phân biệt câu đơn, câu ghép và cách dùng cặp quan hệ từ (Vì... nên..., Tuy... nhưng...).",
      duration: "15 phút",
      sections: [
        {
          icon: "🧩",
          heading: "1. Câu ghép là gì?",
          text: "Câu đơn chỉ có 1 cụm Chủ ngữ - Vị ngữ. Câu ghép có từ 2 cụm Chủ ngữ - Vị ngữ trở lên, ghép lại với nhau để diễn đạt ý trọn vẹn.",
          formula: "Câu ghép = [Chủ ngữ 1 - Vị ngữ 1] + (Quan hệ từ) + [Chủ ngữ 2 - Vị ngữ 2]"
        },
        {
          icon: "🔗",
          heading: "2. Các cặp quan hệ từ thường gặp",
          grid: [
            { title: "Nguyên nhân - Kết quả", detail: "Vì... nên... / Do... nên... / Nhờ... mà..." },
            { title: "Tương phản", detail: "Tuy... nhưng... / Mặc dù... nhưng..." },
            { title: "Điều kiện - Kết quả", detail: "Nếu... thì... / Giá như... thì..." },
            { title: "Tăng tiến", detail: "Không những... mà còn... / Chẳng những... mà..." }
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con nhận diện đúng Chủ ngữ - Vị ngữ của từng vế để không nhầm câu đơn có nhiều bộ phận với câu ghép.",
        steps: [
          "Dùng bút 2 màu: gạch 1 gạch dưới Chủ ngữ, 2 gạch dưới Vị ngữ. Nếu đếm được từ 2 cặp Chủ-Vị không bao chứa nhau thì đó là câu ghép.",
          "Cho con tập đặt câu nói về bản thân bằng cặp 'Tuy... nhưng...' và 'Vì... nên...'."
        ],
        mistakes: [
          "Thấy câu dài có dấu phẩy là tưởng câu ghép (ví dụ: 'Sáng nay, em đi học' vẫn là câu đơn vì chỉ có 1 cụm C-V 'em / đi học')."
        ],
        realLife: "Nhờ con giải thích một việc bằng câu có 'Vì... nên...': 'Vì trời mưa to nên đường bị ngập'."
      },
      quiz: [
        {
          question: "Câu nào dưới đây là CÂU GHÉP?",
          options: [
            "Buổi sáng, mặt trời mọc ở đằng đông.",
            "Em rất thích đọc sách và vẽ tranh.",
            "Trời mưa to nên đường phố rất trơn.",
            "Những chú chim hót líu lo trên cành cây cao."
          ],
          correctIndex: 2,
          explanation: "Câu có 2 cụm C-V: [Trời / mưa to] và [đường phố / rất trơn], nối với nhau bằng quan hệ từ 'nên'."
        },
        {
          question: "Điền cặp quan hệ từ phù hợp: '...... nhà xa ...... bạn Lan luôn đi học đúng giờ.'",
          options: ["Vì ... nên ...", "Nếu ... thì ...", "Tuy ... nhưng ...", "Nhờ ... mà ..."],
          correctIndex: 2,
          explanation: "Hai vế câu mang ý nghĩa tương phản nhau nên dùng 'Tuy ... nhưng ...'."
        },
        {
          question: "Cặp quan hệ từ 'Không những... mà còn...' biểu thị quan hệ gì?",
          options: ["Nguyên nhân - Kết quả", "Tăng tiến", "Giả thiết - Kết quả", "Tương phản"],
          correctIndex: 1,
          explanation: "'Không những... mà còn...' dùng để nhấn mạnh ý sau tăng tiến hơn ý trước."
        },
        {
          question: "Trong câu 'Nếu em chăm chỉ ôn bài thì kết quả sẽ rất tốt', vế câu chỉ điều kiện là:",
          options: ["em chăm chỉ ôn bài", "kết quả sẽ rất tốt", "chăm chỉ ôn bài", "rất tốt"],
          correctIndex: 0,
          explanation: "Vế đi sau từ 'Nếu' là vế nêu điều kiện: 'em chăm chỉ ôn bài'."
        }
      ]
    },

    // =========================================================
    // LỚP 5 - TIẾNG ANH
    // =========================================================
    {
      id: "g5-eng-1",
      grade: "5",
      subject: "eng",
      title: "Thì Hiện tại đơn & Quá khứ đơn (Cơ bản)",
      summary: "Phân biệt thói quen hàng ngày (Present Simple) và việc đã xảy ra (Past Simple) kèm phát âm chuẩn.",
      duration: "15 phút",
      sections: [
        {
          icon: "⏰",
          heading: "1. So sánh 2 thì quan trọng nhất",
          grid: [
            { title: "Hiện tại đơn (Thói quen)", detail: "Dùng với: every day, always, usually. Chủ ngữ He/She/It thêm -s/-es vào động từ." },
            { title: "Quá khứ đơn (Đã qua rồi)", detail: "Dùng với: yesterday, last week, ago. Động từ thêm -ed hoặc dạng cột 2 (went, ate, saw)." }
          ]
        },
        {
          icon: "🔊",
          heading: "2. Luyện nghe & đọc mẫu câu",
          vocab: [
            { word: "I go to school every day.", meaning: "Em đi học mỗi ngày. (Hiện tại đơn)" },
            { word: "She watches TV after dinner.", meaning: "Cô ấy xem TV sau bữa tối. (She + watches)" },
            { word: "Yesterday, we visited our grandparents.", meaning: "Hôm qua chúng em đã thăm ông bà. (Quá khứ đơn)" },
            { word: "I went to the zoo last Sunday.", meaning: "Chủ nhật trước em đã đi sở thú. (go → went)" }
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con nhận ra 'từ khóa thời gian' (every day vs yesterday) trước khi chia động từ.",
        steps: [
          "Bấm nút 'Nghe' cùng con và cho con đọc to theo 3 lần để quen phản xạ.",
          "Khi làm bài, hỏi con: 'Câu này nói về chuyện hôm nay/hàng ngày hay chuyện đã qua rồi?'"
        ],
        mistakes: [
          "Quên thêm -s/-es sau He/She/It ở thì Hiện tại đơn.",
          "Dùng 'went' nhưng vẫn giữ 'did' trong câu phủ định (đúng phải là: didn't go)."
        ],
        realLife: "Mỗi tối trước khi đi ngủ, hỏi con 1 câu tiếng Anh: 'What did you do today?' để con tập kể bằng quá khứ đơn."
      },
      quiz: [
        {
          question: "She ______ to school by bike every morning.",
          options: ["go", "goes", "went", "going"],
          correctIndex: 1,
          explanation: "Có 'every morning' (Hiện tại đơn) và chủ ngữ là 'She' nên động từ 'go' thêm 'es' thành 'goes'."
        },
        {
          question: "Yesterday, my family ______ a delicious dinner together.",
          options: ["have", "has", "had", "having"],
          correctIndex: 2,
          explanation: "Có 'Yesterday' (Quá khứ đơn) nên 'have' chuyển sang dạng quá khứ là 'had'."
        },
        {
          question: "______ you visit Ha Long Bay last summer?",
          options: ["Do", "Does", "Did", "Are"],
          correctIndex: 2,
          explanation: "'Last summer' là quá khứ đơn, câu hỏi với động từ thường 'visit' dùng trợ động từ 'Did'."
        },
        {
          question: "Chọn câu viết ĐÚNG ngữ pháp:",
          options: [
            "He didn't went to the park.",
            "He didn't go to the park.",
            "He don't go to the park.",
            "He doesn't goes to the park."
          ],
          correctIndex: 1,
          explanation: "Sau 'didn't' hoặc 'doesn't', động từ luôn phải ở dạng nguyên mẫu ('go')."
        }
      ]
    },
    {
      id: "g5-eng-2",
      grade: "5",
      subject: "eng",
      title: "Giới từ IN - ON - AT cực dễ nhớ",
      summary: "Quy tắc Kim tự tháp giúp không bao giờ nhầm lẫn in, on, at khi chỉ thời gian và địa điểm.",
      duration: "10 phút",
      sections: [
        {
          icon: "🔺",
          heading: "1. Quy tắc từ LỚN đến NHỎ (Kim tự tháp)",
          grid: [
            { title: "IN (Lớn / Rộng)", detail: "Năm (in 2026), Tháng (in May), Mùa (in summer), Buổi (in the morning), Thành phố (in Hanoi)." },
            { title: "ON (Vừa / Cụ thể ngày)", detail: "Thứ (on Monday), Ngày tháng (on May 1st), Bề mặt (on the table)." },
            { title: "AT (Rất nhỏ / Chính xác)", detail: "Giờ cụ thể (at 7 o'clock), Địa điểm nhỏ (at home, at school, at night)." }
          ]
        },
        {
          icon: "🔊",
          heading: "2. Luyện đọc cụm từ hay gặp",
          vocab: [
            { word: "in the morning", meaning: "vào buổi sáng" },
            { word: "on Monday", meaning: "vào thứ Hai" },
            { word: "at seven o'clock", meaning: "lúc 7 giờ đúng" },
            { word: "at home", meaning: "ở nhà" }
          ]
        }
      ],
      parentGuide: {
        goal: "Dùng hình ảnh chiếc phễu ngược (Rộng nhất ở trên là IN -> Vừa là ON -> Nhọn nhất là AT) để con nhớ lâu.",
        steps: [
          "Vẽ 1 tam giác chia 3 tầng: Tầng đáy rộng ghi IN, tầng giữa ghi ON, đỉnh nhọn ghi AT.",
          "Đọc nhanh các cụm: '2025' -> con đáp 'IN'; 'Chủ nhật' -> con đáp 'ON'; '6 giờ' -> con đáp 'AT'."
        ],
        mistakes: [
          "Nhầm 'in the morning' với 'at night' (nhớ ngoại lệ: at night, at noon)."
        ],
        realLife: "Dán giấy nhớ nhỏ lên đồng hồ: 'I wake up AT 6:30 AM'."
      },
      quiz: [
        {
          question: "I always get up ______ 6 o'clock.",
          options: ["in", "on", "at", "to"],
          correctIndex: 2,
          explanation: "Giờ giấc cụ thể luôn đi với giới từ 'at'."
        },
        {
          question: "We have English class ______ Tuesday.",
          options: ["in", "on", "at", "by"],
          correctIndex: 1,
          explanation: "Các thứ trong tuần (Monday, Tuesday...) luôn đi với 'on'."
        },
        {
          question: "My birthday is ______ October.",
          options: ["in", "on", "at", "from"],
          correctIndex: 0,
          explanation: "Tháng (không có ngày cụ thể đi kèm) dùng giới từ 'in'."
        },
        {
          question: "The books are ______ the desk.",
          options: ["in", "on", "at", "under"],
          correctIndex: 1,
          explanation: "Sách nằm trên bề mặt bàn dùng 'on the desk'."
        }
      ]
    },

    // =========================================================
    // LỚP 5 - HÓA HỌC (KHOA HỌC NỀN TẢNG HÓA)
    // =========================================================
    {
      id: "g5-chem-1",
      grade: "5",
      subject: "chem",
      title: "3 Thể của chất: Rắn - Lỏng - Khí",
      summary: "Làm quen với Hóa học qua sự chuyển thể của nước và các chất quanh ta.",
      duration: "12 phút",
      sections: [
        {
          icon: "🧊",
          heading: "1. Ba trạng thái của chất",
          diagram: {
            caption: "Các hạt ở thể Rắn xếp khít nhau, thể Lỏng trượt lên nhau, thể Khí bay tự do",
            svg: `<svg viewBox="0 0 360 120" width="340" xmlns="http://www.w3.org/2000/svg">
              <rect x="10" y="10" width="95" height="80" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
              <circle cx="35" cy="35" r="7" fill="#2563eb"/><circle cx="57" cy="35" r="7" fill="#2563eb"/><circle cx="79" cy="35" r="7" fill="#2563eb"/>
              <circle cx="35" cy="57" r="7" fill="#2563eb"/><circle cx="57" cy="57" r="7" fill="#2563eb"/><circle cx="79" cy="57" r="7" fill="#2563eb"/>
              <text x="35" y="110" font-size="13" font-weight="700" fill="#1e40af">Thể Rắn</text>
              <rect x="132" y="10" width="95" height="80" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
              <circle cx="152" cy="65" r="7" fill="#059669"/><circle cx="174" cy="70" r="7" fill="#059669"/><circle cx="198" cy="63" r="7" fill="#059669"/>
              <circle cx="164" cy="48" r="7" fill="#059669"/><circle cx="188" cy="45" r="7" fill="#059669"/>
              <text x="152" y="110" font-size="13" font-weight="700" fill="#065f46">Thể Lỏng</text>
              <rect x="254" y="10" width="95" height="80" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
              <circle cx="272" cy="28" r="6" fill="#7c3aed"/><circle cx="325" cy="35" r="6" fill="#7c3aed"/><circle cx="295" cy="58" r="6" fill="#7c3aed"/>
              <circle cx="270" cy="74" r="6" fill="#7c3aed"/><circle cx="330" cy="70" r="6" fill="#7c3aed"/>
              <text x="278" y="110" font-size="13" font-weight="700" fill="#5b21b6">Thể Khí</text>
            </svg>`
          },
          grid: [
            { title: "Thể Rắn (Solid)", detail: "Có hình dạng xác định, không chảy được (viên đá, cái thìa, gỗ)." },
            { title: "Thể Lỏng (Liquid)", detail: "Không có hình dạng cố định, chảy được, lấy theo hình bình chứa (nước, sữa, dầu ăn)." },
            { title: "Thể Khí (Gas)", detail: "Không có hình dạng cố định, lan tỏa khắp mọi hướng (không khí, hơi nước, khí oxi)." }
          ]
        },
        {
          icon: "🔥",
          heading: "2. Sự chuyển thể của nước",
          formula: "Nước đá (Rắn) ──Nóng chảy──▶ Nước (Lỏng) ──Bay hơi──▶ Hơi nước (Khí)",
          tip: "Khi làm lạnh ngược lại: Hơi nước ngưng tụ thành nước lỏng, nước lỏng đông đặc thành nước đá!"
        }
      ],
      parentGuide: {
        goal: "Giúp con yêu thích môn Hóa ngay từ tiểu học bằng thí nghiệm an toàn trong nhà bếp.",
        steps: [
          "Lấy 1 viên đá cho vào cốc để con quan sát đá tan thành nước (nóng chảy).",
          "Đun nước sôi (bố/mẹ làm, con đứng xa quan sát) chỉ cho con thấy hơi nước bay lên và đọng giọt trên nắp vung (bay hơi và ngưng tụ)."
        ],
        mistakes: [
          "Con hay nghĩ không khí không phải là vật chất vì không nhìn thấy được."
        ],
        realLife: "Giải thích cho con tại sao cốc nước đá lại có các giọt nước đọng bên ngoài thành cốc (do hơi nước trong không khí gặp lạnh ngưng tụ lại)."
      },
      quiz: [
        {
          question: "Đặc điểm nào đúng với chất ở thể LỎNG?",
          options: [
            "Có hình dạng nhất định",
            "Không có hình dạng nhất định, có thể chảy và lấy hình dạng của vật chứa",
            "Luôn bay lên trời",
            "Cứng và không nén được"
          ],
          correctIndex: 1,
          explanation: "Chất lỏng như nước, sữa không có hình dạng riêng mà mang hình dạng của cốc/chai chứa nó."
        },
        {
          question: "Quá trình nước đá tan thành nước lỏng được gọi là:",
          options: ["Sự đông đặc", "Sự bay hơi", "Sự nóng chảy", "Sự ngưng tụ"],
          correctIndex: 2,
          explanation: "Chất chuyển từ thể rắn sang thể lỏng khi gặp nhiệt độ cao hơn gọi là sự nóng chảy."
        },
        {
          question: "Hiện tượng giọt nước đọng trên lá cây vào sáng sớm là do:",
          options: ["Sự ngưng tụ của hơi nước", "Sự nóng chảy", "Lá cây tự tiết ra dầu", "Sự đông đặc"],
          correctIndex: 0,
          explanation: "Hơi nước trong không khí ban đêm gặp lạnh ngưng tụ thành giọt sương."
        },
        {
          question: "Chất nào sau đây tồn tại ở thể KHÍ ở điều kiện bình thường?",
          options: ["Muối ăn", "Dầu ăn", "Khí oxygen (oxi)", "Đường cát"],
          correctIndex: 2,
          explanation: "Khí oxygen là chất khí có trong không khí giúp chúng ta hô hấp."
        }
      ]
    },
    {
      id: "g5-chem-2",
      grade: "5",
      subject: "chem",
      title: "Hỗn hợp, Dung dịch & Biến đổi hóa học",
      summary: "Phân biệt trộn cát với nước và hòa tan đường, bước đầu nhận biết phản ứng hóa học.",
      duration: "12 phút",
      sections: [
        {
          icon: "🥤",
          heading: "1. Hỗn hợp và Dung dịch",
          grid: [
            { title: "Hỗn hợp", detail: "2 hay nhiều chất trộn lẫn nhưng vẫn giữ nguyên tính chất riêng (ví dụ: nước + cát, muối + tiêu)." },
            { title: "Dung dịch", detail: "Hỗn hợp đồng nhất khi chất tan hòa tan hoàn toàn vào chất lỏng (ví dụ: nước đường, nước muối)." }
          ]
        },
        {
          icon: "⚗️",
          heading: "2. Biến đổi vật lí vs Biến đổi hóa học",
          bullets: [
            "Biến đổi vật lí: Chất chỉ đổi hình dạng/trạng thái, KHÔNG tạo chất mới (xé giấy, hòa tan đường).",
            "Biến đổi hóa học: Có tạo ra CHẤT MỚI khác hẳn ban đầu (đốt giấy thành tro, sắt bị gỉ, chưng đường thành kẹo đắng)."
          ]
        }
      ],
      parentGuide: {
        goal: "Cho con tự tay pha nước chanh đường để phân biệt dung dịch và cách tách chất đơn giản.",
        steps: [
          "Cho con khuấy 1 thìa đường vào nước (tan hết -> dung dịch) và 1 thìa gạo/cát vào nước (không tan -> hỗn hợp).",
          "Hỏi con: 'Làm sao để lấy lại hạt gạo ra khỏi nước?' (Lọc/gạn). 'Còn lấy lại muối từ nước biển?' (Phơi nắng cho nước bay hơi)."
        ],
        mistakes: [
          "Nhầm lẫn hòa tan đường vào nước là biến đổi hóa học (thực chất đường vẫn là đường, nếm vẫn ngọt)."
        ],
        realLife: "Quan sát chiếc đinh sắt bị gỉ đỏ ngoài trời mưa để con thấy biến đổi hóa học diễn ra chậm trong tự nhiên."
      },
      quiz: [
        {
          question: "Trường hợp nào sau đây tạo thành DUNG DỊCH?",
          options: [
            "Trộn cát vào nước",
            "Khuấy tan hoàn toàn muối vào nước",
            "Trộn gạo với đậu xanh",
            "Đổ dầu ăn vào nước"
          ],
          correctIndex: 1,
          explanation: "Muối tan hoàn toàn vào nước tạo thành hỗn hợp đồng nhất gọi là dung dịch nước muối."
        },
        {
          question: "Hiện tượng nào dưới đây là BIẾN ĐỔI HÓA HỌC (có tạo ra chất mới)?",
          options: [
            "Xé tờ giấy thành nhiều mảnh nhỏ",
            "Nước đá tan chảy thành nước",
            "Đốt cháy tờ giấy thành tro và khói",
            "Bẻ đôi thanh sô-cô-la"
          ],
          correctIndex: 2,
          explanation: "Khi đốt giấy, giấy biến thành tro và khói (chất mới), không còn là giấy nữa."
        },
        {
          question: "Để tách cát ra khỏi nước, cách nào nhanh và đơn giản nhất?",
          options: ["Dùng giấy lọc hoặc phễu lọc", "Dùng nam châm", "Đun sôi cho cát bay hơi", "Cho thêm đường"],
          correctIndex: 0,
          explanation: "Cát không tan trong nước nên dùng lọc sẽ giữ lại cát trên phễu, nước chảy xuống dưới."
        },
        {
          question: "Người dân làm muối từ nước biển bằng cách phơi nước biển dưới ánh nắng mặt trời. Cách này dựa vào hiện tượng gì?",
          options: ["Nước bay hơi, muối kết tinh lại", "Muối bay hơi", "Nước đóng băng", "Sắt bị gỉ"],
          correctIndex: 0,
          explanation: "Dưới nắng gió, nước bay hơi hết để lại các hạt muối trắng kết tinh."
        }
      ]
    },

    // =========================================================
    // LỚP 7 - TOÁN
    // =========================================================
    {
      id: "g7-math-1",
      grade: "7",
      subject: "math",
      title: "Số hữu tỉ & Thứ tự thực hiện phép tính",
      summary: "Mở rộng từ phân số sang số hữu tỉ âm/dương, quy tắc chuyển vế và lũy thừa.",
      duration: "18 phút",
      sections: [
        {
          icon: "🔢",
          heading: "1. Số hữu tỉ (ký hiệu ℚ) là gì?",
          text: "Số hữu tỉ là số viết được dưới dạng phân số a/b với a, b là số nguyên và b ≠ 0. Số nguyên, phân số, số thập phân hữu hạn đều là số hữu tỉ.",
          grid: [
            { title: "Ví dụ số hữu tỉ", detail: "-3 = -3/1 ; 0,5 = 1/2 ; -1,25 = -5/4" },
            { title: "Quy tắc dấu", detail: "Âm × Âm = Dương; Âm × Dương = Âm" }
          ]
        },
        {
          icon: "⚡",
          heading: "2. Lũy thừa và Quy tắc chuyển vế",
          formula: "xᵐ · xⁿ = xᵐ⁺ⁿ   |   xᵐ : xⁿ = xᵐ⁻ⁿ   |   (xᵐ)ⁿ = xᵐ·ⁿ",
          bullets: [
            "Quy tắc chuyển vế: Khi chuyển một số hạng từ vế này sang vế kia của đẳng thức, ta PHẢI ĐỔI DẤU (+ thành -, - thành +).",
            "Thứ tự tính: Trong ngoặc ( ) → [ ] → { } ; Lũy thừa → Nhân, chia → Cộng, trừ."
          ]
        }
      ],
      parentGuide: {
        goal: "Lớp 7 chuyển mạnh sang tính toán có dấu âm (-) và chữ (x). Cần rèn tính cẩn thận từng bước.",
        steps: [
          "Nhắc con luôn viết dấu ngoặc cho số âm khi thay vào phép tính, ví dụ: (-2)² = 4 khác với -2² = -4.",
          "Khi giải bài tìm x, tập cho con thói quen 'chuyển vế nhớ đổi dấu' và thử lại kết quả vào đề bài."
        ],
        mistakes: [
          "Quên đổi dấu tất cả các số hạng bên trong khi bỏ dấu ngoặc có dấu trừ đằng trước.",
          "Nhầm lẫn x² · x³ thành x⁶ (đúng phải là cộng số mũ: x⁵)."
        ],
        realLife: "Ví dụ nhiệt độ buổi trưa là 5°C, ban đêm giảm 7°C thì còn 5 - 7 = -2°C (số âm)."
      },
      quiz: [
        {
          question: "Số nào dưới đây KHÔNG phải là số hữu tỉ dương và cũng không phải số hữu tỉ âm?",
          options: ["1/2", "-0,5", "0", "-3"],
          correctIndex: 2,
          explanation: "Số 0 là số hữu tỉ, nhưng không phải số hữu tỉ dương và cũng không phải số hữu tỉ âm."
        },
        {
          question: "Kết quả của phép tính (-2/3) + (1/6) là:",
          options: ["-1/2", "-3/6", "1/2", "-5/6"],
          correctIndex: 0,
          explanation: "Quy đồng: -2/3 = -4/6. Ta có: -4/6 + 1/6 = -3/6 = -1/2."
        },
        {
          question: "Viết gọn tích 3⁴ · 3² dưới dạng một lũy thừa:",
          options: ["3⁸", "3⁶", "9⁶", "3²"],
          correctIndex: 1,
          explanation: "Khi nhân hai lũy thừa cùng cơ số, ta giữ nguyên cơ số và cộng hai số mũ: 3⁴⁺² = 3⁶."
        },
        {
          question: "Tìm x biết: x - 1/2 = -3/4",
          options: ["x = -5/4", "x = 1/4", "x = -1/4", "x = 5/4"],
          correctIndex: 2,
          explanation: "Chuyển -1/2 sang vế phải đổi thành +1/2: x = -3/4 + 1/2 = -3/4 + 2/4 = -1/4."
        }
      ]
    },
    {
      id: "g7-math-2",
      grade: "7",
      subject: "math",
      title: "Tỉ lệ thức & Dãy tỉ số bằng nhau",
      summary: "Công cụ cực mạnh để giải các bài toán chia phần theo tỉ lệ ở lớp 7.",
      duration: "18 phút",
      sections: [
        {
          icon: "⚖️",
          heading: "1. Tỉ lệ thức là gì?",
          text: "Tỉ lệ thức là đẳng thức của hai tỉ số: a/b = c/d.",
          formula: "Nếu a/b = c/d  thì  a · d = b · c  (Nhân chéo bằng nhau)"
        },
        {
          icon: "🔗",
          heading: "2. Tính chất dãy tỉ số bằng nhau",
          formula: "a/b = c/d = (a + c)/(b + d) = (a - c)/(b - d)",
          tip: "Khi đề bài cho tỉ lệ x : y = 3 : 5 và tổng x + y = 24, ta viết ngay x/3 = y/5 = (x + y)/(3 + 5) = 24/8 = 3. Từ đó x = 9, y = 15!"
        }
      ],
      parentGuide: {
        goal: "Giúp con thấy dạng toán này thực chất chính là bài 'Tìm hai số khi biết tổng và tỉ' ở lớp 4-5 nhưng viết bằng chữ x, y.",
        steps: [
          "Liên hệ lại bài toán 'tổng - tỉ' hồi tiểu học để con không thấy bị ngợp.",
          "Yêu cầu con gạch chân 2 dữ kiện trong đề: (1) Tỉ lệ là gì? (2) Tổng hay hiệu bằng bao nhiêu?"
        ],
        mistakes: [
          "Cộng tử với tử nhưng lại trừ mẫu với mẫu (phải cùng dấu + hoặc cùng dấu -)."
        ],
        realLife: "Pha nước cam theo tỉ lệ 1 phần cốt cam : 3 phần nước. Nếu muốn pha 800ml nước cam thì cần bao nhiêu ml cốt cam?"
      },
      quiz: [
        {
          question: "Từ tỉ lệ thức x/4 = 3/2, giá trị của x là:",
          options: ["6", "8", "1,5", "12"],
          correctIndex: 0,
          explanation: "Nhân chéo: 2 · x = 4 · 3 = 12 ⇒ x = 12 : 2 = 6."
        },
        {
          question: "Biết x/2 = y/3 và x + y = 20. Giá trị của x và y lần lượt là:",
          options: ["x = 8; y = 12", "x = 12; y = 8", "x = 4; y = 6", "x = 10; y = 10"],
          correctIndex: 0,
          explanation: "x/2 = y/3 = (x+y)/(2+3) = 20/5 = 4. Suy ra x = 2·4 = 8; y = 3·4 = 12."
        },
        {
          question: "Biết a/5 = b/3 và a - b = 10. Tính b:",
          options: ["25", "15", "5", "30"],
          correctIndex: 1,
          explanation: "a/5 = b/3 = (a-b)/(5-3) = 10/2 = 5. Vậy b = 3 · 5 = 15."
        },
        {
          question: "Cặp tỉ số nào sau đây lập thành một tỉ lệ thức?",
          options: ["1/2 và 3/4", "2/5 và 4/10", "3/7 và 6/21", "5/2 và 10/6"],
          correctIndex: 1,
          explanation: "Vì 2 · 10 = 5 · 4 (= 20), nên 2/5 = 4/10 lập thành một tỉ lệ thức."
        }
      ]
    },
    {
      id: "g7-math-3",
      grade: "7",
      subject: "math",
      title: "Hình học 1: Góc đối đỉnh, Góc kề bù & Tia phân giác",
      summary: "Lấy lại căn bản Hình học lớp 7 từ con số 0: cách nhìn hình, tính góc và nhận diện tia phân giác.",
      duration: "20 phút",
      sections: [
        {
          icon: "✂️",
          heading: "1. Hai góc đối đỉnh & Hai góc kề bù (Cực kỳ quan trọng)",
          text: "Khi hai đường thẳng cắt nhau như hình cái kéo, ta có các cặp góc đặc biệt sau:",
          diagram: {
            caption: "Ô₁ và Ô₃ đối đỉnh (bằng nhau). Ô₁ và Ô₂ kề bù (tổng bằng 180°).",
            svg: `<svg viewBox="0 0 320 170" width="300" xmlns="http://www.w3.org/2000/svg">
              <line x1="40" y1="130" x2="280" y2="40" stroke="#1e293b" stroke-width="2.5"/>
              <line x1="65" y1="30" x2="255" y2="145" stroke="#1e293b" stroke-width="2.5"/>
              <path d="M 135 95 A 30 30 0 0 1 138 71" fill="none" stroke="#e11d48" stroke-width="3"/>
              <path d="M 185 80 A 30 30 0 0 1 182 104" fill="none" stroke="#e11d48" stroke-width="3"/>
              <path d="M 138 71 A 28 28 0 0 1 185 80" fill="none" stroke="#2563eb" stroke-width="3"/>
              <circle cx="160" cy="87" r="4" fill="#1e293b"/>
              <text x="155" y="110" font-size="13" font-weight="700" fill="#1e293b">O</text>
              <text x="112" y="88" font-size="14" font-weight="800" fill="#e11d48">Ô₁</text>
              <text x="195" y="96" font-size="14" font-weight="800" fill="#e11d48">Ô₃</text>
              <text x="152" y="60" font-size="14" font-weight="800" fill="#2563eb">Ô₂</text>
            </svg>`
          },
          grid: [
            { title: "Góc đối đỉnh (Ô₁ và Ô₃)", detail: "Hai góc nằm đối diện nhau qua đỉnh O → LUÔN BẰNG NHAU (Ô₁ = Ô₃)." },
            { title: "Góc kề bù (Ô₁ và Ô₂)", detail: "Nằm kề nhau và cạnh ngoài tạo thành đường thẳng → TỔNG BẰNG 180° (Ô₁ + Ô₂ = 180°)." }
          ]
        },
        {
          icon: "📐",
          heading: "2. Tia phân giác của một góc",
          text: "Tia phân giác giống như đường chia đôi cái bánh góc thành 2 phần BẰNG NHAU.",
          diagram: {
            caption: "Tia Oz nằm giữa Ox, Oy và chia góc xOy thành hai góc bằng nhau: xÔz = zÔy = xÔy : 2",
            svg: `<svg viewBox="0 0 300 150" width="280" xmlns="http://www.w3.org/2000/svg">
              <line x1="50" y1="120" x2="260" y2="120" stroke="#1e293b" stroke-width="2.5"/>
              <line x1="50" y1="120" x2="200" y2="25" stroke="#1e293b" stroke-width="2.5"/>
              <line x1="50" y1="120" x2="245" y2="68" stroke="#0d9488" stroke-width="2.5" stroke-dasharray="6,3"/>
              <path d="M 95 120 A 45 45 0 0 0 92 103" fill="none" stroke="#0d9488" stroke-width="2.5"/>
              <path d="M 92 103 A 45 45 0 0 0 84 91" fill="none" stroke="#0d9488" stroke-width="2.5"/>
              <text x="35" y="132" font-size="13" font-weight="700">O</text>
              <text x="265" y="124" font-size="13" font-weight="700">x</text>
              <text x="205" y="25" font-size="13" font-weight="700">y</text>
              <text x="250" y="70" font-size="13" font-weight="800" fill="#0d9488">z (phân giác)</text>
            </svg>`
          },
          workedExample: {
            title: "Ví dụ giải từng bước: Cho góc xOy = 120°, Oz là tia phân giác. Tính xÔz?",
            steps: [
              "Bước 1: Đọc đề và vẽ hình phác thảo góc xOy mở rộng (120°), vẽ tia Oz chia đôi ở giữa.",
              "Bước 2: Vì Oz là tia phân giác của góc xOy nên ta có: xÔz = zÔy = xÔy : 2 = 120° : 2 = 60°."
            ]
          }
        }
      ],
      parentGuide: {
        goal: "Với bé đang mất căn bản Hình học, điều quan trọng nhất là ĐỪNG vội làm bài chứng minh dài, mà phải tập NHÌN HÌNH và TÍNH SỐ ĐO GÓC trước.",
        steps: [
          "Cho con dùng thước đo độ đo thử 2 góc kề bù trên một đường thẳng để con tự thấy tổng của chúng đúng bằng 180°.",
          "Khi nhìn hình có 2 đường thẳng cắt nhau, hỏi con 2 câu: 'Góc nào đối diện với góc này?' (bằng nhau) và 'Góc nào nằm cạnh nó tạo thành đường thẳng?' (cộng lại bằng 180°)."
        ],
        mistakes: [
          "Nhầm góc kề bù (180°) với góc phụ nhau (90°).",
          "Không vẽ hình ra nháp mà cố tưởng tượng trong đầu nên bị rối."
        ],
        realLife: "Mở chiếc kéo hoặc nhìn ngã tư đường giao nhau để chỉ cho con thấy 2 cặp góc đối đỉnh luôn bằng nhau."
      },
      quiz: [
        {
          question: "Hai đường thẳng cắt nhau tạo thành góc Ô₁ = 50°. Số đo góc Ô₃ đối đỉnh với Ô₁ là:",
          options: ["130°", "40°", "50°", "180°"],
          correctIndex: 2,
          explanation: "Hai góc đối đỉnh thì luôn bằng nhau, nên Ô₃ = Ô₁ = 50°."
        },
        {
          question: "Hai góc kề bù có tổng số đo bằng bao nhiêu?",
          options: ["90°", "180°", "360°", "100°"],
          correctIndex: 1,
          explanation: "Hai góc kề bù ghép lại tạo thành một góc bẹt (đường thẳng) nên có tổng bằng 180°."
        },
        {
          question: "Cho góc Â và góc B̂ kề bù nhau. Biết góc Â = 70°, số đo góc B̂ là:",
          options: ["20°", "70°", "110°", "120°"],
          correctIndex: 2,
          explanation: "Vì kề bù nên Â + B̂ = 180° ⇒ B̂ = 180° - 70° = 110°."
        },
        {
          question: "Tia Om là tia phân giác của góc xOy. Biết xÔm = 35°, vậy góc xOy bằng:",
          options: ["35°", "70°", "17,5°", "145°"],
          correctIndex: 1,
          explanation: "Tia phân giác chia đôi góc nên xOy = 2 × xÔm = 2 × 35° = 70°."
        }
      ]
    },
    {
      id: "g7-math-4",
      grade: "7",
      subject: "math",
      title: "Hình học 2: Hai đường thẳng song song",
      summary: "Cách nhận diện góc So le trong, Đồng vị, Trong cùng phía cực dễ qua quy tắc chữ Z và chữ F.",
      duration: "20 phút",
      sections: [
        {
          icon: "🛤️",
          heading: "1. Quy tắc nhìn góc: Chữ Z (So le trong) & Chữ F (Đồng vị)",
          text: "Khi đường thẳng c cắt hai đường thẳng a và b song song (a // b), ta chỉ cần nhớ 3 cặp góc vàng sau:",
          diagram: {
            caption: "a // b bị cắt bởi c: Â₁ = B̂₁ (So le trong - chữ Z); Â₂ = B̂₁ (Đồng vị - chữ F); Â₁ + B̂₂ = 180° (Trong cùng phía)",
            svg: `<svg viewBox="0 0 340 185" width="320" xmlns="http://www.w3.org/2000/svg">
              <line x1="30" y1="55" x2="310" y2="55" stroke="#2563eb" stroke-width="2.5"/>
              <line x1="30" y1="130" x2="310" y2="130" stroke="#2563eb" stroke-width="2.5"/>
              <line x1="220" y1="15" x2="115" y2="170" stroke="#1e293b" stroke-width="2.5"/>
              <text x="35" y="48" font-size="13" font-weight="800" fill="#2563eb">a</text>
              <text x="35" y="123" font-size="13" font-weight="800" fill="#2563eb">b</text>
              <text x="225" y="25" font-size="13" font-weight="800" fill="#1e293b">c</text>
              <circle cx="193" cy="55" r="3.5" fill="#1e293b"/>
              <circle cx="142" cy="130" r="3.5" fill="#1e293b"/>
              <text x="163" y="74" font-size="13" font-weight="800" fill="#e11d48">Â₁</text>
              <text x="155" y="122" font-size="13" font-weight="800" fill="#e11d48">B̂₁</text>
              <text x="205" y="46" font-size="13" font-weight="800" fill="#059669">Â₂</text>
              <text x="116" y="122" font-size="13" font-weight="800" fill="#7c3aed">B̂₂</text>
            </svg>`
          },
          grid: [
            { title: "So le trong (hình chữ Z)", detail: "Nằm bên trong hai đường a, b và ở hai phía khác nhau của c → BẰNG NHAU." },
            { title: "Đồng vị (hình chữ F)", detail: "Cùng nằm một phía (cùng trên-phải hoặc cùng dưới-trái) → BẰNG NHAU." },
            { title: "Trong cùng phía (hình chữ U)", detail: "Nằm bên trong và cùng một phía → TỔNG BẰNG 180° (bù nhau)." }
          ]
        },
        {
          icon: "🧭",
          heading: "2. Dấu hiệu nhận biết 2 đường thẳng song song",
          workedExample: {
            title: "Cách chứng minh a // b (Dùng 1 trong 3 cách sau):",
            steps: [
              "Cách 1: Chỉ ra có một cặp góc SO LE TRONG bằng nhau.",
              "Cách 2: Chỉ ra có một cặp góc ĐỒNG VỊ bằng nhau.",
              "Cách 3: Chỉ ra hai đường thẳng cùng vuông góc với đường thẳng thứ 3 (a ⊥ c và b ⊥ c ⇒ a // b)."
            ]
          }
        }
      ],
      parentGuide: {
        goal: "Giúp con không bị 'mù hình' khi nhìn 8 góc tạo bởi 3 đường thẳng.",
        steps: [
          "Lấy bút dạ quang tô lên hình tạo thành chữ Z để con thấy ngay 2 góc ở 2 góc nhọn của chữ Z là 'so le trong'.",
          "Tô chữ F để con thấy 2 góc nằm cùng vị trí dưới 2 thanh ngang của chữ F là 'đồng vị'."
        ],
        mistakes: [
          "Nhầm cặp góc Trong cùng phía (cộng lại = 180°) thành bằng nhau.",
          "Dùng tính chất 'hai góc so le trong bằng nhau' khi đề bài CHƯA cho hai đường thẳng song song."
        ],
        realLife: "Chỉ cho con hai thanh ray đường tàu hoặc hai mép thước kẻ song song, đặt một cây bút cắt ngang qua để đếm các cặp góc."
      },
      quiz: [
        {
          question: "Nếu một đường thẳng cắt hai đường thẳng SONG SONG thì hai góc SO LE TRONG sẽ:",
          options: ["Bù nhau (tổng 180°)", "Bằng nhau", "Phụ nhau (tổng 90°)", "Khác nhau"],
          correctIndex: 1,
          explanation: "Tính chất cơ bản: Khi a // b, hai góc so le trong bằng nhau."
        },
        {
          question: "Cho a // b. Một đường thẳng c cắt a và b tạo ra cặp góc TRONG CÙNG PHÍA. Biết một góc bằng 65°, góc còn lại bằng:",
          options: ["65°", "25°", "115°", "125°"],
          correctIndex: 2,
          explanation: "Hai góc trong cùng phía khi a // b thì bù nhau (tổng bằng 180°): 180° - 65° = 115°."
        },
        {
          question: "Cho hai đường thẳng a và b cùng vuông góc với đường thẳng c (a ⊥ c và b ⊥ c). Kết luận nào đúng?",
          options: ["a cắt b", "a // b", "a vuông góc b", "Không xác định được"],
          correctIndex: 1,
          explanation: "Hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba thì chúng song song với nhau (a // b)."
        },
        {
          question: "Hai đường thẳng song song là hai đường thẳng:",
          options: [
            "Cắt nhau tạo góc 90°",
            "Không có điểm chung nào",
            "Có 1 điểm chung",
            "Trùng nhau hoàn toàn"
          ],
          correctIndex: 1,
          explanation: "Theo định nghĩa, hai đường thẳng song song không bao giờ cắt nhau (không có điểm chung)."
        }
      ]
    },
    {
      id: "g7-math-5",
      grade: "7",
      subject: "math",
      title: "Hình học 3: Tam giác & Hai tam giác bằng nhau",
      summary: "Định lí tổng 3 góc trong tam giác (180°) và 3 trường hợp bằng nhau (c.c.c, c.g.c, g.c.g).",
      duration: "22 phút",
      sections: [
        {
          icon: "🔺",
          heading: "1. Tổng ba góc của một Tam giác luôn bằng 180°",
          text: "Dù tam giác to hay nhỏ, nhọn hay tù, tổng 3 góc bên trong luôn đúng bằng 180°.",
          diagram: {
            caption: "Trong tam giác ABC bất kỳ: Â + B̂ + Ĉ = 180°",
            svg: `<svg viewBox="0 0 300 165" width="280" xmlns="http://www.w3.org/2000/svg">
              <polygon points="150,25 45,140 255,140" fill="#ecfdf5" stroke="#059669" stroke-width="2.5"/>
              <text x="145" y="18" font-size="14" font-weight="800" fill="#065f46">A</text>
              <text x="28" y="148" font-size="14" font-weight="800" fill="#065f46">B</text>
              <text x="262" y="148" font-size="14" font-weight="800" fill="#065f46">C</text>
              <text x="115" y="110" font-size="14" font-weight="800" fill="#059669">Â + B̂ + Ĉ = 180°</text>
            </svg>`
          },
          formula: "Nếu ΔABC vuông tại A (Â = 90°)  ⇒  B̂ + Ĉ = 90°"
        },
        {
          icon: "👯",
          heading: "2. Ba trường hợp Hai tam giác bằng nhau",
          text: "Muốn chứng minh ΔABC = ΔDEF, ta chỉ cần tìm đủ 3 yếu tố bằng nhau theo đúng 1 trong 3 bộ sau:",
          grid: [
            { title: "1. Cạnh - Cạnh - Cạnh (c.c.c)", detail: "3 cạnh của tam giác này lần lượt bằng 3 cạnh của tam giác kia." },
            { title: "2. Cạnh - Góc - Cạnh (c.g.c)", detail: "2 cạnh và góc XEN GIỮA hai cạnh đó bằng nhau." },
            { title: "3. Góc - Cạnh - Góc (g.c.g)", detail: "2 góc và cạnh XEN GIỮA hai góc đó bằng nhau." }
          ],
          workedExample: {
            title: "Mẫu trình bày chứng minh 2 tam giác bằng nhau (Con học thuộc khung này!):",
            steps: [
              "Xét ΔABC và ΔDEF có:",
              "• AB = DE (giả thiết hoặc đã chứng minh)",
              "• B̂ = Ê (giả thiết)",
              "• BC = EF (giả thiết)",
              "⇒ Vậy ΔABC = ΔDEF (c.g.c)."
            ]
          }
        }
      ],
      parentGuide: {
        goal: "Học sinh lớp 7 sợ nhất phần 'chứng minh hai tam giác bằng nhau'. Bí quyết là tập cho con viết đúng 'khung 5 dòng' như mẫu trên.",
        steps: [
          "Cho con cắt 1 tam giác bằng giấy, xé 3 góc ghép lại thành một đường thẳng để con tận mắt thấy tổng 3 góc bằng 180°.",
          "Khi làm bài chứng minh, bảo con dùng ký hiệu gạch 1 gạch, 2 gạch giống nhau lên các cạnh bằng nhau trên hình vẽ trước khi viết lời giải."
        ],
        mistakes: [
          "Góc không nằm XEN GIỮA 2 cạnh nhưng vẫn kết luận theo trường hợp (c.g.c).",
          "Viết sai thứ tự đỉnh tương ứng (ví dụ ΔABC = ΔEDF thay vì ΔDEF)."
        ],
        realLife: "Tam giác là hình vững chắc nhất trong xây dựng (nhìn mái nhà, cầu thép, khung xe đạp đều có hình tam giác)."
      },
      quiz: [
        {
          question: "Trong tam giác ABC có Â = 60°, B̂ = 50°. Số đo góc Ĉ là:",
          options: ["60°", "70°", "80°", "110°"],
          correctIndex: 1,
          explanation: "Tổng 3 góc là 180°, nên Ĉ = 180° - (60° + 50°) = 70°."
        },
        {
          question: "Tam giác DEF vuông tại D có Ê = 35°. Số đo góc F̂ là:",
          options: ["55°", "65°", "45°", "145°"],
          correctIndex: 0,
          explanation: "Trong tam giác vuông, hai góc nhọn phụ nhau: F̂ = 90° - 35° = 55°."
        },
        {
          question: "Trường hợp nào KHÔNG phải là trường hợp bằng nhau của hai tam giác thường?",
          options: ["cạnh - cạnh - cạnh", "cạnh - góc - cạnh", "góc - cạnh - góc", "góc - góc - góc"],
          correctIndex: 3,
          explanation: "Hai tam giác có 3 góc bằng nhau có thể có kích thước to nhỏ khác nhau (chỉ đồng dạng, không chắc bằng nhau)."
        },
        {
          question: "Cho ΔABC và ΔMNP có AB = MN, Â = M̂, AC = MP. Kết luận đúng là:",
          options: [
            "ΔABC = ΔMNP (c.c.c)",
            "ΔABC = ΔMNP (c.g.c)",
            "ΔABC = ΔMNP (g.c.g)",
            "Chưa đủ điều kiện bằng nhau"
          ],
          correctIndex: 1,
          explanation: "Góc Â xen giữa hai cạnh AB, AC và góc M̂ xen giữa hai cạnh MN, MP nên bằng nhau theo trường hợp (c.g.c)."
        }
      ]
    },

    // =========================================================
    // LỚP 7 - NGỮ VĂN
    // =========================================================
    {
      id: "g7-van-1",
      grade: "7",
      subject: "van",
      title: "Biện pháp tu từ: Ẩn dụ, Hoán dụ & Điệp ngữ",
      summary: "Phân biệt rõ ẩn dụ (giống nhau) và hoán dụ (gần gũi) để phân tích thơ văn sắc sảo.",
      duration: "15 phút",
      sections: [
        {
          icon: "🎨",
          heading: "1. Phân biệt Ẩn dụ và Hoán dụ",
          grid: [
            { title: "Ẩn dụ (Quan hệ TƯƠNG ĐỒNG)", detail: "Gọi tên sự vật này bằng tên sự vật khác có nét GIỐNG NHAU. Ví dụ: 'Người Cha mái tóc bạc' (Bác Hồ giống như người cha)." },
            { title: "Hoán dụ (Quan hệ TƯƠNG CẬN)", detail: "Gọi tên sự vật này bằng sự vật khác ĐI LIỀN, GẦN GŨI với nó. Ví dụ: 'Áo nâu liền với áo xanh' (áo nâu chỉ nông dân, áo xanh chỉ công nhân)." }
          ]
        },
        {
          icon: "🔁",
          heading: "2. Điệp ngữ",
          text: "Là lặp đi lặp lại một từ hoặc cụm từ để nhấn mạnh cảm xúc và tạo nhịp điệu cho câu thơ/văn.",
          tip: "Khi phân tích tác dụng biện pháp tu từ, luôn trả lời đủ 2 ý: (1) Giúp câu văn sinh động, giàu hình ảnh/nhịp điệu; (2) Nhấn mạnh nội dung/tình cảm gì?"
        }
      ],
      parentGuide: {
        goal: "Giúp con không bị nhầm giữa Ẩn dụ và Hoán dụ — lỗi sai kinh điển nhất của học sinh THCS.",
        steps: [
          "Dạy con câu thần chú: 'Ẩn dụ là GIỐNG NHAU (so sánh ngầm) — Hoán dụ là GẦN NHAU (dấu hiệu đi kèm)'.",
          "Ví dụ vui: Gọi cô giáo là 'người mẹ hiền' -> Giống nhau (Ẩn dụ). Gọi cả lớp bằng 'mái trường' -> Gần gũi (Hoán dụ)."
        ],
        mistakes: [
          "Chỉ nêu được tên biện pháp tu từ mà quên nêu TÁC DỤNG biểu cảm của nó trong bài kiểm tra."
        ],
        realLife: "Cùng con nghe một bài hát thiếu nhi hoặc nhạc trữ tình và thử tìm xem câu hát nào dùng ẩn dụ."
      },
      quiz: [
        {
          question: "Trong câu 'Ngày ngày mặt trời đi qua trên lăng / Thấy một mặt trời trong lăng rất đỏ', từ 'mặt trời' thứ hai dùng biện pháp gì?",
          options: ["So sánh", "Ẩn dụ", "Hoán dụ", "Nói quá"],
          correctIndex: 1,
          explanation: "'Mặt trời trong lăng' ẩn dụ cho Bác Hồ (có nét tương đồng: tỏa sáng, mang lại sự sống và niềm tin cho dân tộc)."
        },
        {
          question: "Câu 'Cả lớp im lặng lắng nghe cô giảng' dùng biện pháp tu từ nào ở từ 'cả lớp'?",
          options: ["Ẩn dụ", "Hoán dụ", "Nhân hóa", "Điệp ngữ"],
          correctIndex: 1,
          explanation: "'Cả lớp' (vật chứa) dùng để chỉ tất cả học sinh trong lớp (vật bị chứa) → đây là phép Hoán dụ."
        },
        {
          question: "Tác dụng chính của biện pháp Điệp ngữ là gì?",
          options: [
            "Làm câu văn ngắn gọn hơn",
            "Nhấn mạnh ý, tạo nhịp điệu và tăng sức biểu cảm",
            "Thay thế từ bị lỗi",
            "Kể chuyện nhanh hơn"
          ],
          correctIndex: 1,
          explanation: "Lặp lại từ ngữ có chủ đích giúp nhấn mạnh cảm xúc, ý nghĩa và tạo âm hưởng nhịp nhàng."
        },
        {
          question: "Hình ảnh 'Bàn tay ta làm nên tất cả / Có sức người sỏi đá cũng thành cơm' sử dụng hoán dụ ở từ nào?",
          options: ["sỏi đá", "cơm", "bàn tay", "tất cả"],
          correctIndex: 2,
          explanation: "'Bàn tay' (một bộ phận cơ thể) dùng để chỉ người lao động nói chung."
        }
      ]
    },
    {
      id: "g7-van-2",
      grade: "7",
      subject: "van",
      title: "Viết bài văn Nghị luận xã hội (Lớp 7)",
      summary: "Cấu trúc 3 phần rõ ràng để bày tỏ ý kiến thuyết phục về một vấn đề trong đời sống.",
      duration: "15 phút",
      sections: [
        {
          icon: "🏛️",
          heading: "1. Ba yếu tố cốt lõi của văn Nghị luận",
          grid: [
            { title: "Ý kiến (Luận điểm)", detail: "Bạn đồng tình hay phản đối điều gì?" },
            { title: "Lí lẽ", detail: "Giải thích TẠI SAO bạn nghĩ như vậy?" },
            { title: "Bằng chứng", detail: "Ví dụ thực tế nào chứng minh điều đó là đúng?" }
          ]
        },
        {
          icon: "📝",
          heading: "2. Dàn ý chuẩn dễ viết",
          bullets: [
            "Mở bài: Giới thiệu vấn đề + nêu rõ ý kiến của bản thân.",
            "Thân bài: Đoạn 1 giải thích vấn đề; Đoạn 2 nêu 2-3 lí lẽ kèm bằng chứng thực tế; Đoạn 3 phản đề nhẹ (nếu không làm vậy thì sao?) và bài học.",
            "Kết bài: Khẳng định lại ý kiến và lời nhắn nhủ."
          ]
        }
      ],
      parentGuide: {
        goal: "Rèn tư duy logic và khả năng bảo vệ quan điểm cho con ở tuổi dậy thì.",
        steps: [
          "Chọn một chủ đề gần gũi với con như: 'Học sinh có nên dùng điện thoại quá nhiều không?'",
          "Trước khi viết, cho con nói miệng 3 lí do ('Thứ nhất là..., Thứ hai là..., Ví dụ như...') rồi mới viết ra giấy."
        ],
        mistakes: [
          "Viết lan man như kể chuyện, thiếu lí lẽ rõ ràng hoặc nêu ví dụ chung chung kiểu 'có nhiều người...'."
        ],
        realLife: "Trong bữa cơm, thỉnh thoảng hỏi quan điểm của con về một tin tức tích cực và hỏi: 'Vì sao con nghĩ vậy?'"
      },
      quiz: [
        {
          question: "Trong bài văn nghị luận về một vấn đề đời sống, yếu tố nào giúp bài viết có sức thuyết phục nhất?",
          options: [
            "Chỉ kể một câu chuyện dài",
            "Kết hợp chặt chẽ giữa Ý kiến, Lí lẽ và Bằng chứng xác thực",
            "Dùng thật nhiều từ cảm thán",
            "Viết mở bài thật dài"
          ],
          correctIndex: 1,
          explanation: "Văn nghị luận thuyết phục người đọc bằng lập luận logic (lí lẽ) và dẫn chứng thực tế."
        },
        {
          question: "Phần nào trong bài văn nghị luận dùng để giới thiệu vấn đề và nêu quan điểm ban đầu?",
          options: ["Mở bài", "Thân bài", "Kết bài", "Chú thích"],
          correctIndex: 0,
          explanation: "Mở bài có nhiệm vụ dẫn dắt vào vấn đề và nêu rõ ý kiến tán thành hay phản đối."
        },
        {
          question: "Ví dụ nào sau đây là BẰNG CHỨNG tốt cho đề bài 'Ý nghĩa của tinh thần tự học'?",
          options: [
            "Tự học rất tốt cho mọi người.",
            "Chủ tịch Hồ Chí Minh đã tự học nhiều ngoại ngữ trong quá trình bôn ba tìm đường cứu nước.",
            "Ai cũng nên tự học mỗi ngày.",
            "Học là việc suốt đời."
          ],
          correctIndex: 1,
          explanation: "Bằng chứng cần là người thật, việc thật hoặc sự kiện cụ thể để chứng minh cho lí lẽ."
        },
        {
          question: "Khi mở đầu các đoạn lí lẽ trong Thân bài, nên dùng từ nối nào để mạch lạc?",
          options: [
            "Ngày xửa ngày xưa...",
            "Trước hết,... / Bên cạnh đó,... / Hơn thế nữa,...",
            "Thế rồi...",
            "Tóm lại là..."
          ],
          correctIndex: 1,
          explanation: "Các từ chuyển đoạn như 'Trước hết', 'Bên cạnh đó' giúp các luận điểm tách bạch và logic."
        }
      ]
    },

    // =========================================================
    // LỚP 7 - TIẾNG ANH
    // =========================================================
    {
      id: "g7-eng-1",
      grade: "7",
      subject: "eng",
      title: "Quá khứ đơn vs Hiện tại hoàn thành",
      summary: "Phân biệt hành động đã chấm dứt hẳn trong quá khứ với hành động còn liên quan đến hiện tại.",
      duration: "18 phút",
      sections: [
        {
          icon: "🕰️",
          heading: "1. Điểm khác biệt cốt lõi",
          grid: [
            { title: "Past Simple (V2 / V-ed)", detail: "Có mốc thời gian rõ ràng ĐÃ QUA (yesterday, in 2020, 2 days ago)." },
            { title: "Present Perfect (have/has + V3)", detail: "KHÔNG rõ thời gian hoặc kéo dài đến hiện tại (for, since, already, yet, ever)." }
          ]
        },
        {
          icon: "🔊",
          heading: "2. Luyện nghe & phân biệt mẫu câu",
          vocab: [
            { word: "I visited Da Nang in 2023.", meaning: "Tôi đã đi Đà Nẵng năm 2023. (Có mốc 2023 → Quá khứ đơn)" },
            { word: "I have visited Da Nang three times.", meaning: "Tôi đã từng đi Đà Nẵng 3 lần. (Trải nghiệm → Hiện tại hoàn thành)" },
            { word: "She has lived here for five years.", meaning: "Cô ấy sống ở đây được 5 năm rồi. (for + khoảng thời gian)" },
            { word: "We have studied English since 2021.", meaning: "Chúng tôi học tiếng Anh từ năm 2021. (since + mốc thời gian)" }
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con nắm chắc cặp từ khóa 'since' (mốc thời gian) và 'for' (khoảng thời gian).",
        steps: [
          "Kiểm tra nhanh: '2020' dùng since hay for? (since). '3 years' dùng since hay for? (for).",
          "Nhắc con ôn lại bảng động từ bất quy tắc cột 3 (V3) như: go-went-gone, see-saw-seen, do-did-done."
        ],
        mistakes: [
          "Dùng Hiện tại hoàn thành khi câu đã có 'yesterday' hoặc 'last year'.",
          "Nhầm 'has' (cho He/She/It) với 'have' (cho I/You/We/They)."
        ],
        realLife: "Hỏi con: 'How long have you known your best friend?' (Con chơi với bạn thân được bao lâu rồi?)"
      },
      quiz: [
        {
          question: "My brother ______ in London since 2022.",
          options: ["lived", "lives", "has lived", "is living"],
          correctIndex: 2,
          explanation: "Có 'since 2022' (từ năm 2022 đến nay) → dùng Hiện tại hoàn thành: has lived."
        },
        {
          question: "We ______ that movie last weekend.",
          options: ["have seen", "saw", "see", "has seen"],
          correctIndex: 1,
          explanation: "Có mốc thời gian quá khứ xác định 'last weekend' → dùng Quá khứ đơn: saw."
        },
        {
          question: "Have you ______ eaten sushi?",
          options: ["ever", "yesterday", "ago", "last"],
          correctIndex: 0,
          explanation: "'Have you ever + V3...?' là cấu trúc hỏi về trải nghiệm (Bạn đã bao giờ... chưa?)."
        },
        {
          question: "They haven't finished their homework ______.",
          options: ["already", "just", "yet", "since"],
          correctIndex: 2,
          explanation: "'Yet' (chưa) đứng ở cuối câu phủ định hoặc câu hỏi trong thì Hiện tại hoàn thành."
        }
      ]
    },
    {
      id: "g7-eng-2",
      grade: "7",
      subject: "eng",
      title: "So sánh hơn, So sánh nhất & So sánh bằng",
      summary: "Cách so sánh tính từ ngắn, tính từ dài và cấu trúc 'as... as' trong tiếng Anh lớp 7.",
      duration: "15 phút",
      sections: [
        {
          icon: "📏",
          heading: "1. Công thức so sánh chuẩn",
          grid: [
            { title: "So sánh bằng", detail: "as + adj + as (ví dụ: as tall as, not as expensive as)" },
            { title: "So sánh hơn (2 đối tượng)", detail: "Ngắn: adj-er + than | Dài: more + adj + than" },
            { title: "So sánh nhất (≥ 3 đối tượng)", detail: "Ngắn: the adj-est | Dài: the most + adj" }
          ]
        },
        {
          icon: "🔊",
          heading: "2. Trường hợp bất quy tắc & Câu mẫu",
          vocab: [
            { word: "good - better - the best", meaning: "tốt - tốt hơn - tốt nhất" },
            { word: "bad - worse - the worst", meaning: "tệ - tệ hơn - tệ nhất" },
            { word: "This book is more interesting than that one.", meaning: "Quyển sách này thú vị hơn quyển kia." },
            { word: "She is the tallest girl in her class.", meaning: "Bạn ấy là cô gái cao nhất lớp." }
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con phân biệt tính từ ngắn (1 âm tiết, như tall, big) và tính từ dài (từ 2 âm tiết trở lên, như beautiful, expensive).",
        steps: [
          "Cho con so sánh các đồ vật trong nhà: cái bàn và cái ghế, hai quyển sách khác nhau.",
          "Nhấn mạnh quy tắc: Đã có 'more' thì KHÔNG thêm '-er'; đã có 'the most' thì KHÔNG thêm '-est'."
        ],
        mistakes: [
          "Viết sai dạng bất quy tắc thành 'gooder' hoặc 'more good' (đúng là 'better')."
        ],
        realLife: "Hỏi con: 'Which subject is more interesting, Math or English?'"
      },
      quiz: [
        {
          question: "Ha Noi is ______ than my hometown.",
          options: ["big", "biger", "bigger", "more big"],
          correctIndex: 2,
          explanation: "'Big' là tính từ ngắn (1 nguyên âm kẹp giữa 2 phụ âm) nên gấp đôi 'g' thành 'bigger'."
        },
        {
          question: "This exercise is ______ than the previous one.",
          options: ["more difficult", "difficulter", "most difficult", "as difficult"],
          correctIndex: 0,
          explanation: "'Difficult' là tính từ dài (3 âm tiết) nên so sánh hơn dùng 'more difficult than'."
        },
        {
          question: "Who is ______ student in your group?",
          options: ["the better", "best", "the best", "better"],
          correctIndex: 2,
          explanation: "So sánh nhất của 'good' là 'the best' (luôn có 'the')."
        },
        {
          question: "My sister is not ______ tall ______ my mother.",
          options: ["so / than", "as / as", "more / as", "as / than"],
          correctIndex: 1,
          explanation: "Cấu trúc so sánh bằng / không bằng là: (not) as + tính từ + as."
        }
      ]
    },

    // =========================================================
    // LỚP 7 - HÓA HỌC (KHTN 7)
    // =========================================================
    {
      id: "g7-chem-1",
      grade: "7",
      subject: "chem",
      title: "Nguyên tử & Mô hình Rutherford–Bohr",
      summary: "Khám phá cấu tạo bên trong của hạt nhỏ bé tạo nên mọi vật chất quanh ta.",
      duration: "16 phút",
      sections: [
        {
          icon: "⚛️",
          heading: "1. Cấu tạo của một Nguyên tử",
          text: "Nguyên tử là hạt vô cùng nhỏ và trung hòa về điện, gồm 2 phần:",
          diagram: {
            caption: "Mô hình Rutherford–Bohr của nguyên tử Carbon (6 proton + ở nhân, 6 electron - ở 2 lớp vỏ)",
            svg: `<svg viewBox="0 0 240 180" width="220" xmlns="http://www.w3.org/2000/svg">
              <circle cx="120" cy="90" r="72" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4,3"/>
              <circle cx="120" cy="90" r="42" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
              <circle cx="120" cy="90" r="18" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
              <text x="108" y="95" font-size="12" font-weight="800" fill="#dc2626">+6</text>
              <circle cx="120" cy="48" r="5.5" fill="#2563eb"/><circle cx="120" cy="132" r="5.5" fill="#2563eb"/>
              <circle cx="120" cy="18" r="5.5" fill="#2563eb"/><circle cx="120" cy="162" r="5.5" fill="#2563eb"/>
              <circle cx="48" cy="90" r="5.5" fill="#2563eb"/><circle cx="192" cy="90" r="5.5" fill="#2563eb"/>
            </svg>`
          },
          grid: [
            { title: "Hạt nhân (ở tâm)", detail: "Gồm hạt Proton (mang điện tích dương +) và Neutron (không mang điện)." },
            { title: "Vỏ nguyên tử (xung quanh)", detail: "Gồm các hạt Electron (mang điện tích âm -) chuyển động theo từng lớp." }
          ]
        },
        {
          icon: "🎯",
          heading: "2. Quy tắc vàng để nhớ",
          formula: "Số hạt Proton (p)  =  Số hạt Electron (e)   (nên nguyên tử trung hòa điện)",
          bullets: [
            "Lớp electron trong cùng (lớp 1): chứa tối đa 2 electron.",
            "Lớp thứ 2: chứa tối đa 8 electron.",
            "Khối lượng nguyên tử tập trung hầu hết ở hạt nhân (≈ số p + số n, tính bằng đơn vị amu)."
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con hình dung nguyên tử giống như Hệ Mặt Trời: Hạt nhân là Mặt Trời ở giữa, các Electron là các hành tinh quay xung quanh.",
        steps: [
          "Vẽ 1 vòng tròn nhỏ ở giữa (ghi +), vẽ các vòng tròn đồng tâm bên ngoài rồi chấm các hạt electron lên.",
          "Ví dụ với Carbon có 6e: lớp trong vẽ 2 chấm, lớp ngoài vẽ 4 chấm. Con tự vẽ sẽ nhớ rất nhanh!"
        ],
        mistakes: [
          "Nhầm lẫn dấu điện tích của Proton (+), Neutron (0) và Electron (-).",
          "Quên mất lớp trong cùng chỉ chứa tối đa 2 electron."
        ],
        realLife: "Giải thích cho con: Mọi thứ từ chiếc bút, giọt nước đến cơ thể chúng ta đều được xếp từ hàng tỉ tỉ nguyên tử."
      },
      quiz: [
        {
          question: "Hạt nhân nguyên tử được tạo thành từ những loại hạt nào?",
          options: [
            "Proton và Electron",
            "Proton và Neutron",
            "Neutron và Electron",
            "Chỉ có Electron"
          ],
          correctIndex: 1,
          explanation: "Hạt nhân nằm ở tâm gồm Proton (+) và Neutron (không mang điện); Electron (-) nằm ở lớp vỏ."
        },
        {
          question: "Vì sao nguyên tử luôn trung hòa về điện?",
          options: [
            "Vì số hạt proton bằng số hạt neutron",
            "Vì số hạt proton (+) luôn bằng số hạt electron (-)",
            "Vì nguyên tử không có hạt mang điện",
            "Vì neutron hút hết điện"
          ],
          correctIndex: 1,
          explanation: "Số điện tích dương (p) bằng số điện tích âm (e) nên tổng điện tích bằng 0."
        },
        {
          question: "Nguyên tử Oxygen có 8 electron. Số electron ở lớp trong cùng và lớp thứ 2 lần lượt là:",
          options: ["4 và 4", "2 và 6", "1 và 7", "8 và 0"],
          correctIndex: 1,
          explanation: "Lớp 1 chứa tối đa 2 electron, 6 electron còn lại xếp vào lớp thứ 2."
        },
        {
          question: "Khối lượng của nguyên tử tập trung chủ yếu ở đâu?",
          options: ["Lớp vỏ electron", "Hạt nhân nguyên tử", "Khoảng trống giữa vỏ và nhân", "Lớp electron ngoài cùng"],
          correctIndex: 1,
          explanation: "Khối lượng của electron rất nhỏ không đáng kể so với proton và neutron ở hạt nhân."
        }
      ]
    },
    {
      id: "g7-chem-2",
      grade: "7",
      subject: "chem",
      title: "Nguyên tố hóa học, Bảng tuần hoàn & Hóa trị",
      summary: "Cách đọc ký hiệu hóa học (H, O, C, Fe...) và lập công thức hóa học bằng quy tắc hóa trị.",
      duration: "18 phút",
      sections: [
        {
          icon: "🧪",
          heading: "1. Ký hiệu hóa học cần thuộc lòng",
          text: "Nguyên tố hóa học là tập hợp những nguyên tử cùng loại có cùng số proton trong hạt nhân. Chữ cái đầu viết HOA, chữ thứ hai (nếu có) viết thường.",
          grid: [
            { title: "H (Hydrogen) • O (Oxygen)", detail: "Khí nhẹ nhất (H) và khí duy trì sự sống (O)" },
            { title: "C (Carbon) • N (Nitrogen)", detail: "Có nhiều trong than, không khí (N₂ chiếm 78%)" },
            { title: "Na (Sodium) • Cl (Chlorine)", detail: "Kết hợp tạo muối ăn (NaCl)" },
            { title: "Fe (Iron) • Cu (Copper)", detail: "Sắt (Fe) và Đồng (Cu)" }
          ]
        },
        {
          icon: "📐",
          heading: "2. Quy tắc Hóa trị (Cực quan trọng)",
          formula: "Hợp chất AₓBᵧ (với hóa trị a, b)  ⇒  x · a  =  y · b",
          tip: "Mẹo lập nhanh công thức: Đổi chéo hóa trị xuống làm chỉ số rồi rút gọn tối giản! Ví dụ: Al (III) và O (II) → Al₂O₃."
        }
      ],
      parentGuide: {
        goal: "Giúp con thuộc các ký hiệu hóa học phổ biến như chơi thẻ bài, không bị sợ công thức hóa học.",
        steps: [
          "Làm 10 tấm thẻ nhỏ: mặt trước ghi 'Fe', mặt sau ghi 'Sắt - Hóa trị II, III'. Mỗi ngày đố con 5 phút.",
          "Luyện quy tắc 'đổi chéo hóa trị': Nếu 2 hóa trị bằng nhau (như Ca II và O II) thì triệt tiêu thành CaO (không viết Ca₂O₂)."
        ],
        mistakes: [
          "Viết sai chữ hoa/thường: ví dụ viết 'CL' hoặc 'co' thay vì 'Cl' (Clo) hoặc 'CO' (khí cacbon oxit).",
          "Quên rút gọn chỉ số khi đổi chéo hóa trị (ví dụ C IV và O II phải rút gọn thành CO₂, không để C₂O₄)."
        ],
        realLife: "Đọc thành phần trên chai nước khoáng hoặc hộp sữa (Canxi Ca, Natri Na, Magie Mg) để con thấy Hóa học ngay quanh mình."
      },
      quiz: [
        {
          question: "Ký hiệu hóa học nào sau đây viết ĐÚNG quy tắc?",
          options: ["na", "CL", "Fe", "cA"],
          correctIndex: 2,
          explanation: "Quy tắc ký hiệu hóa học: Chữ cái đầu viết HOA, chữ cái thứ hai viết thường → Fe (Sắt)."
        },
        {
          question: "Nguyên tố hóa học được đặc trưng bởi yếu tố nào?",
          options: ["Số neutron", "Số proton trong hạt nhân", "Kích thước bên ngoài", "Màu sắc"],
          correctIndex: 1,
          explanation: "Các nguyên tử có cùng số proton trong hạt nhân đều thuộc cùng một nguyên tố hóa học."
        },
        {
          question: "Biết Nhôm (Al) có hóa trị III và Oxygen (O) có hóa trị II. Công thức hóa học đúng của hợp chất tạo bởi Al và O là:",
          options: ["AlO", "Al₃O₂", "Al₂O₃", "Al₂O"],
          correctIndex: 2,
          explanation: "Áp dụng quy tắc đổi chéo hóa trị: Al hóa trị III, O hóa trị II ⇒ công thức là Al₂O₃."
        },
        {
          question: "Trong công thức hóa học của khí Carbon dioxide (CO₂), biết O có hóa trị II. Hóa trị của Carbon (C) là:",
          options: ["I", "II", "III", "IV"],
          correctIndex: 3,
          explanation: "Theo quy tắc hóa trị: 1 · a = 2 · II ⇒ a = IV. Vậy Carbon có hóa trị IV."
        }
      ]
    },

    // =========================================================
    // BÀI HỌC BỔ SUNG MỚI — LỚP 5 (TOÁN, VĂN, ANH, KHOA HỌC)
    // =========================================================
    {
      id: "g5-math-4",
      grade: "5",
      subject: "math",
      title: "Toán Chuyển động đều: Vận tốc, Quãng đường & Thời gian",
      summary: "Thuộc lòng 3 công thức v, s, t chỉ bằng một hình tam giác thần kỳ và cách đổi đơn vị thời gian.",
      duration: "18 phút",
      sections: [
        {
          icon: "🚗",
          heading: "1. Tam giác thần kỳ S - V - T (Không bao giờ quên công thức)",
          text: "Quãng đường (s) luôn nằm trên đỉnh tam giác; Vận tốc (v) và Thời gian (t) nằm ở hai góc đáy. Muốn tìm đại lượng nào, chỉ cần lấy tay che đại lượng đó lại!",
          diagram: {
            caption: "Che s → lấy v × t  |  Che v → lấy s : t  |  Che t → lấy s : v",
            svg: `<svg viewBox="0 0 300 165" width="280" xmlns="http://www.w3.org/2000/svg">
              <polygon points="150,15 45,150 255,150" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>
              <line x1="98" y1="82" x2="202" y2="82" stroke="#2563eb" stroke-width="2"/>
              <line x1="150" y1="82" x2="150" y2="150" stroke="#2563eb" stroke-width="2"/>
              <text x="142" y="65" font-size="22" font-weight="800" fill="#e11d48">s</text>
              <text x="105" y="130" font-size="22" font-weight="800" fill="#1e40af">v</text>
              <text x="143" y="128" font-size="18" font-weight="800" fill="#64748b">×</text>
              <text x="182" y="130" font-size="22" font-weight="800" fill="#059669">t</text>
            </svg>`
          },
          formula: "Quãng đường: s = v × t   |   Vận tốc: v = s : t   |   Thời gian: t = s : v"
        },
        {
          icon: "⏱️",
          heading: "2. Lưu ý vàng về đổi đơn vị Thời gian",
          text: "Nhiều bạn làm sai vì lấy 1 giờ 30 phút viết thành 1,3 giờ (SAI!). Vì 1 giờ = 60 phút nên phải lấy số phút chia 60:",
          grid: [
            { title: "15 phút = 0,25 giờ", detail: "Vì 15 : 60 = 1/4 = 0,25 giờ" },
            { title: "30 phút = 0,5 giờ", detail: "Vì 30 : 60 = 1/2 = 0,5 giờ (rưỡi)" },
            { title: "45 phút = 0,75 giờ", detail: "Vì 45 : 60 = 3/4 = 0,75 giờ" }
          ],
          workedExample: {
            title: "Ví dụ: Một ô tô đi với vận tốc 50 km/giờ trong 1 giờ 30 phút. Tính quãng đường?",
            steps: [
              "Bước 1: Đổi 1 giờ 30 phút = 1,5 giờ.",
              "Bước 2: Quãng đường ô tô đi được là: s = v × t = 50 × 1,5 = 75 (km)."
            ]
          }
        }
      ],
      parentGuide: {
        goal: "Giúp con nắm chắc mối quan hệ giữa Quãng đường, Vận tốc, Thời gian và không mắc bẫy đổi phút sang giờ.",
        steps: [
          "Vẽ hình tam giác S ở trên, V và T ở dưới lên góc bàn học của con.",
          "Đố nhanh con cách đổi giờ: '1 giờ 15 phút là mấy phẩy mấy giờ?' (1,25 giờ)."
        ],
        mistakes: [
          "Đổi sai 1 giờ 30 phút thành 1,3 giờ thay vì 1,5 giờ.",
          "Không kiểm tra sự tương ứng đơn vị (vận tốc là km/giờ nhưng thời gian lại để là phút)."
        ],
        realLife: "Khi chở con đi học hoặc đi chơi, chỉ vào đồng hồ công-tơ-mét (ví dụ 40 km/giờ) và đố con: 'Đi 30 phút với tốc độ này thì đi được bao nhiêu km?'"
      },
      quiz: [
        {
          question: "Một người đi xe đạp trong 2 giờ được quãng đường 24 km. Vận tốc của người đó là:",
          options: ["48 km/giờ", "12 km/giờ", "22 km/giờ", "14 km/giờ"],
          correctIndex: 1,
          explanation: "Áp dụng công thức v = s : t = 24 : 2 = 12 (km/giờ)."
        },
        {
          question: "Đổi 2 giờ 15 phút ra đơn vị giờ (số thập phân) ta được:",
          options: ["2,15 giờ", "2,25 giờ", "2,5 giờ", "2,45 giờ"],
          correctIndex: 1,
          explanation: "Ta có 15 phút = 15 : 60 = 0,25 giờ. Vậy 2 giờ 15 phút = 2,25 giờ."
        },
        {
          question: "Một ô tô chạy với vận tốc 60 km/giờ trong 1,5 giờ. Quãng đường ô tô đi được là:",
          options: ["40 km", "75 km", "90 km", "120 km"],
          correctIndex: 2,
          explanation: "Quãng đường s = v × t = 60 × 1,5 = 90 (km)."
        },
        {
          question: "Quãng đường từ nhà đến trường dài 6 km. Bạn Nam đi xe đạp với vận tốc 12 km/giờ thì hết bao nhiêu phút?",
          options: ["2 giờ", "30 phút", "20 phút", "50 phút"],
          correctIndex: 1,
          explanation: "Thời gian t = s : v = 6 : 12 = 0,5 giờ = 30 phút."
        }
      ]
    },
    {
      id: "g5-math-5",
      grade: "5",
      subject: "math",
      title: "Hình hộp chữ nhật & Hình lập phương (Diện tích & Thể tích)",
      summary: "Phân biệt diện tích xung quanh, diện tích toàn phần và thể tích qua mô hình chiếc hộp quà.",
      duration: "18 phút",
      sections: [
        {
          icon: "📦",
          heading: "1. Hình hộp chữ nhật (Dài a, Rộng b, Cao c)",
          text: "Hãy tưởng tượng căn phòng học hoặc chiếc hộp sữa: có 4 mặt bên xung quanh và 2 mặt đáy (trên, dưới).",
          diagram: {
            caption: "Hình hộp chữ nhật có chiều dài a, chiều rộng b và chiều cao c",
            svg: `<svg viewBox="0 0 300 160" width="280" xmlns="http://www.w3.org/2000/svg">
              <polygon points="50,55 190,55 240,25 100,25" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
              <rect x="50" y="55" width="140" height="80" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
              <polygon points="190,55 240,25 240,105 190,135" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
              <text x="110" y="152" font-size="13" font-weight="800" fill="#1e40af">a (dài)</text>
              <text x="218" y="128" font-size="13" font-weight="800" fill="#059669">b (rộng)</text>
              <text x="246" y="70" font-size="13" font-weight="800" fill="#e11d48">c (cao)</text>
            </svg>`
          },
          formula: "S_xq = (a + b) × 2 × c   |   S_tp = S_xq + (a × b × 2)   |   Thể tích V = a × b × c"
        },
        {
          icon: "🎲",
          heading: "2. Hình lập phương (6 mặt đều là hình vuông cạnh a)",
          text: "Hình lập phương giống khối Rubik: 6 mặt là 6 hình vuông bằng nhau.",
          formula: "S_xq = (a × a) × 4   |   S_tp = (a × a) × 6   |   Thể tích V = a × a × a",
          tip: "Chú ý thực tế: Nếu đề bài nói 'cái bể cá không có nắp' hoặc 'quét sơn căn phòng (không sơn sàn)', thì diện tích đáy chỉ cộng 1 lần (a × b) thay vì nhân 2!"
        }
      ],
      parentGuide: {
        goal: "Giúp con hình dung trực quan trên vỏ hộp sữa hoặc hộp bánh để không nhầm diện tích 1 mặt với diện tích xung quanh.",
        steps: [
          "Cầm 1 vỏ hộp bánh hình chữ nhật: chỉ cho con 4 mặt đứng là 'xung quanh', mặt trên và mặt dưới là '2 đáy'.",
          "Đố con: 'Nếu làm cái thùng tôn không nắp thì có mấy mặt đáy?' (Chỉ có 1 mặt đáy dưới)."
        ],
        mistakes: [
          "Tính diện tích toàn phần bể cá KHÔNG NẮP nhưng vẫn nhân 2 diện tích đáy.",
          "Nhầm đơn vị thể tích (cm³, dm³, m³) với đơn vị diện tích (cm², m²). Nhớ: 1 dm³ = 1 lít nước."
        ],
        realLife: "Cùng con đọc thể tích ghi trên hộp sữa tươi (1 lít = 1 dm³) và đo thử kích thước hộp."
      },
      quiz: [
        {
          question: "Thể tích của hình hộp chữ nhật có chiều dài 5 cm, chiều rộng 4 cm, chiều cao 3 cm là:",
          options: ["60 cm²", "60 cm³", "27 cm³", "47 cm³"],
          correctIndex: 1,
          explanation: "Thể tích V = a × b × c = 5 × 4 × 3 = 60 (cm³)."
        },
        {
          question: "Một hình lập phương có cạnh dài 4 cm. Diện tích TOÀN PHẦN của hình lập phương đó là:",
          options: ["64 cm²", "96 cm²", "16 cm²", "24 cm²"],
          correctIndex: 1,
          explanation: "Diện tích 1 mặt là 4 × 4 = 16 cm². Diện tích toàn phần (6 mặt) là: 16 × 6 = 96 cm²."
        },
        {
          question: "Đổi đơn vị: 1 dm³ bằng bao nhiêu lít nước?",
          options: ["10 lít", "100 lít", "1 lít", "0,1 lít"],
          correctIndex: 2,
          explanation: "Trong thực tế, 1 đề-xi-mét khối (1 dm³) chính bằng đúng 1 lít (1L)."
        },
        {
          question: "Một bể cá dạng hình hộp chữ nhật KHÔNG CÓ NẮP có diện tích xung quanh là 50 dm², diện tích mặt đáy là 20 dm². Diện tích kính dùng làm bể cá là:",
          options: ["70 dm²", "90 dm²", "100 dm²", "30 dm²"],
          correctIndex: 0,
          explanation: "Vì bể không có nắp nên chỉ có 1 mặt đáy: S = S_xq + S_đáy = 50 + 20 = 70 dm²."
        }
      ]
    },
    {
      id: "g5-van-3",
      grade: "5",
      subject: "van",
      title: "Liên kết câu (Phép lặp, Phép thế, Phép nối) & Văn tả người",
      summary: "Nhận diện 3 cách liên kết các câu trong đoạn văn và bí quyết tả ngoại hình, hoạt động sinh động.",
      duration: "15 phút",
      sections: [
        {
          icon: "🔗",
          heading: "1. Ba phép liên kết câu trong đoạn văn",
          text: "Để các câu trong đoạn văn gắn bó chặt chẽ với nhau, ta dùng 3 phép liên kết sau:",
          grid: [
            { title: "1. Phép lặp từ ngữ", detail: "Lặp lại ở câu sau từ ngữ đã có ở câu trước để nhấn mạnh chủ đề." },
            { title: "2. Phép thế từ ngữ", detail: "Thay bằng đại từ (nó, họ, bác ấy...) hoặc từ đồng nghĩa để câu văn không bị lặp nhàm chán." },
            { title: "3. Phép nối", detail: "Dùng từ nối ở đầu câu sau: Nhưng, Tuy nhiên, Vì vậy, Hơn nữa, Sau đó..." }
          ]
        },
        {
          icon: "👩‍🏫",
          heading: "2. Bí quyết viết bài văn Tả người (Ông bà, Bố mẹ, Thầy cô, Bạn bè)",
          bullets: [
            "Tả ngoại hình: Chọn 2-3 nét nổi bật nhất (mái tóc, đôi mắt, nụ cười, bàn tay) thay vì liệt kê tất cả.",
            "Tả hoạt động & tính tình: Kết hợp tả người đó đang làm việc quen thuộc (mẹ nấu ăn, cô giáo viết bảng) và 1 kỷ niệm nhỏ đáng nhớ với em."
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con làm đúng câu hỏi 'Hai câu văn trên liên kết với nhau bằng cách nào?' trong đề thi Tiếng Việt lớp 5.",
        steps: [
          "Hướng dẫn con tìm từ ở câu thứ 2 xem nó giống hệt câu 1 (phép lặp), thay thế cho tên riêng ở câu 1 (phép thế), hay đứng đầu câu 2 để nối (phép nối).",
          "Khi viết văn tả người, khuyến khích con quan sát thật ngoài đời (ví dụ đôi bàn tay của mẹ hay nụ cười của bà)."
        ],
        mistakes: [
          "Nhầm lẫn giữa 'lặp từ do nghèo vốn từ' với 'phép lặp có chủ đích để liên kết câu'."
        ],
        realLife: "Cùng con đọc một đoạn truyện ngắn và đố con tìm các từ 'cậu ấy', 'chú mèo đó' xem chúng thay thế cho từ nào ở câu trước."
      },
      quiz: [
        {
          question: "Trong hai câu: 'Lan rất chăm đọc sách. Bạn ấy thường đến thư viện mỗi chiều.', từ 'Bạn ấy' sử dụng phép liên kết nào?",
          options: ["Phép lặp", "Phép thế", "Phép nối", "Phép so sánh"],
          correctIndex: 1,
          explanation: "Từ 'Bạn ấy' ở câu 2 dùng để thay thế cho danh từ riêng 'Lan' ở câu 1 → đây là phép thế."
        },
        {
          question: "Trong hai câu: 'Trời đã khuya. Nhưng mẹ vẫn miệt mài bên bàn làm việc.', từ 'Nhưng' thuộc phép liên kết nào?",
          options: ["Phép nối", "Phép lặp", "Phép thế", "Phép nhân hóa"],
          correctIndex: 0,
          explanation: "Quan hệ từ 'Nhưng' đứng đầu câu 2 dùng để nối câu 2 với câu 1 → phép nối."
        },
        {
          question: "Khi viết văn tả người, để bài văn sinh động và chân thực, em nên:",
          options: [
            "Chỉ tả ngoại hình, không tả hoạt động",
            "Chọn lọc các chi tiết tiêu biểu về ngoại hình kết hợp tả hoạt động, tính tình và kỷ niệm",
            "Chép nguyên văn bài văn mẫu",
            "Chỉ kể một câu chuyện mà không tả nét nào"
          ],
          correctIndex: 1,
          explanation: "Kết hợp hài hòa giữa ngoại hình tiêu biểu và hoạt động, tính cách sẽ giúp hình ảnh người được tả hiện lên sống động."
        },
        {
          question: "Hai câu: 'Đền Thượng nằm chót vót trên đỉnh núi Nghĩa Lĩnh. Trước đền, những khóm hải đường đâm bông rực đỏ.' liên kết với nhau bằng:",
          options: ["Phép thế", "Phép nối", "Phép lặp từ 'đền'", "Không có liên kết"],
          correctIndex: 2,
          explanation: "Câu 2 lặp lại từ 'đền' đã xuất hiện ở câu 1 → phép lặp từ ngữ."
        }
      ]
    },
    {
      id: "g5-eng-3",
      grade: "5",
      subject: "eng",
      title: "Tương lai đơn (Will) & Hỏi thăm Sức khỏe, Thời tiết",
      summary: "Cách nói về dự đoán tương lai (will / won't) và các mẫu câu giao tiếp chủ đề Health & Weather.",
      duration: "15 phút",
      sections: [
        {
          icon: "🌤️",
          heading: "1. Thì Tương lai đơn (Future Simple với WILL)",
          text: "Dùng để nói về việc sẽ xảy ra trong tương lai (tomorrow, next week, this weekend).",
          formula: "(+) S + will + V (nguyên mẫu)   |   (-) S + won't + V   |   (?) Will + S + V?",
          vocab: [
            { word: "I think we will go to the beach tomorrow.", meaning: "Mình nghĩ ngày mai chúng mình sẽ đi biển." },
            { word: "What will the weather be like tomorrow?", meaning: "Thời tiết ngày mai sẽ như thế nào?" },
            { word: "It will be hot and sunny.", meaning: "Trời sẽ nóng và có nắng." }
          ]
        },
        {
          icon: "🩺",
          heading: "2. Hỏi thăm sức khỏe & Đưa ra lời khuyên (Should / Shouldn't)",
          vocab: [
            { word: "What's the matter with you?", meaning: "Bạn bị làm sao thế?" },
            { word: "I have a headache and a fever.", meaning: "Mình bị đau đầu và sốt." },
            { word: "You should take a rest and drink warm water.", meaning: "Bạn nên nghỉ ngơi và uống nước ấm." },
            { word: "You shouldn't eat too much ice cream.", meaning: "Bạn không nên ăn quá nhiều kem." }
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con nhớ quy tắc vàng: Sau 'will', 'won't', 'should', 'shouldn't' thì động từ LUÔN GIỮ NGUYÊN (không thêm s, ed hay ing).",
        steps: [
          "Cùng con bấm nút 'Nghe' từng câu mẫu và đóng vai Bác sĩ - Bệnh nhân bằng tiếng Anh.",
          "Hỏi con kế hoạch cuối tuần này: 'Where will we go this Sunday?'"
        ],
        mistakes: [
          "Thêm 'to' sau will hoặc should (ví dụ viết 'will to go' hoặc 'should to rest' là SAI)."
        ],
        realLife: "Mỗi sáng mở cửa sổ, hỏi con: 'What's the weather like today?' (It's sunny / cloudy / rainy / cool)."
      },
      quiz: [
        {
          question: "My family ______ visit Da Lat next month.",
          options: ["will", "went", "goes", "going"],
          correctIndex: 0,
          explanation: "Có 'next month' (tháng tới - tương lai) và động từ nguyên mẫu 'visit' nên điền 'will'."
        },
        {
          question: "A: 'What's the matter with you?' — B: 'I have a toothache.' — A: 'You ______ go to the dentist.'",
          options: ["shouldn't", "should", "did", "are"],
          correctIndex: 1,
          explanation: "Khi bị đau răng (toothache), lời khuyên hợp lý là 'You should go to the dentist' (Bạn nên đi khám nha sĩ)."
        },
        {
          question: "What ______ the weather be like tomorrow?",
          options: ["is", "was", "will", "does"],
          correctIndex: 2,
          explanation: "Hỏi thời tiết ngày mai (tomorrow) dùng cấu trúc: 'What will the weather be like tomorrow?'"
        },
        {
          question: "Chọn câu viết ĐÚNG ngữ pháp:",
          options: [
            "She will goes to the party.",
            "She will to go to the party.",
            "She will go to the party.",
            "She wills go to the party."
          ],
          correctIndex: 2,
          explanation: "Sau 'will', động từ luôn ở dạng nguyên mẫu không chia ('will go')."
        }
      ]
    },
    {
      id: "g5-chem-3",
      grade: "5",
      subject: "chem",
      title: "Sự cháy, Khí Oxygen & Phòng chống cháy nổ",
      summary: "Hiểu vì sao ngọn nến tắt khi úp cốc thủy tinh và 3 điều kiện tạo nên sự cháy.",
      duration: "12 phút",
      sections: [
        {
          icon: "🕯️",
          heading: "1. Thí nghiệm ngọn nến & Vai trò của khí Oxygen",
          text: "Trong không khí có khoảng 78% khí Nitrogen, 21% khí Oxygen và 1% các khí khác. Khí Oxygen là chất duy trì sự hô hấp và sự cháy!",
          grid: [
            { title: "Khi úp cốc kín lên ngọn nến", detail: "Nến cháy yếu dần rồi tắt hẳn vì khí Oxygen bên trong cốc đã bị dùng hết." },
            { title: "Sản phẩm của sự cháy", detail: "Khi gỗ, giấy, xăng dầu cháy sẽ sinh ra khí Carbon dioxide (CO₂), hơi nước và nhiệt." }
          ]
        },
        {
          icon: "🧯",
          heading: "2. Cách dập tắt đám cháy an toàn",
          bullets: [
            "Muốn dập tắt lửa, ta phải: (1) Hạ nhiệt độ xuống, hoặc (2) Ngăn không cho chất cháy tiếp xúc với khí Oxygen (như trùm chăn ướt, phun bọt chữa cháy, phủ cát).",
            "Tuyệt đối KHÔNG tạt nước vào đám cháy xăng dầu hoặc đám cháy đang có điện!"
          ]
        }
      ],
      parentGuide: {
        goal: "Vừa giúp con hiểu kiến thức Khoa học - Hóa học lớp 5, vừa trang bị kỹ năng an toàn phòng cháy chữa cháy trong gia đình.",
        steps: [
          "Giải thích cho con: 'Khi quạt bếp than, ta thổi thêm không khí (Oxygen) vào nên than bùng cháy mạnh hơn'.",
          "Hỏi con số điện thoại cứu hỏa khẩn cấp là số mấy (114) và cách thoát hiểm khi có khói (cúi thấp người, dùng khăn ướt che mũi miệng)."
        ],
        mistakes: [
          "Tưởng rằng khí nhiều nhất trong không khí là Oxygen (thực tế Nitrogen chiếm tới 78%, Oxygen chiếm 21%)."
        ],
        realLife: "Chỉ cho con vị trí bình chữa cháy và cầu dao điện tổng trong nhà."
      },
      quiz: [
        {
          question: "Khí nào trong không khí đóng vai trò quyết định để duy trì sự cháy và sự hô hấp?",
          options: ["Khí Nitrogen (Ni-tơ)", "Khí Oxygen (O-xi)", "Khí Carbon dioxide", "Hơi nước"],
          correctIndex: 1,
          explanation: "Khí Oxygen cần thiết cho sự hô hấp của sinh vật và duy trì sự cháy."
        },
        {
          question: "Vì sao khi úp một chiếc cốc thủy tinh kín lên ngọn nến đang cháy, một lát sau ngọn nến lại bị tắt?",
          options: [
            "Vì cốc thủy tinh làm lạnh ngọn nến",
            "Vì lượng khí Oxygen trong cốc đã bị tiêu thụ hết",
            "Vì ánh sáng không vào được",
            "Vì sáp nến tự biến mất"
          ],
          correctIndex: 1,
          explanation: "Sự cháy cần khí Oxygen; khi úp kín cốc, Oxygen trong cốc cạn hết nên nến tắt."
        },
        {
          question: "Trong không khí sạch, khí nào chiếm tỉ lệ lớn nhất (khoảng 78%)?",
          options: ["Khí Oxygen (21%)", "Khí Nitrogen (78%)", "Khí Carbon dioxide", "Khí Hydrogen"],
          correctIndex: 1,
          explanation: "Không khí gồm khoảng 78% khí Nitrogen, 21% khí Oxygen và 1% các khí khác."
        },
        {
          question: "Khi chẳng may chảo dầu ăn trên bếp bị bốc lửa, cách xử lý nào AN TOÀN và ĐÚNG khoa học nhất?",
          options: [
            "Đổ ngay một ca nước lạnh vào chảo dầu",
            "Tắt bếp và dùng nắp vung đậy kín mặt chảo để ngăn khí Oxygen",
            "Quạt thật mạnh vào chảo",
            "Đổ thêm dầu ăn vào"
          ],
          correctIndex: 1,
          explanation: "Đậy kín nắp vung giúp cắt nguồn cung cấp khí Oxygen làm lửa tắt ngay. Tuyệt đối không đổ nước vào dầu đang cháy vì sẽ làm dầu bắn tung tóe!"
        }
      ]
    },

    // =========================================================
    // BÀI HỌC BỔ SUNG MỚI — LỚP 7 (TOÁN, VĂN, ANH, KHTN HÓA)
    // =========================================================
    {
      id: "g7-math-6",
      grade: "7",
      subject: "math",
      title: "Biểu thức đại số & Đa thức một biến (Bậc, Hệ số, Nghiệm)",
      summary: "Làm chủ đa thức một biến: cách sắp xếp theo lũy thừa giảm dần, tìm bậc, hệ số và nghiệm của đa thức.",
      duration: "20 phút",
      sections: [
        {
          icon: "🧮",
          heading: "1. Đa thức một biến, Bậc và Hệ số",
          text: "Đa thức một biến (thường ký hiệu P(x), Q(x)) là tổng của những đơn thức của cùng một biến x.",
          grid: [
            { title: "Bậc của đa thức (đã thu gọn)", detail: "Là số mũ CAO NHẤT của biến x trong đa thức đó." },
            { title: "Hệ số cao nhất", detail: "Là con số đứng ngay trước lũy thừa có số mũ cao nhất." },
            { title: "Hệ số tự do", detail: "Là số hạng không chứa chữ x (tương ứng x⁰)." }
          ],
          workedExample: {
            title: "Ví dụ: Cho đa thức P(x) = 3x² - 5x³ + 7 + 2x",
            steps: [
              "Bước 1 (Sắp xếp giảm dần): P(x) = -5x³ + 3x² + 2x + 7.",
              "Bước 2 (Xác định): Bậc của P(x) là 3 (vì mũ cao nhất là x³). Hệ số cao nhất là -5. Hệ số tự do là 7."
            ]
          }
        },
        {
          icon: "🎯",
          heading: "2. Nghiệm của đa thức một biến",
          formula: "Nếu tại x = a, đa thức P(x) có giá trị bằng 0 (tức là P(a) = 0) thì a gọi là NGHIỆM của đa thức P(x).",
          tip: "Muốn tìm nghiệm của đa thức P(x), ta chỉ cần cho P(x) = 0 rồi giải bài toán tìm x!"
        }
      ],
      parentGuide: {
        goal: "Giúp con không bị mất điểm ở các câu hỏi lý thuyết rất dễ trong đề thi Học kỳ 2 lớp 7 (tìm bậc, hệ số cao nhất, hệ số tự do).",
        steps: [
          "Nhắc con quy tắc số 1: Trước khi tìm Bậc hay Hệ số cao nhất, BẮT BUỘC phải thu gọn đa thức (cộng trừ các hạng tử cùng số mũ) và sắp xếp từ mũ to xuống mũ nhỏ.",
          "Luyện cho con thay số x vào đa thức để kiểm tra nghiệm."
        ],
        mistakes: [
          "Chưa thu gọn đa thức đã vội kết luận bậc (ví dụ: 2x³ + 5x - 2x³ rút gọn hết x³ nên bậc chỉ là 1, không phải 3).",
          "Quên dấu trừ (-) đứng trước hệ số (ví dụ trong -5x³ thì hệ số là -5 chứ không phải 5)."
        ],
        realLife: "Tính tiền taxi theo quãng đường x (km): Tiền = 15.000 × x + 10.000 chính là một đa thức bậc nhất theo biến x!"
      },
      quiz: [
        {
          question: "Cho đa thức P(x) = 4x³ - 2x² + 5x - 9. Bậc và hệ số tự do của P(x) lần lượt là:",
          options: ["Bậc 4; hệ số tự do 9", "Bậc 3; hệ số tự do -9", "Bậc 3; hệ số tự do 4", "Bậc 2; hệ số tự do -9"],
          correctIndex: 1,
          explanation: "Số mũ cao nhất của x là 3 nên đa thức có bậc 3. Số hạng không chứa x là -9 (nhớ lấy cả dấu trừ)."
        },
        {
          question: "Thu gọn đa thức Q(x) = 2x² + 3x - 5x² + 1 ta được:",
          options: ["7x² + 3x + 1", "-3x² + 3x + 1", "-3x⁴ + 3x + 1", "3x² + 3x + 1"],
          correctIndex: 1,
          explanation: "Nhóm các hạng tử cùng bậc: (2x² - 5x²) + 3x + 1 = -3x² + 3x + 1."
        },
        {
          question: "Nghiệm của đa thức A(x) = 2x - 6 là:",
          options: ["x = 2", "x = -3", "x = 3", "x = 6"],
          correctIndex: 2,
          explanation: "Cho 2x - 6 = 0 ⇒ 2x = 6 ⇒ x = 3. Kiểm tra lại: A(3) = 2·3 - 6 = 0."
        },
        {
          question: "Tính giá trị của biểu thức M(x) = x² - 3x + 2 tại x = 2:",
          options: ["0", "2", "4", "-2"],
          correctIndex: 0,
          explanation: "Thay x = 2 vào M(x): M(2) = 2² - 3·2 + 2 = 4 - 6 + 2 = 0 (Vậy x = 2 cũng là một nghiệm của M(x))."
        }
      ]
    },
    {
      id: "g7-math-7",
      grade: "7",
      subject: "math",
      title: "Hình học 4: Tam giác cân, Tam giác đều & Đường vuông góc, Đường xiên",
      summary: "Nắm trọn tính chất hai góc ở đáy của tam giác cân và quan hệ giữa góc với cạnh đối diện trong tam giác.",
      duration: "20 phút",
      sections: [
        {
          icon: "⛺",
          heading: "1. Tam giác cân & Tam giác đều",
          text: "Tam giác cân là tam giác có 2 cạnh bên bằng nhau. Khi đó, hai góc ở đáy cũng LUÔN BẰNG NHAU!",
          diagram: {
            caption: "ΔABC cân tại A có AB = AC và hai góc ở đáy B̂ = Ĉ",
            svg: `<svg viewBox="0 0 280 165" width="260" xmlns="http://www.w3.org/2000/svg">
              <polygon points="140,20 55,140 225,140" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>
              <line x1="90" y1="75" x2="104" y2="83" stroke="#e11d48" stroke-width="2.5"/>
              <line x1="190" y1="75" x2="176" y2="83" stroke="#e11d48" stroke-width="2.5"/>
              <text x="135" y="15" font-size="14" font-weight="800" fill="#1e40af">A (đỉnh)</text>
              <text x="38" y="148" font-size="14" font-weight="800" fill="#e11d48">B</text>
              <text x="232" y="148" font-size="14" font-weight="800" fill="#e11d48">C</text>
              <text x="108" y="132" font-size="13" font-weight="700" fill="#1e40af">B̂ = Ĉ</text>
            </svg>`
          },
          formula: "Trong ΔABC cân tại A:   B̂ = Ĉ = (180° - Â) : 2   |   Â = 180° - 2 × B̂",
          grid: [
            { title: "Tam giác đều", detail: "Có 3 cạnh bằng nhau và 3 góc đều bằng 60°." },
            { title: "Tam giác vuông cân", detail: "Có 1 góc vuông 90° và hai góc nhọn ở đáy đều bằng 45°." }
          ]
        },
        {
          icon: "📏",
          heading: "2. Quan hệ giữa Góc và Cạnh đối diện & Bất đẳng thức tam giác",
          bullets: [
            "Trong một tam giác, góc đối diện với cạnh lớn hơn là góc lớn hơn (và ngược lại: cạnh đối diện với góc lớn hơn là cạnh lớn hơn).",
            "Trong tam giác vuông, cạnh huyền (đối diện góc 90°) là cạnh LỚN NHẤT.",
            "Bất đẳng thức tam giác: Tổng độ dài hai cạnh bất kỳ luôn LỚN HƠN độ dài cạnh còn lại (a + b > c)."
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con tính nhanh các góc trong tam giác cân và kiểm tra xem 3 đoạn thẳng có ghép được thành tam giác hay không.",
        steps: [
          "Dạy con mẹo kiểm tra 3 cạnh có lập thành tam giác không: Chỉ cần lấy 2 cạnh NHỎ NHẤT cộng lại, nếu LỚN HƠN cạnh dài nhất thì lập được tam giác!",
          "Ví dụ: 3cm, 4cm, 5cm → 3 + 4 = 7 > 5 (Lập được tam giác). Còn 2cm, 3cm, 6cm → 2 + 3 = 5 < 6 (Không ghép tới nhau được)."
        ],
        mistakes: [
          "Nhầm đỉnh cân: Đề bài cho 'ΔABC cân tại B' thì hai cạnh bằng nhau phải là BA = BC và hai góc đáy là Â = Ĉ."
        ],
        realLife: "Lấy 3 chiếc đũa hoặc 3 que tính có độ dài khác nhau cho con xếp thử thành hình tam giác."
      },
      quiz: [
        {
          question: "Cho tam giác ABC cân tại A, biết góc ở đỉnh Â = 40°. Số đo góc ở đáy B̂ là:",
          options: ["40°", "140°", "70°", "80°"],
          correctIndex: 2,
          explanation: "Vì ΔABC cân tại A nên B̂ = Ĉ = (180° - Â) : 2 = (180° - 40°) : 2 = 70°."
        },
        {
          question: "Mỗi góc của một TAM GIÁC ĐỀU có số đo bằng bao nhiêu?",
          options: ["45°", "60°", "90°", "180°"],
          correctIndex: 1,
          explanation: "Tam giác đều có 3 góc bằng nhau và tổng bằng 180°, nên mỗi góc bằng 180° : 3 = 60°."
        },
        {
          question: "Bộ ba độ dài nào dưới đây CÓ THỂ là độ dài ba cạnh của một tam giác?",
          options: [
            "2 cm; 3 cm; 6 cm",
            "3 cm; 4 cm; 7 cm",
            "4 cm; 5 cm; 8 cm",
            "1 cm; 2 cm; 4 cm"
          ],
          correctIndex: 2,
          explanation: "Kiểm tra tổng 2 cạnh nhỏ: 4 + 5 = 9 > 8 (thỏa mãn bất đẳng thức tam giác). Ở các câu kia: 2+3 < 6; 3+4 = 7; 1+2 < 4 nên không tạo thành tam giác."
        },
        {
          question: "Trong tam giác ABC có Â = 80°, B̂ = 60°, Ĉ = 40°. Cạnh lớn nhất của tam giác ABC là:",
          options: ["Cạnh AB", "Cạnh BC", "Cạnh AC", "Ba cạnh bằng nhau"],
          correctIndex: 1,
          explanation: "Góc Â = 80° là góc lớn nhất, mà cạnh đối diện với góc Â là cạnh BC, nên BC là cạnh lớn nhất."
        }
      ]
    },
    {
      id: "g7-van-3",
      grade: "7",
      subject: "van",
      title: "Kho tàng Tục ngữ Việt Nam & Cách nêu cảm nghĩ về tác phẩm",
      summary: "Nắm vững đặc điểm hình thức, nội dung của tục ngữ về thiên nhiên, lao động và con người.",
      duration: "15 phút",
      sections: [
        {
          icon: "🌾",
          heading: "1. Đặc điểm của Tục ngữ",
          text: "Tục ngữ là những câu nói dân gian ngắn gọn, ổn định, có nhịp điệu, hình ảnh, đúc kết kinh nghiệm của nhân dân về thiên nhiên, lao động sản xuất và con người.",
          grid: [
            { title: "Về thiên nhiên & lao động", detail: "'Đêm tháng năm chưa nằm đã sáng / Ngày tháng mười chưa cười đã tối', 'Nhất nước, nhì phân, tam cần, tứ giống'." },
            { title: "Về con người & xã hội", detail: "'Học ăn, học nói, học gói, học mở', 'Uống nước nhớ nguồn', 'Một cây làm chẳng nên non...'." }
          ]
        },
        {
          icon: "💡",
          heading: "2. Phân biệt Nghĩa đen và Nghĩa bóng trong Tục ngữ",
          bullets: [
            "Nghĩa đen (nghĩa trực tiếp): Hình ảnh cụ thể được nhắc tới trong câu (nước, nguồn, quả, kẻ trồng cây...).",
            "Nghĩa bóng (nghĩa hàm ẩn): Bài học đạo lý, lời khuyên sâu sắc về lối sống của con người."
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con hiểu sâu ý nghĩa các câu tục ngữ quen thuộc và biết vận dụng vào bài viết Nghị luận xã hội lớp 7.",
        steps: [
          "Đố con giải thích tại sao tháng 5 (mùa hè) ngày lại dài đêm lại ngắn, còn tháng 10 (mùa đông) trời lại mau tối.",
          "Khuyến khích con trích dẫn 1 câu tục ngữ vào phần Thân bài khi viết văn nghị luận để bài văn được điểm cao."
        ],
        mistakes: [
          "Nhầm lẫn giữa Tục ngữ (câu trọn vẹn nêu kinh nghiệm/đạo lý) với Thành ngữ (cụm từ cố định chỉ mang tính hình tượng như 'mẹ tròn con vuông')."
        ],
        realLife: "Trò chuyện cùng con về câu 'Ăn quả nhớ kẻ trồng cây' trong dịp lễ Tết hoặc ngày Nhà giáo Việt Nam 20/11."
      },
      quiz: [
        {
          question: "Câu tục ngữ 'Đêm tháng năm chưa nằm đã sáng / Ngày tháng mười chưa cười đã tối' sử dụng biện pháp nghệ thuật nổi bật nào?",
          options: [
            "Nhân hóa",
            "Nói quá (phóng đại) kết hợp đối lập",
            "Hoán dụ",
            "Điệp từ"
          ],
          correctIndex: 1,
          explanation: "Cách nói 'chưa nằm đã sáng', 'chưa cười đã tối' là biện pháp nói quá kết hợp phép đối để nhấn mạnh ngày dài vào mùa hạ và đêm dài vào mùa đông."
        },
        {
          question: "Câu tục ngữ 'Nhất nước, nhì phân, tam cần, tứ giống' đúc kết kinh nghiệm về lĩnh vực gì?",
          options: [
            "Dự báo thời tiết",
            "Trồng trọt và lao động sản xuất nông nghiệp",
            "Giao tiếp ứng xử",
            "Đi biển"
          ],
          correctIndex: 1,
          explanation: "Câu tục ngữ nêu 4 yếu tố quan trọng nhất theo thứ tự ưu tiên trong nghề trồng lúa: Nước, Phân bón, Sự cần cù và Giống cây."
        },
        {
          question: "Câu tục ngữ nào dưới đây khuyên chúng ta phải biết kiên trì, bền bỉ thì mới thành công?",
          options: [
            "Có công mài sắt, có ngày nên kim.",
            "Thương người như thể thương thân.",
            "Đói cho sạch, rách cho thơm.",
            "Tấc đất tấc vàng."
          ],
          correctIndex: 0,
          explanation: "Hình ảnh mài thanh sắt to thành chiếc kim nhỏ khuyên con người có lòng kiên trì, nhẫn nại ắt sẽ thành công."
        },
        {
          question: "Trong câu 'Học ăn, học nói, học gói, học mở', việc lặp lại từ 'học' nhằm nhấn mạnh điều gì?",
          options: [
            "Chỉ cần học ăn uống",
            "Con người cần phải học hỏi toàn diện từ những việc nhỏ nhất đến cách giao tiếp, ứng xử khéo léo",
            "Việc học rất vất vả",
            "Không cần học văn hóa"
          ],
          correctIndex: 1,
          explanation: "Điệp từ 'học' khẳng định mọi kỹ năng sống và giao tiếp trong đời đều cần rèn luyện, học hỏi."
        }
      ]
    },
    {
      id: "g7-eng-3",
      grade: "7",
      subject: "eng",
      title: "Câu bị động (Passive Voice) & Từ nối Although / However",
      summary: "Công thức chuyển từ câu chủ động sang bị động cực nhanh và cách dùng Although, Despite, However.",
      duration: "18 phút",
      sections: [
        {
          icon: "🔄",
          heading: "1. Câu bị động (Passive Voice) ở Hiện tại & Quá khứ",
          text: "Câu bị động dùng khi ta muốn nhấn mạnh vào ĐỐI TƯỢNG chịu tác động của hành động. Công thức chung luôn có: BE + V3/V-ed.",
          grid: [
            { title: "Hiện tại đơn bị động", detail: "am / is / are + V3/V-ed (VD: English is spoken all over the world.)" },
            { title: "Quá khứ đơn bị động", detail: "was / were + V3/V-ed (VD: The Temple of Literature was built in 1070.)" }
          ]
        },
        {
          icon: "🔗",
          heading: "2. Liên từ chỉ sự nhượng bộ: Although vs However",
          vocab: [
            { word: "Although it rained heavily, we went to school on time.", meaning: "Mặc dù trời mưa to, chúng tôi vẫn đi học đúng giờ. (Although + Mệnh đề S + V)" },
            { word: "The film was exciting; however, it was too long.", meaning: "Bộ phim rất hấp dẫn; tuy nhiên, nó hơi dài. (However đứng trước dấu phẩy)" },
            { word: "The Imperial Academy was founded in 1076.", meaning: "Quốc Tử Giám được thành lập vào năm 1076." }
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con nắm chắc dấu hiệu của câu bị động ('by + tác nhân' hoặc chủ ngữ là vật như 'ngôi trường, quyển sách, chiếc bánh') và cách đặt dấu câu với However.",
        steps: [
          "Dạy con mẹo nhận diện nhanh: Nếu chủ ngữ là VẬT (The house, The cake, Temple of Literature) thì 90% động từ phải chia ở dạng BỊ ĐỘNG (be + V3/ed).",
          "Phân biệt nhanh: 'Although' nối 2 vế cách nhau bằng dấu phẩy (KHÔNG có 'but' ở vế sau!)."
        ],
        mistakes: [
          "Lỗi kinh điển của người Việt: Dùng cả 'Although... but...' trong cùng một câu tiếng Anh (đã có Although thì tuyệt đối bỏ but).",
          "Quên chia động từ to be theo số ít/số nhiều ở câu bị động."
        ],
        realLife: "Chỉ vào đồ vật quanh nhà và hỏi con: 'Where was this fan made?' → 'It was made in Vietnam / Japan.'"
      },
      quiz: [
        {
          question: "The Temple of Literature ______ in 1070.",
          options: ["built", "is built", "was built", "builds"],
          correctIndex: 2,
          explanation: "Chủ ngữ là di tích (vật) và có mốc thời gian quá khứ 'in 1070' → dùng bị động Quá khứ đơn: was built."
        },
        {
          question: "______ the weather was bad, they still enjoyed the trip.",
          options: ["However", "Although", "Because", "So"],
          correctIndex: 1,
          explanation: "Đứng đầu câu, đi trực tiếp với mệnh đề 'the weather was bad' và ngăn cách với vế sau bằng dấu phẩy → dùng 'Although'."
        },
        {
          question: "Rice ______ in many Asian countries.",
          options: ["grows", "is grown", "grew", "was grow"],
          correctIndex: 1,
          explanation: "Lúa gạo (Rice - danh từ không đếm được) 'được trồng' ở hiện tại → dùng bị động Hiện tại đơn: is grown."
        },
        {
          question: "Chọn câu viết ĐÚNG ngữ pháp:",
          options: [
            "Although he was tired, but he finished his homework.",
            "Although he was tired, he finished his homework.",
            "However he was tired, he finished his homework.",
            "Although tired, so he went to bed."
          ],
          correctIndex: 1,
          explanation: "Trong tiếng Anh, đã dùng 'Although' ở vế đầu thì KHÔNG dùng 'but' ở vế thứ hai."
        }
      ]
    },
    {
      id: "g7-chem-3",
      grade: "7",
      subject: "chem",
      title: "Đơn chất, Hợp chất & Tính Phân tử khối (KHTN 7)",
      summary: "Phân biệt nhanh đơn chất (O₂, Fe) với hợp chất (H₂O, CO₂) và cách tính khối lượng phân tử siêu dễ.",
      duration: "18 phút",
      sections: [
        {
          icon: "🧬",
          heading: "1. Phân biệt Đơn chất và Hợp chất",
          text: "Chỉ cần đếm xem công thức hóa học được tạo nên từ MẤY NGUYÊN TỐ HÓA HỌC:",
          grid: [
            { title: "Đơn chất (1 nguyên tố)", detail: "Tạo nên từ 1 nguyên tố hóa học. Ví dụ: Kim loại Cu, Fe, Al; Khí H₂, O₂, N₂." },
            { title: "Hợp chất (≥ 2 nguyên tố)", detail: "Tạo nên từ 2 nguyên tố trở lên. Ví dụ: Nước (H₂O), Muối ăn (NaCl), Khí carbonic (CO₂)." }
          ]
        },
        {
          icon: "⚖️",
          heading: "2. Cách tính Khối lượng phân tử (Phân tử khối - đơn vị amu)",
          text: "Khối lượng phân tử bằng tổng khối lượng của tất cả các nguyên tử trong phân tử đó. Ghi nhớ các số vàng: H = 1; C = 12; N = 14; O = 16; Na = 23; Mg = 24; Al = 27; S = 32; Cl = 35,5; Ca = 40; Fe = 56; Cu = 64.",
          formula: "KLPT của AₓBᵧ  =  (x × KLNT của A) + (y × KLNT của B)",
          workedExample: {
            title: "Ví dụ: Tính khối lượng phân tử của Nước (H₂O) và Khí CO₂",
            steps: [
              "• Phân tử H₂O gồm 2 nguyên tử H và 1 nguyên tử O: KLPT = 2 × 1 + 1 × 16 = 18 (amu).",
              "• Phân tử CO₂ gồm 1 nguyên tử C và 2 nguyên tử O: KLPT = 1 × 12 + 2 × 16 = 44 (amu)."
            ]
          }
        }
      ],
      parentGuide: {
        goal: "Giúp con nắm vững phép tính cơ bản nhất của Hóa học THCS là tính Phân tử khối để chuẩn bị lên lớp 8 học tính số mol.",
        steps: [
          "Đố con nhìn công thức và trả lời ngay là Đơn chất hay Hợp chất (mẹo: thấy từ 2 chữ cái viết HOA trở lên chắc chắn là Hợp chất!).",
          "Cho con luyện bấm máy tính hoặc tính nhẩm khối lượng phân tử của H₂O (18), CO₂ (44), NaCl (58,5), CaCO₃ (100)."
        ],
        mistakes: [
          "Nhầm khí Oxygen (O₂) là hợp chất vì có số 2 (thực chất O₂ chỉ gồm 1 nguyên tố là O nên vẫn là ĐƠN CHẤT).",
          "Cộng thay vì nhân chỉ số chân (ví dụ tính H₂O lấy 2 + 1 + 16 thay vì 2 × 1 + 16)."
        ],
        realLife: "Đá vôi, vỏ trứng gà, vỏ sò đều có thành phần chính là hợp chất Calcium carbonate (CaCO₃) có khối lượng phân tử tròn đẹp bằng đúng 100 amu!"
      },
      quiz: [
        {
          question: "Dãy chất nào sau đây chỉ gồm toàn các HỢP CHẤT?",
          options: [
            "O₂, H₂, Fe",
            "H₂O, CO₂, NaCl",
            "Cu, H₂O, N₂",
            "Al, Mg, O₂"
          ],
          correctIndex: 1,
          explanation: "H₂O (gồm H và O), CO₂ (gồm C và O), NaCl (gồm Na và Cl) đều được tạo nên từ 2 nguyên tố hóa học trở lên nên là hợp chất."
        },
        {
          question: "Khí Oxygen có công thức hóa học là O₂. Phát biểu nào sau đây ĐÚNG?",
          options: [
            "O₂ là hợp chất vì có 2 nguyên tử",
            "O₂ là đơn chất vì chỉ được tạo nên từ một nguyên tố Oxygen",
            "O₂ là hỗn hợp",
            "O₂ không có khối lượng"
          ],
          correctIndex: 1,
          explanation: "Dù phân tử có 2 nguyên tử O liên kết với nhau, nhưng chỉ thuộc 1 nguyên tố duy nhất là Oxygen nên O₂ là đơn chất."
        },
        {
          question: "Biết H = 1, O = 16. Khối lượng phân tử của nước (H₂O) là:",
          options: ["17 amu", "18 amu", "33 amu", "34 amu"],
          correctIndex: 1,
          explanation: "KLPT(H₂O) = 2 × 1 + 1 × 16 = 18 (amu)."
        },
        {
          question: "Biết Ca = 40, C = 12, O = 16. Khối lượng phân tử của đá vôi CaCO₃ là:",
          options: ["68 amu", "84 amu", "100 amu", "116 amu"],
          correctIndex: 2,
          explanation: "KLPT(CaCO₃) = 40 + 12 + (3 × 16) = 52 + 48 = 100 (amu)."
        }
      ]
    },

    // =========================================================
    // MỤC NÂNG CAO - LỚP 5
    // =========================================================
    {
      id: "g5-math-6",
      grade: "5",
      subject: "math",
      level: "advanced",
      title: "Toán Nâng cao: Dãy số quy luật & Toán Hiệu - Tỉ ẩn",
      summary: "Rèn tư duy logic với bài toán tìm quy luật dãy số, tính nhanh phân số và Hiệu - Tỉ biến tấu.",
      duration: "20 phút",
      sections: [
        {
          icon: "🔥",
          heading: "1. Quy luật dãy số cách đều & Dãy số cộng dồn",
          text: "Để tìm số hạng tiếp theo hoặc tổng một dãy số, cần kiểm tra khoảng cách giữa 2 số liên tiếp (hiệu) hoặc tỉ số giữa chúng.",
          formula: "Số số hạng = (Số cuối - Số đầu) : Khoảng cách + 1   |   Tổng = (Số đầu + Số cuối) × Số số hạng : 2",
          workedExample: {
            title: "Ví dụ nâng cao: Tính nhanh A = 1/(1×2) + 1/(2×3) + 1/(3×4) + ... + 1/(9×10)",
            steps: [
              "Bước 1: Nhận xét 1/(1×2) = 1 - 1/2 ; 1/(2×3) = 1/2 - 1/3 ; ... ; 1/(9×10) = 1/9 - 1/10.",
              "Bước 2: Khi cộng lại, các phân số ở giữa triệt tiêu hết cho nhau!",
              "Bước 3: A = 1 - 1/10 = 9/10."
            ]
          }
        },
        {
          icon: "🧠",
          heading: "2. Toán Hiệu - Tỉ có 'hiệu ẩn'",
          bullets: [
            "Bài toán cho: 'Hiện nay mẹ hơn con 28 tuổi' → Hiệu số tuổi KHÔNG BAO GIỜ THAY ĐỔI theo thời gian (3 năm nữa mẹ vẫn hơn con 28 tuổi).",
            "Bài toán thêm bớt: Nếu cùng thêm vào tử và mẫu của một phân số một số tự nhiên giống nhau thì HIỆU giữa mẫu và tử KHÔNG ĐỔI."
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con làm quen với tư duy toán học sinh giỏi (nhận ra đại lượng không đổi) thay vì chỉ thay số vào công thức.",
        steps: [
          "Đố con: 'Năm nay bố hơn con 30 tuổi, 10 năm nữa bố hơn con bao nhiêu tuổi?' để con tự rút ra hiệu số tuổi không đổi.",
          "Với bài tính nhanh phân số, hướng dẫn con viết 3 số hạng đầu ra nháp để nhìn thấy quy luật triệt tiêu."
        ],
        mistakes: [
          "Nhầm công thức tính số số hạng (quên + 1 ở cuối).",
          "Tính hiệu mới khi đề bài bảo '3 năm sau' (lại lấy hiệu cộng thêm 3)."
        ],
        realLife: "Tìm quy luật số nhà trên cùng một dãy phố (2, 4, 6, 8... hoặc 1, 3, 5, 7...) rồi đố con tính tổng 10 số nhà đầu tiên."
      },
      quiz: [
        {
          question: "Dãy số cách đều: 3, 7, 11, 15, ..., 43 có bao nhiêu số hạng?",
          options: ["10 số", "11 số", "12 số", "40 số"],
          correctIndex: 1,
          explanation: "Khoảng cách là 4. Số số hạng = (43 - 3) : 4 + 1 = 40 : 4 + 1 = 11 số."
        },
        {
          question: "Hiện nay mẹ 36 tuổi, con 8 tuổi. Hỏi mấy năm nữa thì tuổi mẹ gấp 3 lần tuổi con?",
          options: ["4 năm", "6 năm", "8 năm", "10 năm"],
          correctIndex: 1,
          explanation: "Hiệu số tuổi không đổi: 36 - 8 = 28 tuổi. Khi tuổi mẹ gấp 3 tuổi con (hiệu = 2 phần), tuổi con lúc đó = 28 : 2 = 14 tuổi. Vậy sau: 14 - 8 = 6 năm."
        },
        {
          question: "Tính nhanh giá trị biểu thức: B = 1/(1×2) + 1/(2×3) + 1/(3×4) + 1/(4×5)",
          options: ["4/5", "1/5", "5/4", "3/5"],
          correctIndex: 0,
          explanation: "B = (1 - 1/2) + (1/2 - 1/3) + (1/3 - 1/4) + (1/4 - 1/5) = 1 - 1/5 = 4/5."
        },
        {
          question: "Cho dãy số: 1, 2, 4, 7, 11, 16, ... Số hạng thứ 8 của dãy là:",
          options: ["22", "25", "29", "31"],
          correctIndex: 2,
          explanation: "Khoảng cách tăng dần (+1, +2, +3, +4, +5, +6, +7). Số thứ 7 = 16 + 6 = 22; Số thứ 8 = 22 + 7 = 29."
        },
        {
          question: "Cho phân số 7/13. Phải cùng cộng thêm vào tử và mẫu số nào để được phân số mới bằng 2/3?",
          options: ["3", "4", "5", "6"],
          correctIndex: 2,
          explanation: "Hiệu mẫu và tử không đổi: 13 - 7 = 6. Phân số mới có tỉ số 2/3 (hiệu 1 phần = 6) ⇒ tử mới = 12, mẫu mới = 18. Cần cộng thêm: 12 - 7 = 5."
        }
      ]
    },
    {
      id: "g5-van-4",
      grade: "5",
      subject: "van",
      level: "advanced",
      title: "Tiếng Việt Nâng cao: Cảm thụ văn học & Tu từ",
      summary: "Phân tích cái hay của từ láy, nhân hóa, so sánh và cách viết đoạn cảm thụ ghi điểm tối đa.",
      duration: "18 phút",
      sections: [
        {
          icon: "✨",
          heading: "1. Công thức viết đoạn Cảm thụ văn học",
          text: "Khi đề bài hỏi 'Em cảm nhận được gì qua câu thơ/văn trên?', hãy trả lời đủ 3 bước:",
          bullets: [
            "Bước 1 (Chỉ ra tín hiệu nghệ thuật): Câu sử dụng biện pháp gì? (Nhân hóa, so sánh, điệp từ hay từ láy gợi tả...)",
            "Bước 2 (Phân tích hình ảnh): Hình ảnh đó hiện lên sinh động, đẹp đẽ như thế nào?",
            "Bước 3 (Nêu tình cảm, thông điệp): Thể hiện tình yêu thiên nhiên, lòng biết ơn hay cảm xúc gì của tác giả?"
          ]
        },
        {
          icon: "🌿",
          heading: "2. Phân biệt Nhân hóa và So sánh nâng cao",
          grid: [
            { title: "So sánh ngầm / So sánh ngang bằng", detail: "'Mặt trời xuống biển như hòn lửa' (thường có: như, tựa, là, giống...)." },
            { title: "Nhân hóa sinh động", detail: "'Sóng đã cài then, đêm sập cửa' (biển và đêm hành động như con người)." }
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con không chỉ đọc lướt mà biết dừng lại hỏi 'Tại sao tác giả lại dùng từ này mà không dùng từ khác?'",
        steps: [
          "Đọc 1 câu thơ đẹp, thử thay từ láy (vd 'long lanh') bằng từ thường ('sáng') để con thấy câu thơ mất đi vẻ lung linh thế nào.",
          "Tập cho con viết 4-5 câu cảm thụ theo đúng 3 bước: Nghệ thuật → Hình ảnh → Tình cảm."
        ],
        mistakes: [
          "Chỉ chép lại ý câu thơ bằng văn xuôi mà không chỉ ra được biện pháp nghệ thuật."
        ],
        realLife: "Cùng con đọc một đoạn thơ ngắn và thi xem ai tìm được nhiều từ gợi tả âm thanh, màu sắc nhất."
      },
      quiz: [
        {
          question: "Trong hai câu thơ: 'Mặt trời xuống biển như hòn lửa / Sóng đã cài then, đêm sập cửa', tác giả sử dụng kết hợp hai biện pháp tu từ nào?",
          options: [
            "Điệp ngữ và Nói quá",
            "So sánh và Nhân hóa",
            "Ẩn dụ và Chơi chữ",
            "Liệt kê và Đảo ngữ"
          ],
          correctIndex: 1,
          explanation: "Câu 1 dùng So sánh ('như hòn lửa'); câu 2 dùng Nhân hóa ('sóng cài then, đêm sập cửa' như con người)."
        },
        {
          question: "Từ láy 'khúc khuỷu' trong câu 'Đường lên bản dốc khúc khuỷu quanh co' gợi tả điều gì?",
          options: [
            "Con đường bằng phẳng, rộng rãi",
            "Con đường gập ghềnh, nhiều đoạn gấp khúc khó đi",
            "Con đường có nhiều hoa",
            "Âm thanh tiếng suối chảy"
          ],
          correctIndex: 1,
          explanation: "'Khúc khuỷu' là từ láy gợi hình, miêu tả con đường gãy khúc, ngoằn ngoèo và dốc."
        },
        {
          question: "Câu nào dưới đây sử dụng từ 'đứng' theo nghĩa CHUYỂN?",
          options: [
            "Em bé đứng dậy tập đi.",
            "Chú bộ đội đứng gác ngoài đảo xa.",
            "Cây dừa đứng sừng sững bên bờ sông.",
            "Mọi người đứng xếp hàng ngay ngắn."
          ],
          correctIndex: 2,
          explanation: "'Cây dừa đứng sừng sững' dùng từ 'đứng' (vốn chỉ tư thế của người) để miêu tả dáng cây thẳng đứng (nghĩa chuyển)."
        },
        {
          question: "Bước nào KHÔNG NÊN thiếu khi làm bài tập cảm thụ văn học?",
          options: [
            "Đoán năm sinh của tác giả",
            "Chỉ ra biện pháp nghệ thuật hoặc từ ngữ đắt giá và nêu tác dụng gợi tả/biểu cảm",
            "Kể lại toàn bộ câu chuyện dài",
            "Đếm số chữ trong bài thơ"
          ],
          correctIndex: 1,
          explanation: "Bài cảm thụ hay luôn phải chỉ rõ nghệ thuật/từ ngữ đặc sắc và phân tích tác dụng gợi hình, gợi cảm."
        },
        {
          question: "Trong câu 'Những chùm hoa phượng đỏ rực như những đốm lửa nhỏ thắp sáng cả góc sân trường', hình ảnh so sánh giúp ta cảm nhận điều gì?",
          options: [
            "Mùa đông lạnh giá",
            "Sắc đỏ rực rỡ, tràn đầy sức sống của hoa phượng báo hiệu mùa hè",
            "Sân trường bị cháy",
            "Cây phượng rất cao"
          ],
          correctIndex: 1,
          explanation: "So sánh hoa phượng với 'đốm lửa nhỏ thắp sáng' làm nổi bật màu đỏ tươi rực rỡ và sức sống mùa hè."
        }
      ]
    },
    {
      id: "g5-eng-4",
      grade: "5",
      subject: "eng",
      level: "advanced",
      title: "Tiếng Anh Nâng cao: Câu hỏi đuôi, So sánh & Đọc hiểu",
      summary: "Luyện cấu trúc nâng cao lớp 5 chuẩn bị chuyển cấp: Tag questions, Why-Because và đọc hiểu.",
      duration: "18 phút",
      sections: [
        {
          icon: "❓",
          heading: "1. Quy tắc Câu hỏi đuôi (Tag Questions) siêu gọn",
          text: "Câu hỏi đuôi dùng để xác nhận lại thông tin ('...phải không?'). Quy tắc trái dấu: Vế trước KHẲNG ĐỊNH → Đuôi PHỦ ĐỊNH (và ngược lại).",
          formula: "You like English, don't you?   |   She isn't late, is she?",
          vocab: [
            { word: "He is a good student, isn't he?", meaning: "Cậu ấy là học sinh giỏi, phải không?" },
            { word: "They didn't go to the zoo, did they?", meaning: "Họ đã không đi sở thú, đúng không?" },
            { word: "Why do you like reading? Because it's interesting.", meaning: "Tại sao bạn thích đọc sách? Vì nó thú vị." }
          ]
        },
        {
          icon: "📖",
          heading: "2. Mẹo làm bài Đọc hiểu (Reading Comprehension)",
          bullets: [
            "Đọc câu hỏi trước để biết cần tìm từ khóa gì (Who, Where, When, How many...).",
            "Quay lại đoạn văn gạch chân đúng câu chứa từ khóa đó để chọn đáp án chính xác."
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con nắm chắc ngữ pháp nâng cao (câu hỏi đuôi, nối câu Why-Because) để tự tin thi chuyển cấp vào lớp 6.",
        steps: [
          "Luyện phản xạ nhanh: Bố nói 'She is happy', con thêm đuôi 'isn't she?'.",
          "Cho con bấm nút Nghe để đọc trôi chảy cả câu có ngữ điệu lên giọng ở cuối."
        ],
        mistakes: [
          "Dùng sai đại từ ở phần đuôi (ví dụ dùng 'isn't Lan?' thay vì 'isn't she?')."
        ],
        realLife: "Hỏi xác nhận với con bằng tiếng Anh: 'You finished your homework, didn't you?'"
      },
      quiz: [
        {
          question: "Lan can swim very well, ______?",
          options: ["can Lan", "can't Lan", "can't she", "doesn't she"],
          correctIndex: 2,
          explanation: "Vế trước khẳng định dùng 'can', chủ ngữ 'Lan' đổi thành đại từ 'she' → đuôi là 'can't she?'."
        },
        {
          question: "Your parents weren't at home yesterday, ______?",
          options: ["were they", "weren't they", "did they", "are they"],
          correctIndex: 0,
          explanation: "Vế trước phủ định 'weren't', chủ ngữ số nhiều 'Your parents' → 'they' ⇒ đuôi khẳng định: 'were they?'."
        },
        {
          question: "______ shouldn't children play with matches? — Because they may start a fire.",
          options: ["What", "Where", "Why", "How"],
          correctIndex: 2,
          explanation: "Câu trả lời bắt đầu bằng 'Because...' (Bởi vì) nên câu hỏi phải dùng 'Why' (Tại sao)."
        },
        {
          question: "Đọc đoạn ngắn: 'Minh goes to the library twice a week. He loves reading science books there.' — How often does Minh go to the library?",
          options: ["Every day", "Once a week", "Twice a week", "Never"],
          correctIndex: 2,
          explanation: "Trong đoạn văn có ghi rõ: 'twice a week' (2 lần một tuần)."
        },
        {
          question: "Chọn câu có nghĩa GIỐNG với: 'The weather is too cold for us to go swimming.'",
          options: [
            "The weather is warm enough to swim.",
            "It is so cold that we cannot go swimming.",
            "We love swimming in cold weather.",
            "The water is very hot today."
          ],
          correctIndex: 1,
          explanation: "'too ... to ...' (quá ... đến nỗi không thể ...) tương đương 'so ... that ... cannot ...'."
        }
      ]
    },
    {
      id: "g5-chem-4",
      grade: "5",
      subject: "chem",
      level: "advanced",
      title: "Khoa học - Hóa Nâng cao: Tách chất & Độ tan",
      summary: "Giải quyết các bài toán thực nghiệm: tách hỗn hợp nhiều chất, yếu tố ảnh hưởng đến độ tan.",
      duration: "15 phút",
      sections: [
        {
          icon: "🧪",
          heading: "1. Ba yếu tố làm chất rắn tan NHANH hơn",
          grid: [
            { title: "1. Nhiệt độ cao", detail: "Đường tan trong nước nóng nhanh hơn nhiều so với nước lạnh." },
            { title: "2. Khuấy đều", detail: "Khuấy giúp các phân tử nước tiếp xúc với hạt đường liên tục." },
            { title: "3. Nghiền nhỏ", detail: "Đường cát mịn tan nhanh hơn đường phèn cục to." }
          ]
        },
        {
          icon: "🧲",
          heading: "2. Chiến lược tách hỗn hợp gồm 3 chất",
          workedExample: {
            title: "Ví dụ nâng cao: Tách riêng hỗn hợp gồm Bột sắt + Muối ăn + Cát",
            steps: [
              "Bước 1: Dùng NAM CHÂM rà qua hỗn hợp → hút hết BỘT SẮT ra ngoài.",
              "Bước 2: Đổ phần còn lại (muối + cát) vào NƯỚC và khuấy → Muối tan hết, Cát không tan.",
              "Bước 3: Lọc qua giấy lọc để giữ lại CÁT trên phễu.",
              "Bước 4: Đun nóng nước muối cho nước bay hơi hết → thu lại MUỐI ĂN."
            ]
          }
        }
      ],
      parentGuide: {
        goal: "Rèn tư duy giải quyết vấn đề theo quy trình nhiều bước cho con thông qua thí nghiệm giả định.",
        steps: [
          "Đố con làm thế nào pha một ly nước đường thật nhanh khi chỉ có cục đường phèn to.",
          "Cho con tự vẽ sơ đồ 4 bước tách hỗn hợp (Sắt - Muối - Cát) ra giấy."
        ],
        mistakes: [
          "Cho nước vào trước khi dùng nam châm (bột sắt ướt khó hút hơn và dễ bị gỉ)."
        ],
        realLife: "Thử hòa tan 1 thìa đường vào 2 cốc (1 cốc nước lạnh, 1 cốc nước ấm) để con tự bấm giờ so sánh."
      },
      quiz: [
        {
          question: "Cách nào sau đây làm viên đường phèn tan trong nước NHANH NHẤT?",
          options: [
            "Ngâm nguyên viên vào nước đá lạnh",
            "Nghiền nhỏ viên đường, cho vào nước nóng và khuấy đều",
            "Cho vào nước nguội rồi để yên",
            "Đặt viên đường trên nắp cốc"
          ],
          correctIndex: 1,
          explanation: "Kết hợp cả 3 yếu tố: nghiền nhỏ (tăng diện tích tiếp xúc) + nước nóng + khuấy đều sẽ giúp tan nhanh nhất."
        },
        {
          question: "Để tách riêng hỗn hợp DẦU ĂN và NƯỚC (hai chất lỏng không trộn lẫn vào nhau), ta dùng cách nào?",
          options: [
            "Dùng nam châm",
            "Để yên cho dầu nổi lên trên rồi dùng phễu chiết / gạn nhẹ lớp dầu ở trên",
            "Đun sôi cho dầu đóng băng",
            "Lọc qua rây"
          ],
          correctIndex: 1,
          explanation: "Dầu ăn nhẹ hơn và không tan trong nước nên nổi thành lớp riêng ở trên, có thể chiết/gạn tách ra."
        },
        {
          question: "Trong hỗn hợp gồm: mạt sắt, cát và muối ăn. Bước ĐẦU TIÊN nên làm để tách mạt sắt là:",
          options: [
            "Đổ nước vào hòa tan",
            "Đưa nam châm lại gần để hút hết mạt sắt",
            "Đun nóng hỗn hợp",
            "Dùng giấy lọc"
          ],
          correctIndex: 1,
          explanation: "Nam châm hút được sắt (từ tính) mà không hút cát hay muối, nên dùng nam châm đầu tiên khi hỗn hợp còn khô là sạch và nhanh nhất."
        },
        {
          question: "Khi pha nước muối mãi mà muối không tan thêm được nữa, lắng xuống đáy cốc. Dung dịch lúc đó được gọi là:",
          options: ["Dung dịch loãng", "Dung dịch bão hòa", "Hỗn hợp khí", "Nước tinh khiết"],
          correctIndex: 1,
          explanation: "Khi chất tan đã đạt giới hạn hòa tan ở nhiệt độ đó và không thể tan thêm được nữa, ta có dung dịch bão hòa."
        },
        {
          question: "Khí Carbon dioxide (CO₂) trong nước ngọt có ga tan tốt hơn trong điều kiện nào?",
          options: [
            "Nước lạnh và áp suất cao (đóng nắp kín)",
            "Nước sôi và mở nắp",
            "Lắc mạnh và phơi nắng",
            "Không tan trong nước"
          ],
          correctIndex: 0,
          explanation: "Khí tan tốt hơn khi nhiệt độ thấp (nước lạnh) và áp suất cao (đóng nắp kín). Khi mở nắp và để ấm, khí ga thoát ra bọt."
        }
      ]
    },

    // =========================================================
    // MỤC NÂNG CAO - LỚP 7
    // =========================================================
    {
      id: "g7-math-8",
      grade: "7",
      subject: "math",
      level: "advanced",
      title: "Toán Hình Nâng cao: Đường trung trực & Chứng minh tổng hợp",
      summary: "Làm chủ tính chất đường trung trực, cách vẽ đường phụ và chứng minh 3 điểm thẳng hàng / vuông góc.",
      duration: "22 phút",
      sections: [
        {
          icon: "📐",
          heading: "1. Đường trung trực của đoạn thẳng AB",
          text: "Đường thẳng d là đường trung trực của đoạn AB nếu d đi qua TRUNG ĐIỂM I của AB và VUÔNG GÓC với AB tại I.",
          diagram: {
            caption: "Mọi điểm M nằm trên đường trung trực d đều cách đều hai đầu mút A và B (MA = MB)",
            svg: `<svg viewBox="0 0 300 175" width="280" xmlns="http://www.w3.org/2000/svg">
              <line x1="40" y1="120" x2="260" y2="120" stroke="#1e293b" stroke-width="2.5"/>
              <line x1="150" y1="18" x2="150" y2="160" stroke="#0d9488" stroke-width="2.5" stroke-dasharray="6,3"/>
              <line x1="40" y1="120" x2="150" y2="42" stroke="#2563eb" stroke-width="2"/>
              <line x1="260" y1="120" x2="150" y2="42" stroke="#2563eb" stroke-width="2"/>
              <rect x="150" y="108" width="12" height="12" fill="none" stroke="#0d9488" stroke-width="1.8"/>
              <circle cx="150" cy="42" r="4" fill="#e11d48"/>
              <text x="28" y="136" font-size="13" font-weight="700">A</text>
              <text x="262" y="136" font-size="13" font-weight="700">B</text>
              <text x="155" y="136" font-size="13" font-weight="700">I</text>
              <text x="156" y="42" font-size="13" font-weight="800" fill="#e11d48">M (MA = MB)</text>
              <text x="156" y="160" font-size="13" font-weight="800" fill="#0d9488">d</text>
            </svg>`
          },
          formula: "M ∈ đường trung trực của AB  ⇔  MA = MB"
        },
        {
          icon: "🏆",
          heading: "2. Bí kíp chứng minh Hình học nâng cao",
          workedExample: {
            title: "3 hướng tư duy khi gặp bài chứng minh khó:",
            steps: [
              "Muốn chứng minh 2 đoạn thẳng bằng nhau (AB = CD) hoặc 2 góc bằng nhau → Ghép chúng vào 2 tam giác rồi chứng minh 2 tam giác bằng nhau.",
              "Muốn chứng minh vuông góc (AI ⊥ BC) → Chứng minh 2 góc kề bù bằng nhau (nên mỗi góc = 90°), hoặc chứng minh tam giác chứa góc đó có tổng 2 góc nhọn = 90°.",
              "Muốn chứng minh điểm M nằm trên trung trực của AB → Chỉ cần chứng minh MA = MB!"
            ]
          }
        }
      ],
      parentGuide: {
        goal: "Nâng cấp từ việc tính góc đơn giản lên kỹ năng chứng minh hình học chuẩn mực cho bé lớp 7.",
        steps: [
          "Khi con bí bài chứng minh, hỏi con: 'Đề bắt chứng minh 2 cạnh nào bằng nhau? Hãy tìm xem 2 cạnh đó nằm trong 2 tam giác nào!'",
          "Luyện cho con thói quen 'đọc ngược từ kết luận lên giả thiết' (Phân tích đi lên)."
        ],
        mistakes: [
          "Thấy hình vẽ trông có vẻ vuông góc thì tự cho là 90° mà không chứng minh.",
          "Quên điều kiện 'trung điểm' khi kết luận đường trung trực (chỉ có vuông góc thôi chưa đủ)."
        ],
        realLife: "Gấp đôi một tờ giấy sao cho 2 mép trùng khít lên nhau — nếp gấp chính là đường trung trực!"
      },
      quiz: [
        {
          question: "Điều kiện ĐỦ để đường thẳng d là đường trung trực của đoạn thẳng AB là:",
          options: [
            "d đi qua trung điểm của AB",
            "d vuông góc với AB",
            "d đi qua trung điểm của AB VÀ vuông góc với AB",
            "d song song với AB"
          ],
          correctIndex: 2,
          explanation: "Đường trung trực phải thỏa mãn ĐỒNG THỜI 2 điều kiện: đi qua trung điểm và vuông góc với đoạn thẳng đó."
        },
        {
          question: "Điểm M nằm trên đường trung trực của đoạn thẳng PQ. Biết MP = 7 cm, độ dài MQ bằng:",
          options: ["3,5 cm", "7 cm", "14 cm", "Chưa đủ dữ kiện"],
          correctIndex: 1,
          explanation: "Mọi điểm nằm trên đường trung trực của đoạn thẳng đều cách đều hai đầu mút nên MQ = MP = 7 cm."
        },
        {
          question: "Trong một tam giác, giao điểm của ba đường trung trực có tính chất gì đặc biệt?",
          options: [
            "Cách đều 3 cạnh của tam giác",
            "Cách đều 3 đỉnh của tam giác",
            "Luôn nằm trên một cạnh",
            "Là trọng tâm tam giác"
          ],
          correctIndex: 1,
          explanation: "Giao điểm 3 đường trung trực (O) thỏa mãn OA = OB = OC nên cách đều 3 đỉnh (tâm đường tròn ngoại tiếp)."
        },
        {
          question: "Cho ΔABC cân tại A (AB = AC). Gọi M là trung điểm của BC. Kết luận nào sau đây SAI?",
          options: [
            "ΔABM = ΔACM (c.c.c)",
            "AM vuông góc với BC",
            "AM là tia phân giác của góc A",
            "AB = BC"
          ],
          correctIndex: 3,
          explanation: "ΔABC chỉ cân tại A (AB = AC) chứ chưa chắc đều nên không thể kết luận AB = BC."
        },
        {
          question: "Để chứng minh hai góc B̂ và Ĉ bằng nhau trong một bài hình tổng hợp, cách thường dùng nhất là:",
          options: [
            "Lấy thước đo góc trên giấy",
            "Chứng minh chúng là hai góc tương ứng của hai tam giác bằng nhau",
            "Đoán theo hình vẽ",
            "Cộng lại chia đôi"
          ],
          correctIndex: 1,
          explanation: "Chứng minh hai tam giác chứa hai góc đó bằng nhau rồi suy ra 2 góc tương ứng bằng nhau là phương pháp chuẩn xác nhất."
        }
      ]
    },
    {
      id: "g7-van-4",
      grade: "7",
      subject: "van",
      level: "advanced",
      title: "Ngữ Văn Nâng cao: Phân tích thơ & Lập luận phản biện",
      summary: "Kỹ năng phân tích chiều sâu ngôn từ thơ và viết đoạn phản đề sắc sảo trong văn nghị luận.",
      duration: "18 phút",
      sections: [
        {
          icon: "🎭",
          heading: "1. Kỹ năng 'Phản đề' trong văn Nghị luận (Ghi điểm 9-10)",
          text: "Bài nghị luận bình thường chỉ nói một chiều ('việc A rất tốt'). Bài nâng cao biết đặt câu hỏi ngược lại để lập luận chặt chẽ hơn:",
          bullets: [
            "Phê phán biểu hiện trái ngược: 'Bên cạnh những người chăm chỉ tự học, vẫn còn một số bạn ỷ lại...'",
            "Mở rộng góc nhìn: 'Tuy nhiên, tự học không có nghĩa là tách biệt hoàn toàn với thầy cô và bạn bè, mà cần biết hỏi khi gặp khó.'"
          ]
        },
        {
          icon: "📜",
          heading: "2. Khai thác 'Nhãn tự' (từ đắt) trong thơ",
          tip: "Trong thơ ca, mỗi câu thường có 1-2 'từ đắt' (động từ mạnh hoặc tính từ gợi cảm). Khi phân tích thơ, hãy tách riêng từ đó ra để giải mã tầng nghĩa ẩn dụ!"
        }
      ],
      parentGuide: {
        goal: "Giúp con thoát khỏi lối viết văn 'an toàn nhưng nhạt' bằng cách biết nhìn vấn đề từ hai phía.",
        steps: [
          "Khi con nêu ý kiến 'Internet rất có ích', hỏi thử con: 'Vậy mặt trái của nó là gì? Làm sao dùng cho đúng?' — câu trả lời của con chính là đoạn phản đề!",
          "Tập cho con thói quen dùng từ nối chuyển ý khéo léo: 'Tuy nhiên...', 'Ngược lại...', 'Nói như vậy không có nghĩa là...'."
        ],
        mistakes: [
          "Viết phản đề quá dài khiến bài văn bị lạc sang hướng ngược lại với quan điểm ban đầu."
        ],
        realLife: "Tranh luận vui 3 phút về một quy định trong nhà (ví dụ: giờ đi ngủ hoặc thời gian xem TV) theo cấu trúc: Ý kiến + Lí lẽ + Phản đề."
      },
      quiz: [
        {
          question: "Trong bài văn nghị luận, đoạn 'phản đề' (nêu mặt trái hoặc phê phán biểu hiện sai lệch) có tác dụng gì?",
          options: [
            "Làm bài văn dài ra cho đủ trang",
            "Giúp lập luận toàn diện, sâu sắc và thuyết phục hơn",
            "Thay thế hoàn toàn cho mở bài",
            "Làm người đọc quên ý kiến chính"
          ],
          correctIndex: 1,
          explanation: "Phản đề cho thấy người viết có tư duy đa chiều, khách quan và bảo vệ luận điểm vững chắc hơn."
        },
        {
          question: "Trong hai câu thơ 'Tiếng suối trong như tiếng hát xa / Trăng lồng cổ thụ, bóng lồng hoa' (Hồ Chí Minh), từ 'lồng' được lặp lại có tác dụng gì?",
          options: [
            "Chỉ cái lồng chim",
            "Diễn tả ánh trăng, cành cây và hoa đan xen, quấn quýt hài hòa tạo nên bức tranh đêm trăng tuyệt đẹp",
            "Thể hiện sự chật chội",
            "Gợi âm thanh ồn ào"
          ],
          correctIndex: 1,
          explanation: "Điệp từ 'lồng' (lồng vào nhau) tạo cảm giác tầng tầng lớp lớp ánh trăng và thiên nhiên hòa quyện ấm áp."
        },
        {
          question: "Câu nào sau đây thể hiện cách lập luận mở rộng (tránh cực đoan) cho đề tài 'Tinh thần tự học'?",
          options: [
            "Học sinh không cần đến trường, chỉ cần tự học ở nhà.",
            "Tự học là rất quan trọng, tuy nhiên kết hợp tự học với sự hướng dẫn của thầy cô sẽ mang lại hiệu quả cao nhất.",
            "Ai không tự học đều là người lười.",
            "Tự học chỉ dành cho môn Toán."
          ],
          correctIndex: 1,
          explanation: "Lập luận hài hòa giữa tự học và tiếp thu hướng dẫn từ thầy cô thể hiện tư duy sâu sắc, thuyết phục."
        },
        {
          question: "Biện pháp tu từ Nói giảm nói tránh (ví dụ: dùng 'bác ấy đã đi xa' thay cho 'chết') nhằm mục đích gì?",
          options: [
            "Gây cười cho người đọc",
            "Tránh gây cảm giác quá đau buồn, nặng nề hoặc thiếu lịch sự",
            "Phóng đại sự việc lên nhiều lần",
            "So sánh hai sự vật"
          ],
          correctIndex: 1,
          explanation: "Nói giảm nói tránh giúp diễn đạt tế nhị, giảm bớt nỗi đau thương hoặc giữ phép lịch sự."
        },
        {
          question: "Khi phân tích một đoạn thơ, thứ tự nào giúp bài viết mạch lạc nhất?",
          options: [
            "Chép lại nguyên bài thơ → Kể tên tác giả → Kết thúc",
            "Nêu khái quát nội dung → Phân tích từ ngữ/biện pháp nghệ thuật tiêu biểu → Khái quát cảm xúc, thông điệp",
            "Chỉ nêu cảm xúc chung chung mà không trích thơ",
            "Đếm số câu thơ lục bát"
          ],
          correctIndex: 1,
          explanation: "Bám sát từ ngữ/nghệ thuật trong câu thơ rồi nâng lên ý nghĩa cảm xúc là cách phân tích chuẩn mực."
        }
      ]
    },
    {
      id: "g7-eng-4",
      grade: "7",
      subject: "eng",
      level: "advanced",
      title: "Tiếng Anh Nâng cao: Mệnh đề quan hệ & Câu điều kiện",
      summary: "Làm chủ Relative Clauses (Who/Which/That) và Conditional Sentences Type 1 & Type 2.",
      duration: "20 phút",
      sections: [
        {
          icon: "🔗",
          heading: "1. Mệnh đề quan hệ (Relative Clauses)",
          grid: [
            { title: "WHO", detail: "Thay thế cho NGƯỜI (The girl who is wearing a blue dress is my sister.)" },
            { title: "WHICH", detail: "Thay thế cho VẬT / SỰ VIỆC (The book which I bought yesterday is great.)" },
            { title: "THAT", detail: "Có thể thay cho cả WHO và WHICH trong mệnh đề xác định." }
          ]
        },
        {
          icon: "🌦️",
          heading: "2. Câu điều kiện loại 1 vs Loại 2",
          formula: "Loại 1 (Có thể xảy ra): If + S + V(hiện tại), S + will + V   |   Loại 2 (Không có thật ở hiện tại): If + S + V2/were, S + would + V",
          vocab: [
            { word: "If it rains tomorrow, we will stay at home.", meaning: "Nếu ngày mai trời mưa, chúng ta sẽ ở nhà. (Loại 1)" },
            { word: "If I were a bird, I would fly around the world.", meaning: "Nếu tôi là một chú chim, tôi sẽ bay vòng quanh thế giới. (Loại 2 - giả định)" },
            { word: "The teacher who teaches us Math is very kind.", meaning: "Cô giáo người mà dạy chúng tôi môn Toán rất tốt bụng." }
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con ghép được 2 câu đơn thành 1 câu phức nâng cao bằng Who/Which và phân biệt giả định thực tế vs tưởng tượng.",
        steps: [
          "Đố con dịch: 'Nếu con có 10 tỷ ngay bây giờ...' (không có thật ở hiện tại → dùng Loại 2: If I had..., I would...).",
          "Lưu ý đặc biệt ở Loại 2: Động từ 'to be' luôn dùng 'were' cho mọi ngôi (If I were you...)."
        ],
        mistakes: [
          "Dùng thừa đại từ sau who/which (sai: 'The book which I bought IT yesterday').",
          "Nhầm 'will' vào ngay sau 'If' trong câu điều kiện loại 1."
        ],
        realLife: "Chơi trò giả định: 'If you had a superpower, what would you do?'"
      },
      quiz: [
        {
          question: "The boy ______ won the first prize is my classmate.",
          options: ["which", "who", "whom", "where"],
          correctIndex: 1,
          explanation: "'The boy' là danh từ chỉ người đóng vai trò chủ ngữ của động từ 'won', nên dùng 'who'."
        },
        {
          question: "This is the laptop ______ my father gave me on my birthday.",
          options: ["who", "which", "whose", "where"],
          correctIndex: 1,
          explanation: "'The laptop' là danh từ chỉ vật nên dùng đại từ quan hệ 'which' (hoặc 'that')."
        },
        {
          question: "If she ______ harder, she will pass the final exam easily.",
          options: ["study", "studies", "studied", "will study"],
          correctIndex: 1,
          explanation: "Câu điều kiện loại 1: mệnh đề 'If' chia ở Hiện tại đơn; chủ ngữ 'she' nên 'study' chia thành 'studies'."
        },
        {
          question: "If I ______ you, I would spend more time practicing Geometry.",
          options: ["am", "was", "were", "will be"],
          correctIndex: 2,
          explanation: "Câu điều kiện loại 2 (giả định 'Nếu tôi là bạn' — không có thật) dùng 'were' cho mọi ngôi."
        },
        {
          question: "Chọn câu viết ĐÚNG khi nối hai câu: 'I read a story. It was very funny.'",
          options: [
            "I read a story who was very funny.",
            "I read a story which it was very funny.",
            "I read a story which was very funny.",
            "I read a story where was very funny."
          ],
          correctIndex: 2,
          explanation: "Thay 'It' bằng 'which' (và bỏ 'it' đi, không lặp lại) → 'I read a story which was very funny.'"
        }
      ]
    },
    {
      id: "g7-chem-4",
      grade: "7",
      subject: "chem",
      level: "advanced",
      title: "Hóa học Nâng cao (KHTN 7): Phần trăm nguyên tố (%m) & Lập CTHH",
      summary: "Tính thành phần phần trăm khối lượng các nguyên tố trong hợp chất và tìm công thức khi biết %.",
      duration: "20 phút",
      sections: [
        {
          icon: "⚖️",
          heading: "1. Tính phần trăm khối lượng (%m) một nguyên tố trong hợp chất",
          text: "Biết công thức hóa học của hợp chất (ví dụ AₓBᵧ), ta tính % khối lượng nguyên tố A theo 2 bước:",
          formula: "%m(A) = (Khối lượng của A trong 1 phân tử / Khối lượng phân tử hợp chất) × 100%",
          workedExample: {
            title: "Ví dụ: Tính % khối lượng của Carbon (C) và Oxygen (O) trong khí CO₂ (C = 12, O = 16)",
            steps: [
              "Bước 1: Tính khối lượng phân tử CO₂ = 12 + (2 × 16) = 44 amu.",
              "Bước 2: %m(C) = (12 : 44) × 100% ≈ 27,27%.",
              "Bước 3: %m(O) = 100% - 27,27% = 72,73%."
            ]
          }
        },
        {
          icon: "🔎",
          heading: "2. Bài toán ngược: Tìm công thức hóa học khi biết % khối lượng",
          bullets: [
            "Bước 1: Tính khối lượng của từng nguyên tố trong 1 phân tử = (KLPT × %m) : 100%.",
            "Bước 2: Lấy khối lượng đó chia cho nguyên tử khối (C=12, H=1, O=16, N=14...) để ra số nguyên tử!"
          ]
        }
      ],
      parentGuide: {
        goal: "Kết nối kiến thức Toán phần trăm (Lớp 5-6) với Hóa học Lớp 7 để con giải được các bài toán định lượng đầu tiên.",
        steps: [
          "Nhắc con nhớ 4 nguyên tử khối hay gặp nhất: H = 1, C = 12, N = 14, O = 16 (và S = 32, Fe = 56, Ca = 40).",
          "Kiểm tra kết quả bằng cách cộng tổng % của tất cả nguyên tố lại — nếu đúng bằng 100% là tính chuẩn!"
        ],
        mistakes: [
          "Quên nhân với chỉ số nguyên tử (ví dụ trong CO₂ có 2 nguyên tử O nên khối lượng của O là 2 × 16 = 32, chứ không phải 16)."
        ],
        realLife: "Tính xem trong phân đạm Ure CO(NH₂)₂ (KLPT = 60) có bao nhiêu % nguyên tố Nitơ (N) giúp cây xanh lá."
      },
      quiz: [
        {
          question: "Trong phân tử Nước (H₂O, biết H = 1, O = 16), phần trăm khối lượng của nguyên tố Oxygen (O) xấp xỉ là:",
          options: ["11,1%", "50%", "88,9%", "16%"],
          correctIndex: 2,
          explanation: "KLPT(H₂O) = 2×1 + 16 = 18. %m(O) = (16 : 18) × 100% ≈ 88,9%."
        },
        {
          question: "Biết Fe = 56, O = 16. Phần trăm khối lượng của Sắt (Fe) trong quặng sắt Fe₂O₃ (KLPT = 160) là:",
          options: ["35%", "56%", "70%", "30%"],
          correctIndex: 2,
          explanation: "Trong Fe₂O₃ có 2 nguyên tử Fe ⇒ khối lượng Fe = 2 × 56 = 112. %m(Fe) = (112 : 160) × 100% = 70%."
        },
        {
          question: "Hợp chất khí X tạo bởi Carbon (C = 12) và Hydrogen (H = 1) có khối lượng phân tử là 16 amu, trong đó C chiếm 75% khối lượng. Công thức hóa học của X (khí Metan) là:",
          options: ["CH₂", "CH₃", "CH₄", "C₂H₄"],
          correctIndex: 2,
          explanation: "Khối lượng C = 16 × 75% = 12 (⇒ 1 nguyên tử C). Khối lượng H = 16 - 12 = 4 (⇒ 4 nguyên tử H). Vậy là CH₄."
        },
        {
          question: "Trong hai phân đạm NH₄NO₃ (KLPT = 80) và CO(NH₂)₂ (KLPT = 60) với N = 14, chất nào có hàm lượng % Nitơ cao hơn?",
          options: [
            "NH₄NO₃ (35%)",
            "CO(NH₂)₂ (~46,7%)",
            "Hai chất bằng nhau",
            "Không tính được"
          ],
          correctIndex: 1,
          explanation: "Cả hai đều có 2 nguyên tử N (khối lượng N = 28). NH₄NO₃: 28/80 = 35%; CO(NH₂)₂: 28/60 ≈ 46,7% (cao hơn)."
        },
        {
          question: "Oxide của một kim loại R hóa trị III có công thức R₂O₃ và khối lượng phân tử là 102 amu (biết O = 16). Kim loại R là:",
          options: ["Fe (56)", "Al (27)", "Cu (64)", "Mg (24)"],
          correctIndex: 1,
          explanation: "Ta có 2·R + 3·16 = 102 ⇒ 2·R = 102 - 48 = 54 ⇒ R = 27 (Nhôm - Al)."
        }
      ]
    },

    // =========================================================
    // LỚP 5 - TIN HỌC (MÔN MỚI)
    // =========================================================
    {
      id: "g5-info-1",
      grade: "5",
      subject: "info",
      title: "Máy tính, Internet & Tìm kiếm thông tin an toàn",
      summary: "Làm quen với mạng Internet, trình duyệt web và cách dùng từ khóa tìm kiếm thông tin chính xác.",
      duration: "15 phút",
      sections: [
        {
          icon: "🌐",
          heading: "1. Internet & Trình duyệt web là gì?",
          text: "Internet là mạng máy tính khổng lồ kết nối hàng triệu máy tính trên toàn thế giới để chia sẻ thông tin, học tập và giải trí.",
          grid: [
            { title: "Trình duyệt web", detail: "Phần mềm để mở trang web như Google Chrome, Microsoft Edge, Safari." },
            { title: "Máy tìm kiếm", detail: "Công cụ gõ từ khóa để tìm bài viết, hình ảnh, video như Google Search." }
          ]
        },
        {
          icon: "🔍",
          heading: "2. Bí quyết tìm kiếm thông tin nhanh và chuẩn",
          bullets: [
            "Dùng từ khóa ngắn gọn, đúng trọng tâm (vd: thay vì gõ cả câu dài, gõ 'lịch sử thăng long hà nội').",
            "Đặt cụm từ trong dấu ngoặc kép \"...\" khi muốn tìm chính xác cụm từ đó.",
            "Kiểm tra tên trang web (đuôi .edu.vn, .gov.vn hoặc báo uy tín) để tránh tin giả."
          ]
        },
        {
          icon: "🛡️",
          heading: "Mẹo nhận biết trang web an toàn",
          tip: "Trang web uy tín thường có biểu tượng ổ khóa 🔒 (https://) trên thanh địa chỉ. Tuyệt đối KHÔNG bấm vào quảng cáo nhấp nháy báo trúng thưởng hay yêu cầu nhập mật khẩu!"
        }
      ],
      parentGuide: {
        goal: "Giúp con sử dụng Internet như một thư viện học tập khổng lồ và biết tự phòng tránh các đường link độc hại.",
        steps: [
          "Cho con thực hành mở trình duyệt và tìm kiếm 1 chủ đề học tập (vd: 'cách gấp máy bay giấy' hoặc 'bản đồ Việt Nam').",
          "Chỉ cho con xem biểu tượng ổ khóa bảo mật trên thanh địa chỉ và phân biệt kết quả quảng cáo với kết quả tự nhiên."
        ],
        mistakes: [
          "Con hay gõ cả câu hỏi rất dài hoặc bấm nhầm vào các nút 'Download' giả mạo trên trang web."
        ],
        realLife: "Cuối tuần cùng con tra cứu thời tiết hoặc đường đi đến công viên trên bản đồ trực tuyến."
      },
      quiz: [
        {
          question: "Mạng kết nối hàng triệu máy tính trên toàn thế giới để chia sẻ thông tin gọi là gì?",
          options: ["Phần mềm Word", "Internet", "Ổ cứng máy tính", "Bàn phím"],
          correctIndex: 1,
          explanation: "Internet là mạng thông tin toàn cầu kết nối các máy tính và thiết bị thông minh với nhau."
        },
        {
          question: "Trình duyệt web (như Google Chrome, Safari) dùng để làm gì?",
          options: [
            "Mở và xem nội dung các trang web trên Internet",
            "Vẽ tranh trên giấy",
            "In giấy từ máy photocopy",
            "Chỉ dùng để nghe nhạc ngoại tuyến"
          ],
          correctIndex: 0,
          explanation: "Trình duyệt web là phần mềm giúp người dùng truy cập và hiển thị các trang web."
        },
        {
          question: "Để tìm kiếm thông tin nhanh và chính xác trên Google, em nên nhập từ khóa như thế nào?",
          options: [
            "Gõ một đoạn văn thật dài",
            "Chỉ gõ các ký tự ngẫu nhiên",
            "Ngắn gọn, rõ nghĩa và đúng trọng tâm cần tìm",
            "Viết toàn chữ in hoa"
          ],
          correctIndex: 2,
          explanation: "Từ khóa ngắn gọn, chứa đúng ý chính giúp máy tìm kiếm trả về kết quả chính xác nhất."
        },
        {
          question: "Dấu hiệu nào cho thấy một trang web có nguy cơ KHÔNG an toàn?",
          options: [
            "Trang web của trường học có đuôi .edu.vn",
            "Hiện cửa sổ báo 'Chúc mừng trúng thưởng iPhone' và đòi nhập số điện thoại, mật khẩu",
            "Có biểu tượng ổ khóa bảo mật ở thanh địa chỉ",
            "Trang bách khoa kiến thức dành cho học sinh"
          ],
          correctIndex: 1,
          explanation: "Các thông báo trúng thưởng bất ngờ đòi nhập thông tin cá nhân thường là bẫy lừa đảo."
        },
        {
          question: "Trên thanh công cụ tìm kiếm, nếu chỉ muốn tìm ảnh minh họa cho bài thuyết trình, em chọn thẻ nào?",
          options: ["Hình ảnh (Images)", "Tin tức (News)", "Bản đồ (Maps)", "Mua sắm (Shopping)"],
          correctIndex: 0,
          explanation: "Thẻ Hình ảnh (Images) lọc riêng các tệp ảnh phù hợp để minh họa."
        }
      ]
    },
    {
      id: "g5-info-2",
      grade: "5",
      subject: "info",
      title: "Soạn thảo văn bản (Word) & Bài trình chiếu (PowerPoint)",
      summary: "Thành thạo gõ tiếng Việt, phím tắt cơ bản và cách tạo trang trình chiếu đẹp mắt.",
      duration: "15 phút",
      sections: [
        {
          icon: "⌨️",
          heading: "1. Quy tắc gõ tiếng Việt kiểu Telex & Phím tắt vàng",
          text: "Khi soạn thảo trên máy tính, nắm vững kiểu gõ Telex và phím tắt giúp em làm bài nhanh gấp đôi:",
          grid: [
            { title: "Gõ dấu chữ Telex", detail: "â = aa, ă = aw, ê = ee, ô = oo, ơ = ow, ư = uw, đ = dd." },
            { title: "Gõ dấu thanh Telex", detail: "Sắc = s, Huyền = f, Hỏi = r, Ngã = x, Nặng = j." },
            { title: "Ctrl + C / Ctrl + V", detail: "Sao chép (Copy) và Dán (Paste) chữ hoặc hình ảnh." },
            { title: "Ctrl + S / Ctrl + Z", detail: "Lưu bài (Save) và Hoàn tác quay lại bước trước (Undo)." }
          ]
        },
        {
          icon: "🎨",
          heading: "2. Định dạng chữ & Thiết kế Slide PowerPoint",
          bullets: [
            "B (Bold): In đậm tiêu đề; I (Italic): In nghiêng trích dẫn; U (Underline): Gạch chân.",
            "Nguyên tắc làm Slide đẹp: Ít chữ - Nhiều hình minh họa - Cỡ chữ lớn (từ 24 trở lên) - Màu chữ nổi bật trên nền.",
            "Nhấn phím F5 để trình chiếu toàn màn hình từ trang đầu tiên."
          ]
        }
      ],
      parentGuide: {
        goal: "Rèn cho con kỹ năng gõ 10 ngón, dùng phím tắt và biết tóm tắt ý lên slide thay vì chép nguyên đoạn văn dài.",
        steps: [
          "Nhờ con gõ lại một bài thơ ngắn 4-8 dòng có dấu tiếng Việt, căn giữa và in đậm tên bài thơ.",
          "Khuyến khích con nhấn Ctrl + S sau mỗi vài phút làm bài để không bị mất dữ liệu."
        ],
        mistakes: [
          "Con hay gõ dấu cách TRƯỚC dấu câu (ví dụ: 'xin chào .' là sai; đúng là 'xin chào. ').",
          "Đặt chữ màu vàng nhạt trên nền trắng khiến người xem không đọc được."
        ],
        realLife: "Cho con tự làm 3 slide PowerPoint giới thiệu về gia đình hoặc thú cưng yêu thích."
      },
      quiz: [
        {
          question: "Trong kiểu gõ Telex, để gõ được chữ 'ă', em nhấn cặp phím nào?",
          options: ["a + a", "a + w", "a + s", "a + e"],
          correctIndex: 1,
          explanation: "Theo quy tắc Telex: aa -> â, aw -> ă, ee -> ê, ow -> ơ, uw -> ư."
        },
        {
          question: "Tổ hợp phím tắt nào dùng để SAO CHÉP (Copy) nội dung đang được chọn?",
          options: ["Ctrl + C", "Ctrl + V", "Ctrl + X", "Ctrl + P"],
          correctIndex: 0,
          explanation: "Ctrl + C là Copy (Sao chép), Ctrl + V là Paste (Dán), Ctrl + X là Cut (Cắt)."
        },
        {
          question: "Nút biểu tượng chữ B trên thanh công cụ soạn thảo văn bản dùng để làm gì?",
          options: ["Đổi màu chữ", "Căn giữa văn bản", "In đậm chữ", "Gạch chân chữ"],
          correctIndex: 2,
          explanation: "B viết tắt của Bold (In đậm). I là Italic (In nghiêng), U là Underline (Gạch chân)."
        },
        {
          question: "Nguyên tắc nào giúp một trang chiếu PowerPoint đẹp và dễ theo dõi nhất?",
          options: [
            "Viết thật nhiều chữ nhỏ kín hết màn hình",
            "Ý ngắn gọn, cỡ chữ đủ lớn, màu chữ tương phản rõ với màu nền",
            "Dùng 10 phông chữ khác nhau trên cùng một trang",
            "Cho mọi chữ bay lượn liên tục không dừng"
          ],
          correctIndex: 1,
          explanation: "Slide trình chiếu hiệu quả cần ngắn gọn, cỡ chữ to rõ và độ tương phản màu sắc tốt."
        },
        {
          question: "Để bắt đầu trình chiếu PowerPoint toàn màn hình từ trang đầu tiên, em nhấn phím nào?",
          options: ["F1", "Enter", "Esc", "F5"],
          correctIndex: 3,
          explanation: "Phím F5 bắt đầu trình chiếu từ Slide 1; nhấn phím Esc để thoát chế độ trình chiếu."
        }
      ]
    },
    {
      id: "g5-info-3",
      grade: "5",
      subject: "info",
      title: "An toàn thông tin & Bản quyền số",
      summary: "Biết bảo vệ thông tin cá nhân, đặt mật khẩu mạnh và tôn trọng bản quyền của người khác.",
      duration: "12 phút",
      sections: [
        {
          icon: "🔐",
          heading: "1. Bảo vệ thông tin cá nhân & Mật khẩu mạnh",
          text: "Thông tin cá nhân như mật khẩu, địa chỉ nhà, số điện thoại, lịch sinh hoạt riêng của gia đình cần được giữ bí mật trên mạng.",
          bullets: [
            "Mật khẩu mạnh nên dài từ 8 ký tự trở lên, kết hợp: Chữ HOA + chữ thường + Số + Ký tự đặc biệt (@, #, !).",
            "Không đặt mật khẩu quá dễ đoán như '123456', 'matkhau' hay ngày sinh nhật.",
            "Không dùng chung một mật khẩu cho mọi tài khoản."
          ]
        },
        {
          icon: "⚖️",
          heading: "2. Tôn trọng bản quyền tác giả",
          text: "Bài viết, bức ảnh, đoạn nhạc hay video trên mạng đều là công sức sáng tạo của tác giả.",
          workedExample: {
            title: "Cách sử dụng tài liệu trên mạng đúng phép lịch sự",
            steps: [
              "Không tự ý nhận sản phẩm của người khác là do mình tự làm.",
              "Khi trích dẫn hoặc dùng hình ảnh từ Internet vào bài học, ghi rõ nguồn hoặc tên tác giả bên dưới.",
              "Ưu tiên dùng kho ảnh/nhạc miễn phí cho phép chia sẻ học tập."
            ]
          }
        },
        {
          icon: "🚨",
          heading: "Quy tắc 3 KHÔNG khi gặp người lạ trên mạng",
          tip: "KHÔNG tiết lộ thông tin cá nhân — KHÔNG bấm vào đường link lạ — KHÔNG tự ý hẹn gặp người chỉ quen qua mạng. Hãy kể ngay cho bố mẹ hoặc thầy cô nếu thấy điều bất thường!"
        }
      ],
      parentGuide: {
        goal: "Hình thành ý thức 'công dân số' an toàn và trung thực cho con ngay từ bậc tiểu học.",
        steps: [
          "Cùng con kiểm tra lại mật khẩu tài khoản học trực tuyến xem đã đủ mạnh chưa.",
          "Dạy con thói quen luôn hỏi ý kiến bố mẹ trước khi tải app mới hoặc tạo tài khoản ở trang web lạ."
        ],
        mistakes: [
          "Trẻ dễ tin lời người lạ giả làm 'admin tặng quà game' để xin mật khẩu tài khoản của bố mẹ."
        ],
        realLife: "Thực hành đặt thử một mật khẩu mạnh nhưng dễ nhớ dựa theo câu nói yêu thích (vd: 'MeoCon@2026!')."
      },
      quiz: [
        {
          question: "Thông tin nào sau đây cần giữ BÍ MẬT, KHÔNG đăng công khai trên mạng?",
          options: [
            "Tên bộ phim hoạt hình em yêu thích",
            "Màu sắc yêu thích của em",
            "Mật khẩu tài khoản, địa chỉ nhà riêng và số điện thoại gia đình",
            "Tên một loài hoa đẹp"
          ],
          correctIndex: 2,
          explanation: "Mật khẩu, địa chỉ nhà và số điện thoại là thông tin nhạy cảm, nếu lộ có thể bị kẻ xấu lợi dụng."
        },
        {
          question: "Mật khẩu nào dưới đây là AN TOÀN và MẠNH nhất?",
          options: ["12345678", "nguyenvana", "20152015", "HocTap@2026!"],
          correctIndex: 3,
          explanation: "'HocTap@2026!' dài, kết hợp đủ chữ hoa, chữ thường, số và ký tự đặc biệt nên rất khó bị dò ra."
        },
        {
          question: "Khi sử dụng một bức ảnh đẹp tìm thấy trên Internet vào bài báo tường của lớp, em nên làm gì?",
          options: [
            "Xóa tên tác giả đi và ghi tên mình",
            "Ghi rõ nguồn hoặc tên tác giả của bức ảnh bên dưới",
            "Không cần quan tâm đến tác giả",
            "Bán bức ảnh đó để lấy tiền"
          ],
          correctIndex: 1,
          explanation: "Ghi rõ nguồn/tác giả là hành động văn minh, tôn trọng bản quyền sáng tạo."
        },
        {
          question: "Nếu có người lạ nhắn tin trên mạng dụ em bấm vào link nhận quà hoặc xin ảnh cá nhân, em nên làm gì?",
          options: [
            "Không trả lời, không bấm vào link và báo ngay cho bố mẹ hoặc thầy cô",
            "Gửi ngay ảnh để nhận quà",
            "Kết bạn và hẹn gặp ở công viên",
            "Cho họ mượn mật khẩu tài khoản"
          ],
          correctIndex: 0,
          explanation: "Tuyệt đối không tương tác với người lạ dụ dỗ và cần thông báo ngay cho người lớn tin cậy."
        }
      ]
    },
    {
      id: "g5-info-4",
      grade: "5",
      subject: "info",
      level: "advanced",
      title: "Tin học Nâng cao: Tư duy thuật toán & Lập trình khối Scratch",
      summary: "Hiểu 3 cấu trúc lập trình (Tuần tự, Lặp, Rẽ nhánh) và tính toán kết quả biến trong Scratch.",
      duration: "20 phút",
      sections: [
        {
          icon: "🧩",
          heading: "1. Thuật toán và 3 cấu trúc điều khiển cơ bản",
          text: "Thuật toán là dãy các bước chỉ dẫn rõ ràng theo trình tự để giải quyết một công việc (giống như công thức nấu ăn).",
          grid: [
            { title: "1. Tuần tự (Sequence)", detail: "Các lệnh chạy lần lượt từ trên xuống dưới, lệnh trước xong mới tới lệnh sau." },
            { title: "2. Lặp (Loop)", detail: "Dùng khối 'Lặp lại ... lần' (Repeat) hoặc 'Liên tục' (Forever) để tránh viết lại lệnh giống nhau." },
            { title: "3. Rẽ nhánh (Condition)", detail: "Dùng khối 'Nếu ... thì ...' (If ... then) để máy tự quyết định dựa vào điều kiện." },
            { title: "Biến (Variable)", detail: "Chiếc hộp nhớ giá trị có thể thay đổi như Điểm số (Score), Thời gian (Timer)." }
          ]
        },
        {
          icon: "🐱",
          heading: "2. Đọc hiểu khối lệnh Scratch vẽ hình & tính điểm",
          workedExample: {
            title: "Ví dụ: Vẽ hình vuông cạnh 100 bước và tính điểm thưởng",
            steps: [
              "Vẽ hình vuông có 4 cạnh bằng nhau và 4 góc vuông 90°: Lặp lại 4 lần [Di chuyển 100 bước -> Xoay phải 90 độ]. Tổng góc xoay = 4 × 90° = 360°.",
              "Vẽ hình tam giác đều 3 cạnh: Lặp lại 3 lần [Di chuyển 100 bước -> Xoay phải 120 độ]. Tổng góc xoay = 3 × 120° = 360°.",
              "Đoạn lệnh: Đặt điểm = 2; Lặp lại 4 lần [Thay đổi điểm một lượng 3]. Kết quả cuối cùng: điểm = 2 + 4 × 3 = 14."
            ]
          }
        }
      ],
      parentGuide: {
        goal: "Giúp con phát triển tư duy logic, biết chia nhỏ bài toán lớn thành các bước lặp lại hoặc điều kiện đúng/sai.",
        steps: [
          "Cho con đóng vai 'robot' đi theo lệnh của bố mẹ trong phòng khách: 'Đi thẳng 3 bước, xoay phải 90 độ, đi thẳng 3 bước...'",
          "Mở trang scratch.mit.edu cho con thử ghép khối Lặp lại 4 lần để chú mèo vẽ ra hình vuông thật trên màn hình."
        ],
        mistakes: [
          "Khi vẽ tam giác đều, học sinh hay xoay 60° thay vì góc ngoài 120° (cần nhớ: tổng góc xoay 1 vòng khép kín luôn là 360°)."
        ],
        realLife: "Thiết kế một mini-game đơn giản trong Scratch: Mèo ăn táo tăng 1 điểm, chạm bóng ma thì thua."
      },
      quiz: [
        {
          question: "Trong phần mềm Scratch, nhóm lệnh có màu XANH DƯƠNG dùng để điều khiển nhân vật đi tới, lùi lại hoặc xoay hướng là nhóm nào?",
          options: ["Chuyển động (Motion)", "Hiển thị (Looks)", "Âm thanh (Sound)", "Sự kiện (Events)"],
          correctIndex: 0,
          explanation: "Nhóm Chuyển động (Motion) màu xanh dương chứa các lệnh Di chuyển (Move), Xoay (Turn), Đi tới điểm (Go to)."
        },
        {
          question: "Khối lệnh 'Lặp lại 10 lần' (Repeat 10) thuộc cấu trúc lập trình nào?",
          options: ["Cấu trúc tuần tự", "Cấu trúc lặp (Vòng lặp)", "Cấu trúc rẽ nhánh", "Cấu trúc khai báo biến"],
          correctIndex: 1,
          explanation: "Khối Repeat thực hiện lặp đi lặp lại các lệnh bên trong nó đủ số lần quy định."
        },
        {
          question: "Để chú mèo Scratch đi theo đường viền tạo thành một HÌNH VUÔNG khép kín, em cần lặp lại 4 lần cặp lệnh nào?",
          options: [
            "Di chuyển 100 bước rồi Xoay phải 45 độ",
            "Di chuyển 100 bước rồi Xoay phải 180 độ",
            "Di chuyển 100 bước rồi Xoay phải 90 độ",
            "Di chuyển 100 bước rồi Xoay phải 60 độ"
          ],
          correctIndex: 2,
          explanation: "Hình vuông có 4 góc vuông 90° (4 × 90° = 360°), nên mỗi cạnh đi xong cần xoay 90 độ."
        },
        {
          question: "Khối lệnh 'Nếu <chạm cạnh> thì <bật lại>' thể hiện ý nghĩa gì?",
          options: [
            "Luôn luôn bật lại dù chưa chạm cạnh",
            "Kiểm tra điều kiện đúng/sai rồi mới quyết định thực hiện hành động",
            "Xóa nhân vật khỏi sân khấu",
            "Tăng kích thước nhân vật lên gấp đôi"
          ],
          correctIndex: 1,
          explanation: "Khối 'Nếu ... thì ...' kiểm tra điều kiện; chỉ khi điều kiện đúng thì hành động bên trong mới chạy."
        },
        {
          question: "Một chương trình Scratch có lệnh: Đặt [điểm] = 0; sau đó Lặp lại 3 lần lệnh [Thay đổi điểm một lượng 5]. Chạy xong, biến [điểm] bằng bao nhiêu?",
          options: ["5", "8", "15", "3"],
          correctIndex: 2,
          explanation: "Ban đầu điểm = 0. Lặp 3 lần cộng thêm 5: 0 + 5 + 5 + 5 = 15."
        }
      ]
    },

    // =========================================================
    // LỚP 7 - TIN HỌC (MÔN MỚI)
    // =========================================================
    {
      id: "g7-info-1",
      grade: "7",
      subject: "info",
      title: "Thiết bị vào - ra, Hệ điều hành & Quản lý tệp tin",
      summary: "Phân biệt thiết bị vào/ra, vai trò của hệ điều hành, đơn vị đo dữ liệu và đuôi tệp phổ biến.",
      duration: "15 phút",
      sections: [
        {
          icon: "🖥️",
          heading: "1. Thiết bị vào (Input) & Thiết bị ra (Output)",
          text: "Máy tính tiếp nhận thông tin từ bên ngoài qua thiết bị vào và trả kết quả cho con người qua thiết bị ra.",
          grid: [
            { title: "Thiết bị vào (Input)", detail: "Bàn phím, chuột, micro, máy quét (scanner), webcam." },
            { title: "Thiết bị ra (Output)", detail: "Màn hình, loa/tai nghe, máy in (printer), máy chiếu." },
            { title: "Thiết bị Vào & Ra", detail: "Màn hình cảm ứng (vừa chạm nhập lệnh vừa hiển thị hình ảnh)." },
            { title: "Hệ điều hành (OS)", detail: "Phần mềm hệ thống (Windows, macOS, Linux, iOS, Android) quản lý phần cứng & ứng dụng." }
          ]
        },
        {
          icon: "📁",
          heading: "2. Đơn vị đo dung lượng & Các đuôi tệp hay gặp",
          bullets: [
            "Thứ tự đơn vị tăng dần (mỗi bậc hơn nhau 1024 lần): Byte < KB < MB < GB < TB.",
            "Đuôi tệp văn bản/tài liệu: .docx (Word), .pdf (tài liệu đọc), .xlsx (bảng tính Excel), .pptx (trình chiếu).",
            "Đuôi tệp ảnh/âm thanh/video: .jpg/.png (ảnh), .mp3 (âm thanh), .mp4 (video)."
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con hiểu cách máy tính vận hành và biết tự tổ chức cây thư mục học tập gọn gàng trên máy tính.",
        steps: [
          "Kiểm tra thử thư mục 'Tài liệu học tập' của con trên máy tính: hướng dẫn con chia theo từng năm học và từng môn.",
          "Cho con xem dung lượng một tấm ảnh (vài MB) so với dung lượng ổ cứng hoặc thẻ nhớ (vài chục GB / TB)."
        ],
        mistakes: [
          "Học sinh hay lưu tất cả bài tập ngoài Desktop với tên 'New Document (1), (2)' dẫn đến rất khó tìm.",
          "Nhầm máy in (Printer) là thiết bị vào (thực chất máy in xuất dữ liệu từ máy tính ra giấy nên là thiết bị ra)."
        ],
        realLife: "Cùng con dọn dẹp lại các tệp trong máy tính hoặc iPad thành các thư mục rõ ràng."
      },
      quiz: [
        {
          question: "Thiết bị nào sau đây vừa đóng vai trò là thiết bị VÀO (Input), vừa là thiết bị RA (Output)?",
          options: ["Bàn phím cơ", "Máy in laser", "Màn hình cảm ứng (Touchscreen)", "Micro thu âm"],
          correctIndex: 2,
          explanation: "Màn hình cảm ứng vừa nhận thao tác chạm (vào) vừa hiển thị hình ảnh cho người dùng (ra)."
        },
        {
          question: "Phần mềm nào điều khiển toàn bộ phần cứng và làm cầu nối để các ứng dụng chạy được trên máy tính?",
          options: ["Hệ điều hành (Windows, macOS, Android...)", "Phần mềm vẽ Paint", "Trình duyệt Chrome", "Phần mềm gõ tiếng Việt"],
          correctIndex: 0,
          explanation: "Hệ điều hành (Operating System) là phần mềm hệ thống nền tảng quản lý tài nguyên phần cứng và phần mềm."
        },
        {
          question: "Cặp phần mở rộng (đuôi tệp) nào tương ứng đúng với phần mềm tạo ra nó?",
          options: [
            ".mp3 là văn bản Word, .jpg là bảng tính Excel",
            ".xlsx là bảng tính Excel, .docx là văn bản Word",
            ".pptx là tệp âm thanh, .pdf là tệp video",
            ".png là tệp cài đặt hệ điều hành"
          ],
          correctIndex: 1,
          explanation: "Word lưu tệp chuẩn .docx, Excel lưu .xlsx, PowerPoint lưu .pptx."
        },
        {
          question: "Dung lượng dữ liệu nào sau đây LỚN NHẤT?",
          options: ["500 MB", "100 GB", "1024 KB", "2 TB"],
          correctIndex: 3,
          explanation: "1 TB = 1024 GB, nên 2 TB = 2048 GB, lớn hơn rất nhiều so với 100 GB, 500 MB và 1024 KB (= 1 MB)."
        },
        {
          question: "Thói quen nào giúp quản lý tệp tin khoa học và tránh thất lạc bài tập?",
          options: [
            "Lưu toàn bộ mọi thứ ra màn hình nền Desktop",
            "Tạo cây thư mục theo môn học/chủ đề và đặt tên tệp rõ nghĩa",
            "Đặt tên mọi tệp giống nhau là 'BaiTap'",
            "Không bao giờ xóa tệp rác"
          ],
          correctIndex: 1,
          explanation: "Tổ chức cây thư mục theo cấu trúc phân cấp và đặt tên rõ nghĩa giúp tìm kiếm nhanh chóng."
        }
      ]
    },
    {
      id: "g7-info-2",
      grade: "7",
      subject: "info",
      title: "Mạng xã hội, Ứng xử văn minh & Phòng tránh lừa đảo số",
      summary: "Nhận diện bắt nạt qua mạng, kiểm chứng tin giả, bảo mật 2 lớp (2FA) và phòng tránh lừa đảo Phishing.",
      duration: "15 phút",
      sections: [
        {
          icon: "💬",
          heading: "1. Ứng xử văn minh trên Mạng xã hội",
          text: "Mạng xã hội là nơi kết nối bạn bè, chia sẻ kiến thức nhưng cũng tiềm ẩn rủi ro nếu sử dụng thiếu kiểm soát.",
          bullets: [
            "Tôn trọng người khác: Không bình luận xúc phạm, không chế ảnh giễu cợt hay nói xấu bạn trong nhóm chat (Cyberbullying).",
            "Suy nghĩ trước khi đăng: Mọi bài viết, ảnh chụp khi đưa lên mạng rất khó xóa sạch dấu vết số.",
            "Kiểm chứng tin tức: Không vội tin hay chia sẻ tin giật gân chưa được báo chí chính thống xác nhận."
          ]
        },
        {
          icon: "🛡️",
          heading: "2. Phòng chống lừa đảo mạng (Phishing) & Bảo mật 2FA",
          grid: [
            { title: "Lừa đảo Phishing", detail: "Kẻ xấu giả mạo ngân hàng, nhà trường, người thân gửi link lạ dụ nhập mật khẩu hoặc mã OTP." },
            { title: "Xác thực 2 yếu tố (2FA)", detail: "Ngoài mật khẩu, cần thêm mã OTP gửi về điện thoại hoặc app xác thực mới đăng nhập được." }
          ]
        },
        {
          icon: "⚠️",
          heading: "Nguyên tắc vàng với mã OTP",
          tip: "KHÔNG BAO GIỜ đọc hoặc gửi mã OTP (mã xác nhận 6 số) cho bất kỳ ai, kể cả người tự xưng là công an, nhân viên ngân hàng hay bạn thân nhắn tin hỏi mượn tiền gấp!"
        }
      ],
      parentGuide: {
        goal: "Giúp con ở lứa tuổi THCS có bản lĩnh phòng vệ trước bẫy lừa đảo mạng và biết nói không với bắt nạt trực tuyến.",
        steps: [
          "Thảo luận với con về một tình huống giả định: 'Nếu tài khoản bạn thân nhắn tin hỏi vay tiền chuyển khoản gấp, con phải làm gì?' (Đáp án: Gọi điện thoại trực tiếp để xác nhận giọng nói).",
          "Hướng dẫn con kiểm tra quyền riêng tư trên tài khoản cá nhân để chỉ bạn bè thật mới xem được bài đăng."
        ],
        mistakes: [
          "Học sinh THCS dễ bị kích động tham gia 'hùa theo' bình luận công kích người khác trên mạng."
        ],
        realLife: "Cùng con bật xác thực 2 yếu tố (2FA) cho tài khoản email học tập của con."
      },
      quiz: [
        {
          question: "Hành vi nào sau đây là 'bắt nạt qua mạng' (Cyberbullying)?",
          options: [
            "Nhắn tin hỏi bài tập bạn cùng lớp",
            "Gửi lời chúc mừng sinh nhật bạn trên nhóm lớp",
            "Đăng ảnh chế giễu, bình luận xúc phạm hoặc cố ý cô lập bạn học trong nhóm chat",
            "Chia sẻ bài giảng hay từ trang học tập"
          ],
          correctIndex: 2,
          explanation: "Lợi dụng mạng internet để xúc phạm, đe dọa, chế giễu hay cô lập người khác là hành vi bắt nạt qua mạng."
        },
        {
          question: "Dấu hiệu điển hình của một tin nhắn/email lừa đảo (Phishing) là gì?",
          options: [
            "Gửi từ địa chỉ lạ, dọa tài khoản sắp bị khóa hoặc báo trúng thưởng lớn và hối thúc bấm vào link lạ",
            "Thông báo lịch nghỉ lễ chính thức từ cổng thông tin của trường",
            "Email xác nhận đơn hàng mà chính bố mẹ vừa đặt",
            "Tin nhắn nhắc lịch học từ cô giáo chủ nhiệm"
          ],
          correctIndex: 0,
          explanation: "Kẻ lừa đảo thường đánh vào tâm lý sợ hãi hoặc tham thưởng và hối thúc bấm link ngay để đánh cắp mật khẩu."
        },
        {
          question: "Để bảo vệ tài khoản an toàn hơn ngay cả khi lỡ bị lộ mật khẩu, ta nên bật tính năng gì?",
          options: [
            "Tắt mật khẩu để đăng nhập cho nhanh",
            "Xác thực hai yếu tố (2FA)",
            "Công khai mật khẩu lên trang cá nhân",
            "Lưu mật khẩu ở máy tính quán net"
          ],
          correctIndex: 1,
          explanation: "Xác thực 2 yếu tố (2FA) đòi hỏi thêm bước xác nhận qua điện thoại/OTP, chặn được kẻ lạ đăng nhập dù biết mật khẩu."
        },
        {
          question: "Khi thấy một tin tức gây sốc lan truyền trên mạng xã hội, em cần làm gì trước khi nhấn nút Chia sẻ (Share)?",
          options: [
            "Chia sẻ ngay lập tức để lấy nhiều lượt thích",
            "Nhắn tin dọa nạt mọi người",
            "Kiểm chứng thông tin ở các trang báo chính thống, nguồn tin cậy",
            "Tự chế thêm tình tiết cho hấp dẫn"
          ],
          correctIndex: 2,
          explanation: "Luôn kiểm chứng nguồn tin chính thống để tránh vô tình tiếp tay lan truyền tin giả (Fake News)."
        }
      ]
    },
    {
      id: "g7-info-3",
      grade: "7",
      subject: "info",
      title: "Bảng tính điện tử (Excel): Công thức & Hàm cơ bản",
      summary: "Làm quen địa chỉ ô, cách viết công thức bắt đầu bằng dấu = và 4 hàm quen thuộc SUM, AVERAGE, MAX, MIN.",
      duration: "18 phút",
      sections: [
        {
          icon: "📊",
          heading: "1. Địa chỉ ô & Quy tắc viết công thức",
          text: "Trang tính gồm các Cột (A, B, C...) và các Hàng (1, 2, 3...). Giao điểm của cột và hàng tạo thành một Ô tính (ví dụ: B3 là cột B, hàng 3).",
          formula: "Mọi công thức và hàm trong Excel BẮT BUỘC bắt đầu bằng dấu  =",
          bullets: [
            "Các phép toán cơ bản: Cộng (+), Trừ (-), Nhân (*), Chia (/), Lũy thừa (^).",
            "Địa chỉ vùng dữ liệu viết bằng dấu hai chấm, ví dụ: A1:A5 (từ ô A1 đến ô A5).",
            "Khi sao chép công thức sang ô khác, địa chỉ ô tương đối sẽ tự động thay đổi theo hàng/cột mới."
          ]
        },
        {
          icon: "🧮",
          heading: "2. Bốn hàm tính toán phổ biến nhất",
          grid: [
            { title: "=SUM(vùng)", detail: "Tính TỔNG các giá trị số (vd: =SUM(B2:B5))." },
            { title: "=AVERAGE(vùng)", detail: "Tính TRUNG BÌNH CỘNG các số (vd: =AVERAGE(A1:A3))." },
            { title: "=MAX(vùng)", detail: "Tìm giá trị LỚN NHẤT trong vùng dữ liệu." },
            { title: "=MIN(vùng)", detail: "Tìm giá trị NHỎ NHẤT trong vùng dữ liệu." }
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con nắm chắc tư duy dùng địa chỉ ô trong công thức (thay vì nhập số cứng) để bảng tính tự cập nhật khi số liệu đổi.",
        steps: [
          "Mở Excel hoặc Google Sheets tạo một bảng điểm giả định 5 môn của con, cho con tự gõ hàm =AVERAGE(...) tính điểm trung bình.",
          "Thử sửa điểm 1 môn để con thấy kết quả hàm tự nhảy ngay lập tức."
        ],
        mistakes: [
          "Quên dấu '=' ở đầu công thức (khiến Excel hiểu đó là chữ bình thường chứ không tính toán).",
          "Dùng dấu 'x' hoặc ':' thay vì '*' (nhân) và '/' (chia)."
        ],
        realLife: "Tạo bảng tính quản lý tiền tiêu vặt hoặc kế hoạch chi tiêu đi siêu thị cùng gia đình."
      },
      quiz: [
        {
          question: "Trong phần mềm bảng tính (Excel/Google Sheets), mọi công thức hoặc hàm tính toán đều PHẢI bắt đầu bằng ký tự nào?",
          options: ["Dấu cộng (+)", "Dấu bằng (=)", "Dấu hai chấm (:)", "Dấu ngoặc đơn (()"],
          correctIndex: 1,
          explanation: "Dấu '=' báo cho phần mềm bảng tính biết phía sau là công thức cần tính toán."
        },
        {
          question: "Ô nằm tại giao điểm của cột C và hàng 5 có địa chỉ là gì?",
          options: ["C5", "5C", "C:5", "5-C"],
          correctIndex: 0,
          explanation: "Quy ước viết địa chỉ ô luôn là Tên Cột (chữ cái) viết trước, Số Hàng viết sau → C5."
        },
        {
          question: "Biết giá trị tại các ô A1 = 8, A2 = 9, A3 = 10. Công thức =AVERAGE(A1:A3) cho kết quả là bao nhiêu?",
          options: ["27", "8", "9", "10"],
          correctIndex: 2,
          explanation: "Hàm AVERAGE tính trung bình cộng: (8 + 9 + 10) : 3 = 27 : 3 = 9."
        },
        {
          question: "Để tìm điểm CAO NHẤT trong vùng từ ô B2 đến ô B10, em sử dụng hàm nào?",
          options: ["=SUM(B2:B10)", "=MIN(B2:B10)", "=AVERAGE(B2:B10)", "=MAX(B2:B10)"],
          correctIndex: 3,
          explanation: "MAX tìm giá trị lớn nhất; MIN tìm giá trị nhỏ nhất; SUM tính tổng; AVERAGE tính trung bình."
        },
        {
          question: "Tại ô C1 có công thức =A1+B1. Khi sao chép công thức này xuống ô C2, công thức tại C2 tự động biến đổi thành gì?",
          options: ["=A1+B1", "=A2+B2", "=C1+C2", "=A1+B2"],
          correctIndex: 1,
          explanation: "Khi sao chép xuống 1 hàng, địa chỉ tương đối tự tăng chỉ số hàng lên 1 thành =A2+B2."
        }
      ]
    },
    {
      id: "g7-info-4",
      grade: "7",
      subject: "info",
      level: "advanced",
      title: "Tin học Nâng cao: Thuật toán Tìm kiếm & Sắp xếp (Tin học 7)",
      summary: "Hiểu bản chất thuật toán Tìm kiếm tuần tự, Tìm kiếm nhị phân và Sắp xếp nổi bọt, Sắp xếp chọn.",
      duration: "20 phút",
      sections: [
        {
          icon: "🔎",
          heading: "1. Tìm kiếm tuần tự vs Tìm kiếm nhị phân",
          grid: [
            { title: "Tìm kiếm tuần tự", detail: "Duyệt từng phần tử từ đầu đến cuối. Dùng được cho MỌI danh sách (kể cả chưa sắp xếp)." },
            { title: "Tìm kiếm nhị phân", detail: "Chia đôi danh sách ở vị trí giữa để loại bỏ một nửa mỗi bước. Cực nhanh nhưng BẮT BUỘC danh sách đã sắp xếp!" }
          ],
          workedExample: {
            title: "Ví dụ Tìm kiếm nhị phân: Tìm số 12 trong dãy 15 số [1..15] đã sắp xếp",
            steps: [
              "Bước 1: Lấy phần tử chính giữa (vị trí 8, giá trị 8). Vì 12 > 8 nên bỏ nửa bên trái, chỉ tìm ở nửa phải [9..15].",
              "Bước 2: Phần tử chính giữa của [9..15] là vị trí 12 (giá trị 12). Đã tìm thấy ngay chỉ sau 2 bước!"
            ]
          }
        },
        {
          icon: "📶",
          heading: "2. Thuật toán Sắp xếp cơ bản (Tăng dần)",
          bullets: [
            "Sắp xếp nổi bọt (Bubble Sort): So sánh từng cặp 2 phần tử đứng cạnh nhau, nếu số trước > số sau thì đổi chỗ cho nhau (số lớn dần 'nổi' về cuối dãy).",
            "Sắp xếp chọn (Selection Sort): Mỗi lượt tìm phần tử nhỏ nhất trong phần chưa sắp xếp rồi đưa về đầu phần đó."
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con hình dung sự khác biệt lớn về tốc độ giữa các thuật toán qua trò chơi đoán số quen thuộc.",
        steps: [
          "Chơi trò 'Đoán số từ 1 đến 100': Bố/mẹ nghĩ 1 số, con đoán. Mỗi lần đoán, bố mẹ chỉ nói 'Lớn hơn' hoặc 'Nhỏ hơn'. Con sẽ tự khám phá ra chiến thuật chia đôi (Tìm kiếm nhị phân) chỉ mất tối đa 7 lượt đoán!",
          "Dùng 5 lá bài xáo trộn để con tự tay đổi chỗ từng cặp (Bubble Sort) cho đến khi tăng dần."
        ],
        mistakes: [
          "Áp dụng Tìm kiếm nhị phân lên một danh sách LỘN XỘN chưa sắp xếp là sai hoàn toàn."
        ],
        realLife: "Giải thích cho con cách tìm một từ trong cuốn từ điển dày hàng nghìn trang: không ai lật từng trang từ trang 1 mà luôn mở khoảng giữa rồi chia đôi tiếp!"
      },
      quiz: [
        {
          question: "Thuật toán Tìm kiếm tuần tự (Sequential Search) hoạt động như thế nào?",
          options: [
            "Kiểm tra lần lượt từng phần tử từ đầu danh sách cho đến khi thấy hoặc hết danh sách",
            "Luôn chia danh sách làm đôi ở mỗi bước",
            "Chỉ kiểm tra phần tử đầu tiên và phần tử cuối cùng",
            "Sắp xếp lại danh sách trước rồi mới tìm"
          ],
          correctIndex: 0,
          explanation: "Tìm kiếm tuần tự đi từng bước một từ đầu đến cuối danh sách."
        },
        {
          question: "Điều kiện BẮT BUỘC để có thể áp dụng thuật toán Tìm kiếm nhị phân (Binary Search) là gì?",
          options: [
            "Danh sách chỉ được phép có tối đa 10 số",
            "Tất cả các số đều phải là số chẵn",
            "Danh sách dữ liệu phải được sắp xếp theo thứ tự (tăng dần hoặc giảm dần)",
            "Danh sách phải chứa toàn chữ cái"
          ],
          correctIndex: 2,
          explanation: "Chỉ khi danh sách đã có thứ tự, việc so sánh với phần tử giữa mới biết chắc chắn nên loại bỏ nửa trái hay nửa phải."
        },
        {
          question: "Cho dãy 15 số đã sắp xếp [1, 2, 3, ..., 15]. Dùng Tìm kiếm nhị phân tìm số 12. Bước 1 so sánh với số ở giữa là 8. Bước tiếp theo ta tìm ở đâu?",
          options: [
            "Tìm ở nửa bên trái (từ 1 đến 7)",
            "Tìm ở nửa bên phải (từ 9 đến 15)",
            "Bắt đầu tìm lại từ số 1",
            "Kết luận không tìm thấy"
          ],
          correctIndex: 1,
          explanation: "Vì dãy tăng dần và 12 > 8 nên số 12 chắc chắn nằm ở nửa bên phải từ 9 đến 15."
        },
        {
          question: "Cho dãy số [5, 2, 8, 1]. Dùng Sắp xếp nổi bọt (Bubble Sort) tăng dần, khi xét cặp đầu tiên (5 và 2), thuật toán làm gì?",
          options: [
            "Vì 5 > 2 nên đổi chỗ 5 và 2 thành [2, 5, 8, 1]",
            "Giữ nguyên vị trí vì 5 đứng trước",
            "Xóa số 2 khỏi danh sách",
            "Đổi chỗ 5 và 1 ngay lập tức"
          ],
          correctIndex: 0,
          explanation: "Để sắp xếp tăng dần, nếu phần tử đứng trước lớn hơn phần tử đứng liền sau thì đổi chỗ chúng."
        },
        {
          question: "Với danh sách gồm 1.000 phần tử đã sắp xếp, Tìm kiếm nhị phân cần TỐI ĐA khoảng bao nhiêu bước so sánh?",
          options: ["1.000 bước", "500 bước", "Khoảng 10 bước (vì 2¹⁰ = 1024)", "100 bước"],
          correctIndex: 2,
          explanation: "Mỗi bước tìm kiếm nhị phân giảm kích thước tìm kiếm đi một nửa; với 1.000 phần tử chỉ cần tối đa 10 lần chia đôi (2¹⁰ = 1024 > 1000)."
        }
      ]
    },

    // =========================================================
    // BÀI TẬP MỚI BỔ SUNG - LỚP 5 (TOÁN, TIẾNG VIỆT, TIẾNG ANH, KHOA HỌC)
    // =========================================================
    {
      id: "g5-math-7",
      grade: "5",
      subject: "math",
      title: "Số thập phân: Đọc viết, So sánh & Bốn phép tính",
      summary: "Hiểu cấu tạo phần nguyên - phần thập phân và mẹo nhân nhẩm, đặt tính chuẩn không lệch dấu phẩy.",
      duration: "18 phút",
      sections: [
        {
          icon: "🔢",
          heading: "1. Cấu tạo Số thập phân & Cách so sánh",
          text: "Số thập phân gồm 2 phần ngăn cách bởi dấu phẩy (,): bên trái là Phần nguyên, bên phải là Phần thập phân.",
          grid: [
            { title: "Hàng phần thập phân", detail: "Ngay sau dấu phẩy là hàng phần mười (1/10), tiếp theo là phần trăm (1/100), phần nghìn (1/1000)." },
            { title: "So sánh nhanh", detail: "So sánh phần nguyên trước. Nếu bằng nhau thì so sánh lần lượt từ hàng phần mười trở đi (vd: 4,3 = 4,30 > 4,29)." }
          ]
        },
        {
          icon: "🧮",
          heading: "2. Quy tắc vàng khi Cộng, Trừ, Nhân, Chia",
          bullets: [
            "Cộng & Trừ: Đặt tính sao cho các DẤU PHẨY THẲNG CỘT với nhau.",
            "Nhân với 10, 100, 1000: Dịch dấu phẩy sang PHẢI 1, 2, 3 chữ số (vd: 7,35 × 100 = 735).",
            "Chia cho 10, 100, 1000: Dịch dấu phẩy sang TRÁI 1, 2, 3 chữ số (vd: 7,35 : 10 = 0,735)."
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con nắm chắc ý nghĩa từng hàng thập phân để không nhầm 4,29 lớn hơn 4,3 chỉ vì 29 > 3.",
        steps: [
          "Dạy con mẹo thêm chữ số 0 vào tận cùng bên phải phần thập phân để so sánh dễ dàng: 4,3 = 4,30 và so với 4,29.",
          "Khi thực hành cộng trừ, nhắc con chấm thẳng dấu phẩy ngay từ lúc đặt tính."
        ],
        mistakes: [
          "Nhầm lẫn 4,29 > 4,3 vì nghĩ số có nhiều chữ số hơn thì lớn hơn.",
          "Đặt tính cộng lệch dấu phẩy (ví dụ 12,6 + 3,45)."
        ],
        realLife: "Cùng con đọc hóa đơn siêu thị hoặc số cân nặng (ví dụ 2,5 kg cam + 1,75 kg táo)."
      },
      quiz: [
        {
          question: "Giá trị của chữ số 7 trong số thập phân 24,578 là:",
          options: ["70", "7/10 (7 phần mười)", "7/100 (7 phần trăm)", "7/1000 (7 phần nghìn)"],
          correctIndex: 2,
          explanation: "Chữ số 5 ở hàng phần mười, chữ số 7 đứng thứ hai sau dấu phẩy nên thuộc hàng phần trăm (7/100)."
        },
        {
          question: "Trong các số thập phân sau, số nào LỚN NHẤT: 4,25 ; 4,3 ; 4,099 ; 4,29?",
          options: ["4,25", "4,3", "4,099", "4,29"],
          correctIndex: 1,
          explanation: "Viết đều 3 chữ số phần thập phân: 4,300 > 4,290 > 4,250 > 4,099. Vậy 4,3 lớn nhất."
        },
        {
          question: "Kết quả của phép tính 12,6 + 3,45 là:",
          options: ["4,71", "15,11", "16,05", "15,51"],
          correctIndex: 2,
          explanation: "Đặt dấu phẩy thẳng cột: 12,60 + 3,45 = 16,05."
        },
        {
          question: "Kết quả của phép tính nhẩm 7,35 × 100 và 7,35 : 10 lần lượt là:",
          options: ["735 và 0,735", "73,5 và 0,735", "735 và 73,5", "7350 và 0,0735"],
          correctIndex: 0,
          explanation: "Nhân 100 dịch dấu phẩy sang phải 2 chữ số (735); chia 10 dịch sang trái 1 chữ số (0,735)."
        },
        {
          question: "Một mảnh vườn hình chữ nhật có chiều dài 12,5 m và chiều rộng 8 m. Diện tích mảnh vườn là:",
          options: ["96 m²", "100 m²", "10 m²", "20,5 m²"],
          correctIndex: 1,
          explanation: "Diện tích = 12,5 × 8 = 100 (m²)."
        }
      ]
    },
    {
      id: "g5-van-5",
      grade: "5",
      subject: "van",
      title: "Danh từ, Động từ, Tính từ & Mở rộng câu",
      summary: "Phân biệt chính xác 3 từ loại cơ bản và cách dùng trạng ngữ, dấu phẩy làm câu văn sinh động.",
      duration: "15 phút",
      sections: [
        {
          icon: "📝",
          heading: "1. Ba nhóm từ loại quan trọng nhất",
          grid: [
            { title: "Danh từ", detail: "Chỉ người, vật, hiện tượng, khái niệm (học sinh, bàn ghế, cơn mưa, niềm vui)." },
            { title: "Động từ", detail: "Chỉ hoạt động, trạng thái (chạy, học bài, suy nghĩ, ngủ)." },
            { title: "Tính từ", detail: "Chỉ đặc điểm, tính chất (xanh biếc, chăm chỉ, vàng rực, nhanh nhẹn)." },
            { title: "Trạng ngữ", detail: "Bổ sung thời gian, nơi chốn, nguyên nhân, cách thức (đứng đầu hoặc cuối câu)." }
          ]
        },
        {
          icon: "✨",
          heading: "2. Cách mở rộng câu hay bằng Tính từ & Trạng ngữ",
          workedExample: {
            title: "Nâng cấp một câu văn đơn giản",
            steps: [
              "Câu gốc: Hoa cúc nở.",
              "Thêm trạng ngữ & tính từ: 'Mỗi độ thu về, những bông hoa cúc vàng rực lại nở rộ dưới ánh nắng dịu nhẹ.'"
            ]
          }
        }
      ],
      parentGuide: {
        goal: "Giúp con phân biệt rõ từ loại để đặt câu đúng ngữ pháp và biết miêu tả giàu hình ảnh.",
        steps: [
          "Đố nhanh với con: Bố/mẹ nói một danh từ (ví dụ 'dòng sông'), con tìm 3 tính từ miêu tả phù hợp ('hiền hòa', 'uốn lượn', 'trong xanh').",
          "Nhắc con kiểm tra dấu phẩy sau thành phần trạng ngữ đứng ở đầu câu."
        ],
        mistakes: [
          "Nhầm lẫn tính từ chỉ trạng thái cảm xúc với động từ (có thể thử ghép 'rất + từ': ghép được thường là tính từ như 'rất đẹp', 'rất chăm chỉ')."
        ],
        realLife: "Cùng con sửa 2 câu viết trong nhật ký hằng ngày thành câu có thêm trạng ngữ và tính từ gợi tả."
      },
      quiz: [
        {
          question: "Từ nào sau đây là ĐỘNG TỪ?",
          options: ["Xanh tươi", "Chạy nhảy", "Bàn học", "Dịu dàng"],
          correctIndex: 1,
          explanation: "'Chạy nhảy' chỉ hoạt động của con người, nên là động từ. 'Bàn học' là danh từ; 'xanh tươi', 'dịu dàng' là tính từ."
        },
        {
          question: "Trong câu 'Những bông hoa cúc vàng rực nở rộ dưới nắng sớm.', từ 'vàng rực' thuộc từ loại nào?",
          options: ["Danh từ", "Động từ", "Tính từ", "Đại từ"],
          correctIndex: 2,
          explanation: "'Vàng rực' miêu tả đặc điểm màu sắc nổi bật của hoa cúc nên là tính từ."
        },
        {
          question: "Cặp từ 'chăm chỉ' và 'siêng năng' là cặp từ gì?",
          options: ["Từ đồng nghĩa", "Từ trái nghĩa", "Từ đồng âm", "Từ nhiều nghĩa"],
          correctIndex: 0,
          explanation: "Cả hai từ đều có nghĩa giống nhau (chỉ sự cần cù, chịu khó) nên là cặp từ đồng nghĩa."
        },
        {
          question: "Câu nào sử dụng dấu phẩy ĐÚNG để ngăn cách các từ ngữ cùng làm nhiệm vụ liệt kê?",
          options: [
            "Trên bàn học, có sách vở, bút mực, và thước kẻ.",
            "Trên bàn học có sách, vở, bút mực và thước kẻ.",
            "Trên, bàn học có sách vở bút mực và thước kẻ.",
            "Trên bàn học có, sách, vở, bút mực và thước kẻ."
          ],
          correctIndex: 1,
          explanation: "Dấu phẩy ngăn cách đều các danh từ liệt kê: sách, vở, bút mực (không tách giữa chủ ngữ-vị ngữ bừa bãi)."
        },
        {
          question: "Trong câu 'Mùa xuân, cây cối đâm chồi nảy lộc.', bộ phận 'Mùa xuân' giữ chức vụ gì?",
          options: ["Chủ ngữ", "Vị ngữ", "Định ngữ", "Trạng ngữ chỉ thời gian"],
          correctIndex: 3,
          explanation: "'Mùa xuân' trả lời cho câu hỏi 'Khi nào?' và đứng trước dấu phẩy nên là trạng ngữ chỉ thời gian."
        }
      ]
    },
    {
      id: "g5-eng-5",
      grade: "5",
      subject: "eng",
      title: "Modal Verbs (Can / Must / Should) & Present Continuous",
      summary: "Dùng đúng động từ khiếm khuyết đưa ra lời khuyên, quy tắc và thì Hiện tại tiếp diễn cho hành động đang xảy ra.",
      duration: "15 phút",
      sections: [
        {
          icon: "🗣️",
          heading: "1. Động từ khiếm khuyết (Can / Must / Should)",
          text: "Sau Can, Must, Should luôn dùng động từ NGUYÊN MẪU (không thêm s/es/ing/to).",
          vocab: [
            { word: "You should brush your teeth twice a day.", meaning: "Bạn NÊN đánh răng hai lần mỗi ngày. (Lời khuyên)" },
            { word: "Students mustn't run in the hallways.", meaning: "Học sinh KHÔNG ĐƯỢC chạy ở hành lang. (Quy định cấm)" },
            { word: "Can you swim? — Yes, I can.", meaning: "Bạn có biết bơi không? — Có, mình biết. (Khả năng)" }
          ]
        },
        {
          icon: "⏱️",
          heading: "2. Thì Hiện tại tiếp diễn (Present Continuous)",
          text: "Diễn tả hành động ĐANG xảy ra ngay lúc nói (dấu hiệu: now, right now, at the moment, Look!, Listen!).",
          formula: "S + am / is / are + V-ing"
        }
      ],
      parentGuide: {
        goal: "Giúp con phân biệt rõ thói quen hằng ngày (Hiện tại đơn) với việc đang diễn ra ngay trước mắt (Hiện tại tiếp diễn).",
        steps: [
          "Cho con bấm nút nghe phát âm mẫu và lặp lại theo 3 mẫu câu trên.",
          "Chỉ vào một người trong nhà đang làm việc gì đó và hỏi con: 'What is Mom/Dad doing right now?' để con trả lời bằng am/is/are + V-ing."
        ],
        mistakes: [
          "Quên động từ tobe (am/is/are) khi chia thì tiếp diễn (viết 'She drawing' là sai; phải là 'She is drawing').",
          "Thêm 'to' sau should/must/can (viết 'should to brush' là sai)."
        ],
        realLife: "Cùng con đặt 3 quy tắc gia đình bằng tiếng Anh dùng 'must' hoặc 'should' dán ở góc học tập."
      },
      quiz: [
        {
          question: "Look! The boys ______ football in the schoolyard right now.",
          options: ["play", "plays", "are playing", "played"],
          correctIndex: 2,
          explanation: "Có từ 'Look!' và 'right now' báo hiệu thì Hiện tại tiếp diễn; chủ ngữ 'The boys' (số nhiều) dùng 'are playing'."
        },
        {
          question: "You ______ brush your teeth twice a day to keep them healthy.",
          options: ["mustn't", "should", "shouldn't", "can't"],
          correctIndex: 1,
          explanation: "'should' dùng để đưa ra lời khuyên nên làm việc tốt cho sức khỏe."
        },
        {
          question: "Students ______ run in the hallways because it is very dangerous.",
          options: ["should", "can", "must", "mustn't"],
          correctIndex: 3,
          explanation: "'mustn't' nghĩa là không được phép (quy tắc cấm vì nguy hiểm)."
        },
        {
          question: "What is Linda doing now? — She ______ a picture for her mother.",
          options: ["is drawing", "draws", "drawing", "draw"],
          correctIndex: 0,
          explanation: "Hỏi 'is doing now' trả lời bằng Hiện tại tiếp diễn: 'She is drawing'."
        },
        {
          question: "'Can your little brother ride a bike?' — Chọn câu trả lời ĐÚNG ngữ pháp:",
          options: ["Yes, he does.", "Yes, he can.", "Yes, he is.", "Yes, I can."],
          correctIndex: 1,
          explanation: "Câu hỏi dùng 'Can' và chủ ngữ 'your little brother' (nam, số ít = he) → 'Yes, he can.'"
        }
      ]
    },
    {
      id: "g5-chem-5",
      grade: "5",
      subject: "chem",
      title: "Không khí, Vòng tuần hoàn Nước & Năng lượng sạch",
      summary: "Tìm hiểu thành phần không khí, sự ngưng tụ - bay hơi của nước và nguyên tắc 3R bảo vệ môi trường.",
      duration: "15 phút",
      sections: [
        {
          icon: "🌬️",
          heading: "1. Không khí gồm những khí gì?",
          text: "Không khí sạch không màu, không mùi, không vị và là hỗn hợp nhiều chất khí:",
          grid: [
            { title: "Khí Nitơ (~78%)", detail: "Chiếm tỉ lệ lớn nhất trong không khí, giúp điều hòa sự cháy." },
            { title: "Khí Oxygen (~21%)", detail: "Duy trì sự hô hấp của sinh vật và duy trì sự cháy." },
            { title: "Khí khác (~1%)", detail: "Khí Carbon dioxide (CO₂), hơi nước, khí hiếm và bụi." },
            { title: "Vòng tuần hoàn nước", detail: "Nước bay hơi → lên cao gặp lạnh NGƯNG TỤ thành mây → rơi xuống thành mưa." }
          ]
        },
        {
          icon: "♻️",
          heading: "2. Năng lượng tái tạo & Nguyên tắc 3R",
          bullets: [
            "Năng lượng sạch (tái tạo): Năng lượng Mặt Trời, Gió, Nước chảy (thủy điện) — không gây ô nhiễm khói bụi như than đá.",
            "Nguyên tắc 3R giảm rác thải nhựa: Reduce (Tiết giảm) – Reuse (Tái sử dụng) – Recycle (Tái chế)."
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con gắn kiến thức khoa học tự nhiên với hành động bảo vệ môi trường ngay trong sinh hoạt gia đình.",
        steps: [
          "Khi đun nước sôi (có người lớn bên cạnh), cho con quan sát hơi nước bốc lên gặp nắp vung lạnh sẽ ngưng tụ thành giọt nước rơi xuống.",
          "Cùng con phân loại chai nhựa, giấy bìa ở nhà để thực hành nguyên tắc 3R."
        ],
        mistakes: [
          "Nhiều bạn nhầm Oxygen là khí chiếm nhiều nhất trong không khí (thực ra Nitơ mới chiếm 78%, Oxygen chiếm 21%)."
        ],
        realLife: "Mang theo bình nước cá nhân thay cho chai nhựa dùng một lần khi đi dã ngoại hoặc đi học."
      },
      quiz: [
        {
          question: "Chất khí nào chiếm tỉ lệ thể tích LỚN NHẤT trong không khí (khoảng 78%)?",
          options: ["Khí Oxygen", "Khí Nitơ (Nitrogen)", "Khí Carbon dioxide", "Hơi nước"],
          correctIndex: 1,
          explanation: "Không khí gồm khoảng 78% khí Nitơ, 21% khí Oxygen và 1% các khí khác."
        },
        {
          question: "Hơi nước bay lên cao gặp lạnh rồi biến thành những giọt nước nhỏ tạo nên đám mây gọi là hiện tượng gì?",
          options: ["Đông đặc", "Nóng chảy", "Ngưng tụ", "Hòa tan"],
          correctIndex: 2,
          explanation: "Chuyển từ thể khí (hơi) sang thể lỏng khi gặp lạnh là hiện tượng ngưng tụ."
        },
        {
          question: "Nguồn năng lượng nào sau đây là năng lượng SẠCH, tái tạo và thân thiện với môi trường?",
          options: [
            "Năng lượng mặt trời và năng lượng gió",
            "Đốt than đá",
            "Đốt dầu mỏ",
            "Đốt túi nilon"
          ],
          correctIndex: 0,
          explanation: "Năng lượng mặt trời và năng lượng gió là nguồn tái tạo vô tận và không thải khí độc."
        },
        {
          question: "Biện pháp nào giúp bảo vệ đất trồng ở vùng đồi núi khỏi bị xói mòn, rửa trôi?",
          options: [
            "Chặt phá hết cây rừng",
            "Xả nước thải trực tiếp ra đất",
            "Chôn thật nhiều túi nilon xuống đất",
            "Trồng cây gây rừng và làm ruộng bậc thang"
          ],
          correctIndex: 3,
          explanation: "Rễ cây rừng giúp giữ đất, giữ nước và ruộng bậc thang giảm tốc độ dòng chảy chống xói mòn."
        },
        {
          question: "Nguyên tắc 3R để giảm rác thải nhựa gồm ba hành động nào?",
          options: [
            "Đốt bỏ - Chôn lấp - Vứt ra sông",
            "Tiết giảm (Reduce) - Tái sử dụng (Reuse) - Tái chế (Recycle)",
            "Mua thêm - Dùng một lần - Vứt đi",
            "Chỉ dùng túi nilon mới"
          ],
          correctIndex: 1,
          explanation: "3R là viết tắt của Reduce (Giảm thiểu) - Reuse (Tái sử dụng) - Recycle (Tái chế)."
        }
      ]
    },

    // =========================================================
    // BÀI TẬP MỚI BỔ SUNG - LỚP 7 (TOÁN, NGỮ VĂN, TIẾNG ANH, KHTN 7)
    // =========================================================
    {
      id: "g7-math-9",
      grade: "7",
      subject: "math",
      title: "Thống kê, Biểu đồ & Xác suất của biến cố (Toán 7)",
      summary: "Chọn đúng loại biểu đồ thống kê và tính xác suất thực nghiệm, xác suất biến cố ngẫu nhiên.",
      duration: "18 phút",
      sections: [
        {
          icon: "📈",
          heading: "1. Chọn đúng loại Biểu đồ thống kê",
          grid: [
            { title: "Biểu đồ hình quạt tròn", detail: "Dùng để biểu diễn TỈ LỆ PHẦN TRĂM (%) của các thành phần trong một tổng thể (100%)." },
            { title: "Biểu đồ đoạn thẳng", detail: "Dùng để biểu diễn sự THAY ĐỔI của một đại lượng theo thời gian (qua các tháng, các năm)." }
          ]
        },
        {
          icon: "🎲",
          heading: "2. Biến cố & Xác suất",
          formula: "Xác suất P(A) = (Số kết quả thuận lợi cho A) / (Tổng số kết quả có thể xảy ra)",
          bullets: [
            "Biến cố CHẮC CHẮN luôn xảy ra → Xác suất bằng 1.",
            "Biến cố KHÔNG THỂ không bao giờ xảy ra → Xác suất bằng 0.",
            "Xác suất của mọi biến cố ngẫu nhiên luôn nằm từ 0 đến 1 (0 ≤ P(A) ≤ 1)."
          ],
          workedExample: {
            title: "Ví dụ: Gieo một con xúc xắc 6 mặt cân đối một lần",
            steps: [
              "Tổng số kết quả có thể xảy ra là 6 (mặt 1, 2, 3, 4, 5, 6 chấm).",
              "Kết quả thuận lợi cho biến cố 'Xuất hiện mặt chẵn' là 3 (mặt 2, 4, 6).",
              "Xác suất P = 3/6 = 1/2 (hay 50%)."
            ]
          }
        }
      ],
      parentGuide: {
        goal: "Giúp con làm quen với tư duy dữ liệu và xác suất gần gũi trong đời sống (xem biểu đồ, dự đoán khả năng xảy ra).",
        steps: [
          "Cho con thử tung một đồng xu 20 lần, ghi lại số lần mặt Ngửa và tự tính tỷ số (số lần Ngửa / 20) — đó chính là xác suất thực nghiệm.",
          "Cùng con đọc một biểu đồ hình tròn trên báo hoặc sách về tỉ lệ thời gian trong ngày (học, ngủ, vui chơi)."
        ],
        mistakes: [
          "Tính ra xác suất lớn hơn 1 hoặc số âm (xác suất LUÔN từ 0 đến 1).",
          "Nhầm biểu đồ quạt tròn (tỉ lệ %) với biểu đồ đoạn thẳng (xu hướng theo thời gian)."
        ],
        realLife: "Tính xác suất rút trúng lá bài Át từ bộ bài hoặc bốc thăm chia nhóm ở lớp."
      },
      quiz: [
        {
          question: "Loại biểu đồ nào thích hợp nhất để biểu diễn TỈ LỆ PHẦN TRĂM sở thích các môn thể thao của học sinh khối 7?",
          options: ["Biểu đồ đoạn thẳng", "Bảng số liệu thô", "Biểu đồ hình quạt tròn", "Đồ thị đường thẳng y = ax"],
          correctIndex: 2,
          explanation: "Biểu đồ hình quạt tròn chuyên dùng thể hiện cơ cấu, tỉ lệ % các thành phần trên tổng thể 100%."
        },
        {
          question: "Tung một đồng xu cân đối 20 lần, thấy có 11 lần xuất hiện mặt Ngửa và 9 lần mặt Sấp. Xác suất thực nghiệm xuất hiện mặt Ngửa là:",
          options: ["9/20", "11/20", "1/2", "11/9"],
          correctIndex: 1,
          explanation: "Xác suất thực nghiệm = (Số lần xuất hiện mặt Ngửa) : (Tổng số lần tung) = 11/20."
        },
        {
          question: "Gieo một con xúc xắc 6 mặt cân đối một lần. Xác suất của biến cố 'Xuất hiện mặt có số chấm CHẴN' là:",
          options: ["1/2", "1/3", "1/6", "2/3"],
          correctIndex: 0,
          explanation: "Có 3 mặt chẵn (2, 4, 6) trên tổng số 6 mặt. Xác suất = 3/6 = 1/2."
        },
        {
          question: "Một hộp kín đựng 4 bi xanh, 3 bi đỏ và 3 bi vàng. Lấy ngẫu nhiên 1 viên bi. Biến cố nào là biến cố CHẮC CHẮN?",
          options: [
            "Lấy được viên bi màu xanh",
            "Lấy được viên bi màu tím",
            "Lấy được viên bi màu đỏ",
            "Lấy được viên bi có màu xanh, đỏ hoặc vàng"
          ],
          correctIndex: 3,
          explanation: "Trong hộp chỉ có 3 màu xanh, đỏ, vàng nên kiểu gì cũng lấy được một trong 3 màu đó (chắc chắn 100%)."
        },
        {
          question: "Xác suất của một biến cố KHÔNG THỂ (ví dụ: gieo xúc xắc 6 mặt ra mặt 7 chấm) bằng bao nhiêu?",
          options: ["0", "1", "1/7", "6"],
          correctIndex: 0,
          explanation: "Biến cố không thể có 0 kết quả thuận lợi nên xác suất luôn bằng 0."
        }
      ]
    },
    {
      id: "g7-van-5",
      grade: "7",
      subject: "van",
      title: "Số từ, Phó từ & Mạch lạc, Liên kết văn bản (Ngữ văn 7)",
      summary: "Phân biệt số từ - phó từ và nắm cách giữ đoạn văn mạch lạc, liên kết chặt chẽ.",
      duration: "15 phút",
      sections: [
        {
          icon: "📚",
          heading: "1. Số từ và Phó từ",
          grid: [
            { title: "Số từ", detail: "Chỉ số lượng (một, hai, ba, một vài...) đứng trước danh từ hoặc chỉ thứ tự (thứ nhất, tầng ba) đứng sau danh từ." },
            { title: "Phó từ", detail: "Chuyên đi kèm động từ hoặc tính từ để bổ sung ý nghĩa (đã, đang, sẽ, rất, lắm, quá, không, đừng, cũng...)." }
          ]
        },
        {
          icon: "🔗",
          heading: "2. Tính mạch lạc và Liên kết trong đoạn văn",
          bullets: [
            "Tính mạch lạc: Các câu trong đoạn cùng hướng về một chủ đề thống nhất và sắp xếp theo trình tự hợp lý (thời gian, không gian hoặc nhân quả).",
            "Phép liên kết thường dùng: Phép lặp (lặp lại từ khóa), Phép thế (dùng 'cô ấy', 'điều đó' thay thế), Phép nối (dùng 'vì vậy', 'tuy nhiên', 'ngoài ra')."
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con làm chủ các kiến thức Tiếng Việt trọng tâm lớp 7 để tránh viết văn rời rạc, lan man.",
        steps: [
          "Khi đọc bài văn con viết, kiểm tra xem câu mở đoạn và các câu sau có cùng nói về 1 ý chính hay bị lạc đề không.",
          "Khuyến khích con dùng phép thế và từ nối hợp lý thay vì lặp đi lặp lại một tên riêng ở đầu mọi câu."
        ],
        mistakes: [
          "Nhầm lẫn phó từ chỉ mức độ ('rất', 'quá', 'lắm') hoặc thời gian ('đã', 'đang', 'sẽ') với danh từ/tính từ."
        ],
        realLife: "Cùng con gạch chân các từ nối và từ thay thế trong một bài báo ngắn."
      },
      quiz: [
        {
          question: "Trong câu 'Cả ba bạn học sinh đều rất chăm chỉ.', từ 'ba' và từ 'rất' lần lượt là từ loại gì?",
          options: [
            "Phó từ và Danh từ",
            "Số từ và Phó từ",
            "Tính từ và Động từ",
            "Số từ và Đại từ"
          ],
          correctIndex: 1,
          explanation: "'Ba' đứng trước danh từ 'bạn học sinh' chỉ số lượng là Số từ; 'rất' bổ sung mức độ cho tính từ 'chăm chỉ' là Phó từ."
        },
        {
          question: "Nhóm phó từ 'đã, đang, sẽ' bổ sung ý nghĩa gì cho động từ/tính từ đi kèm?",
          options: [
            "Ý nghĩa về thời gian",
            "Ý nghĩa về mức độ",
            "Ý nghĩa về phủ định",
            "Ý nghĩa về sự tiếp diễn"
          ],
          correctIndex: 0,
          explanation: "'Đã' (quá khứ), 'đang' (hiện tại), 'sẽ' (tương lai) bổ sung ý nghĩa quan hệ thời gian."
        },
        {
          question: "Hai câu: 'Lan rất thích đọc sách. Cô bé thường dành 30 phút mỗi tối ở thư viện.' được liên kết bằng phép gì?",
          options: [
            "Phép nối",
            "Phép đối lập",
            "Phép thế ('Cô bé' thay cho 'Lan')",
            "Không có liên kết"
          ],
          correctIndex: 2,
          explanation: "Cụm từ 'Cô bé' ở câu 2 thay thế cho danh từ riêng 'Lan' ở câu 1 → đây là Phép thế."
        },
        {
          question: "Các câu trong một đoạn văn đều hướng vào một chủ đề chung và sắp xếp theo trình tự hợp lý gọi là tính chất gì?",
          options: ["Tính hài hước", "Tính mạch lạc", "Tính ẩn dụ", "Tính vần điệu"],
          correctIndex: 1,
          explanation: "Tính mạch lạc là sự thống nhất chủ đề và logic trình tự giữa các câu, các đoạn."
        },
        {
          question: "Câu nào dưới đây có từ chỉ số lượng ước chừng?",
          options: [
            "Tôi chỉ mang theo một vài quyển vở.",
            "Lớp 7A có đúng 40 học sinh.",
            "Em đứng ở vị trí thứ hai trong hàng.",
            "Bàn học có bốn chân."
          ],
          correctIndex: 0,
          explanation: "'Một vài' chỉ số lượng không xác định chính xác (ước chừng)."
        }
      ]
    },
    {
      id: "g7-eng-5",
      grade: "7",
      subject: "eng",
      title: "Verbs of Liking (V-ing), Simple Future & Prepositions",
      summary: "Dùng chuẩn cấu trúc sở thích (love/enjoy/hate + V-ing), thì Tương lai đơn và giới từ in/on/at.",
      duration: "15 phút",
      sections: [
        {
          icon: "❤️",
          heading: "1. Động từ chỉ sự yêu thích / ghét + V-ing",
          text: "Sau các động từ chỉ cảm xúc (like, love, enjoy, fancy, hate, detest, dislike) ta dùng V-ing (hoặc danh từ).",
          vocab: [
            { word: "My sister enjoys reading comic books.", meaning: "Chị/em gái tôi thích đọc truyện tranh." },
            { word: "Minh hates getting up early on cold days.", meaning: "Minh ghét việc dậy sớm vào những ngày trời lạnh." },
            { word: "We will visit a robotics exhibition next Saturday.", meaning: "Chúng tôi sẽ đi tham quan triển lãm robot vào thứ Bảy tới." }
          ]
        },
        {
          icon: "🕒",
          heading: "2. Ôn nhanh Giới từ thời gian (AT - ON - IN) & Thì Tương lai",
          bullets: [
            "AT + giờ chính xác (at 8:30 a.m., at noon, at night).",
            "ON + ngày/thứ (on Sunday, on Sunday morning, on May 1st).",
            "IN + tháng/mùa/năm/buổi (in June, in summer, in 2026, in the morning).",
            "Tương lai đơn: S + will + V(nguyên mẫu) dùng cho dự đoán hoặc quyết định ngay lúc nói."
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con nắm chắc quy tắc thêm -ing sau động từ chỉ sở thích và không nhầm giới từ ON với IN khi có tên thứ.",
        steps: [
          "Nhắc con mẹo: Hễ thấy tên THỨ trong tuần (dù có 'morning/afternoon/evening' đi sau như 'Sunday morning') thì VẪN dùng ON!",
          "Cho con nghe và nói thành tiếng các câu về sở thích của từng thành viên trong gia đình."
        ],
        mistakes: [
          "Dùng 'in Sunday morning' thay vì 'on Sunday morning'.",
          "Quên biến đổi V-ing sau enjoy/hate (viết 'enjoy read' thay vì 'enjoy reading')."
        ],
        realLife: "Hỏi con bằng tiếng Anh về kế hoạch cuối tuần: 'What will you do this weekend?'."
      },
      quiz: [
        {
          question: "My sister enjoys ______ comic books in her free time.",
          options: ["read", "to read", "reading", "reads"],
          correctIndex: 2,
          explanation: "Cấu trúc: enjoy + V-ing (thích làm việc gì đó) → 'reading'."
        },
        {
          question: "We ______ a robotics exhibition at school next Saturday.",
          options: ["visited", "will visit", "visiting", "visits"],
          correctIndex: 1,
          explanation: "'next Saturday' (thứ Bảy tới) chỉ tương lai → dùng 'will visit'."
        },
        {
          question: "Let's meet ______ 8:30 a.m. ______ Sunday morning!",
          options: ["at / on", "on / in", "at / in", "in / on"],
          correctIndex: 0,
          explanation: "Trước giờ (8:30 a.m.) dùng 'at'; trước ngày/thứ có buổi (Sunday morning) dùng 'on'."
        },
        {
          question: "Minh hates ______ up early on cold winter days.",
          options: ["get", "gets", "got", "getting"],
          correctIndex: 3,
          explanation: "Sau động từ chỉ thái độ 'hate' dùng V-ing (cần gấp đôi phụ âm 't' → 'getting')."
        },
        {
          question: "Chọn câu hỏi ĐÚNG ngữ pháp về kế hoạch cuối tuần:",
          options: [
            "What you will do this weekend?",
            "What will you doing this weekend?",
            "What will you do this weekend?",
            "What did you will do this weekend?"
          ],
          correctIndex: 2,
          explanation: "Câu hỏi với thì Tương lai đơn đảo 'will' lên trước chủ ngữ và giữ động từ nguyên mẫu 'do'."
        }
      ]
    },
    {
      id: "g7-chem-5",
      grade: "7",
      subject: "chem",
      title: "Tốc độ, Âm thanh & Ánh sáng (KHTN 7 Tổng hợp)",
      summary: "Nắm công thức tính tốc độ, quy đổi km/h ↔ m/s, sự truyền âm và định luật phản xạ ánh sáng.",
      duration: "18 phút",
      sections: [
        {
          icon: "🚀",
          heading: "1. Tốc độ & Cách đổi đơn vị chuẩn",
          formula: "v = s / t     |     Đổi nhanh:  1 m/s = 3,6 km/h   (km/h → m/s chia cho 3,6)",
          workedExample: {
            title: "Ví dụ: Ô tô đi quãng đường 108 km trong 2 giờ",
            steps: [
              "Tốc độ theo km/h: v = 108 : 2 = 54 km/h.",
              "Đổi sang đơn vị m/s: 54 : 3,6 = 15 m/s."
            ]
          }
        },
        {
          icon: "🔊",
          heading: "2. Âm thanh & Ánh sáng (KHTN 7)",
          bullets: [
            "Âm thanh truyền được qua Rắn, Lỏng, Khí (nhanh nhất trong chất Rắn) và KHÔNG truyền được trong CHÂN KHÔNG.",
            "Tần số dao động (Hz) càng lớn → âm phát ra càng BỔNG (cao); Biên độ dao động càng lớn → âm càng TO.",
            "Định luật phản xạ ánh sáng: Tia phản xạ nằm trong mặt phẳng chứa tia tới và pháp tuyến; Góc phản xạ luôn BẰNG góc tới (i' = i)."
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con nắm chắc 3 mảng Vật lý cốt lõi trong môn Khoa học Tự nhiên lớp 7 để giải bài tập tính toán và trắc nghiệm.",
        steps: [
          "Nhắc con mẹo đổi nhanh km/h sang m/s bằng cách chia cho 3,6 (nhẩm: 36 km/h = 10 m/s; 54 km/h = 15 m/s; 72 km/h = 20 m/s).",
          "Dùng đèn pin chiếu vào chiếc gương nhỏ để con tự quan sát góc tới bằng góc phản xạ."
        ],
        mistakes: [
          "Nhầm giữa Độ cao (do Tần số quyết định) và Độ to (do Biên độ quyết định) của âm thanh.",
          "Nhầm góc tới là góc hợp bởi tia tới với MẶT GƯƠNG (thực ra góc tới là góc hợp bởi tia tới với đường PHÁP TUYẾN vuông góc mặt gương!)."
        ],
        realLife: "Giải thích tại sao ở ngoài khoảng không vũ trụ (chân không), các phi hành gia không thể nghe trực tiếp giọng nói của nhau mà phải dùng bộ đàm sóng vô tuyến."
      },
      quiz: [
        {
          question: "Công thức tính tốc độ v theo quãng đường s và thời gian t là:",
          options: ["v = s / t", "v = s × t", "v = t / s", "v = s + t"],
          correctIndex: 0,
          explanation: "Tốc độ bằng quãng đường đi được chia cho thời gian đi hết quãng đường đó (v = s / t)."
        },
        {
          question: "Một ô tô đi quãng đường 108 km hết 2 giờ. Tốc độ của ô tô tính theo đơn vị m/s là bao nhiêu?",
          options: ["54 m/s", "30 m/s", "15 m/s", "10 m/s"],
          correctIndex: 2,
          explanation: "v = 108 / 2 = 54 km/h. Đổi sang m/s: 54 : 3,6 = 15 m/s."
        },
        {
          question: "Môi trường nào sau đây KHÔNG truyền được âm thanh?",
          options: ["Chất rắn (thép, gỗ)", "Chất lỏng (nước)", "Chất khí (không khí)", "Chân không"],
          correctIndex: 3,
          explanation: "Sóng âm cần có các hạt vật chất dao động để truyền đi, nên không truyền được trong chân không."
        },
        {
          question: "Theo định luật phản xạ ánh sáng, nếu tia tới hợp với pháp tuyến tại điểm tới một góc 35°, thì góc phản xạ bằng:",
          options: ["55°", "35°", "70°", "90°"],
          correctIndex: 1,
          explanation: "Góc phản xạ luôn bằng góc tới: i' = i = 35°."
        },
        {
          question: "Khi nguồn âm dao động với tần số càng LỚN, âm phát ra sẽ như thế nào?",
          options: ["Âm càng trầm", "Âm càng nhỏ", "Âm càng bổng (âm cao)", "Âm truyền chậm lại"],
          correctIndex: 2,
          explanation: "Tần số dao động quyết định độ cao của âm: tần số lớn → âm bổng (cao); tần số nhỏ → âm trầm (thấp)."
        }
      ]
    },

    // =========================================================
    // ĐỢT CẬP NHẬT MỚI (01/01/2027) - LỚP 5 (ĐỦ 5 MÔN)
    // =========================================================
    {
      id: "g5-math-8",
      grade: "5",
      subject: "math",
      title: "Đổi đơn vị đo: Độ dài, Khối lượng, Diện tích, Thể tích & Thời gian",
      summary: "Thuộc nằm lòng bảng quy đổi km - tấn - ha - m³ - lít - giờ và mẹo tránh sai chữ số 0.",
      duration: "18 phút",
      sections: [
        {
          icon: "📏",
          heading: "1. Quy luật số chữ số 0 khi đổi đơn vị",
          grid: [
            { title: "Độ dài & Khối lượng (mỗi bậc ×10)", detail: "1 km = 1 000 m; 1 m = 10 dm = 100 cm = 1 000 mm. 1 tấn = 10 tạ = 100 yến = 1 000 kg." },
            { title: "Diện tích (mỗi bậc ×100)", detail: "1 m² = 100 dm² = 10 000 cm². Đặc biệt: 1 ha = 10 000 m² và 1 km² = 100 ha." },
            { title: "Thể tích (mỗi bậc ×1 000)", detail: "1 m³ = 1 000 dm³ = 1 000 000 cm³. Mẹo nhớ: 1 dm³ = 1 lít!" },
            { title: "Thời gian (hệ 60)", detail: "1 giờ = 60 phút; 1 phút = 60 giây. Muốn đổi giờ thập phân sang phút: lấy số giờ × 60." }
          ]
        },
        {
          icon: "✍️",
          heading: "2. Ví dụ mẫu tránh nhầm lẫn số 0",
          workedExample: {
            title: "Đổi 3 tấn 45 kg sang tấn và 1,25 giờ sang phút",
            steps: [
              "Vì 1 tấn = 1 000 kg (3 chữ số 0), nên 45 kg = 45/1 000 tấn = 0,045 tấn.",
              "Gộp lại: 3 tấn 45 kg = 3,045 tấn (KHÔNG phải 3,45 tấn!).",
              "Đổi 1,25 giờ sang phút: 1,25 × 60 = 75 phút (bằng 1 giờ 15 phút)."
            ]
          }
        },
        {
          icon: "💡",
          heading: "Mẹo chống sai dấu phẩy",
          tip: "Đổi từ đơn vị LỚN → BÉ thì NHÂN (số to lên). Đổi từ đơn vị BÉ → LỚN thì CHIA (số nhỏ đi)."
        }
      ],
      parentGuide: {
        goal: "Giúp con nắm chắc số bậc quy đổi (×10, ×100, ×1 000, ×60) và phân biệt rõ đổi đơn vị thời gian với hệ thập phân.",
        steps: [
          "Cho con ghi bảng 4 dòng: Độ dài/Khối lượng (1 chữ số mỗi bậc), Diện tích (2 chữ số mỗi bậc), Thể tích (3 chữ số mỗi bậc), Thời gian (nhân/chia 60).",
          "Luyện viết thêm chữ số 0 giữ chỗ khi gặp dạng '3 tấn 45 kg', '2 ha 500 m²'."
        ],
        mistakes: [
          "Nhầm 1,5 giờ = 1 giờ 50 phút (đúng phải là 1 giờ 30 phút = 90 phút).",
          "Quên chữ số 0 giữ chỗ ở đơn vị diện tích/khối lượng: viết 3 tấn 45 kg = 3,45 tấn."
        ],
        realLife: "Nhờ con quy đổi chai nước ngọt 1,5 lít sang cm³ (1 500 cm³) hoặc xem phim dài 1,5 giờ là bao nhiêu phút."
      },
      quiz: [
        {
          question: "3 tấn 45 kg viết dưới dạng số thập phân theo đơn vị tấn là:",
          options: ["3,45 tấn", "3,045 tấn", "30,45 tấn", "3,0045 tấn"],
          correctIndex: 1,
          explanation: "Vì 1 tấn = 1 000 kg nên 45 kg = 0,045 tấn. Vậy 3 tấn 45 kg = 3,045 tấn."
        },
        {
          question: "2 ha 500 m² bằng bao nhiêu mét vuông (m²)?",
          options: ["2 500 m²", "25 000 m²", "20 500 m²", "200 500 m²"],
          correctIndex: 2,
          explanation: "1 ha = 10 000 m² nên 2 ha = 20 000 m². Cộng thêm 500 m² được 20 500 m²."
        },
        {
          question: "1,5 m³ bằng bao nhiêu lít (dm³)?",
          options: ["15 lít", "150 lít", "1 500 lít", "15 000 lít"],
          correctIndex: 2,
          explanation: "1 m³ = 1 000 dm³ = 1 000 lít, nên 1,5 m³ = 1,5 × 1 000 = 1 500 lít."
        },
        {
          question: "1,25 giờ bằng bao nhiêu phút?",
          options: ["125 phút", "85 phút", "65 phút", "75 phút"],
          correctIndex: 3,
          explanation: "Đổi từ giờ sang phút ta nhân với 60: 1,25 × 60 = 75 phút (1 giờ 15 phút)."
        },
        {
          question: "450 cm² đổi sang đề-xi-mét vuông (dm²) được kết quả là:",
          options: ["4,5 dm²", "45 dm²", "0,45 dm²", "4 500 dm²"],
          correctIndex: 0,
          explanation: "1 dm² = 100 cm². Đổi từ cm² sang dm² ta chia cho 100: 450 : 100 = 4,5 dm²."
        }
      ]
    },
    {
      id: "g5-van-6",
      grade: "5",
      subject: "van",
      title: "Từ đồng âm, Từ nhiều nghĩa & Đại từ",
      summary: "Phân biệt chuẩn từ đồng âm với từ nhiều nghĩa (nghĩa gốc - nghĩa chuyển) và dùng đại từ tránh lặp từ.",
      duration: "15 phút",
      sections: [
        {
          icon: "⚖️",
          heading: "1. Phân biệt Từ đồng âm và Từ nhiều nghĩa",
          grid: [
            { title: "Từ đồng âm", detail: "Đọc giống hệt nhau nhưng nghĩa KHÁC NHAU hoàn toàn, không liên quan gì (vd: 'câu cá' và 'câu văn'; 'con đường' và 'cân đường')." },
            { title: "Từ nhiều nghĩa", detail: "Gồm 1 nghĩa gốc và các nghĩa chuyển có MỐI LIÊN HỆ về hình dáng/chức năng (vd: 'mắt người' - 'mắt quả na'; 'chân người' - 'chân bàn')." }
          ]
        },
        {
          icon: "🔁",
          heading: "2. Đại từ là gì?",
          bullets: [
            "Đại từ là từ dùng để xưng hô (tôi, tớ, em, bác, chúng ta...) hoặc để thay thế cho danh từ, động từ, tính từ trong câu.",
            "Công dụng lớn nhất: Giúp liên kết câu và tránh lặp lại một từ quá nhiều lần (vd: 'Minh rất chăm học. Cậu ấy luôn xong bài sớm.')."
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con không bao giờ nhầm lẫn giữa từ đồng âm và từ nhiều nghĩa khi làm bài tập Tiếng Việt lớp 5.",
        steps: [
          "Hướng dẫn con câu hỏi kiểm tra: 'Hai nghĩa này có nét nào giống nhau về hình dáng hay công dụng không?'. Nếu CÓ → Từ nhiều nghĩa; nếu KHÔNG → Từ đồng âm.",
          "Luyện đặt 2 câu với 1 từ (như 'đá', 'mũi', 'chân') rồi để con tự phân loại."
        ],
        mistakes: [
          "Nghĩ rằng mọi từ giống chữ đều là từ đồng âm (thực ra nếu nghĩa liên quan nhau thì là từ nhiều nghĩa).",
          "Dùng đại từ xưng hô chưa phù hợp với vai vế trong giao tiếp."
        ],
        realLife: "Chơi trò đố vui: ai nghĩ ra nhiều cặp từ đồng âm thú vị hơn (vd: 'đá bóng - hòn đá', 'lợi răng - có lợi', 'bò sữa - em bé tập bò')."
      },
      quiz: [
        {
          question: "Cặp cụm từ nào dưới đây chứa từ ĐỒNG ÂM?",
          options: [
            "Mắt người — Mắt quả na",
            "Chân người — Chân bàn",
            "Con đường làng — Cân đường kính",
            "Đầu người — Đầu sông"
          ],
          correctIndex: 2,
          explanation: "'Đường' trong 'con đường làng' (lối đi) và 'đường kính' (gia vị ngọt) có nghĩa khác hẳn nhau → Từ đồng âm."
        },
        {
          question: "Trong hai câu 'Bác nông dân đang câu cá.' và 'Câu văn này rất hay.', từ 'câu' thuộc hiện tượng gì?",
          options: ["Từ đồng âm", "Từ đồng nghĩa", "Từ nhiều nghĩa", "Từ trái nghĩa"],
          correctIndex: 0,
          explanation: "'Câu' (bắt cá bằng cần) và 'câu' (đơn vị ngữ pháp) đọc giống nhau nhưng nghĩa không liên quan → Từ đồng âm."
        },
        {
          question: "Từ 'mũi' trong câu nào sau đây được dùng theo NGHĨA GỐC?",
          options: [
            "Mũi tàu rẽ sóng ra khơi.",
            "Mũi dao sắc nhọn cần để xa tầm tay trẻ nhỏ.",
            "Gia đình em từng đến thăm Mũi Cà Mau.",
            "Mũi bé bị nghẹt khi trời chuyển lạnh."
          ],
          correctIndex: 3,
          explanation: "Nghĩa gốc của 'mũi' là bộ phận trên khuôn mặt người/động vật dùng để thở và ngửi."
        },
        {
          question: "Trong hai câu 'Minh rất chăm học. Cậu ấy luôn hoàn thành bài trước khi ra chơi.', từ 'Cậu ấy' là:",
          options: [
            "Tính từ miêu tả tính cách",
            "Đại từ thay thế cho 'Minh' để tránh lặp từ",
            "Động từ chỉ hoạt động học tập",
            "Quan hệ từ nối hai câu"
          ],
          correctIndex: 1,
          explanation: "'Cậu ấy' là đại từ dùng để thay thế cho danh từ riêng 'Minh', vừa tránh lặp từ vừa liên kết hai câu."
        },
        {
          question: "Từ 'tay' trong 'tay người' và 'tay áo' là quan hệ từ vựng nào?",
          options: [
            "Từ trái nghĩa",
            "Từ đồng âm",
            "Từ nhiều nghĩa (nghĩa gốc & nghĩa chuyển)",
            "Từ láy"
          ],
          correctIndex: 2,
          explanation: "'Tay áo' là bộ phận của chiếc áo dùng để che 'tay người' — hai nghĩa có mối liên hệ chặt chẽ nên là từ nhiều nghĩa."
        }
      ]
    },
    {
      id: "g5-eng-6",
      grade: "5",
      subject: "eng",
      title: "Some / Any, How many / How much & How often (Lớp 5)",
      summary: "Phân biệt danh từ đếm được - không đếm được, cách dùng some/any và bộ câu hỏi bắt đầu bằng How.",
      duration: "15 phút",
      sections: [
        {
          icon: "🍎",
          heading: "1. Some / Any & How many / How much",
          bullets: [
            "Danh từ ĐẾM ĐƯỢC số nhiều (apples, books, eggs...): dùng How many + N(s/es).",
            "Danh từ KHÔNG ĐẾM ĐƯỢC (milk, water, sugar, rice...): dùng How much + N.",
            "SOME: dùng trong câu khẳng định và lời mời lịch sự (Would you like some...?).",
            "ANY: dùng trong câu phủ định (not) và câu hỏi thông thường."
          ],
          vocab: [
            { word: "How many apples do you need?", meaning: "Bạn cần bao nhiêu quả táo?" },
            { word: "How much milk is there in the fridge?", meaning: "Có bao nhiêu sữa trong tủ lạnh?" },
            { word: "Would you like some tea?", meaning: "Bạn/Bà có muốn dùng một ít trà không?" }
          ]
        },
        {
          icon: "❓",
          heading: "2. Phân biệt nhanh bộ câu hỏi với HOW",
          grid: [
            { title: "How often", detail: "Hỏi tần suất (bao lâu một lần): once a week, twice a month, every day..." },
            { title: "How far / How long", detail: "How far hỏi khoảng cách (km/m); How long hỏi độ dài thời gian hoặc kích thước." }
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con nhìn danh từ sau chỗ trống để chọn đúng much/many và nắm vững ngoại lệ lịch sự của some trong lời mời.",
        steps: [
          "Nhắc con kiểm tra dấu hiệu chữ '-s' ở cuối danh từ (apples → How many; milk không có -s → How much).",
          "Đọc to 3 mẫu câu ví dụ bằng nút phát âm và thay bằng món ăn con thích."
        ],
        mistakes: [
          "Dùng 'How much apples' thay vì 'How many apples'.",
          "Dùng 'any' trong câu mời lịch sự 'Would you like ... tea?' (chuẩn là 'some')."
        ],
        realLife: "Khi mở tủ lạnh cùng con, thử hỏi: 'How many eggs are there?' hoặc 'Is there any milk?'."
      },
      quiz: [
        {
          question: "How ______ apples do you need for the fruit salad?",
          options: ["much", "many", "any", "some"],
          correctIndex: 1,
          explanation: "'apples' là danh từ đếm được số nhiều nên dùng 'How many'."
        },
        {
          question: "How ______ milk is there in the fridge?",
          options: ["much", "many", "a few", "are"],
          correctIndex: 0,
          explanation: "'milk' (sữa) là danh từ không đếm được nên dùng 'How much'."
        },
        {
          question: "There isn't ______ orange juice left in the bottle.",
          options: ["some", "many", "any", "a"],
          correctIndex: 2,
          explanation: "Câu phủ định ('isn't') đi với danh từ không đếm được nên dùng 'any'."
        },
        {
          question: "Would you like ______ tea, Grandma?",
          options: ["any", "many", "a", "some"],
          correctIndex: 3,
          explanation: "Dù là câu hỏi nhưng 'Would you like...?' là lời mời lịch sự nên dùng 'some'."
        },
        {
          question: "______ do you visit your grandparents? — Twice a month.",
          options: ["How far", "How much", "How often", "How many"],
          correctIndex: 2,
          explanation: "Câu trả lời 'Twice a month' (hai lần một tháng) chỉ tần suất → hỏi bằng 'How often'."
        }
      ]
    },
    {
      id: "g5-chem-6",
      grade: "5",
      subject: "chem",
      title: "Vi khuẩn, Nấm men & Bảo quản thực phẩm an toàn",
      summary: "Biết lợi ích của vi khuẩn/nấm men có ích, tác hại nấm mốc và cách bảo quản thức ăn sạch sẽ.",
      duration: "14 phút",
      sections: [
        {
          icon: "🦠",
          heading: "1. Vi khuẩn & Nấm: Không phải lúc nào cũng xấu!",
          grid: [
            { title: "Có ích trong chế biến", detail: "Vi khuẩn lactic giúp làm sữa chua, muối dưa cải; Nấm men giúp làm bánh mì xốp phồng." },
            { title: "Có hại gây hỏng thức ăn & bệnh", detail: "Vi khuẩn có hại và nấm mốc làm thức ăn ôi thiu, có mùi chua, có thể gây ngộ độc nếu ăn phải." }
          ]
        },
        {
          icon: "🧊",
          heading: "2. Điều kiện phát triển & Cách bảo quản thực phẩm",
          bullets: [
            "Vi khuẩn và nấm mốc phát triển RẤT NHANH nơi ẩm ướt, ấm áp và giàu chất dinh dưỡng.",
            "Cách bảo quản an toàn: làm lạnh/đông đá (tủ lạnh), phơi/sấy khô, đóng hộp hút chân không, đậy kín.",
            "Phòng bệnh tiêu hóa: Ăn chín, uống sôi, tách riêng thớt sống - chín và rửa tay bằng xà phòng trước khi ăn."
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con hiểu đúng về thế giới vi sinh vật (cả có ích lẫn có hại) và hình thành thói quen vệ sinh an toàn thực phẩm.",
        steps: [
          "Kể cho con về cách mẹ ủ sữa chua ấm để vi khuẩn có ích làm sữa đặc và thơm.",
          "Quan sát hạn sử dụng và hướng dẫn bảo quản trên vỏ hộp sữa hoặc gói bánh mì."
        ],
        mistakes: [
          "Nghĩ rằng tất cả vi khuẩn và nấm đều gây hại cho con người.",
          "Cắt bỏ phần mốc nhỏ trên bánh mì mềm rồi ăn phần còn lại (chân nấm mốc đã lan sâu bên trong!)."
        ],
        realLife: "Rủ con kiểm tra tủ lạnh gia đình: thực phẩm sống để ngăn riêng hay chung, hộp nào cần đậy kín."
      },
      quiz: [
        {
          question: "Quá trình biến sữa tươi thành SỮA CHUA là nhờ tác động của nhóm sinh vật nào?",
          options: [
            "Vi khuẩn gây hại làm ôi thiu",
            "Vi khuẩn có ích (lên men lactic)",
            "Virus cúm",
            "Nấm độc"
          ],
          correctIndex: 1,
          explanation: "Vi khuẩn lactic có ích lên men đường trong sữa thành vị chua nhẹ và làm sữa đông đặc mịn."
        },
        {
          question: "Điều kiện nào khiến NẤM MỐC và vi khuẩn gây hỏng thức ăn phát triển NHANH NHẤT?",
          options: [
            "Khô ráo, đóng kín và rất lạnh",
            "Nấu sôi ở 100°C",
            "Ẩm ướt, nhiệt độ ấm áp và giàu chất dinh dưỡng",
            "Phơi thật khô rồi hút chân không"
          ],
          correctIndex: 2,
          explanation: "Môi trường ấm, ẩm và nhiều dinh dưỡng là điều kiện lý tưởng để vi khuẩn và nấm mốc sinh sôi nhanh."
        },
        {
          question: "Cách nào sau đây giúp làm chậm sự phát triển của vi khuẩn để bảo quản thịt cá tươi lâu hơn?",
          options: [
            "Để trong ngăn mát hoặc ngăn đá tủ lạnh",
            "Để ngoài trời nắng nhẹ cho ấm",
            "Ngâm trong nước ấm",
            "Đậy hờ bằng giấy báo trên bàn bếp"
          ],
          correctIndex: 0,
          explanation: "Nhiệt độ thấp trong tủ lạnh/ngăn đá làm vi khuẩn ngừng hoặc chậm sinh sôi rất nhiều."
        },
        {
          question: "Men nở giúp bột bánh mì phồng xốp khi nướng là ứng dụng của loại sinh vật nào?",
          options: ["Vi khuẩn tả", "Nấm mốc xanh", "Virus", "Nấm men có ích"],
          correctIndex: 3,
          explanation: "Nấm men lên men tạo ra các bọt khí CO₂ nhỏ bên trong khối bột giúp bánh mì nở phồng, mềm xốp."
        },
        {
          question: "Thói quen nào sau đây giúp phòng tránh hiệu quả bệnh do vi khuẩn có hại qua đường tiêu hóa?",
          options: [
            "Ăn ngay thức ăn có mùi chua lạ cho đỡ phí",
            "Ăn chín, uống sôi và rửa tay bằng xà phòng trước khi ăn",
            "Uống nước lã trực tiếp từ vòi",
            "Dùng chung thớt cắt thịt sống và trái cây chín"
          ],
          correctIndex: 1,
          explanation: "Nấu chín tiêu diệt đa số vi khuẩn có hại; rửa tay bằng xà phòng ngăn vi khuẩn lây vào thức ăn."
        }
      ]
    },
    {
      id: "g5-info-5",
      grade: "5",
      subject: "info",
      title: "Cây thư mục, Quản lý tệp tin & Sao lưu dữ liệu (Tin học 5)",
      summary: "Biết sắp xếp tệp tin theo thư mục khoa học, nhận diện đuôi tệp và dùng phím tắt Ctrl+C / X / V.",
      duration: "14 phút",
      sections: [
        {
          icon: "🗂️",
          heading: "1. Thư mục (Folder) và Tệp tin (File)",
          bullets: [
            "Thư mục giống như chiếc ngăn tủ/cặp tài liệu giúp gom nhóm và sắp xếp nhiều tệp tin theo từng chủ đề.",
            "Cây thư mục có thư mục cha chứa các thư mục con (vd: Lop5 → Toan, TiengViet, Anh).",
            "Phần mở rộng (đuôi tệp) cho biết loại dữ liệu: .docx (văn bản Word), .pptx (trình chiếu), .jpg / .png (ảnh), .mp3 (âm thanh)."
          ]
        },
        {
          icon: "⌨️",
          heading: "2. Phím tắt quản lý tệp & Sao lưu an toàn",
          grid: [
            { title: "Sao chép (Copy): Ctrl+C → Ctrl+V", detail: "Tạo ra một bản sao mới, tệp gốc vẫn giữ nguyên ở chỗ cũ." },
            { title: "Di chuyển (Cut): Ctrl+X → Ctrl+V", detail: "Chuyển hẳn tệp sang thư mục mới (không còn ở vị trí cũ)." },
            { title: "Khôi phục xóa nhầm", detail: "Tệp mới xóa thường nằm trong Thùng rác (Recycle Bin), có thể Restore lại." },
            { title: "Sao lưu (Backup)", detail: "Lưu thêm một bản vào USB hoặc đám mây phòng khi máy tính hỏng hoặc mất dữ liệu." }
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con hình thành thói quen lưu bài gọn gàng theo đúng môn học thay vì để tràn lan ngoài màn hình Desktop.",
        steps: [
          "Cùng con tạo thử cây thư mục trên máy tính: HocTapLop5 → bên trong có 5 thư mục con cho 5 môn học.",
          "Cho con thực hành phân biệt Copy (Ctrl+C) và Cut (Ctrl+X) với một tệp ảnh mẫu."
        ],
        mistakes: [
          "Nhầm tưởng thư mục cũng có đuôi như tệp tin (.docx, .jpg).",
          "Đặt tên tệp chung chung như 'abc', 'new1' khiến sau này không tìm lại được."
        ],
        realLife: "Hướng dẫn con lưu lại bài trình chiếu PowerPoint của mình vào USB hoặc Google Drive để dự phòng trước ngày thuyết trình."
      },
      quiz: [
        {
          question: "Biểu tượng màu vàng dùng để chứa và sắp xếp nhiều tệp tin gọn gàng theo từng chủ đề gọi là gì?",
          options: ["Thư mục (Folder)", "Trình duyệt web", "Chuột máy tính", "Phần mềm diệt virus"],
          correctIndex: 0,
          explanation: "Thư mục (Folder) đóng vai trò giống ngăn tủ để chứa các tệp tin và thư mục con."
        },
        {
          question: "Phần mở rộng (đuôi tệp) nào sau đây thường là tệp HÌNH ẢNH?",
          options: [".docx", ".mp3", ".jpg hoặc .png", ".pptx"],
          correctIndex: 2,
          explanation: ".jpg/.png là ảnh; .docx là văn bản Word; .pptx là trình chiếu PowerPoint; .mp3 là tệp âm thanh."
        },
        {
          question: "Sau khi chọn một tệp và bấm Ctrl + C, em cần bấm tổ hợp phím nào ở thư mục đích để DÁN bản sao?",
          options: ["Ctrl + X", "Ctrl + V", "Ctrl + S", "Ctrl + A"],
          correctIndex: 1,
          explanation: "Ctrl + C là sao chép (Copy), Ctrl + V là dán (Paste)."
        },
        {
          question: "Việc SAO LƯU (backup) bài tập quan trọng sang USB hoặc đám mây giúp ích điều gì?",
          options: [
            "Làm máy tính chạy nóng hơn",
            "Tự động xóa hết bài cũ",
            "Làm đầy thùng rác nhanh hơn",
            "Giữ an toàn dữ liệu phòng khi máy tính hỏng hoặc xóa nhầm"
          ],
          correctIndex: 3,
          explanation: "Sao lưu tạo bản dự phòng độc lập để không bị mất dữ liệu khi máy gặp sự cố."
        },
        {
          question: "Để DI CHUYỂN hẳn một tệp từ thư mục này sang thư mục khác (không giữ lại bản sao ở chỗ cũ), ta dùng:",
          options: [
            "Ctrl + C rồi Ctrl + V",
            "Ctrl + X rồi Ctrl + V",
            "Ctrl + Z rồi Ctrl + P",
            "Ctrl + A rồi Delete"
          ],
          correctIndex: 1,
          explanation: "Ctrl + X là cắt/di chuyển (Cut), kết hợp với Ctrl + V sẽ chuyển hẳn tệp sang vị trí mới."
        }
      ]
    },

    // =========================================================
    // ĐỢT CẬP NHẬT MỚI (01/01/2027) - LỚP 7 (ĐỦ 5 MÔN)
    // =========================================================
    {
      id: "g7-math-10",
      grade: "7",
      subject: "math",
      title: "Hình khối trong thực tiễn: Hộp chữ nhật, Lập phương & Lăng trụ đứng",
      summary: "Đếm đúng đỉnh/cạnh/mặt và áp dụng chuẩn công thức diện tích xung quanh, thể tích hình lăng trụ đứng.",
      duration: "20 phút",
      sections: [
        {
          icon: "📦",
          heading: "1. Đặc điểm & Công thức chung của Hình lăng trụ đứng",
          bullets: [
            "Hình lăng trụ đứng có 2 đáy song song và bằng nhau; các mặt bên đều là hình chữ nhật vuông góc với đáy.",
            "Lăng trụ đứng tam giác: 6 đỉnh, 9 cạnh, 3 mặt bên (tổng 5 mặt). Lăng trụ đứng tứ giác (như hộp chữ nhật): 8 đỉnh, 12 cạnh, 4 mặt bên (tổng 6 mặt).",
            "Các cạnh bên bằng nhau và đều bằng chiều cao h."
          ],
          formula: "S_xq = C_đáy × h     |     V = S_đáy × h     |     1 dm³ = 1 lít = 1 000 cm³"
        },
        {
          icon: "✍️",
          heading: "2. Ví dụ tính toán chuẩn từng bước",
          workedExample: {
            title: "Lăng trụ đứng tam giác vuông (cạnh đáy 3 cm, 4 cm, 5 cm; cao h = 10 cm)",
            steps: [
              "Chu vi đáy: C_đáy = 3 + 4 + 5 = 12 cm → Diện tích xung quanh: S_xq = 12 × 10 = 120 cm².",
              "Diện tích đáy (tam giác vuông): S_đáy = (3 × 4) : 2 = 6 cm².",
              "Thể tích hình lăng trụ: V = 6 × 10 = 60 cm³."
            ]
          }
        }
      ],
      parentGuide: {
        goal: "Giúp con nhớ đúng 2 công thức vàng S_xq = C_đáy × h và V = S_đáy × h thay vì học vẹt rời rạc nhiều công thức.",
        steps: [
          "Lấy một hộp sữa/hộp bánh hoặc lều đồ chơi hình lăng trụ đứng tam giác cho con trực tiếp sờ và đếm đỉnh, cạnh, mặt bên.",
          "Luôn kiểm tra đơn vị các kích thước có đồng nhất (cùng cm, dm hoặc m) chưa trước khi nhân."
        ],
        mistakes: [
          "Nhầm lẫn dùng diện tích đáy để tính S_xq hoặc dùng chu vi đáy để tính thể tích.",
          "Quên chia 2 khi tính diện tích tam giác đáy S_đáy = (a × b) / 2."
        ],
        realLife: "Cùng con tính thể tích chiếc bể cá hoặc thùng đựng nước ở nhà rồi đổi từ cm³/dm³ sang lít."
      },
      quiz: [
        {
          question: "Một hình lăng trụ đứng tam giác có số đỉnh, số cạnh và số mặt bên lần lượt là:",
          options: [
            "6 đỉnh, 9 cạnh, 3 mặt bên",
            "5 đỉnh, 8 cạnh, 4 mặt bên",
            "8 đỉnh, 12 cạnh, 4 mặt bên",
            "6 đỉnh, 8 cạnh, 3 mặt bên"
          ],
          correctIndex: 0,
          explanation: "Đáy là tam giác (3 đỉnh, 3 cạnh) nên 2 đáy có 6 đỉnh, 6 cạnh đáy + 3 cạnh bên = 9 cạnh và 3 mặt bên."
        },
        {
          question: "Công thức đúng tính diện tích xung quanh (S_xq) và thể tích (V) hình lăng trụ đứng là:",
          options: [
            "S_xq = S_đáy × h và V = C_đáy × h",
            "S_xq = C_đáy × h và V = S_đáy × h",
            "S_xq = 2 × S_đáy × h và V = C_đáy × h",
            "S_xq = C_đáy : h và V = S_đáy : h"
          ],
          correctIndex: 1,
          explanation: "Diện tích xung quanh bằng Chu vi đáy × chiều cao; Thể tích bằng Diện tích đáy × chiều cao."
        },
        {
          question: "Lăng trụ đứng có đáy là tam giác vuông (cạnh góc vuông 3 cm và 4 cm; cạnh huyền 5 cm) và chiều cao 10 cm. THỂ TÍCH bằng:",
          options: ["120 cm³", "30 cm³", "60 cm³", "50 cm³"],
          correctIndex: 2,
          explanation: "S_đáy = (3 × 4) : 2 = 6 cm². Vậy V = S_đáy × h = 6 × 10 = 60 cm³."
        },
        {
          question: "Với hình lăng trụ đứng ở câu trên (đáy 3 cm, 4 cm, 5 cm; cao 10 cm), DIỆN TÍCH XUNG QUANH bằng:",
          options: ["60 cm²", "90 cm²", "132 cm²", "120 cm²"],
          correctIndex: 3,
          explanation: "C_đáy = 3 + 4 + 5 = 12 cm. Vậy S_xq = 12 × 10 = 120 cm²."
        },
        {
          question: "Một bể cá hình hộp chữ nhật dài 80 cm, rộng 50 cm, mực nước cao 40 cm. Trong bể chứa bao nhiêu LÍT nước?",
          options: ["16 lít", "160 lít", "1 600 lít", "170 lít"],
          correctIndex: 1,
          explanation: "V = 80 × 50 × 40 = 160 000 cm³ = 160 dm³ = 160 lít nước."
        }
      ]
    },
    {
      id: "g7-van-6",
      grade: "7",
      subject: "van",
      title: "Nói quá, Nói giảm nói tránh & Dấu chấm lửng, Dấu ngoặc kép",
      summary: "Phân tích hiệu quả biểu đạt của biện pháp tu từ nói quá, nói giảm nói tránh và dùng đúng dấu câu.",
      duration: "16 phút",
      sections: [
        {
          icon: "🎭",
          heading: "1. Biện pháp tu từ Nói quá & Nói giảm nói tránh",
          grid: [
            { title: "Nói quá (Phóng đại)", detail: "Phóng đại quy mô, tính chất để nhấn mạnh, gây ấn tượng mạnh (vd: 'Mồ hôi thánh thót như mưa ruộng cày'; 'Cười vỡ bụng')." },
            { title: "Nói giảm nói tránh", detail: "Diễn đạt tế nhị, uyển chuyển để tránh cảm giác đau buồn, nặng nề hoặc thô tục (vd: 'Bác ấy đã ra đi thanh thản'; 'Bài làm chưa được trọn vẹn')." }
          ]
        },
        {
          icon: "✒️",
          heading: "2. Công dụng của Dấu chấm lửng (...) & Dấu ngoặc kép (\"...\")",
          bullets: [
            "Dấu chấm lửng (...): biểu thị còn nhiều sự vật/sự việc chưa liệt kê hết; thể hiện lời nói ngập ngừng, ngắt quãng do xúc động; giãn nhịp điệu văn thơ.",
            "Dấu ngoặc kép (\"...\"): đánh dấu lời dẫn trực tiếp; đánh dấu tên tác phẩm/tờ báo; đánh dấu từ ngữ hiểu theo nghĩa đặc biệt (thường có hàm ý mỉa mai)."
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con không chỉ nhận diện đúng tên biện pháp tu từ mà còn viết được tác dụng và sử dụng tế nhị trong giao tiếp hằng ngày.",
        steps: [
          "Nhắc con phân biệt Nói quá với 'nói dối': Nói quá nhằm gây ấn tượng nghệ thuật và người nghe đều hiểu đó là cách ví von phóng đại.",
          "Luyện đổi 2 câu nhận xét thẳng thừng sang câu góp ý lịch sự bằng nói giảm nói tránh."
        ],
        mistakes: [
          "Chỉ nêu tên biện pháp mà quên phân tích tác dụng (nhấn mạnh điều gì / giảm nhẹ cảm xúc gì).",
          "Nhầm dấu ngoặc kép dùng mỉa mai với dấu trích dẫn lời nói."
        ],
        realLife: "Tìm cùng con 2 câu thành ngữ có nói quá (vd: 'ngủ như chết', 'dời non lấp biển') và giải nghĩa."
      },
      quiz: [
        {
          question: "Trong câu thơ 'Cày đồng đang buổi ban trưa / Mồ hôi thánh thót như mưa ruộng cày.', hình ảnh 'mồ hôi... như mưa' dùng biện pháp:",
          options: ["Nói giảm nói tránh", "Nói quá (phóng đại)", "Điệp ngữ", "Hoán dụ"],
          correctIndex: 1,
          explanation: "Phóng đại lượng mồ hôi 'như mưa' (kết hợp so sánh) nhằm nhấn mạnh nỗi vất vả cực nhọc của người nông dân."
        },
        {
          question: "Việc dùng biện pháp nói giảm nói tránh trong câu 'Bác ấy đã ra đi thanh thản sáng nay.' có tác dụng gì?",
          options: [
            "Phóng đại sự việc để gây ấn tượng mạnh",
            "Gây cười, châm biếm",
            "Giảm nhẹ cảm giác đau buồn, thể hiện sự tế nhị và tôn trọng",
            "Liệt kê chi tiết thời gian"
          ],
          correctIndex: 2,
          explanation: "'Ra đi thanh thản' thay cho từ 'chết', giúp giảm nỗi đau buồn và bày tỏ lòng kính trọng."
        },
        {
          question: "Trong câu 'Em thích nhiều môn học: Toán, Văn, Anh, Khoa học, Tin học...', dấu chấm lửng (...) có tác dụng gì?",
          options: [
            "Cho biết còn nhiều sự vật, hiện tượng tương tự chưa liệt kê hết",
            "Đánh dấu lời nói ngập ngừng vì sợ hãi",
            "Đánh dấu lời trích dẫn trực tiếp",
            "Kết thúc câu hỏi"
          ],
          correctIndex: 0,
          explanation: "Dấu chấm lửng đứng cuối phép liệt kê biểu thị còn nhiều môn học tương tự chưa được kể hết."
        },
        {
          question: "Từ 'anh hùng' trong câu 'Cậu ta đúng là \"anh hùng\" khi đi muộn mà còn đổ lỗi cho chiếc xe.' đặt trong dấu ngoặc kép nhằm:",
          options: [
            "Đánh dấu tên tác phẩm",
            "Chú thích thêm ý nghĩa",
            "Thể hiện lời nói ngập ngừng",
            "Hiểu theo nghĩa đặc biệt (mỉa mai, châm biếm)"
          ],
          correctIndex: 3,
          explanation: "Dấu ngoặc kép ở đây báo hiệu từ 'anh hùng' được hiểu ngược lại theo hàm ý châm biếm."
        },
        {
          question: "Câu góp ý nào dưới đây sử dụng khéo léo biện pháp nói giảm nói tránh?",
          options: [
            "Bài làm của em tệ quá sức tưởng tượng!",
            "Bài làm của em chưa được trọn vẹn lắm, cần xem lại phần kết bài.",
            "Bài làm này đọc lên là thấy dở ngay.",
            "Em viết thế này thì ai mà hiểu nổi!"
          ],
          correctIndex: 1,
          explanation: "'Chưa được trọn vẹn lắm' là cách nhận xét nhẹ nhàng, tế nhị giúp người nghe dễ tiếp thu để sửa lỗi."
        }
      ]
    },
    {
      id: "g7-eng-6",
      grade: "7",
      subject: "eng",
      title: "Used to, Should / Shouldn't & Liên từ Because - So (Tiếng Anh 7)",
      summary: "Nói về thói quen quá khứ với used to, hỏi khoảng cách How far, đưa lời khuyên và nối câu nguyên nhân - kết quả.",
      duration: "16 phút",
      sections: [
        {
          icon: "🕰️",
          heading: "1. Cấu trúc USED TO (Đã từng — thói quen trong quá khứ)",
          bullets: [
            "Khẳng định: S + used to + V(nguyên mẫu) (nay không còn làm nữa).",
            "Phủ định: S + didn't use to + V(nguyên mẫu)  [Lưu ý: bỏ '-d' ở use!]",
            "Câu hỏi: Did + S + use to + V(nguyên mẫu)?  [Lưu ý: bỏ '-d' ở use!]"
          ],
          vocab: [
            { word: "My grandfather used to ride a bicycle to school.", meaning: "Ông tôi đã từng đạp xe đi học." },
            { word: "Did you use to live in Hai Phong?", meaning: "Bạn đã từng sống ở Hải Phòng phải không?" },
            { word: "You should wear a helmet when riding a motorbike.", meaning: "Bạn nên đội mũ bảo hiểm khi đi xe máy." }
          ]
        },
        {
          icon: "🔗",
          heading: "2. Liên từ chỉ nguyên nhân - kết quả & Hỏi khoảng cách",
          grid: [
            { title: "Because vs So", detail: "Because + nguyên nhân (vì); , So + kết quả (nên). Không bao giờ dùng cả Because và So trong cùng một câu!" },
            { title: "How far (Hỏi khoảng cách)", detail: "How far is it from A to B? → It is about + số km/m." }
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con nắm chắc quy tắc bỏ '-d' của 'used to' khi có trợ động từ 'did/didn't' và không mắc lỗi song trùng 'Because... so...'.",
        steps: [
          "Nhấn mạnh quy tắc: Thấy 'did' hoặc 'didn't' là động từ quay về nguyên mẫu → 'use to' (không có 'd').",
          "Luyện đổi câu giữa Because và So: 'I stayed home because it rained' ↔ 'It rained, so I stayed home'."
        ],
        mistakes: [
          "Viết sai: 'Did you used to...?' hoặc 'Because it rained, so I stayed home.' (tiếng Việt nói 'Vì... nên...' nhưng tiếng Anh chỉ giữ 1 trong 2!).",
          "Dùng 'How long' thay vì 'How far' khi hỏi khoảng cách km."
        ],
        realLife: "Cùng con kể 2 thói quen hồi nhỏ bằng tiếng Anh: 'When I was small, I used to...'."
      },
      quiz: [
        {
          question: "My grandfather ______ ride a bicycle to school when he was young.",
          options: ["use to", "used to", "using to", "is used to"],
          correctIndex: 1,
          explanation: "Câu khẳng định diễn tả thói quen trong quá khứ nay không còn → 'used to + V'."
        },
        {
          question: "Did you ______ live in Hai Phong before moving here?",
          options: ["use to", "used to", "using to", "used"],
          correctIndex: 0,
          explanation: "Đã có trợ động từ 'Did' trong câu hỏi nên đưa 'used to' về dạng nguyên mẫu 'use to'."
        },
        {
          question: "It was raining heavily, ______ we decided to stay home and watch a movie.",
          options: ["because", "although", "so", "but"],
          correctIndex: 2,
          explanation: "Vế sau là kết quả của việc trời mưa to ('nên chúng tôi quyết định ở nhà') → dùng 'so'."
        },
        {
          question: "______ is it from your house to the nearest library? — About 2 kilometres.",
          options: ["How long", "How often", "How much", "How far"],
          correctIndex: 3,
          explanation: "Trả lời bằng khoảng cách ('About 2 kilometres') → hỏi bằng 'How far'."
        },
        {
          question: "You ______ wear a helmet when riding a motorbike to stay safe.",
          options: ["shouldn't", "should", "used to", "didn't"],
          correctIndex: 1,
          explanation: "Đưa ra lời khuyên tích cực, đúng đắn ('nên đội mũ bảo hiểm') → dùng 'should'."
        }
      ]
    },
    {
      id: "g7-chem-6",
      grade: "7",
      subject: "chem",
      title: "Liên kết hóa học: Liên kết Ion & Liên kết Cộng hóa trị (KHTN 7)",
      summary: "Hiểu vì sao nguyên tử kết hợp với nhau để bền vững và phân biệt rõ hợp chất ion với hợp chất cộng hóa trị.",
      duration: "18 phút",
      sections: [
        {
          icon: "⚛️",
          heading: "1. Vì sao nguyên tử phải liên kết với nhau?",
          text: "Nguyên tử khí hiếm có lớp electron ngoài cùng rất bền vững (8 electron; riêng He có 2 electron). Các nguyên tử khác luôn có xu hướng nhường, nhận hoặc góp chung electron để đạt lớp vỏ bền vững giống khí hiếm."
        },
        {
          icon: "🧲",
          heading: "2. Hai loại liên kết hóa học quan trọng (KHTN 7)",
          grid: [
            { title: "Liên kết ION (Kim loại + Phi kim)", detail: "Kim loại nhường e tạo ion dương (+), phi kim nhận e tạo ion âm (-). Hai ion trái dấu hút nhau (vd: NaCl, MgO, KCl)." },
            { title: "Liên kết CỘNG HÓA TRỊ (Phi kim + Phi kim)", detail: "Các nguyên tử góp chung một hay nhiều cặp electron (vd: H₂, O₂, N₂, H₂O, CO₂)." }
          ]
        },
        {
          icon: "🧪",
          heading: "3. So sánh tính chất đặc trưng",
          bullets: [
            "Hợp chất ion (vd: muối ăn NaCl): thường ở thể rắn ở điều kiện thường, nhiệt độ nóng chảy/sôi CAO, khi tan trong nước tạo dung dịch DẪN ĐIỆN tốt.",
            "Hợp chất cộng hóa trị (vd: đường, nước, khí CO₂): có thể ở rắn/lỏng/khí, thường có nhiệt độ nóng chảy/sôi THẤP hơn và phần lớn không dẫn điện."
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con nắm chắc quy tắc vàng nhận diện nhanh liên kết: Kim loại + Phi kim = Ion; Phi kim + Phi kim = Cộng hóa trị.",
        steps: [
          "Lấy ví dụ muối ăn NaCl (gồm kim loại Na và phi kim Cl) vs nước H₂O (gồm phi kim H và phi kim O) để con tự suy ra loại liên kết.",
          "Giải thích vui: Ion là 'cho - nhận' hẳn electron; Cộng hóa trị là 'dùng chung' electron."
        ],
        mistakes: [
          "Nghĩ rằng nguyên tử nhường electron sẽ thành ion âm (sai! Electron mang điện âm nên mất bớt electron thì nguyên tử mang điện DƯƠNG +!).",
          "Nhầm lẫn phân tử HCl hoặc H₂O là hợp chất ion vì tan trong nước."
        ],
        realLife: "Nước tinh khiết dẫn điện rất kém, nhưng khi hòa tan một chút muối ăn NaCl (hợp chất ion) vào thì dung dịch dẫn điện rất tốt."
      },
      quiz: [
        {
          question: "Để đạt lớp electron ngoài cùng bền vững giống khí hiếm (trừ He), nguyên tử có xu hướng sở hữu bao nhiêu electron ở lớp ngoài cùng?",
          options: ["4 electron", "6 electron", "8 electron", "10 electron"],
          correctIndex: 2,
          explanation: "Lớp vỏ bền vững của các khí hiếm (Ne, Ar...) có đúng 8 electron ở lớp ngoài cùng (riêng He có 2)."
        },
        {
          question: "Liên kết ION thường được hình thành giữa:",
          options: [
            "Nguyên tử kim loại và nguyên tử phi kim",
            "Hai nguyên tử khí hiếm",
            "Hai nguyên tử phi kim giống nhau",
            "Hai electron tự do"
          ],
          correctIndex: 0,
          explanation: "Nguyên tử kim loại nhường e tạo ion dương, nguyên tử phi kim nhận e tạo ion âm; hai ion trái dấu hút nhau tạo liên kết ion."
        },
        {
          question: "Chất nào sau đây được tạo thành nhờ LIÊN KẾT CỘNG HÓA TRỊ (góp chung electron)?",
          options: [
            "NaCl (muối ăn)",
            "MgO (magnesium oxide)",
            "KCl (potassium chloride)",
            "H₂O (nước)"
          ],
          correctIndex: 3,
          explanation: "Nước (H₂O) gồm hai nguyên tố phi kim H và O góp chung electron để tạo liên kết cộng hóa trị."
        },
        {
          question: "Khi hình thành phân tử muối ăn NaCl, nguyên tử Na đã làm gì để trở thành ion dương Na⁺?",
          options: [
            "Nhận thêm 1 electron",
            "Nhường đi 1 electron",
            "Góp chung 2 electron",
            "Nhường đi 1 proton"
          ],
          correctIndex: 1,
          explanation: "Electron mang điện âm (-), nên khi Na nhường đi 1 electron ngoài cùng sẽ dư điện tích dương và trở thành ion Na⁺."
        },
        {
          question: "Đặc điểm nào sau đây là điển hình của HỢP CHẤT ION (như muối ăn NaCl)?",
          options: [
            "Thường ở thể khí, dễ bay hơi",
            "Có nhiệt độ nóng chảy rất thấp",
            "Thể rắn, nhiệt độ nóng chảy cao, dung dịch dẫn điện tốt",
            "Không bao giờ tan trong nước"
          ],
          correctIndex: 2,
          explanation: "Lực hút tĩnh điện giữa các ion rất bền nên hợp chất ion thường rắn, khó nóng chảy và dẫn điện tốt khi tan trong nước."
        }
      ]
    },
    {
      id: "g7-info-5",
      grade: "7",
      subject: "info",
      title: "Excel 7: Địa chỉ tuyệt đối ($), Hàm COUNT, Lọc & Biểu đồ",
      summary: "Hiểu khác biệt giữa địa chỉ tương đối A1 và tuyệt đối $A$1, biết lọc dữ liệu và chọn đúng loại biểu đồ.",
      duration: "16 phút",
      sections: [
        {
          icon: "💲",
          heading: "1. Địa chỉ tương đối vs Địa chỉ tuyệt đối ($)",
          bullets: [
            "Địa chỉ tương đối (vd: B2): tự động thay đổi dòng/cột khi sao chép công thức sang ô khác.",
            "Địa chỉ tuyệt đối (vd: $E$1): LUÔN GIỮ NGUYÊN cố định khi sao chép công thức — nhấn phím F4 để thêm nhanh dấu $.",
            "Hàm COUNT(vùng): đếm số ô chứa giá trị SỐ (khác với COUNTA đếm mọi ô có dữ liệu)."
          ],
          workedExample: {
            title: "Sao chép công thức =B2*$E$1 từ ô C2 xuống ô C3",
            steps: [
              "B2 là địa chỉ tương đối → khi kéo xuống 1 dòng sẽ tự đổi thành B3.",
              "$E$1 là địa chỉ tuyệt đối → giữ nguyên không đổi là $E$1.",
              "Kết quả công thức tại ô C3 là: =B3*$E$1."
            ]
          }
        },
        {
          icon: "📊",
          heading: "2. Sắp xếp, Lọc (Filter) & Chọn biểu đồ trong Excel",
          grid: [
            { title: "Lọc dữ liệu (Filter)", detail: "Tạm thời chỉ hiển thị các dòng thỏa điều kiện (vd: điểm ≥ 8), KHÔNG xóa các dòng còn lại." },
            { title: "Chọn loại biểu đồ chuẩn", detail: "Biểu đồ cột: so sánh số lượng. Biểu đồ đường: theo dõi xu hướng thời gian. Biểu đồ quạt tròn (Pie): biểu diễn tỉ lệ %." }
          ]
        }
      ],
      parentGuide: {
        goal: "Giúp con nắm chắc bí kíp kéo công thức Excel không bị lỗi sai ô (nhờ dấu $) và chọn đúng biểu đồ khi làm báo cáo.",
        steps: [
          "Tạo một bảng nhỏ 4 dòng tiền mua vở (Cột B: số lượng, ô E1: đơn giá chung 8.000đ) để con tự thử kéo công thức khi KHÔNG có $ và khi CÓ $E$1.",
          "Cho con bật Filter rồi lọc các dòng thỏa điều kiện, sau đó tắt Filter để thấy dữ liệu không hề bị mất."
        ],
        mistakes: [
          "Quên khóa ô cố định bằng F4 khi nhân nhiều dòng với cùng 1 hệ số/tỉ giá.",
          "Nhầm lẫn dùng biểu đồ quạt tròn để xem biến động theo từng tháng (nên dùng biểu đồ đường!)."
        ],
        realLife: "Cùng con lập bảng Excel nhỏ theo dõi chi tiêu/tiền tiết kiệm trong tháng và vẽ một biểu đồ quạt tròn xem mục nào chiếm tỉ lệ lớn nhất."
      },
      quiz: [
        {
          question: "Khi sao chép công thức =B2*$E$1 từ ô C2 xuống ô C3, công thức tại ô C3 sẽ là:",
          options: ["=B3*$E$2", "=B3*$E$1", "=B2*$E$2", "=C3*$E$1"],
          correctIndex: 1,
          explanation: "B2 là địa chỉ tương đối nên đổi thành B3 khi xuống 1 dòng; $E$1 có dấu $ khóa cứng nên giữ nguyên."
        },
        {
          question: "Khi đang nhập công thức trong Excel, phím tắt nào giúp chuyển nhanh giữa địa chỉ tương đối và địa chỉ tuyệt đối (thêm dấu $)?",
          options: ["F4", "F1", "F2", "Ctrl + S"],
          correctIndex: 0,
          explanation: "Phím F4 lần lượt xoay vòng: A1 → $A$1 → A$1 → $A1 → A1."
        },
        {
          question: "Hàm nào dùng để đếm số lượng ô chứa giá trị SỐ trong vùng từ A1 đến A10?",
          options: [
            "=SUM(A1:A10)",
            "=MAX(A1:A10)",
            "=COUNT(A1:A10)",
            "=AVERAGE(A1:A10)"
          ],
          correctIndex: 2,
          explanation: "Hàm COUNT đếm số ô có chứa dữ liệu kiểu số trong vùng được chỉ định."
        },
        {
          question: "Tính năng Lọc dữ liệu (Filter) trong Excel thực hiện việc gì?",
          options: [
            "Xóa vĩnh viễn các dòng không phù hợp",
            "Đổi màu nền toàn bộ trang tính",
            "Tự động chuyển bảng sang Word",
            "Chỉ hiển thị tạm thời các dòng thỏa mãn điều kiện"
          ],
          correctIndex: 3,
          explanation: "Filter chỉ ẩn tạm thời các dòng không thỏa điều kiện; tắt lọc hoặc chọn lại là dữ liệu hiện đầy đủ."
        },
        {
          question: "Muốn biểu diễn TỈ LỆ PHẦN TRĂM (%) đóng góp của 4 tổ trong tổng điểm của lớp, loại biểu đồ nào phù hợp nhất?",
          options: [
            "Biểu đồ hình quạt tròn (Pie Chart)",
            "Biểu đồ đường (Line Chart)",
            "Biểu đồ phân tán (Scatter)",
            "Chỉ cần in đậm bảng"
          ],
          correctIndex: 0,
          explanation: "Biểu đồ hình quạt tròn (Pie Chart) trực quan hóa tốt nhất tỉ trọng phần trăm các thành phần trong một tổng thể 100%."
        }
      ]
    }
  ]
};
