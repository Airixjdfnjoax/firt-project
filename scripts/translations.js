/**
 * DEEZZY — Bilingual Content Configuration
 * Languages: Vietnamese (default) / English
 * Tone: Technical, concise, personal.
 */

export const TRANSLATIONS = {
  vi: {
    meta: {
      title: "DEEZZY — Personal Portfolio & Lab Notes",
      description:
        "Portfolio cá nhân của Đỗ Minh Đức (Deezzy), Cam Đường, Lào Cai. Programming, Web Development, DIY Electronics và Digital Design."
    },

    a11y: {
      skipToContent: "Bỏ qua điều hướng, đến nội dung chính",
      homeLabel: "DEEZZY - Trang chủ",
      primaryNav: "Điều hướng chính",
      menuOpen: "Đóng hoặc mở menu",
      langSwitcher: "Chuyển đổi ngôn ngữ",
      heroTerminal: "Terminal thông tin cá nhân",
      terminalTabs: "Các tab Terminal",
      projectFilters: "Lọc project theo danh mục",
      aboutFacts: "Thông tin cá nhân",
      journeyList: "Lộ trình học tập"
    },

    nav: {
      systemStatus: "SYSTEM STATUS: ONLINE",
      menu: "MENU",
      about: "ABOUT",
      interests: "INTERESTS",
      projects: "PROJECTS",
      setup: "DEV SETUP",
      contact: "CONTACT"
    },

    hero: {
      status: "CURRENTLY EXPLORING",
      location: "CAM ĐƯỜNG / LÀO CAI / VIỆT NAM",
      headlineTag: "TÒ MÒ VỀ CÔNG NGHỆ. THÍCH THỰC HÀNH. LUÔN THỬ NGHIỆM.",
      supporting: "Coding, building things và ghi lại quá trình.",
      identityPrefix: "Đỗ Minh Đức",
      identityAlias: "aka",
      ctaProjects: "XEM PROJECTS",
      ctaAbout: "ABOUT ME",

      hudCoord: "LOCATION // CAM ĐƯỜNG, LÀO CAI",
      hudNode: "NODE // DEEZZY-ARCHIVE-01",

      terminalTitle: "deezzy@arch-hyprland:~",
      terminalBadge: "TTY1",
      terminalFooterLeft: "PROFILE_ID: DZY-001",
      terminalFooterRight: "ACCESS: PUBLIC",

      tabs: {
        whoami: "whoami",
        focus: "focus",
        env: "env",
        log: "log"
      },

      terminalViews: {
        whoami: {
          command: "cat ./identity.txt",
          type: "kv",
          rows: [
            { key: "ALIAS", value: "DEEZZY (@deezzy)" },
            { key: "NAME", value: "Đỗ Minh Đức" },
            { key: "LOCATION", value: "Cam Đường, Lào Cai, Việt Nam" },
            { key: "EDUCATION", value: "Hiện đang là học sinh lớp 12A3" },
            { key: "DIRECTION", value: "IT / Computer Science" }
          ],
          note: "// Learn by building. Test, break, fix, repeat."
        },

        focus: {
          command: "ls ./current-focus/",
          type: "list",
          items: [
            "programming/python-and-cpp",
            "web/frontend-and-browser-extensions",
            "hardware/esp32-and-microcontrollers",
            "creative/photoshop-lightroom-after-effects",
            "photography/night-and-landscape"
          ],
          note: "// Current focus: learning, prototyping and experimenting."
        },

        env: {
          command: "neofetch --short",
          type: "kv",
          rows: [
            { key: "DEVICE", value: "Lenovo IdeaPad 1" },
            { key: "CPU", value: "AMD Ryzen 5 5500U" },
            { key: "GPU", value: "Integrated AMD Graphics" },
            { key: "OS", value: "Arch Linux" },
            { key: "COMPOSITOR", value: "Hyprland / Wayland" }
          ],
          note: "// Daily driver for coding and creative work."
        },

        log: {
          command: "tail -n 4 ./activity.log",
          type: "list",
          items: [
            "[LEARNING] Frontend development & UI implementation",
            "[BUILDING] Small browser extension prototypes",
            "[PRACTICE] Python & C++ fundamentals",
            "[FIELDWORK] Night and landscape photography"
          ],
          note: "// Personal build log — 2026."
        }
      }
    },

    about: {
      index: "01 // PROFILE",
      heading: "About Me",

      lead:
        "Mình là Đỗ Minh Đức, thường dùng nickname Deezzy. Quan tâm đến Programming, Web Development, Hardware và Digital Design. Thích làm mầu và tự làm các project nhỏ.",

      body1:
        "Hiện đang học tập tại Lào Cai, đang là học sinh lớp 12A3 và có dự định theo học tại trường Đại Học Điện Lực (EPU) ngành công nghệ thông tin. Mình bắt đầu với Python và C++, sau đó mở rộng sang Frontend Development, Browser Extensions và các công cụ AI hỗ trợ lập trình.",

      body2:
        "Ngoài code, mình còn nghịch ESP32, Microcontroller, mạch điện và soldering. Những lúc rảnh háng chân vắt lên đầu mình thích chụp ảnh, chỉnh màu bằng Lightroom hoặc thử nghiệm Visual Effects.",

      facts: [
        { label: "FULL NAME", value: "Đỗ Minh Đức" },
        { label: "ONLINE ID", value: "DEEZZY (@deezzy)" },
        { label: "LOCATION", value: "Cam Đường, Lào Cai, Việt Nam" },
        { label: "EDUCATION", value: "Lớp 12 · IT-oriented" },
        { label: "CORE INTERESTS", value: "Programming, Hardware, Photography & Design" }
      ]
    },

    interests: {
      index: "02 // TECH STACK & INTERESTS",
      heading: "Fields of Interest",
      sub: "Những lĩnh vực mình đang học, thực hành và thử nghiệm.",

      items: [
        {
          id: "code",
          num: "01",
          badge: "LEARNING / BUILDING",
          title: "Programming & Web Development",
          desc:
            "Tìm hiểu Programming Fundamentals với Python và C++. Tập trung vào Frontend Development, JavaScript, Browser APIs và xây dựng các tiện ích trình duyệt.",
          tags: [
            "Python",
            "C++",
            "HTML / CSS / JavaScript",
            "Frontend Development",
            "Browser Extensions",
            "AI-Assisted Coding"
          ]
        },

        {
          id: "electronics",
          num: "02",
          badge: "HARDWARE / EXPERIMENTAL",
          title: "DIY Electronics",
          desc:
            "Thực hành với ESP32, Microcontrollers và các mạch điện tử cơ bản. Quan tâm cách thức tấn công và bảo vệ mạng lưới Internet.",
          tags: [
            "ESP32",
            "Microcontrollers",
            "GPIO",
            "Embedded Systems",
            "Soldering",
            "Circuit Prototyping"
          ]
        },

        {
          id: "creation",
          num: "03",
          badge: "CREATIVE / VISUAL",
          title: "Digital Design & Editing",
          desc:
            "Thử nghiệm Photo Editing, Color Grading và Motion Graphics. Quan tâm đến Visual Design, bố cục giao diện và thẩm mỹ Cyberpunk / Y2K.",
          tags: [
            "Adobe Photoshop",
            "Adobe Lightroom",
            "Adobe After Effects",
            "Color Grading",
            "Motion Graphics",
            "Visual Design"
          ]
        },

        {
          id: "photography",
          num: "04",
          badge: "PHOTOGRAPHY / FIELDWORK",
          title: "Photography & Exploration",
          desc:
            "Chụp ảnh phong cảnh, Night Photography và ghi lại những chuyến đi. Quan tâm đến Composition, Exposure và hậu kỳ hình ảnh.",
          tags: [
            "Night Photography",
            "Landscape",
            "Composition",
            "Exposure",
            "Photo Editing",
            "Travel"
          ]
        }
      ]
    },

    projects: {
      index: "03 // PROJECT LAB",
      heading: "Projects & Experiments",
      sub:
        "Một số hướng phát triển cá nhân. Các mục chưa hoàn thiện được đánh dấu theo đúng tiến độ thực tế.",

      filters: {
        all: "ALL",
        web: "WEB DEVELOPMENT",
        extensions: "BROWSER EXTENSIONS",
        pythonCpp: "PYTHON / C++",
        electronics: "ESP32 / HARDWARE",
        creative: "DIGITAL DESIGN"
      },

      statusLabels: {
        EXPERIMENTAL: "EXPERIMENTAL",
        "IN PROGRESS": "IN PROGRESS",
        LEARNING: "LEARNING",
        COMPLETED: "COMPLETED"
      },

      categoryLabels: {
        web: "Web Development",
        extensions: "Browser Extensions",
        pythonCpp: "Python & C++",
        electronics: "ESP32 & Electronics",
        creative: "Digital Design"
      },

      repoLink: "VIEW SOURCE",
      emptyState: "No projects found in this category."
    },

    setup: {
      index: "04 // WORKSTATION",
      heading: "Dev Setup",
      sub:
        "Hardware, operating environment và software đang sử dụng cho coding và creative work.",

      panels: [
        {
          code: "SYS // HARDWARE",
          title: "Laptop",
          specs: [
            { label: "DEVICE", value: "Lenovo IdeaPad 1" },
            { label: "PROCESSOR", value: "AMD Ryzen 5 5500U" },
            { label: "GRAPHICS", value: "Integrated AMD Graphics" }
          ]
        },

        {
          code: "ENV // SYSTEM",
          title: "Operating Environment",
          specs: [
            { label: "DISTRIBUTION", value: "Arch Linux" },
            { label: "COMPOSITOR", value: "Hyprland" },
            { label: "DISPLAY PROTOCOL", value: "Wayland" }
          ]
        },

        {
          code: "DEV // SOFTWARE",
          title: "Development Stack",
          specs: [
            { label: "LANGUAGES", value: "Python, C++" },
            { label: "FOCUS", value: "Frontend & Browser Extensions" },
            { label: "WORKFLOW", value: "AI-Assisted Development" }
          ]
        },

        {
          code: "GFX // CREATIVE",
          title: "Creative Software",
          specs: [
            { label: "IMAGE EDITING", value: "Adobe Photoshop" },
            { label: "COLOR GRADING", value: "Adobe Lightroom" },
            { label: "MOTION DESIGN", value: "Adobe After Effects" }
          ]
        }
      ]
    },

    journey: {
      index: "05 // LEARNING LOG",
      heading: "Learning Journey",
      sub:
        "Quá trình tự học được xây dựng qua thực hành, project cá nhân và những lần thử nghiệm.",

      steps: [
        {
          step: "01",
          tag: "FOUNDATION",
          title: "Programming Fundamentals",
          desc:
            "Rèn luyện tư duy logic, control flow, data structures và kỹ năng giải quyết vấn đề."
        },

        {
          step: "02",
          tag: "CODING",
          title: "Python & C++",
          desc:
            "Thực hành scripting, CLI programs và các bài toán lập trình cơ bản."
        },

        {
          step: "03",
          tag: "FRONTEND",
          title: "Frontend Development",
          desc:
            "Tìm hiểu semantic HTML, CSS layout, responsive design và JavaScript DOM."
        },

        {
          step: "04",
          tag: "BROWSER APIs",
          title: "Browser Extensions",
          desc:
            "Làm quen với Manifest V3, Content Scripts, Popup UI và Chrome APIs."
        },

        {
          step: "05",
          tag: "EMBEDDED",
          title: "Electronics & ESP32",
          desc:
            "Thử nghiệm GPIO, sensor interfacing, circuit prototyping và Embedded Programming."
        },

        {
          step: "06",
          tag: "CREATIVE",
          title: "Digital Imaging & Motion",
          desc:
            "Thực hành image editing, color correction, compositing và motion graphics."
        },

        {
          step: "07",
          tag: "NEXT STEP",
          title: "Computer Science",
          desc:
            "Tiếp tục củng cố nền tảng lập trình và tìm hiểu sâu hơn về Software Engineering và Computer Science."
        }
      ]
    },

    contact: {
      index: "06 // CONTACT",
      heading: "Get in Touch",
      sub:
        "Các kênh liên hệ công khai và thông tin cá nhân được cấu hình cho portfolio.",

      labels: {
        email: "EMAIL",
        github: "GITHUB",
        location: "LOCATION"
      },

      locationValue: "Cam Đường, Lào Cai, Việt Nam",
      empty: "No public contact methods configured."
    },

    footer: {
      brand: "DEEZZY — PERSONAL DIGITAL ARCHIVE",
      note:
        "Đỗ Minh Đức · Cam Đường, Lào Cai, Việt Nam · Built with HTML5, CSS & Vanilla JavaScript."
    }
  },

  en: {
    meta: {
      title: "DEEZZY — Personal Portfolio & Lab Notes",
      description:
        "Personal portfolio of Đỗ Minh Đức (Deezzy), based in Cam Đường, Lào Cai, Vietnam. Focused on Programming, Web Development, DIY Electronics and Digital Design."
    },

    a11y: {
      skipToContent: "Skip to main content",
      homeLabel: "DEEZZY - Home",
      primaryNav: "Primary navigation",
      menuOpen: "Toggle navigation menu",
      langSwitcher: "Switch language",
      heroTerminal: "Personal profile terminal",
      terminalTabs: "Terminal tabs",
      projectFilters: "Filter projects by category",
      aboutFacts: "Personal details",
      journeyList: "Learning journey"
    },

    nav: {
      systemStatus: "SYSTEM STATUS: ONLINE",
      menu: "MENU",
      about: "ABOUT",
      interests: "INTERESTS",
      projects: "PROJECTS",
      setup: "DEV SETUP",
      contact: "CONTACT"
    },

    hero: {
      status: "CURRENTLY EXPLORING",
      location: "CAM ĐƯỜNG / LÀO CAI / VIETNAM",
      headlineTag: "CURIOUS BY NATURE. HANDS-ON BY CHOICE. ALWAYS EXPERIMENTING.",
      supporting: "Coding, building things, and documenting the process.",
      identityPrefix: "Đỗ Minh Đức",
      identityAlias: "aka",
      ctaProjects: "VIEW PROJECTS",
      ctaAbout: "ABOUT ME",

      hudCoord: "LOCATION // CAM ĐƯỜNG, LÀO CAI",
      hudNode: "NODE // DEEZZY-ARCHIVE-01",

      terminalTitle: "deezzy@arch-hyprland:~",
      terminalBadge: "TTY1",
      terminalFooterLeft: "PROFILE_ID: DZY-001",
      terminalFooterRight: "ACCESS: PUBLIC",

      tabs: {
        whoami: "whoami",
        focus: "focus",
        env: "env",
        log: "log"
      },

      terminalViews: {
        whoami: {
          command: "cat ./identity.txt",
          type: "kv",
          rows: [
            { key: "ALIAS", value: "DEEZZY (@deezzy)" },
            { key: "NAME", value: "Đỗ Minh Đức" },
            { key: "LOCATION", value: "Cam Đường, Lào Cai, Vietnam" },
            { key: "EDUCATION", value: "Preparing for Grade 12" },
            { key: "DIRECTION", value: "IT / Computer Science" }
          ],
          note: "// Learn by building. Test, break, fix, repeat."
        },

        focus: {
          command: "ls ./current-focus/",
          type: "list",
          items: [
            "programming/python-and-cpp",
            "web/frontend-and-browser-extensions",
            "hardware/esp32-and-microcontrollers",
            "creative/photoshop-lightroom-after-effects",
            "photography/night-and-landscape"
          ],
          note: "// Current focus: learning, prototyping and experimenting."
        },

        env: {
          command: "neofetch --short",
          type: "kv",
          rows: [
            { key: "DEVICE", value: "Lenovo IdeaPad 1" },
            { key: "CPU", value: "AMD Ryzen 5 5500U" },
            { key: "GPU", value: "Integrated AMD Graphics" },
            { key: "OS", value: "Arch Linux" },
            { key: "COMPOSITOR", value: "Hyprland / Wayland" }
          ],
          note: "// Daily driver for coding and creative work."
        },

        log: {
          command: "tail -n 4 ./activity.log",
          type: "list",
          items: [
            "[LEARNING] Frontend development & UI implementation",
            "[BUILDING] Small browser extension prototypes",
            "[PRACTICE] Python & C++ fundamentals",
            "[FIELDWORK] Night and landscape photography"
          ],
          note: "// Personal build log — 2026."
        }
      }
    },

    about: {
      index: "01 // PROFILE",
      heading: "About Me",

      lead:
        "I'm Đỗ Minh Đức, also known as Deezzy. My interests revolve around Programming, Web Development, Hardware and Digital Design. I enjoy figuring things out, experimenting, and building small projects.",

      body1:
        "I'm currently studying in Lào Cai and preparing for Grade 12, with plans to pursue Information Technology. My learning started with Python and C++, then expanded into Frontend Development, Browser Extensions and AI-assisted coding workflows.",

      body2:
        "Outside software, I experiment with ESP32 boards, microcontrollers, basic circuits and soldering. I also spend time on photography, Lightroom color grading and visual effects.",

      facts: [
        { label: "FULL NAME", value: "Đỗ Minh Đức" },
        { label: "ONLINE ID", value: "DEEZZY (@deezzy)" },
        { label: "LOCATION", value: "Cam Đường, Lào Cai, Vietnam" },
        { label: "EDUCATION", value: "Preparing for Grade 12 · IT-oriented" },
        { label: "CORE INTERESTS", value: "Programming, Hardware, Photography & Design" }
      ]
    },

    interests: {
      index: "02 // TECH STACK & INTERESTS",
      heading: "Fields of Interest",
      sub: "Areas I'm currently learning, building and experimenting with.",

      items: [
        {
          id: "code",
          num: "01",
          badge: "LEARNING / BUILDING",
          title: "Programming & Web Development",
          desc:
            "Building programming fundamentals with Python and C++. Exploring Frontend Development, JavaScript, Browser APIs and small browser utilities.",
          tags: [
            "Python",
            "C++",
            "HTML / CSS / JavaScript",
            "Frontend Development",
            "Browser Extensions",
            "AI-Assisted Coding"
          ]
        },

        {
          id: "electronics",
          num: "02",
          badge: "HARDWARE / EXPERIMENTAL",
          title: "DIY Electronics",
          desc:
            "Hands-on experimentation with ESP32 boards, microcontrollers and basic electronic circuits. Interested in GPIO, sensors, hardware interfacing and embedded programming.",
          tags: [
            "ESP32",
            "Microcontrollers",
            "GPIO",
            "Embedded Systems",
            "Soldering",
            "Circuit Prototyping"
          ]
        },

        {
          id: "creation",
          num: "03",
          badge: "CREATIVE / VISUAL",
          title: "Digital Design & Editing",
          desc:
            "Experimenting with photo editing, color grading and motion graphics. Interested in visual design, interface composition and Cyberpunk / Y2K aesthetics.",
          tags: [
            "Adobe Photoshop",
            "Adobe Lightroom",
            "Adobe After Effects",
            "Color Grading",
            "Motion Graphics",
            "Visual Design"
          ]
        },

        {
          id: "photography",
          num: "04",
          badge: "PHOTOGRAPHY / FIELDWORK",
          title: "Photography & Exploration",
          desc:
            "Capturing landscapes, night scenes and personal trips. Exploring composition, exposure and post-processing.",
          tags: [
            "Night Photography",
            "Landscape",
            "Composition",
            "Exposure",
            "Photo Editing",
            "Travel"
          ]
        }
      ]
    },

    projects: {
      index: "03 // PROJECT LAB",
      heading: "Projects & Experiments",
      sub:
        "Personal development tracks and experiments. Unfinished work is labeled according to its actual progress.",

      filters: {
        all: "ALL",
        web: "WEB DEVELOPMENT",
        extensions: "BROWSER EXTENSIONS",
        pythonCpp: "PYTHON / C++",
        electronics: "ESP32 / HARDWARE",
        creative: "DIGITAL DESIGN"
      },

      statusLabels: {
        EXPERIMENTAL: "EXPERIMENTAL",
        "IN PROGRESS": "IN PROGRESS",
        LEARNING: "LEARNING",
        COMPLETED: "COMPLETED"
      },

      categoryLabels: {
        web: "Web Development",
        extensions: "Browser Extensions",
        pythonCpp: "Python & C++",
        electronics: "ESP32 & Electronics",
        creative: "Digital Design"
      },

      repoLink: "VIEW SOURCE",
      emptyState: "No projects found in this category."
    },

    setup: {
      index: "04 // WORKSTATION",
      heading: "Dev Setup",
      sub:
        "Hardware, operating environment and software used for development and creative work.",

      panels: [
        {
          code: "SYS // HARDWARE",
          title: "Laptop",
          specs: [
            { label: "DEVICE", value: "Lenovo IdeaPad 1" },
            { label: "PROCESSOR", value: "AMD Ryzen 5 5500U" },
            { label: "GRAPHICS", value: "Integrated AMD Graphics" }
          ]
        },

        {
          code: "ENV // SYSTEM",
          title: "Operating Environment",
          specs: [
            { label: "DISTRIBUTION", value: "Arch Linux" },
            { label: "COMPOSITOR", value: "Hyprland" },
            { label: "DISPLAY PROTOCOL", value: "Wayland" }
          ]
        },

        {
          code: "DEV // SOFTWARE",
          title: "Development Stack",
          specs: [
            { label: "LANGUAGES", value: "Python, C++" },
            { label: "FOCUS", value: "Frontend & Browser Extensions" },
            { label: "WORKFLOW", value: "AI-Assisted Development" }
          ]
        },

        {
          code: "GFX // CREATIVE",
          title: "Creative Software",
          specs: [
            { label: "IMAGE EDITING", value: "Adobe Photoshop" },
            { label: "COLOR GRADING", value: "Adobe Lightroom" },
            { label: "MOTION DESIGN", value: "Adobe After Effects" }
          ]
        }
      ]
    },

    journey: {
      index: "05 // LEARNING LOG",
      heading: "Learning Journey",
      sub:
        "An evolving path built through hands-on practice, personal projects and experimentation.",

      steps: [
        {
          step: "01",
          tag: "FOUNDATION",
          title: "Programming Fundamentals",
          desc:
            "Developing logical thinking, control flow, data structures and problem-solving skills."
        },

        {
          step: "02",
          tag: "CODING",
          title: "Python & C++",
          desc:
            "Practicing scripting, CLI programs and foundational programming exercises."
        },

        {
          step: "03",
          tag: "FRONTEND",
          title: "Frontend Development",
          desc:
            "Exploring semantic HTML, CSS layouts, responsive design and JavaScript DOM."
        },

        {
          step: "04",
          tag: "BROWSER APIs",
          title: "Browser Extensions",
          desc:
            "Learning Manifest V3, Content Scripts, Popup UI and Chrome APIs."
        },

        {
          step: "05",
          tag: "EMBEDDED",
          title: "Electronics & ESP32",
          desc:
            "Experimenting with GPIO, sensor interfacing, circuit prototyping and embedded programming."
        },

        {
          step: "06",
          tag: "CREATIVE",
          title: "Digital Imaging & Motion",
          desc:
            "Practicing image editing, color correction, compositing and motion graphics."
        },

        {
          step: "07",
          tag: "NEXT STEP",
          title: "Computer Science",
          desc:
            "Strengthening programming fundamentals and exploring Software Engineering and Computer Science."
        }
      ]
    },

    contact: {
      index: "06 // CONTACT",
      heading: "Get in Touch",
      sub: "Public contact channels and profile information.",

      labels: {
        email: "EMAIL",
        github: "GITHUB",
        location: "LOCATION"
      },

      locationValue: "Cam Đường, Lào Cai, Vietnam",
      empty: "No public contact methods configured."
    },

    footer: {
      brand: "DEEZZY — PERSONAL DIGITAL ARCHIVE",
      note:
        "Đỗ Minh Đức · Cam Đường, Lào Cai, Vietnam · Built with HTML5, CSS & Vanilla JavaScript."
    }
  }
};