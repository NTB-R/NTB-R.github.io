/**
 * NTB TOOLS — DỮ LIỆU SONG NGỮ VI / EN CHO WEB PORTAL (CHỈNH TẠI ĐÂY)
 */
window.NTB_DATA = {
  tutorialCategories: [
    { id: "all", label: "Tất cả", label_en: "All" },
    { id: "model", label: "Mô hình & CSI", label_en: "Modeling & CSI" },
    { id: "steel", label: "Liên kết thép", label_en: "Steel Connections" },
    { id: "rebar", label: "Cốt thép BTCT", label_en: "RC Rebar" },
    { id: "drafting", label: "Mark • Dim • BBS • DWG", label_en: "Mark • Dim • BBS • DWG" },
    { id: "ai", label: "AI Hub", label_en: "AI Hub" }
  ],

  tutorials: [
    {
      id: "guide-grids",
      category: "model",
      badge: "MÔ HÌNH",
      badge_en: "MODELING",
      duration: "3 bước",
      duration_en: "3 steps",
      title: "Grids & Levels kiểu ETABS",
      title_en: "ETABS-Style Grids & Levels",
      subtitle: "Tạo hệ lưới chuẩn gốc (0,0), cao độ Story & 4 Elevation.",
      subtitle_en: "Create origin-aligned grids (0,0), story elevations & 4 views.",
      icon: "assets/icons/GridsStories.png",
      youtubeUrl: "",
      steps: [
        "Mở Grids & Levels (ETABS) → nhập nhịp Spacing hoặc tọa độ Ordinates & tầng Story.",
        "Tích tạo 4 mặt đứng Elevation để tự động ôm gọn hệ lưới.",
        "Bấm APPLY hoặc OK để đồng bộ trực tiếp vào Revit."
      ],
      steps_en: [
        "Open Grids & Levels (ETABS) → enter Spacing/Ordinates and Story heights.",
        "Check Create 4 Elevations to frame the grid extents automatically.",
        "Click APPLY or OK to synchronize directly into Revit."
      ]
    },
    {
      id: "guide-csi",
      category: "model",
      badge: "CSI SYNC",
      badge_en: "CSI SYNC",
      duration: "4 bước",
      duration_en: "3 steps",
      title: "Đồng bộ 2 chiều Revit ↔ SAP2000 / ETABS",
      title_en: "2-Way Sync: Revit ↔ SAP2000 / ETABS",
      subtitle: "Xuất/nhập khung, lưới, cao độ & tự sinh family tiết diện mới.",
      subtitle_en: "Sync frames, grids, stories & auto-generate missing section families.",
      icon: "assets/icons/CsiSync.png",
      youtubeUrl: "",
      steps: [
        "Mở song song file Revit và mô hình SAP2000 / ETABS.",
        "Chọn chiều đồng bộ trong CSI Sync (Revit → CSI hoặc CSI → Revit).",
        "Hệ thống giữ nguyên thanh không cắt vụn và tự tạo family mới nếu thiếu."
      ],
      steps_en: [
        "Open your Revit project and SAP2000 / ETABS model side by side.",
        "Choose the sync direction in CSI Sync (Revit → CSI or CSI → Revit).",
        "Members stay continuous without unintended splitting and missing sections auto-create."
      ]
    },
    {
      id: "guide-peb",
      category: "model",
      badge: "NHÀ THÉP",
      badge_en: "STEEL PEB",
      duration: "4 bước",
      duration_en: "3 steps",
      title: "Dựng nhanh Nhà thép tiền chế & Cầu trục",
      title_en: "PEB Steel Portal Frame & Crane System",
      subtitle: "Sinh khung kèo I vát, xà gồ, giằng, cửa trời, vai cột & tôn lợp.",
      subtitle_en: "Generate tapered I-frames, purlins, bracing, roof monitor, crane & cladding.",
      icon: "assets/icons/SteelFrame.png",
      youtubeUrl: "",
      steps: [
        "Mở Steel Portal Frame → nhập nhịp, bước cột, chiều cao & độ dốc mái.",
        "Pick điểm đặt (cao độ tự bám chuẩn theo Project Base Point) → bấm tạo khung.",
        "Dùng thêm Crane System & Steel Cladding để gắn dầm cầu trục và tôn lợp."
      ],
      steps_en: [
        "Launch Steel Portal Frame → configure spans, bays, eave height & roof slope.",
        "Pick placement point (base elevation binds cleanly to Project Base Point) and generate.",
        "Use Crane System & Steel Cladding to add crane girders, brackets and roofing."
      ]
    },
    {
      id: "guide-pile",
      category: "model",
      badge: "MÓNG CỌC",
      badge_en: "PILES",
      duration: "3 bước",
      duration_en: "3 steps",
      title: "Bố trí nhanh Đài cọc (MxN, 3–10 cọc)",
      title_en: "Quick Pile Foundation (MxN, 3–10 Piles)",
      subtitle: "Đặt đài + cọc tự động tại chân cột và xuất bảng tọa độ cọc.",
      subtitle_en: "Auto-place pile caps & piles at column bases and export coordinate schedules.",
      icon: "assets/icons/QuickPileFoundation.png",
      youtubeUrl: "",
      steps: [
        "Mở Quick Pile Foundation → chọn sơ đồ cọc & kích thước đài.",
        "Quét chọn chân cột hoặc pick điểm trên mặt bằng.",
        "Chạy Pile Coord. Schedule để xuất bảng tọa độ Xp, Yp, cao độ cọc."
      ],
      steps_en: [
        "Open Quick Pile Foundation → select pile layout and cap dimensions.",
        "Select column bases or pick placement points in plan view.",
        "Run Pile Coord. Schedule to export Xp, Yp, cut-off and tip elevations."
      ]
    },
    {
      id: "guide-baseplate",
      category: "steel",
      badge: "LIÊN KẾT",
      badge_en: "CONNECTIONS",
      duration: "3 bước",
      duration_en: "3 steps",
      title: "Base Plate ngàm & Nách kèo Auto-Fit",
      title_en: "Auto-Fit Base Plate & Knee Joint",
      subtitle: "Tự bám khít tiết diện, tạo bản đế, vữa grout, sườn & bulông.",
      subtitle_en: "Auto-fits member profile with end-plates, grout pad, stiffeners & anchor bolts.",
      icon: "assets/icons/BasePlate.png",
      youtubeUrl: "",
      steps: [
        "Chọn chân cột thép hoặc cặp cột–kèo trên mô hình.",
        "Mở Column Base Plate / Knee Joint (đã bật sẵn Auto-Fit).",
        "Kiểm tra hình Preview 2D rồi bấm OK tạo liên kết 3D."
      ],
      steps_en: [
        "Select steel column bases or column-rafter pairs in your Revit model.",
        "Open Column Base Plate / Knee Joint (Auto-Fit enabled automatically).",
        "Verify the 2D parametric preview and click OK to generate 3D connection plates."
      ]
    },
    {
      id: "guide-splices",
      category: "steel",
      badge: "LIÊN KẾT",
      badge_en: "CONNECTIONS",
      duration: "3 bước",
      duration_en: "3 steps",
      title: "Nối dầm, Nối cột, Đỉnh kèo & Đường hàn",
      title_en: "Splices, Ridge Apex, Fin-Plate & Welds",
      subtitle: "Đủ End-Plate, Cover-Plate, Fin-Plate, Beam-to-Concrete & Fillet Weld.",
      subtitle_en: "Complete End-Plate, Cover-Plate, Fin-Plate, Beam-to-Concrete & Fillet Weld tools.",
      icon: "assets/icons/RidgeConn.png",
      youtubeUrl: "",
      steps: [
        "Chọn 2 cấu kiện cần liên kết hoặc vị trí dầm–cột.",
        "Chọn đúng dạng liên kết trong nhóm Steel Connections.",
        "Điều chỉnh bulông / bản mã trên Preview và bấm OK."
      ],
      steps_en: [
        "Select two structural members or a beam-to-column/concrete joint.",
        "Choose the matching joint tool from the Steel Connections panel.",
        "Adjust bolt rows, plates and stiffeners on the 2D Preview and click OK."
      ]
    },
    {
      id: "guide-rebar",
      category: "rebar",
      badge: "CỐT THÉP",
      badge_en: "REBAR",
      duration: "3 bước",
      duration_en: "3 steps",
      title: "Cốt thép 3D: Dầm, Đài cọc, Móng đơn & Vách",
      title_en: "3D RC Rebar: Beams, Pile Caps, Footings & Walls",
      subtitle: "Tự bố trí thép chủ, tăng cường, đai kèm Preview 2D mặt bằng/mặt cắt.",
      subtitle_en: "Auto-place main bars, top extras & stirrups with live 2D section/plan previews.",
      icon: "assets/icons/FoundationRebar.png",
      youtubeUrl: "",
      steps: [
        "Chọn dầm, đài cọc, móng đơn hoặc vách BTCT.",
        "Nhập đường kính, bước thép & kiểm tra Preview trực quan.",
        "Bấm OK sinh thép 3D và dùng Tag Footing Section để triển khai chi tiết."
      ],
      steps_en: [
        "Select concrete beams, pile caps, isolated footings or shear walls.",
        "Configure bar diameters, spacing & inspect the 2D live preview.",
        "Click OK to place 3D rebar and tag section details automatically."
      ]
    },
    {
      id: "guide-mark-dim",
      category: "drafting",
      badge: "MARK & DIM",
      badge_en: "MARK & DIM",
      duration: "3 bước",
      duration_en: "3 steps",
      title: "Auto Mark cấu kiện & Auto Dim mặt bằng",
      title_en: "Auto Element Marking & Plan Dimensioning",
      subtitle: "Đánh số dầm/cột/cọc, tìm theo Mark & ghi chuỗi Dim tự động.",
      subtitle_en: "Number beams/columns/piles, locate by Mark & auto-dimension plans.",
      icon: "assets/icons/GridPlanDimension.png",
      youtubeUrl: "",
      steps: [
        "Chạy Beam / Column / Pile Mark để gán tên ngắn gọn chuẩn hóa.",
        "Dùng Find by Mark để tìm, isolate và zoom nhanh tới cấu kiện.",
        "Chạy Grid / Column / Footing / Pile Plan Dim để ghi kích thước mặt bằng."
      ],
      steps_en: [
        "Run Beam / Column / Pile Mark to assign clean standardized Marks.",
        "Use Find by Mark to locate, isolate and zoom straight to any element.",
        "Run Grid / Column / Footing / Pile Plan Dim for instant plan dimensions."
      ]
    },
    {
      id: "guide-schedules",
      category: "drafting",
      badge: "THỐNG KÊ",
      badge_en: "SCHEDULES",
      duration: "3 bước",
      duration_en: "3 steps",
      title: "Thống kê Thép BBS & Thép hình theo Mark",
      title_en: "Mark-Grouped Rebar BBS & Steel Weight Schedules",
      subtitle: "Có hình dạng thanh thép gọn đẹp, gom tự động & nhân số lượng theo Mark.",
      subtitle_en: "Clean rebar shape diagrams, category grouping & automatic Mark quantity multipliers.",
      icon: "assets/icons/RebarSchedule.png",
      youtubeUrl: "",
      steps: [
        "Mở Rebar Quantity Schedule hoặc Steel Weight Schedule.",
        "Chọn hạng mục (Foundation, Column, Beam, Slab, Wall…).",
        "Kiểm tra bảng gom theo Mark rồi xuất Revit Schedule hoặc CSV/Excel."
      ],
      steps_en: [
        "Open Rebar Quantity Schedule or Steel Weight Schedule.",
        "Filter structural categories (Foundation, Column, Beam, Slab, Wall…).",
        "Review Mark-grouped totals with bar shapes and export to Revit or CSV/Excel."
      ]
    },
    {
      id: "guide-sheets-dwg",
      category: "drafting",
      badge: "BẢN VẼ CAD",
      badge_en: "SHEETS & CAD",
      duration: "3 bước",
      duration_en: "3 steps",
      title: "Sheet Manager, Dịch EN⇄VI & Xuất 1 DWG",
      title_en: "Sheet Manager, EN⇄VI Translator & Single DWG Export",
      subtitle: "Đánh số/đổi tên sheet hàng loạt, dịch song ngữ & gộp xuất 1 file CAD.",
      subtitle_en: "Batch renumber/duplicate sheets, translate models & export merged clean DWGs.",
      icon: "assets/icons/ExportCad.png",
      youtubeUrl: "",
      steps: [
        "Dùng Sheet Manager để tạo, đánh số lại hoặc nhân bản sheet hàng loạt.",
        "Dùng EN ⇄ VI Translator để dịch Text Notes, Views, Sheets.",
        "Chạy Export Single DWG để xuất gộp các sheet ra 1 file AutoCAD sạch xref."
      ],
      steps_en: [
        "Use Sheet Manager to batch create, renumber or duplicate sheets.",
        "Run EN ⇄ VI Translator across Text Notes, Views and Sheet titles.",
        "Use Export Single DWG to merge selected sheets into one xref-clean CAD file."
      ]
    },
    {
      id: "guide-ai-hub",
      category: "ai",
      badge: "AI HUB",
      badge_en: "AI HUB",
      duration: "3 bước",
      duration_en: "3 steps",
      title: "Kết nối AI với Revit, AutoCAD & SAP/ETABS",
      title_en: "Connect AI to Revit, AutoCAD & SAP/ETABS",
      subtitle: "Điều khiển đa phần mềm bằng tiếng Việt qua Claude / Antigravity.",
      subtitle_en: "Control BIM & structural software using natural prompts in Claude / Antigravity.",
      icon: "assets/icons/McpServer.png",
      previewImg: "assets/hero/hub_screenshot.png",
      youtubeUrl: "",
      steps: [
        "Tắt Revit/AutoCAD/SAP rồi cài NTB_AI_Connector_2020_2027_Setup.exe.",
        "Mở NTB AI Connector Hub → đăng nhập tài khoản → kiểm tra các app Online.",
        "Mở Claude Desktop hoặc Antigravity và ra lệnh tiếng Việt trực tiếp."
      ],
      steps_en: [
        "Close Revit/AutoCAD/SAP, then run NTB_AI_Connector_2020_2027_Setup.exe.",
        "Open NTB AI Connector Hub → sign in → confirm your CAD/BIM apps show Online.",
        "Launch Claude Desktop or Antigravity and issue modeling or sync commands directly."
      ]
    }
  ],

  toolCategories: [
    { id: "all", label: "Tất cả (39)", label_en: "All (39)" },
    { id: "model", label: "Mô hình & CSI (6)", label_en: "Modeling & CSI (6)" },
    { id: "steel", label: "Liên kết thép (10)", label_en: "Steel Joints (10)" },
    { id: "marking", label: "Marking (4)", label_en: "Marking (4)" },
    { id: "dim", label: "Dimensioning (4)", label_en: "Dimensioning (4)" },
    { id: "rebar", label: "Cốt thép (5)", label_en: "Rebar (5)" },
    { id: "drafting", label: "Thống kê & Dịch (4)", label_en: "Schedules & Trans. (4)" },
    { id: "sheets", label: "Sheets & CAD (2)", label_en: "Sheets & CAD (2)" },
    { id: "utils", label: "Tiện ích & AI (4)", label_en: "Utilities & AI (4)" }
  ],

  toolsCatalog: [
    // 01 Mô hình & CSI
    { id: "grids-levels", category: "model", icon: "assets/icons/GridsStories.png", name: "Grids & Levels (ETABS)", enName: "btnDefineGridsStories", desc: "Tạo hệ lưới & tầng kiểu ETABS, sửa trực tiếp cao độ & tạo 4 Elevation.", desc_en: "ETABS-style grid & story builder with live elevation editing and 4 Elevation views.", tutorialId: "guide-grids" },
    { id: "csi-sync", category: "model", icon: "assets/icons/CsiSync.png", name: "CSI Sync (SAP/ETABS)", enName: "btnSapConnector", desc: "Đồng bộ 2 chiều Revit ↔ SAP2000/ETABS, tự tạo family tiết diện mới.", desc_en: "2-way Revit ↔ SAP2000/ETABS synchronization with automatic family creation.", tutorialId: "guide-csi" },
    { id: "steel-frame", category: "model", icon: "assets/icons/SteelFrame.png", name: "Steel Portal Frame", enName: "btnSteelFrame", desc: "Dựng nhanh nhà thép tiền chế (bám chuẩn Project Base Point).", desc_en: "Generate 3D tapered PEB steel portal frames referenced to Project Base Point.", tutorialId: "guide-peb" },
    { id: "crane-system", category: "model", icon: "assets/icons/CraneSystem.png", name: "Crane System & Brackets", enName: "btnCraneSystem", desc: "Tạo vai cột & dầm cầu trục trên các cột thép đã chọn.", desc_en: "Add crane brackets and runway girders along selected steel columns.", tutorialId: "guide-peb" },
    { id: "steel-cladding", category: "model", icon: "assets/icons/SteelCladding.png", name: "Steel Cladding & Roofing", enName: "btnSteelCladding", desc: "Lợp tôn mái, tôn lấy sáng, tôn vách & diềm tự động.", desc_en: "Place corrugated roof sheets, skylights, wall cladding and flashings.", tutorialId: "guide-peb" },
    { id: "quick-pile", category: "model", icon: "assets/icons/QuickPileFoundation.png", name: "Quick Pile Foundation", enName: "btnQuickPileFoundation", desc: "Đặt nhanh đài cọc & cọc (MxN, 3–10 cọc) tại chân cột.", desc_en: "Rapid pile cap and pile group placement (MxN, 3–10 piles) at columns.", tutorialId: "guide-pile" },

    // 02 Liên kết thép
    { id: "base-plate", category: "steel", icon: "assets/icons/BasePlate.png", name: "Column Base Plate", enName: "btnBasePlate", desc: "Chân cột thép ngàm Auto-Fit, vữa grout chuẩn, sườn & bulông neo.", desc_en: "Auto-Fit fixed column base plate with clean grout pad, stiffeners & anchor bolts.", tutorialId: "guide-baseplate" },
    { id: "knee-joint", category: "steel", icon: "assets/icons/KneeConn.png", name: "Column-Rafter Knee Joint", enName: "btnKneeConn", desc: "Liên kết nách kèo PEB (tự bật Auto-Fit), sườn & bulông cường độ cao.", desc_en: "PEB haunched knee joint (auto-fit enabled) with stiffeners & high-strength bolts.", tutorialId: "guide-baseplate" },
    { id: "ridge-apex", category: "steel", icon: "assets/icons/RidgeConn.png", name: "Ridge Apex End-Plate", enName: "btnRidgeConn", desc: "Liên kết đỉnh kèo bản mã đối đầu, sườn & bulông.", desc_en: "Symmetric ridge apex bolted end-plate connection with stiffeners.", tutorialId: "guide-splices" },
    { id: "beam-splice", category: "steel", icon: "assets/icons/BeamSplice.png", name: "Beam End-Plate Splice", enName: "btnBeamSplice", desc: "Nối dầm bản mã đầu (dầm ngang hoặc xiên), sườn & bulông.", desc_en: "Bolted end-plate beam splice supporting horizontal or sloped rafters.", tutorialId: "guide-splices" },
    { id: "col-splice", category: "steel", icon: "assets/icons/ColSplice.png", name: "Column Cover-Plate Splice", enName: "btnColumnSplice", desc: "Nối cột thép bản ốp cánh, bản ốp bụng kép & bulông.", desc_en: "Bolted steel column flange & double web cover-plate splice.", tutorialId: "guide-splices" },
    { id: "beam-cover", category: "steel", icon: "assets/icons/BeamCoverSplice.png", name: "Beam Cover-Plate Splice", enName: "btnBeamCoverSplice", desc: "Nối dầm thép bản ốp cánh, bản ốp bụng kép & bulông.", desc_en: "Bolted steel beam flange & double web cover-plate splice.", tutorialId: "guide-splices" },
    { id: "beam-fin", category: "steel", icon: "assets/icons/BeamPinConn.png", name: "Beam Web Fin-Plate", enName: "btnBeamPinConn", desc: "Liên kết khớp bản mã bụng (đơn/đôi) bắt bulông dầm phụ.", desc_en: "Single or double fin-plate pinned shear tab for secondary beams.", tutorialId: "guide-splices" },
    { id: "beam-conc", category: "steel", icon: "assets/icons/BeamConc.png", name: "Beam-to-Concrete End-Plate", enName: "btnBeamConc", desc: "Dầm thép liên kết vách/cột bê tông kèm bulông neo.", desc_en: "Steel beam-to-concrete wall/column end-plate with post-installed anchors.", tutorialId: "guide-splices" },
    { id: "beam-flange", category: "steel", icon: "assets/icons/BeamFlange.png", name: "Beam-to-Flange End-Plate", enName: "btnBeamFlange", desc: "Dầm thép bắt vào cánh cột/dầm chính bằng bản mã đầu.", desc_en: "Flush/extended end-plate connection into girder web or column flange.", tutorialId: "guide-splices" },
    { id: "fillet-weld", category: "steel", icon: "assets/icons/WeldConn.png", name: "Fillet Weld (Perimeter)", enName: "btnWeldConn", desc: "Đường hàn góc chu vi (w × h) quanh tiết diện I/H, hộp, ống.", desc_en: "3D perimeter fillet weld geometry (w × h) for I/H, box and pipe profiles.", tutorialId: "guide-splices" },

    // 03 Marking
    { id: "beam-mark", category: "marking", icon: "assets/icons/BeamName.png", name: "Beam Mark", enName: "Dagi_SetBeamNameCmd", desc: "Đánh số tự động & gán Mark cho hệ dầm theo trục lưới.", desc_en: "Auto-number beams and assign concise grid-aligned Marks.", tutorialId: "guide-mark-dim" },
    { id: "col-mark", category: "marking", icon: "assets/icons/ColumnName.png", name: "Column Mark", enName: "Dagi_SetColumnNameCmd", desc: "Đánh số tự động & gán Mark cho cột tại giao điểm lưới.", desc_en: "Auto-number columns at grid intersections with clean Marks.", tutorialId: "guide-mark-dim" },
    { id: "pile-mark", category: "marking", icon: "assets/icons/PileName.png", name: "Pile Mark", enName: "Dagi_SetPileNameCmd", desc: "Đánh số cọc móng (P1, P2…) theo đài cọc & hướng bố trí.", desc_en: "Sequentially number piles (P1, P2…) by pile cap and direction.", tutorialId: "guide-mark-dim" },
    { id: "find-mark", category: "marking", icon: "assets/icons/FindMark.png", name: "Find by Mark", enName: "Dagi_FindByMarkCmd", desc: "Tìm, cô lập & zoom thẳng tới cấu kiện theo tên Mark.", desc_en: "Search, isolate and zoom straight to structural elements by Mark.", tutorialId: "guide-mark-dim" },

    // 04 Dimensioning
    { id: "dim-grid", category: "dim", icon: "assets/icons/GridPlanDimension.png", name: "Grid Dimension", enName: "Dagi_DimensionGridPlanCmd", desc: "Tạo chuỗi kích thước liên tục cho hệ lưới trục & cao độ.", desc_en: "Generate continuous grid spacing & overall dimension chains.", tutorialId: "guide-mark-dim" },
    { id: "dim-footing", category: "dim", icon: "assets/icons/IsolatedPlanDimension.png", name: "Footing Plan Dim", enName: "Dagi_DimensionIsolatedPlanCmd", desc: "Ghi kích thước mặt bằng tự động cho móng đơn & móng băng.", desc_en: "Auto-dimension footing widths, offsets and grid ties on plans.", tutorialId: "guide-mark-dim" },
    { id: "dim-col", category: "dim", icon: "assets/icons/ColumnPlanDimension.png", name: "Column Plan Dim", enName: "Dagi_DimensionColumnPlanCmd", desc: "Ghi kích thước định vị tim/mép cột tới hệ trục lưới.", desc_en: "Dimension column center/face offsets relative to structural grids.", tutorialId: "guide-mark-dim" },
    { id: "dim-pile", category: "dim", icon: "assets/icons/PilePlanDimension.png", name: "Pile Plan Dim", enName: "Dagi_DimensionPilePlanCmd", desc: "Tự động ghi kích thước mặt bằng bố trí cọc trong đài.", desc_en: "Auto-dimension pile centers, edge distances and cap dimensions.", tutorialId: "guide-mark-dim" },

    // 05 Cốt thép
    { id: "beam-rebar", category: "rebar", icon: "assets/icons/BeamRebar.png", name: "Beam Rebar", enName: "Dagi_CreateBeamRebarCmd", desc: "Tạo thép dọc, thép tăng cường & cốt đai 3D cho dầm BTCT.", desc_en: "Create 3D longitudinal bars, top/bottom extras & stirrups for RC beams.", tutorialId: "guide-rebar" },
    { id: "pilecap-rebar", category: "rebar", icon: "assets/icons/FoundationRebar.png", name: "Pile Cap Rebar", enName: "Dagi_CreateFoundationRebarCmd", desc: "Thép 3D đài cọc kèm Preview & tự tạo mặt bằng/mặt cắt.", desc_en: "3D pile cap rebar with live preview and automatic detail views.", tutorialId: "guide-rebar" },
    { id: "footing-rebar", category: "rebar", icon: "assets/icons/IsolatedRebar.png", name: "Footing Rebar", enName: "Dagi_CreateIsolatedRebarCmd", desc: "Tạo lưới thép đáy/đỉnh & thép chờ cột cho móng đơn/băng.", desc_en: "Place 3D bottom/top mesh mats and starter dowels for footings.", tutorialId: "guide-rebar" },
    { id: "wall-rebar", category: "rebar", icon: "assets/icons/WallRebar.png", name: "Shear Wall Rebar", enName: "Dagi_CreateWallRebarCmd", desc: "Bố trí thép dọc & thép ngang 2 lớp cho vách cứng BTCT.", desc_en: "Double-layer vertical, horizontal & U-tie 3D rebar for RC shear walls.", tutorialId: "guide-rebar" },
    { id: "tag-section", category: "rebar", icon: "assets/icons/TagSectionDetailFoundation.png", name: "Tag Footing Section", enName: "Dagi_SectionDetailFoundaionCmd", desc: "Tự động gắn tag thép trên mặt cắt chi tiết móng.", desc_en: "Automatically place rebar tags in foundation section detail views.", tutorialId: "guide-rebar" },

    // 06 Thống kê & Dịch
    { id: "pile-coord", category: "drafting", icon: "assets/icons/PileCoord.png", name: "Pile Coord. Schedule", enName: "btnPiles", desc: "Xuất bảng tọa độ & cao độ cọc tự động (Xp, Yp, Cut-off, Tip).", desc_en: "Export automatic pile coordinate & elevation schedules (Xp, Yp, Cut-off, Tip).", tutorialId: "guide-pile" },
    { id: "steel-schedule", category: "drafting", icon: "assets/icons/SteelSchedule.png", name: "Steel Weight Schedule", enName: "btnSteelSchedule", desc: "Thống kê thép hình 3D, có hình dạng, gom theo Mark → CSV/Excel.", desc_en: "Structural steel takeoff with section shape sketches, grouped by Mark → CSV/Excel.", tutorialId: "guide-schedules" },
    { id: "rebar-schedule", category: "drafting", icon: "assets/icons/RebarSchedule.png", name: "Rebar Quantity Schedule", enName: "btnRebarSchedule", desc: "Thống kê BBS gom theo Category & Mark, hình dạng gọn, nhân số lượng.", desc_en: "Bar Bending Schedule grouped by Category & Mark with compact shapes & multipliers.", tutorialId: "guide-schedules" },
    { id: "envi-trans", category: "drafting", icon: "assets/icons/TranslateDict.png", name: "EN ⇄ VI Translator", enName: "Dagi_TranslateModelCmd", desc: "Dịch song ngữ Text Notes, Views, Viewports, Sheets & khung tên.", desc_en: "Bilingual EN ⇄ VI translation for Text Notes, Views, Sheets & titleblocks.", tutorialId: "guide-sheets-dwg" },

    // 07 Sheets & CAD
    { id: "sheet-manager", category: "sheets", icon: "assets/icons/SheetManager.png", name: "Sheet Manager", enName: "Dagi_SheetManagerCmd", desc: "Tạo hàng loạt, đánh số lại, đổi tên & nhân bản sheet nhanh.", desc_en: "Batch create, renumber, rename and duplicate Revit sheets quickly.", tutorialId: "guide-sheets-dwg" },
    { id: "export-dwg", category: "sheets", icon: "assets/icons/ExportCad.png", name: "Export Single DWG", enName: "Dagi_ExportCadCmd", desc: "Xuất gộp nhiều sheet Revit ra 1 file DWG sạch không dính xref.", desc_en: "Merge multiple Revit sheets into a single xref-free AutoCAD DWG.", tutorialId: "guide-sheets-dwg" },

    // 08 Tiện ích & AI
    { id: "auto-join", category: "utils", icon: "assets/icons/AutoJoin.png", name: "Auto Join Geometry", enName: "Dagi_AutoJoinElementCmd", desc: "Tự động join hình học giao nhau giữa Dầm, Cột, Sàn & Vách.", desc_en: "Automatically join intersecting beams, columns, slabs and walls.", tutorialId: "guide-grids" },
    { id: "project-cleaner", category: "utils", icon: "assets/icons/CropView.png", name: "Project Cleaner", enName: "btnProjectCleaner", desc: "Dọn dẹp View, Template, Filter, CAD/Image & Family thừa + Compact Save.", desc_en: "Purge unused Views, Templates, Filters, CAD links & Families + Compact Save.", tutorialId: "guide-grids" },
    { id: "mcp-server", category: "utils", icon: "assets/icons/McpServer.png", name: "AI Connector Hub (MCP)", enName: "btnToggleMcpServer", desc: "Kết nối Claude & Antigravity ↔ Revit (:8080), AutoCAD (:8082) & SAP/ETABS.", desc_en: "Connect Claude & Antigravity ↔ Revit (:8080), AutoCAD (:8082) & SAP/ETABS.", tutorialId: "guide-ai-hub" },
    { id: "license-mgr", category: "utils", icon: "assets/icons/Copilot.png", name: "License & Updates", enName: "Dagi_LicenseCmd", desc: "Đăng nhập tài khoản, kiểm tra bản quyền & cập nhật từ Google Drive.", desc_en: "Sign in, verify license status & install latest updates.", tutorialId: "guide-grids" }
  ],

  shareCategories: [
    { id: "all", label: "Tất cả (2)", label_en: "All (2)" },
    { id: "cad", label: "AutoCAD LISP (1)", label_en: "AutoCAD LISP (1)" },
    { id: "excel", label: "Excel VBA ↔ SAP2000 (1)", label_en: "Excel VBA ↔ SAP2000 (1)" }
  ],

  sharedTools: [
    {
      id: "bt-coordinates-lsp",
      category: "cad",
      badge: "MIỄN PHÍ • AUTOCAD LISP",
      badge_en: "FREE • AUTOCAD LISP",
      icon: "assets/icons/PileCoord.png",
      title: "Pile & Coordinate Tools (BT)",
      title_en: "Pile & Coordinate Tools (BT)",
      fileName: "(BT)COORDINATES.LSP",
      url: "downloads/share/(BT)COORDINATES.LSP",
      meta: ".LSP • Lệnh BT • 21.1 KB",
      meta_en: ".LSP • Command: BT • 21.1 KB",
      sha256: "A6192A10B9DCB53C9A1AA5F2D8E0E2D2D3523DD1538F13FC57F180CCD2232D80",
      previewImg: "assets/share/bt_coordinates_ui.png",
      summary: "Lisp AutoCAD tổng hợp 2 chế độ: xuất bảng tọa độ cọc từ Polyline (hỗ trợ hệ trục CAD/Survey & tọa độ VN2000/Project) và đánh số cọc + vẽ polyline tuyến theo 8 hướng.",
      summary_en: "All-in-one AutoCAD AutoLISP suite with 2 modes: export pile coordinate tables from a Polyline (CAD/Survey axes & raw VN2000/Project units) and batch-number piles + route polyline across 8 directions.",
      bullets: [
        "Mode 1 — Coordinate Table: Xuất bảng tọa độ PILE | Xp (M) | Yp (M) từ LWPOLYLINE; hỗ trợ hệ trục CAD/Survey & giữ nguyên tọa độ VN2000 hoặc chia 1000.",
        "Mode 2 — Pile Numbering & Route Polyline: Pick 1 cọc mẫu (CIRCLE hoặc LWPOLYLINE vuông/chữ nhật), quét vùng để đánh số P01, P02… theo 8 hướng & nối polyline tuyến.",
        "Tự lưu Prefix, Padding, Text Height, Continue start Index và hỗ trợ Undo gọn qua 1 lệnh BT duy nhất."
      ],
      bullets_en: [
        "Mode 1 — Coordinate Table: Generates PILE | Xp (M) | Yp (M) CAD tables from an LWPOLYLINE with CAD/Survey axis swap & raw VN2000 or /1000 scaling.",
        "Mode 2 — Pile Numbering & Route Polyline: Pick a sample pile (CIRCLE or square/rect LWPOLYLINE), window-select to number P01, P02… across 8 directions & draw the route polyline.",
        "Remembers Prefix, Padding, Text Height, Continue start Index with clean single-command BT execution and Undo mark."
      ],
      steps: [
        "Tải tệp (BT)COORDINATES.LSP về máy.",
        "Mở AutoCAD, gõ lệnh APPLOAD (hoặc kéo thả tệp .lsp vào vùng vẽ) để nạp Lisp.",
        "Gõ lệnh BT → chọn 'Coordinate Table (Single Polyline)' hoặc 'Pile Numbering & Route Polyline'.",
        "Chỉnh Prefix, Padding, Text Height, hệ trục/hệ tọa độ rồi bấm 'Select Objects' để chạy."
      ],
      steps_en: [
        "Download (BT)COORDINATES.LSP to your computer.",
        "In AutoCAD, run APPLOAD (or drag and drop the .lsp file into the drawing window) to load the routine.",
        "Type BT → select 'Coordinate Table (Single Polyline)' or 'Pile Numbering & Route Polyline'.",
        "Configure Prefix, Padding, Text Height and Coordinate System, then click 'Select Objects'."
      ]
    },
    {
      id: "sap2000-exchange-comb",
      category: "excel",
      badge: "MIỄN PHÍ • EXCEL VBA ↔ SAP2000",
      badge_en: "FREE • EXCEL VBA ↔ SAP2000",
      icon: "assets/icons/CsiSync.png",
      title: "SAP2000 Load Combos Exchange (Excel VBA)",
      title_en: "SAP2000 Load Combos Exchange (Excel VBA)",
      fileName: "EXCHANGECOMB.xlsm",
      url: "downloads/share/EXCHANGECOMB.xlsm",
      meta: ".XLSM • CSI OAPI • 73.6 KB",
      meta_en: ".XLSM • CSI OAPI • 73.6 KB",
      sha256: "B6E50D6BAF4EB85744C0CC7D6DA82089AA52A6ECB940867E303C228640DB4FB9",
      previewImg: "assets/share/exchangecomb_ui.png",
      summary: "File Excel Macro trao đổi 2 chiều Load Pattern, Load Type, Load Combination & Envelope trực tiếp với mô hình SAP2000 đang mở qua CSI SAP2000 API.",
      summary_en: "Excel VBA workbook for 2-way exchange of Load Patterns, Load Types, Load Combinations & Envelopes directly with an active SAP2000 model via CSI OAPI.",
      bullets: [
        "Nút IMPORT (SAP_GET_ALL): Lấy toàn bộ Load Pattern, Load Type, Envelope & hệ số Load Combination từ SAP2000 đang mở về Excel.",
        "Nút EXPORT (SAP_UPDATE_ALL): Đẩy danh sách Load Pattern, tổ hợp tải trọng & Envelope đã chỉnh sửa trên Excel ngược lại vào SAP2000.",
        "Nút GET NAME (SAP_AUTO_NAME_COMBOS): Tự động đặt tên tổ hợp rõ ràng theo hệ số tải trọng ngay trên bảng tính."
      ],
      bullets_en: [
        "IMPORT button (SAP_GET_ALL): Reads Load Patterns, Load Types, Envelopes & Combination factors from an open SAP2000 model into Excel.",
        "EXPORT button (SAP_UPDATE_ALL): Pushes edited Load Patterns, Combinations & Envelopes from Excel back into SAP2000 via CSI.SAP2000.API.",
        "GET NAME button (SAP_AUTO_NAME_COMBOS): Automatically names combinations cleanly from active load factors in the sheet."
      ],
      steps: [
        "Tải tệp EXCHANGECOMB.xlsm về máy. Nếu Windows chặn Macro tải từ web, chuột phải vào tệp → Properties → tích Unblock → OK.",
        "Mở tệp bằng Microsoft Excel và bấm Enable Content (Enable Macros).",
        "Mở song song mô hình SAP2000 cần làm việc.",
        "Bấm IMPORT để đọc tổ hợp từ SAP2000; chỉnh hệ số/Envelope trên Excel (hoặc bấm GET NAME) rồi bấm EXPORT để cập nhật lại vào SAP2000."
      ],
      steps_en: [
        "Download EXCHANGECOMB.xlsm. If Windows blocks web-downloaded macros, right-click the file → Properties → check Unblock → OK.",
        "Open EXCHANGECOMB.xlsm in Microsoft Excel and click Enable Content (Enable Macros).",
        "Open your target SAP2000 model alongside Excel.",
        "Click IMPORT to read combinations from SAP2000, edit factors/envelopes (or use GET NAME), then click EXPORT to push updates back to SAP2000."
      ]
    }
  ],

  faqs: [
    {
      q: "NTB TOOLS chạy trên các phiên bản Revit / AutoCAD nào?",
      q_en: "Which Revit and AutoCAD versions are supported?",
      a: "Hỗ trợ đầy đủ Autodesk Revit & AutoCAD 2020 – 2027 (.NET 4.8, .NET 8 và .NET 10).",
      a_en: "Full support for Autodesk Revit & AutoCAD 2020 – 2027 (.NET 4.8, .NET 8, and .NET 10)."
    },
    {
      q: "Có được dùng thử miễn phí trước khi mua không?",
      q_en: "Is there a free trial before purchasing?",
      a: "Có. Đăng ký Gmail ngay tại tab 'Tài khoản' để tự kích hoạt 14 ngày dùng thử đầy đủ tính năng.",
      a_en: "Yes. Sign up with your Gmail on the Sign In / Trial tab for an instant 14-day full trial."
    },
    {
      q: "Mỗi tài khoản dùng được trên bao nhiêu máy?",
      q_en: "How many computers can use one license?",
      a: "1 máy tại 1 thời điểm (khóa theo Machine ID). Khi đổi máy, nhắn Zalo 0393 425 871 để chuyển nhanh.",
      a_en: "1 active PC at a time (bound by Machine ID). Contact support via Zalo/email anytime to transfer PCs."
    },
    {
      q: "Có nhận tùy biến bản riêng cho công ty không?",
      q_en: "Do you offer white-label / custom tools for companies?",
      a: "Có — hỗ trợ gắn logo, đổi tên thương hiệu & viết thêm tính năng riêng theo quy trình nội bộ.",
      a_en: "Yes — we customize ribbon branding, logos, and bespoke Revit/CAD tools to match your standards."
    }
  ]
};
