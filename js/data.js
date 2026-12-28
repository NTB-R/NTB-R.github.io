/**
 * NTB TOOLS — DỮ LIỆU GỌN GÀNG CHO WEB PORTAL (CHỈNH TẠI ĐÂY)
 */
window.NTB_DATA = {
  tutorialCategories: [
    { id: "all", label: "Tất cả" },
    { id: "model", label: "Mô hình & CSI" },
    { id: "steel", label: "Liên kết thép" },
    { id: "rebar", label: "Cốt thép BTCT" },
    { id: "drafting", label: "Mark • Dim • BBS • DWG" },
    { id: "ai", label: "AI Hub" }
  ],

  tutorials: [
    {
      id: "guide-grids",
      category: "model",
      badge: "MÔ HÌNH",
      duration: "3 bước",
      title: "Grids & Levels kiểu ETABS",
      subtitle: "Tạo hệ lưới chuẩn gốc (0,0), cao độ Story & 4 Elevation.",
      icon: "assets/icons/GridsStories.png",
      youtubeUrl: "",
      steps: [
        "Mở Grids & Levels (ETABS) → nhập nhịp Spacing hoặc tọa độ Ordinates & tầng Story.",
        "Tích tạo 4 mặt đứng Elevation để tự động ôm gọn hệ lưới.",
        "Bấm APPLY hoặc OK để đồng bộ trực tiếp vào Revit."
      ]
    },
    {
      id: "guide-csi",
      category: "model",
      badge: "CSI SYNC",
      duration: "4 bước",
      title: "Đồng bộ 2 chiều Revit ↔ SAP2000 / ETABS",
      subtitle: "Xuất/nhập khung, lưới, cao độ & tự sinh family tiết diện mới.",
      icon: "assets/icons/CsiSync.png",
      youtubeUrl: "",
      steps: [
        "Mở song song file Revit và mô hình SAP2000 / ETABS.",
        "Chọn chiều đồng bộ trong CSI Sync (Revit → CSI hoặc CSI → Revit).",
        "Hệ thống giữ nguyên thanh không cắt vụn và tự tạo family mới nếu thiếu."
      ]
    },
    {
      id: "guide-peb",
      category: "model",
      badge: "NHÀ THÉP",
      duration: "4 bước",
      title: "Dựng nhanh Nhà thép tiền chế & Cầu trục",
      subtitle: "Sinh khung kèo I vát, xà gồ, giằng, cửa trời, vai cột & tôn lợp.",
      icon: "assets/icons/SteelFrame.png",
      youtubeUrl: "",
      steps: [
        "Mở Steel Portal Frame → nhập nhịp, bước cột, chiều cao & độ dốc mái.",
        "Pick điểm đặt (cao độ tự bám chuẩn theo Project Base Point) → bấm tạo khung.",
        "Dùng thêm Crane System & Steel Cladding để gắn dầm cầu trục và tôn lợp."
      ]
    },
    {
      id: "guide-pile",
      category: "model",
      badge: "MÓNG CỌC",
      duration: "3 bước",
      title: "Bố trí nhanh Đài cọc (MxN, 3–10 cọc)",
      subtitle: "Đặt đài + cọc tự động tại chân cột và xuất bảng tọa độ cọc.",
      icon: "assets/icons/QuickPileFoundation.png",
      youtubeUrl: "",
      steps: [
        "Mở Quick Pile Foundation → chọn sơ đồ cọc & kích thước đài.",
        "Quét chọn chân cột hoặc pick điểm trên mặt bằng.",
        "Chạy Pile Coord. Schedule để xuất bảng tọa độ Xp, Yp, cao độ cọc."
      ]
    },
    {
      id: "guide-baseplate",
      category: "steel",
      badge: "LIÊN KẾT",
      duration: "3 bước",
      title: "Base Plate ngàm & Nách kèo Auto-Fit",
      subtitle: "Tự bám khít tiết diện, tạo bản đế, vữa grout, sườn & bulông.",
      icon: "assets/icons/BasePlate.png",
      youtubeUrl: "",
      steps: [
        "Chọn chân cột thép hoặc cặp cột–kèo trên mô hình.",
        "Mở Column Base Plate / Knee Joint (đã bật sẵn Auto-Fit).",
        "Kiểm tra hình Preview 2D rồi bấm OK tạo liên kết 3D."
      ]
    },
    {
      id: "guide-splices",
      category: "steel",
      badge: "LIÊN KẾT",
      duration: "3 bước",
      title: "Nối dầm, Nối cột, Đỉnh kèo & Đường hàn",
      subtitle: "Đủ End-Plate, Cover-Plate, Fin-Plate, Beam-to-Concrete & Fillet Weld.",
      icon: "assets/icons/RidgeConn.png",
      youtubeUrl: "",
      steps: [
        "Chọn 2 cấu kiện cần liên kết hoặc vị trí dầm–cột.",
        "Chọn đúng dạng liên kết trong nhóm Steel Connections.",
        "Điều chỉnh bulông / bản mã trên Preview và bấm OK."
      ]
    },
    {
      id: "guide-rebar",
      category: "rebar",
      badge: "CỐT THÉP",
      duration: "3 bước",
      title: "Cốt thép 3D: Dầm, Đài cọc, Móng đơn & Vách",
      subtitle: "Tự bố trí thép chủ, tăng cường, đai kèm Preview 2D mặt bằng/mặt cắt.",
      icon: "assets/icons/FoundationRebar.png",
      youtubeUrl: "",
      steps: [
        "Chọn dầm, đài cọc, móng đơn hoặc vách BTCT.",
        "Nhập đường kính, bước thép & kiểm tra Preview trực quan.",
        "Bấm OK sinh thép 3D và dùng Tag Footing Section để triển khai chi tiết."
      ]
    },
    {
      id: "guide-mark-dim",
      category: "drafting",
      badge: "MARK & DIM",
      duration: "3 bước",
      title: "Auto Mark cấu kiện & Auto Dim mặt bằng",
      subtitle: "Đánh số dầm/cột/cọc, tìm theo Mark & ghi chuỗi Dim tự động.",
      icon: "assets/icons/GridPlanDimension.png",
      youtubeUrl: "",
      steps: [
        "Chạy Beam / Column / Pile Mark để gán tên ngắn gọn chuẩn hóa.",
        "Dùng Find by Mark để tìm, isolate và zoom nhanh tới cấu kiện.",
        "Chạy Grid / Column / Footing / Pile Plan Dim để ghi kích thước mặt bằng."
      ]
    },
    {
      id: "guide-schedules",
      category: "drafting",
      badge: "THỐNG KÊ",
      duration: "3 bước",
      title: "Thống kê Thép BBS & Thép hình theo Mark",
      subtitle: "Có hình dạng thanh thép gọn đẹp, gom tự động & nhân số lượng theo Mark.",
      icon: "assets/icons/RebarSchedule.png",
      youtubeUrl: "",
      steps: [
        "Mở Rebar Quantity Schedule hoặc Steel Weight Schedule.",
        "Chọn hạng mục (Foundation, Column, Beam, Slab, Wall…).",
        "Kiểm tra bảng gom theo Mark rồi xuất Revit Schedule hoặc CSV/Excel."
      ]
    },
    {
      id: "guide-sheets-dwg",
      category: "drafting",
      badge: "BẢN VẼ CAD",
      duration: "3 bước",
      title: "Sheet Manager, Dịch EN⇄VI & Xuất 1 DWG",
      subtitle: "Đánh số/đổi tên sheet hàng loạt, dịch song ngữ & gộp xuất 1 file CAD.",
      icon: "assets/icons/ExportCad.png",
      youtubeUrl: "",
      steps: [
        "Dùng Sheet Manager để tạo, đánh số lại hoặc nhân bản sheet hàng loạt.",
        "Dùng EN ⇄ VI Translator để dịch Text Notes, Views, Sheets.",
        "Chạy Export Single DWG để xuất gộp các sheet ra 1 file AutoCAD sạch xref."
      ]
    },
    {
      id: "guide-ai-hub",
      category: "ai",
      badge: "AI HUB",
      duration: "3 bước",
      title: "Kết nối AI với Revit, AutoCAD & SAP/ETABS",
      subtitle: "Điều khiển đa phần mềm bằng tiếng Việt qua Claude / Antigravity.",
      icon: "assets/icons/McpServer.png",
      youtubeUrl: "",
      steps: [
        "Tắt Revit/AutoCAD/SAP rồi cài NTB_AI_Connector_2020_2027_Setup.exe.",
        "Mở NTB AI Connector Hub → đăng nhập tài khoản → kiểm tra các app Online.",
        "Mở Claude Desktop hoặc Antigravity và ra lệnh tiếng Việt trực tiếp."
      ]
    }
  ],

  toolCategories: [
    { id: "all", label: "Tất cả (39)" },
    { id: "model", label: "Mô hình & CSI (6)" },
    { id: "steel", label: "Liên kết thép (10)" },
    { id: "marking", label: "Marking (4)" },
    { id: "dim", label: "Dimensioning (4)" },
    { id: "rebar", label: "Cốt thép (5)" },
    { id: "drafting", label: "Thống kê & Dịch (4)" },
    { id: "sheets", label: "Sheets & CAD (2)" },
    { id: "utils", label: "Tiện ích & AI (4)" }
  ],

  toolsCatalog: [
    // 01 Mô hình & CSI
    { id: "grids-levels", category: "model", icon: "assets/icons/GridsStories.png", name: "Grids & Levels (ETABS)", enName: "btnDefineGridsStories", desc: "Tạo hệ lưới & tầng kiểu ETABS, sửa trực tiếp cao độ & tạo 4 Elevation.", tutorialId: "guide-grids" },
    { id: "csi-sync", category: "model", icon: "assets/icons/CsiSync.png", name: "CSI Sync (SAP/ETABS)", enName: "btnSapConnector", desc: "Đồng bộ 2 chiều Revit ↔ SAP2000/ETABS, tự tạo family tiết diện mới.", tutorialId: "guide-csi" },
    { id: "steel-frame", category: "model", icon: "assets/icons/SteelFrame.png", name: "Steel Portal Frame", enName: "btnSteelFrame", desc: "Dựng nhanh nhà thép tiền chế (bám chuẩn Project Base Point).", tutorialId: "guide-peb" },
    { id: "crane-system", category: "model", icon: "assets/icons/CraneSystem.png", name: "Crane System & Brackets", enName: "btnCraneSystem", desc: "Tạo vai cột & dầm cầu trục trên các cột thép đã chọn.", tutorialId: "guide-peb" },
    { id: "steel-cladding", category: "model", icon: "assets/icons/SteelCladding.png", name: "Steel Cladding & Roofing", enName: "btnSteelCladding", desc: "Lợp tôn mái, tôn lấy sáng, tôn vách & diềm tự động.", tutorialId: "guide-peb" },
    { id: "quick-pile", category: "model", icon: "assets/icons/QuickPileFoundation.png", name: "Quick Pile Foundation", enName: "btnQuickPileFoundation", desc: "Đặt nhanh đài cọc & cọc (MxN, 3–10 cọc) tại chân cột.", tutorialId: "guide-pile" },

    // 02 Liên kết thép
    { id: "base-plate", category: "steel", icon: "assets/icons/BasePlate.png", name: "Column Base Plate", enName: "btnBasePlate", desc: "Chân cột thép ngàm Auto-Fit, vữa grout chuẩn, sườn & bulông neo.", tutorialId: "guide-baseplate" },
    { id: "knee-joint", category: "steel", icon: "assets/icons/KneeConn.png", name: "Column-Rafter Knee Joint", enName: "btnKneeConn", desc: "Liên kết nách kèo PEB (tự bật Auto-Fit), sườn & bulông cường độ cao.", tutorialId: "guide-baseplate" },
    { id: "ridge-apex", category: "steel", icon: "assets/icons/RidgeConn.png", name: "Ridge Apex End-Plate", enName: "btnRidgeConn", desc: "Liên kết đỉnh kèo bản mã đối đầu, sườn & bulông.", tutorialId: "guide-splices" },
    { id: "beam-splice", category: "steel", icon: "assets/icons/BeamSplice.png", name: "Beam End-Plate Splice", enName: "btnBeamSplice", desc: "Nối dầm bản mã đầu (dầm ngang hoặc xiên), sườn & bulông.", tutorialId: "guide-splices" },
    { id: "col-splice", category: "steel", icon: "assets/icons/ColSplice.png", name: "Column Cover-Plate Splice", enName: "btnColumnSplice", desc: "Nối cột thép bản ốp cánh, bản ốp bụng kép & bulông.", tutorialId: "guide-splices" },
    { id: "beam-cover", category: "steel", icon: "assets/icons/BeamCoverSplice.png", name: "Beam Cover-Plate Splice", enName: "btnBeamCoverSplice", desc: "Nối dầm thép bản ốp cánh, bản ốp bụng kép & bulông.", tutorialId: "guide-splices" },
    { id: "beam-fin", category: "steel", icon: "assets/icons/BeamPinConn.png", name: "Beam Web Fin-Plate", enName: "btnBeamPinConn", desc: "Liên kết khớp bản mã bụng (đơn/đôi) bắt bulông dầm phụ.", tutorialId: "guide-splices" },
    { id: "beam-conc", category: "steel", icon: "assets/icons/BeamConc.png", name: "Beam-to-Concrete End-Plate", enName: "btnBeamConc", desc: "Dầm thép liên kết vách/cột bê tông kèm bulông neo.", tutorialId: "guide-splices" },
    { id: "beam-flange", category: "steel", icon: "assets/icons/BeamFlange.png", name: "Beam-to-Flange End-Plate", enName: "btnBeamFlange", desc: "Dầm thép bắt vào cánh cột/dầm chính bằng bản mã đầu.", tutorialId: "guide-splices" },
    { id: "fillet-weld", category: "steel", icon: "assets/icons/WeldConn.png", name: "Fillet Weld (Perimeter)", enName: "btnWeldConn", desc: "Đường hàn góc chu vi (w × h) quanh tiết diện I/H, hộp, ống.", tutorialId: "guide-splices" },

    // 03 Marking
    { id: "beam-mark", category: "marking", icon: "assets/icons/BeamName.png", name: "Beam Mark", enName: "Dagi_SetBeamNameCmd", desc: "Đánh số tự động & gán Mark cho hệ dầm theo trục lưới.", tutorialId: "guide-mark-dim" },
    { id: "col-mark", category: "marking", icon: "assets/icons/ColumnName.png", name: "Column Mark", enName: "Dagi_SetColumnNameCmd", desc: "Đánh số tự động & gán Mark cho cột tại giao điểm lưới.", tutorialId: "guide-mark-dim" },
    { id: "pile-mark", category: "marking", icon: "assets/icons/PileName.png", name: "Pile Mark", enName: "Dagi_SetPileNameCmd", desc: "Đánh số cọc móng (P1, P2…) theo đài cọc & hướng bố trí.", tutorialId: "guide-mark-dim" },
    { id: "find-mark", category: "marking", icon: "assets/icons/FindMark.png", name: "Find by Mark", enName: "Dagi_FindByMarkCmd", desc: "Tìm, cô lập & zoom thẳng tới cấu kiện theo tên Mark.", tutorialId: "guide-mark-dim" },

    // 04 Dimensioning
    { id: "dim-grid", category: "dim", icon: "assets/icons/GridPlanDimension.png", name: "Grid Dimension", enName: "Dagi_DimensionGridPlanCmd", desc: "Tạo chuỗi kích thước liên tục cho hệ lưới trục & cao độ.", tutorialId: "guide-mark-dim" },
    { id: "dim-footing", category: "dim", icon: "assets/icons/IsolatedPlanDimension.png", name: "Footing Plan Dim", enName: "Dagi_DimensionIsolatedPlanCmd", desc: "Ghi kích thước mặt bằng tự động cho móng đơn & móng băng.", tutorialId: "guide-mark-dim" },
    { id: "dim-col", category: "dim", icon: "assets/icons/ColumnPlanDimension.png", name: "Column Plan Dim", enName: "Dagi_DimensionColumnPlanCmd", desc: "Ghi kích thước định vị tim/mép cột tới hệ trục lưới.", tutorialId: "guide-mark-dim" },
    { id: "dim-pile", category: "dim", icon: "assets/icons/PilePlanDimension.png", name: "Pile Plan Dim", enName: "Dagi_DimensionPilePlanCmd", desc: "Tự động ghi kích thước mặt bằng bố trí cọc trong đài.", tutorialId: "guide-mark-dim" },

    // 05 Cốt thép
    { id: "beam-rebar", category: "rebar", icon: "assets/icons/BeamRebar.png", name: "Beam Rebar", enName: "Dagi_CreateBeamRebarCmd", desc: "Tạo thép dọc, thép tăng cường & cốt đai 3D cho dầm BTCT.", tutorialId: "guide-rebar" },
    { id: "pilecap-rebar", category: "rebar", icon: "assets/icons/FoundationRebar.png", name: "Pile Cap Rebar", enName: "Dagi_CreateFoundationRebarCmd", desc: "Thép 3D đài cọc kèm Preview & tự tạo mặt bằng/mặt cắt.", tutorialId: "guide-rebar" },
    { id: "footing-rebar", category: "rebar", icon: "assets/icons/IsolatedRebar.png", name: "Footing Rebar", enName: "Dagi_CreateIsolatedRebarCmd", desc: "Tạo lưới thép đáy/đỉnh & thép chờ cột cho móng đơn/băng.", tutorialId: "guide-rebar" },
    { id: "wall-rebar", category: "rebar", icon: "assets/icons/WallRebar.png", name: "Shear Wall Rebar", enName: "Dagi_CreateWallRebarCmd", desc: "Bố trí thép dọc & thép ngang 2 lớp cho vách cứng BTCT.", tutorialId: "guide-rebar" },
    { id: "tag-section", category: "rebar", icon: "assets/icons/TagSectionDetailFoundation.png", name: "Tag Footing Section", enName: "Dagi_SectionDetailFoundaionCmd", desc: "Tự động gắn tag thép trên mặt cắt chi tiết móng.", tutorialId: "guide-rebar" },

    // 06 Thống kê & Dịch
    { id: "pile-coord", category: "drafting", icon: "assets/icons/PileCoord.png", name: "Pile Coord. Schedule", enName: "btnPiles", desc: "Xuất bảng tọa độ & cao độ cọc tự động (Xp, Yp, Cut-off, Tip).", tutorialId: "guide-pile" },
    { id: "steel-schedule", category: "drafting", icon: "assets/icons/SteelSchedule.png", name: "Steel Weight Schedule", enName: "btnSteelSchedule", desc: "Thống kê thép hình 3D, có hình dạng, gom theo Mark → CSV/Excel.", tutorialId: "guide-schedules" },
    { id: "rebar-schedule", category: "drafting", icon: "assets/icons/RebarSchedule.png", name: "Rebar Quantity Schedule", enName: "btnRebarSchedule", desc: "Thống kê BBS gom theo Category & Mark, hình dạng gọn, nhân số lượng.", tutorialId: "guide-schedules" },
    { id: "envi-trans", category: "drafting", icon: "assets/icons/TranslateDict.png", name: "EN ⇄ VI Translator", enName: "Dagi_TranslateModelCmd", desc: "Dịch song ngữ Text Notes, Views, Viewports, Sheets & khung tên.", tutorialId: "guide-sheets-dwg" },

    // 07 Sheets & CAD
    { id: "sheet-manager", category: "sheets", icon: "assets/icons/SheetManager.png", name: "Sheet Manager", enName: "Dagi_SheetManagerCmd", desc: "Tạo hàng loạt, đánh số lại, đổi tên & nhân bản sheet nhanh.", tutorialId: "guide-sheets-dwg" },
    { id: "export-dwg", category: "sheets", icon: "assets/icons/ExportCad.png", name: "Export Single DWG", enName: "Dagi_ExportCadCmd", desc: "Xuất gộp nhiều sheet Revit ra 1 file DWG sạch không dính xref.", tutorialId: "guide-sheets-dwg" },

    // 08 Tiện ích & AI
    { id: "auto-join", category: "utils", icon: "assets/icons/AutoJoin.png", name: "Auto Join Geometry", enName: "Dagi_AutoJoinElementCmd", desc: "Tự động join hình học giao nhau giữa Dầm, Cột, Sàn & Vách.", tutorialId: "guide-grids" },
    { id: "project-cleaner", category: "utils", icon: "assets/icons/CropView.png", name: "Project Cleaner", enName: "btnProjectCleaner", desc: "Dọn dẹp View, Template, Filter, CAD/Image & Family thừa + Compact Save.", tutorialId: "guide-grids" },
    { id: "mcp-server", category: "utils", icon: "assets/icons/McpServer.png", name: "AI Connector Hub (MCP)", enName: "btnToggleMcpServer", desc: "Kết nối Claude & Antigravity ↔ Revit (:8080), AutoCAD (:8082) & SAP/ETABS.", tutorialId: "guide-ai-hub" },
    { id: "license-mgr", category: "utils", icon: "assets/icons/Copilot.png", name: "License & Updates", enName: "Dagi_LicenseCmd", desc: "Đăng nhập tài khoản, kiểm tra bản quyền & cập nhật từ Google Drive.", tutorialId: "guide-grids" }
  ],

  faqs: [
    {
      q: "NTB TOOLS chạy trên các phiên bản Revit / AutoCAD nào?",
      a: "Hỗ trợ đầy đủ Autodesk Revit & AutoCAD 2020 – 2027 (.NET 4.8, .NET 8 và .NET 10)."
    },
    {
      q: "Có được dùng thử miễn phí trước khi mua không?",
      a: "Có. Đăng ký Gmail ngay tại tab 'Tài khoản' để tự kích hoạt 14 ngày dùng thử đầy đủ tính năng."
    },
    {
      q: "Mỗi tài khoản dùng được trên bao nhiêu máy?",
      a: "1 máy tại 1 thời điểm (khóa theo Machine ID). Khi đổi máy, nhắn Zalo 0393 425 871 để chuyển nhanh."
    },
    {
      q: "Có nhận tùy biến bản riêng cho công ty không?",
      a: "Có — hỗ trợ gắn logo, đổi tên thương hiệu & viết thêm tính năng riêng theo quy trình nội bộ."
    }
  ]
};
