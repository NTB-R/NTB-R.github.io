/**
 * ============================================================================
 * NTB TOOLS WEB PORTAL — FILE CẤU HÌNH TRUNG TÂM (DỄ TỰ CHỈNH SỬA)
 * ============================================================================
 * Chỉ cần sửa các giá trị trong file này để đổi:
 *  - Giá bán từng gói (pricing)
 *  - Link tải trực tiếp / Google Drive dự phòng (fallbackDownloads)
 *  - Thông tin liên hệ Admin / Zalo
 *  - URL Google Apps Script kết nối trực tiếp Google Sheet
 */
window.NTB_CONFIG = {
  brandName: "NTB TOOLS",
  portalSubtitle: "Commercial Portal & Tutorials",
  currentVersion: "V1",
  supportedVersions: "2020 – 2027",

  // Bộ đếm lượt / người truy cập website (tối thiểu 41 người)
  visitorCounter: {
    minCount: 41,
    baseOffset: 40,
    namespace: "ntb-r.github.io",
    key: "visits"
  },

  // Kết nối trực tiếp Google Apps Script / Google Sheet bản quyền hiện tại của NTB TOOLS
  googleScriptUrl:
    "https://script.google.com/macros/s/AKfycbz24T4boTrXynXKLmtk2rdjgs4MgUCd-rtKNCLJgyvnHwsX7rQ5FD4jfnvvKb6irbavng/exec",

  // Thông tin liên hệ & hỗ trợ kỹ thuật
  admin: {
    name: "Nguyễn Thành Bình",
    role: "Tác giả & Hỗ trợ kỹ thuật",
    phone: "0393425871",
    phoneDisplay: "0393 425 871",
    zaloUrl: "https://zalo.me/0393425871",
    linkedinUrl: "https://www.linkedin.com/in/structural0110/",
    email: "nguyenthanhbinhthu3110@gmail.com"
  },

  // Link tải trực tiếp trên web (dùng khi Google Sheet để trống hoặc chưa gắn link ngoài)
  fallbackDownloads: {
    revit: {
      version: "V1",
      fileName: "NTB_Tools_Revit_2020_2027_Setup.exe",
      sizeLabel: "35.91 MB",
      sha256: "EDD94DCE5C93A5CBF98E170A61EFF935CD8244DABB34656C4208EE85F9650A03",
      url: "downloads/NTB_Tools_Revit_2020_2027_Setup.exe",
      previewImg: "assets/hero/revit_ribbon.jpg",
      notes: "Bản phát hành V1 hỗ trợ trọn bộ Autodesk Revit 2020 – 2027 (39 tiện ích kết cấu, liên kết thép, cốt thép, BBS & xuất DWG).",
      notes_en: "V1 release supporting full Autodesk Revit 2020 – 2027 (39 structural tools: modeling, steel connections, 3D rebar, BBS & DWG export)."
    },
    connector: {
      version: "V1",
      fileName: "NTB_AI_Connector_2020_2027_Setup.exe",
      sizeLabel: "36.00 MB",
      sha256: "28C489AB85FFE6694D6C3AC699C8D773603BE9AADAA3A8CB07A87883752A88DF",
      url: "downloads/NTB_AI_Connector_2020_2027_Setup.exe",
      previewImg: "assets/hero/hub_screenshot.png",
      notes: "NTB AI Connector Hub V1: Kết nối Claude Desktop & Antigravity ↔ Revit, AutoCAD, SAP2000 & ETABS. Tự động nạp add-in 2020–2027.",
      notes_en: "NTB AI Connector Hub V1: Connects Claude Desktop & Antigravity ↔ Revit, AutoCAD, SAP2000 & ETABS. Auto-loads 2020–2027 plugins."
    }
  },

  // Thông báo chạy chữ mặc định (tự động thay bằng tin LIVE từ Google Sheet nếu có)
  defaultAnnouncements: [
    "Chào mừng đến với NTB TOOLS V1 — Bộ công cụ tự động hóa kết cấu & AI BIM cho Revit / AutoCAD 2020–2027",
    "Đăng ký tài khoản trực tuyến ngay trên web để nhận 14 ngày dùng thử miễn phí",
    "Hỗ trợ kỹ thuật & kích hoạt nhanh qua Hotline / Zalo: 0393 425 871 (Nguyễn Thành Bình)"
  ],
  defaultAnnouncements_en: [
    "Welcome to NTB TOOLS V1 — Structural BIM Automation & AI Hub for Autodesk Revit / AutoCAD 2020–2027",
    "Register online with your Gmail to activate an instant 14-day full-featured free trial",
    "Technical support & fast activation via Zalo / Hotline: +84 393 425 871 (Nguyen Thanh Binh)"
  ],

  // Bảng giá tham khảo — dễ dàng tự chỉnh sửa số tiền & quyền lợi bên dưới
  pricingNote: "Giá tham khảo (chỉnh sửa trực tiếp trong js/config.js) • Kích hoạt theo tài khoản Gmail & khóa máy an toàn.",
  pricingNote_en: "Reference pricing (USD — editable in js/config.js) • Hardware-bound licensing synchronized online via Gmail.",
  pricing: [
    {
      id: "trial",
      name: "Dùng thử 14 ngày",
      name_en: "14-Day Free Trial",
      badge: "TRẢI NGHIỆM",
      badge_en: "TRY FREE",
      tagline: "Khám phá đầy đủ tính năng trước khi mua",
      featured: false,
      ctaType: "register",
      ctaLabel: "Đăng ký dùng thử ngay",
      ctaLabel_en: "Start Free Trial",
      prices: {
        monthly: { amount: "0đ", amount_en: "$0", unit: "/ 14 ngày", unit_en: "/ 14 days", note: "Tự kích hoạt tức thì", note_en: "Instant activation" },
        yearly: { amount: "0đ", amount_en: "$0", unit: "/ 14 ngày", unit_en: "/ 14 days", note: "Tự kích hoạt tức thì", note_en: "Instant activation" },
        perpetual: { amount: "0đ", amount_en: "$0", unit: "/ 14 ngày", unit_en: "/ 14 days", note: "Tự kích hoạt tức thì", note_en: "Instant activation" }
      },
      features: [
        "Mở khóa dùng thử toàn bộ NTB TOOLS Revit",
        "Hỗ trợ đầy đủ Revit 2020 – 2027",
        "Kích hoạt tự động ngay sau khi đăng ký Gmail",
        "Không cần thẻ thanh toán",
        "Hỗ trợ cài đặt qua Zalo / Ultraview"
      ],
      features_en: [
        "Unlock all 39 NTB TOOLS Revit commands",
        "Supports Autodesk Revit 2020 – 2027",
        "Instant activation upon Gmail signup",
        "No credit card required"
      ]
    },
    {
      id: "revit",
      name: "NTB Revit Cá nhân",
      name_en: "NTB Revit Individual",
      badge: "TIÊU CHUẨN",
      badge_en: "STANDARD",
      tagline: "Dành cho kỹ sư kết cấu triển khai Revit hàng ngày",
      featured: false,
      ctaType: "zalo",
      ctaLabel: "Đăng ký gói Revit",
      ctaLabel_en: "Order Revit Plan",
      prices: {
        monthly: { amount: "199.000đ", amount_en: "$8", unit: "/ tháng", unit_en: "/ month", note: "Linh hoạt theo dự án", note_en: "Flexible per project" },
        yearly: { amount: "1.490.000đ", amount_en: "$59", unit: "/ năm", unit_en: "/ year", note: "Tiết kiệm 38% (~124k/tháng)", note_en: "Save 38% (~$4.9/mo)" },
        perpetual: { amount: "3.490.000đ", amount_en: "$139", unit: "/ vĩnh viễn", unit_en: "/ lifetime", note: "Cập nhật miễn phí dòng V1", note_en: "Free V1 minor updates" }
      },
      features: [
        "Trọn bộ 35+ lệnh NTB TOOLS trên 1 Ribbon",
        "Grids & Levels (ETABS) + CSI Sync 2 chiều",
        "10+ liên kết thép Auto-Fit & cốt thép BTCT 3D",
        "Auto Mark, Auto Dim, bảng BBS & xuất DWG",
        "Dùng trên 1 máy (hỗ trợ đổi máy qua Admin)"
      ],
      features_en: [
        "All 39 NTB TOOLS commands on 1 Ribbon",
        "ETABS Grids & Levels + 2-Way CSI Sync",
        "10+ Auto-Fit Steel Joints & 3D RC Rebar",
        "Auto Mark, Dim, BBS Schedules & DWG Export"
      ]
    },
    {
      id: "combo",
      name: "NTB Pro Combo + AI Hub",
      name_en: "NTB Pro Combo + AI Hub",
      badge: "PHỔ BIẾN NHẤT",
      badge_en: "MOST POPULAR",
      tagline: "Sức mạnh đầy đủ: NTB Revit + AI Connector Hub",
      featured: true,
      ctaType: "register_combo",
      ctaLabel: "Chọn gói Pro Combo",
      ctaLabel_en: "Choose Pro Combo",
      prices: {
        monthly: { amount: "299.000đ", amount_en: "$12", unit: "/ tháng", unit_en: "/ month", note: "Tối ưu cho kỹ sư đa phần mềm", note_en: "Best for multi-BIM workflows" },
        yearly: { amount: "2.190.000đ", amount_en: "$88", unit: "/ năm", unit_en: "/ year", note: "Tiết kiệm 39% (~182k/tháng)", note_en: "Save 39% (~$7.3/mo)" },
        perpetual: { amount: "4.990.000đ", amount_en: "$199", unit: "/ vĩnh viễn", unit_en: "/ lifetime", note: "Bao gồm Revit + AI Hub trọn gói", note_en: "Includes Revit + AI Hub" }
      },
      features: [
        "Bao gồm toàn bộ tính năng gói NTB Revit",
        "Kèm NTB AI Connector Hub (Port 8085)",
        "Kết nối Claude Desktop & Antigravity AI",
        "Điều khiển Revit, AutoCAD, SAP2000 & ETABS",
        "Ưu tiên hỗ trợ kỹ thuật & cập nhật sớm nhất"
      ],
      features_en: [
        "Includes full NTB Revit package",
        "Plus NTB AI Connector Hub (Port 8085)",
        "Claude Desktop & Antigravity AI bridge",
        "Control Revit, AutoCAD, SAP2000 & ETABS"
      ]
    },
    {
      id: "enterprise",
      name: "Doanh nghiệp / Team",
      name_en: "Enterprise / Team",
      badge: "TÙY BIẾN RIÊNG",
      badge_en: "CUSTOM EDITION",
      tagline: "Giải pháp đóng gói riêng cho công ty & phòng thiết kế",
      featured: false,
      ctaType: "zalo",
      ctaLabel: "Liên hệ báo giá",
      ctaLabel_en: "Contact for Quote",
      prices: {
        monthly: { amount: "Liên hệ", amount_en: "Contact", unit: "", unit_en: "", note: "Tối ưu theo số lượng seat", note_en: "Volume seat discounts" },
        yearly: { amount: "Liên hệ", amount_en: "Contact", unit: "", unit_en: "", note: "Hợp đồng & hóa đơn linh hoạt", note_en: "Flexible team contract" },
        perpetual: { amount: "Liên hệ", amount_en: "Contact", unit: "", unit_en: "", note: "Tùy biến thương hiệu riêng", note_en: "White-label branding option" }
      },
      features: [
        "Cấp phát bản quyền linh hoạt nhiều máy (5–100+)",
        "Tùy biến logo, tên add-in & chuẩn công ty",
        "Viết thêm tính năng riêng theo workflow nội bộ",
        "Đào tạo triển khai trực tiếp cho team kỹ sư",
        "Kênh hỗ trợ riêng 1-1 cùng tác giả"
      ],
      features_en: [
        "Flexible multi-seat licensing (5–100+ PCs)",
        "Custom company logo, ribbon & standards",
        "Bespoke Revit/CAD tools for your workflow",
        "Direct onboarding & 1-on-1 engineering support"
      ]
    }
  ]
};
