/**
 * ============================================================================
 * NTB TOOLS WEB PORTAL — FILE CẤU HÌNH TRUNG TÂM (DỄ TỰ CHỈNH SỬA)
 * ============================================================================
 * Chỉ cần sửa các giá trị trong file này để đổi:
 *  - Giá bán từng gói (pricing)
 *  - Link Google Drive dự phòng (fallbackDownloads)
 *  - Thông tin liên hệ Admin / Zalo
 *  - URL Google Apps Script kết nối trực tiếp Google Sheet
 */
window.NTB_CONFIG = {
  brandName: "NTB TOOLS",
  portalSubtitle: "Commercial Portal & Tutorials",
  currentVersion: "V1",
  supportedVersions: "2020 – 2027",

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
      notes: "Bản phát hành V1 hỗ trợ trọn bộ Autodesk Revit 2020 – 2027 (39 tiện ích kết cấu, liên kết thép, cốt thép, BBS & xuất DWG)."
    },
    connector: {
      version: "V1",
      fileName: "NTB_AI_Connector_2020_2027_Setup.exe",
      sizeLabel: "36.00 MB",
      sha256: "28C489AB85FFE6694D6C3AC699C8D773603BE9AADAA3A8CB07A87883752A88DF",
      url: "downloads/NTB_AI_Connector_2020_2027_Setup.exe",
      notes: "NTB AI Connector Hub V1: Kết nối Claude Desktop & Antigravity ↔ Revit, AutoCAD, SAP2000 & ETABS. Tự động nạp add-in 2020–2027."
    }
  },

  // Thông báo chạy chữ mặc định (tự động thay bằng tin LIVE từ Google Sheet nếu có)
  defaultAnnouncements: [
    "Chào mừng đến với NTB TOOLS V1 — Bộ công cụ tự động hóa kết cấu & AI BIM cho Revit / AutoCAD 2020–2027",
    "Đăng ký tài khoản trực tuyến ngay trên web để nhận 14 ngày dùng thử miễn phí",
    "Hỗ trợ kỹ thuật & kích hoạt nhanh qua Hotline / Zalo: 0393 425 871 (Nguyễn Thành Bình)"
  ],

  // Bảng giá tham khảo — dễ dàng tự chỉnh sửa số tiền & quyền lợi bên dưới
  pricingNote: "Giá tham khảo (chỉnh sửa trực tiếp trong js/config.js) • Kích hoạt theo tài khoản Gmail & khóa máy an toàn.",
  pricing: [
    {
      id: "trial",
      name: "Dùng thử 14 ngày",
      badge: "TRẢI NGHIỆM",
      tagline: "Khám phá đầy đủ tính năng trước khi mua",
      featured: false,
      ctaType: "register",
      ctaLabel: "Đăng ký dùng thử ngay",
      prices: {
        monthly: { amount: "0đ", unit: "/ 14 ngày", note: "Tự kích hoạt tức thì" },
        yearly: { amount: "0đ", unit: "/ 14 ngày", note: "Tự kích hoạt tức thì" },
        perpetual: { amount: "0đ", unit: "/ 14 ngày", note: "Tự kích hoạt tức thì" }
      },
      features: [
        "Mở khóa dùng thử toàn bộ NTB TOOLS Revit",
        "Hỗ trợ đầy đủ Revit 2020 – 2027",
        "Kích hoạt tự động ngay sau khi đăng ký Gmail",
        "Không cần thẻ thanh toán",
        "Hỗ trợ cài đặt qua Zalo / Ultraview"
      ]
    },
    {
      id: "revit",
      name: "NTB Revit Cá nhân",
      badge: "TIÊU CHUẨN",
      tagline: "Dành cho kỹ sư kết cấu triển khai Revit hàng ngày",
      featured: false,
      ctaType: "zalo",
      ctaLabel: "Đăng ký gói Revit",
      prices: {
        monthly: { amount: "199.000đ", unit: "/ tháng", note: "Linh hoạt theo dự án" },
        yearly: { amount: "1.490.000đ", unit: "/ năm", note: "Tiết kiệm 38% (~124k/tháng)" },
        perpetual: { amount: "3.490.000đ", unit: "/ vĩnh viễn", note: "Cập nhật miễn phí dòng V1" }
      },
      features: [
        "Trọn bộ 35+ lệnh NTB TOOLS trên 1 Ribbon",
        "Grids & Levels (ETABS) + CSI Sync 2 chiều",
        "10+ liên kết thép Auto-Fit & cốt thép BTCT 3D",
        "Auto Mark, Auto Dim, bảng BBS & xuất DWG",
        "Dùng trên 1 máy (hỗ trợ đổi máy qua Admin)"
      ]
    },
    {
      id: "combo",
      name: "NTB Pro Combo + AI Hub",
      badge: "PHỔ BIẾN NHẤT",
      tagline: "Sức mạnh đầy đủ: NTB Revit + AI Connector Hub",
      featured: true,
      ctaType: "register_combo",
      ctaLabel: "Chọn gói Pro Combo",
      prices: {
        monthly: { amount: "299.000đ", unit: "/ tháng", note: "Tối ưu cho kỹ sư đa phần mềm" },
        yearly: { amount: "2.190.000đ", unit: "/ năm", note: "Tiết kiệm 39% (~182k/tháng)" },
        perpetual: { amount: "4.990.000đ", unit: "/ vĩnh viễn", note: "Bao gồm Revit + AI Hub trọn gói" }
      },
      features: [
        "Bao gồm toàn bộ tính năng gói NTB Revit",
        "Kèm NTB AI Connector Hub (Port 8085)",
        "Kết nối Claude Desktop & Antigravity AI",
        "Điều khiển Revit, AutoCAD, SAP2000 & ETABS",
        "Ưu tiên hỗ trợ kỹ thuật & cập nhật sớm nhất"
      ]
    },
    {
      id: "enterprise",
      name: "Doanh nghiệp / Team",
      badge: "TÙY BIẾN RIÊNG",
      tagline: "Giải pháp đóng gói riêng cho công ty & phòng thiết kế",
      featured: false,
      ctaType: "zalo",
      ctaLabel: "Liên hệ báo giá",
      prices: {
        monthly: { amount: "Liên hệ", unit: "", note: "Tối ưu theo số lượng seat" },
        yearly: { amount: "Liên hệ", unit: "", note: "Hợp đồng & hóa đơn linh hoạt" },
        perpetual: { amount: "Liên hệ", unit: "", note: "Tùy biến thương hiệu riêng" }
      },
      features: [
        "Cấp phát bản quyền linh hoạt nhiều máy (5–100+)",
        "Tùy biến logo, tên add-in & chuẩn công ty",
        "Viết thêm tính năng riêng theo workflow nội bộ",
        "Đào tạo triển khai trực tiếp cho team kỹ sư",
        "Kênh hỗ trợ riêng 1-1 cùng tác giả"
      ]
    }
  ]
};
