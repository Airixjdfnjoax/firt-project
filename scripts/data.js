/**
 * Central content data for DEEZZY — Cyberpunk Personal Digital Archive.
 * Separated from HTML structure and UI rendering logic.
 */

export const PROJECTS_DATA = [
  {
    id: "deezzy-archive-web",
    category: "web",
    status: "IN PROGRESS",
    image: "",
    repoUrl: "",
    tools: ["HTML5", "CSS3", "Vanilla JS"],
    vi: {
      name: "Kho Lưu Trữ Số Cá Nhân (DEEZZY)",
      description:
        "Giao diện web cá nhân tối giản với hệ thống song ngữ VI/EN, hiệu ứng 2.5D mượt mà và kiến trúc CSS design tokens thuần."
    },
    en: {
      name: "Personal Digital Archive Interface",
      description:
        "Minimalist personal web interface built with semantic HTML, monochrome-amber design tokens, 2.5D motion, and bilingual VI/EN support."
    }
  },
  {
    id: "small-web-tools",
    category: "web",
    status: "LEARNING",
    image: "",
    repoUrl: "",
    tools: ["HTML5", "Modern CSS", "DOM"],
    vi: {
      name: "Thử nghiệm Ứng dụng Web Nhỏ",
      description:
        "Các trang tiện ích đơn giản giúp rèn luyện kỹ năng bố cục đáp ứng, xử lý sự kiện DOM và khả năng truy cập bàn phím."
    },
    en: {
      name: "Small Web Utility Experiments",
      description:
        "Lightweight single-page exercises practicing responsive layouts, DOM state handling, and keyboard accessibility."
    }
  },
  {
    id: "browser-ext-lab",
    category: "extensions",
    status: "EXPERIMENTAL",
    image: "",
    repoUrl: "",
    tools: ["WebExtensions", "JavaScript", "Content Scripts"],
    vi: {
      name: "Nguyên mẫu Browser Extension",
      description:
        "Thử nghiệm cách content script và popup nhỏ hoạt động để tùy biến giao diện trang web và hỗ trợ thao tác trình duyệt."
    },
    en: {
      name: "Browser Extension Prototypes",
      description:
        "Exploring how content scripts, lightweight popups, and browser APIs can tweak web pages and automate small tasks."
    }
  },
  {
    id: "python-cpp-sandbox",
    category: "pythonCpp",
    status: "LEARNING",
    image: "",
    repoUrl: "",
    tools: ["Python", "C++", "CLI"],
    vi: {
      name: "Phòng thực hành Python & C++",
      description:
        "Các bài tập nền tảng về cấu trúc dữ liệu cơ bản, script tự động hóa nhỏ và xử lý đầu vào dòng lệnh."
    },
    en: {
      name: "Python & C++ Practice Sandbox",
      description:
        "Foundational exercises covering core logic, small automation scripts, and command-line problem solving."
    }
  },
  {
    id: "esp32-workbench",
    category: "electronics",
    status: "EXPERIMENTAL",
    image: "",
    repoUrl: "",
    tools: ["ESP32", "Microcontrollers", "Soldering"],
    vi: {
      name: "Bàn thử nghiệm ESP32 & Điện tử DIY",
      description:
        "Thử nghiệm đọc chân GPIO, kết nối cảm biến đơn giản, hàn mạch và tìm hiểu cách vi điều khiển phản hồi với mã nguồn."
    },
    en: {
      name: "ESP32 & DIY Electronics Workbench",
      description:
        "Hands-on circuit tests, basic soldering, GPIO experiments, and exploring how microcontrollers respond to code."
    }
  },
  {
    id: "creative-visual-studies",
    category: "creative",
    status: "EXPERIMENTAL",
    image: "",
    repoUrl: "",
    tools: ["Photoshop", "Lightroom", "After Effects"],
    vi: {
      name: "Nghiên cứu Thị giác & Ảnh Đêm Y2K",
      description:
        "Thử nghiệm chỉnh màu ảnh đêm Lào Cai, ghép bố cục đồ họa và dựng chuyển động ngắn mang hơi hướng streetwear / cyberpunk."
    },
    en: {
      name: "Night Photography & Y2K Visual Studies",
      description:
        "Color grading Lào Cai night frames, graphic compositing, and motion studies influenced by streetwear and cyberpunk culture."
    }
  }
];

/**
 * Contact configuration.
 * Privacy rule: phone and Zalo remain disabled by default.
 */
export const CONTACT_CONFIG = [
  {
    id: "email",
    labelKey: "email",
    display: "karamcgod@gmail.com",
    href: "mailto:karamcgod@gmail.com",
    external: true,
    enabled: true
  },
  {
    id: "github",
    labelKey: "github",
    display: "github.com/Airixjdfnjoax",
    href: "https://github.com/Airixjdfnjoax",
    external: true,
    enabled: true
  },
  {
    id: "location",
    labelKey: "location",
    displayKey: "locationValue",
    href: "",
    external: false,
    enabled: false
  },
  {
    id: "phone",
    labelKey: "phone",
    display: "0382030966",
    href: "",
    external: false,
    enabled: false
  },  {
    id: "phone",
    labelKey: "phone",
    display: "0382030966",
    href: "",
    external: false,
    enabled: false
  },  
  {
    id: "tiktok",
    labelKey: "tiktok",
    display: "tiktok.com/@dux.le.chavel",
    href: "https://www.tiktok.com/@dux.le.cheval",
    external: true,
    enabled: true
  },
  {
    id: "facebook",
    labelKey: "facebook",
    display: "facebook.com/deezzy.noi.loan",
    href: "https://www.facebook.com/deezzy.noi.loan",
    external: true,
    enabled: true
  }
];
