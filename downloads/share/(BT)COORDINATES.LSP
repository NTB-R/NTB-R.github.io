;;======================================================================
;; PROGRAM: PILE & COORDINATE SUITE (ALL-IN-ONE: B1 / B5)
;; SUPPORT: Thanh Binh
;; EMAIL  : nguyenthanhbinhthu3110@gmail.com
;; COMMAND: BT (1 lenh duy nhat)
;;======================================================================

;; Khoi tao bien toan cuc dung chung cho ca 2 che do
(if (null *global_BT_mode*)       (setq *global_BT_mode* "0"))       ; 0: B1, 1: B5
(if (null *global_BT_prefix*)     (setq *global_BT_prefix* "P"))
(if (null *global_BT_startIndex*) (setq *global_BT_startIndex* 1))
(if (null *global_BT_contIndex*)  (setq *global_BT_contIndex* "0"))  ; 0: Unchecked (reset 1), 1: Checked (continue)
(if (null *global_BT_numDigits*)  (setq *global_BT_numDigits* 2))
(if (null *global_BT_txtH*)       (setq *global_BT_txtH* 2.5))
(if (null *global_BT_coordSys*)   (setq *global_BT_coordSys* "0"))   ; 0: CAD, 1: Survey
(if (null *global_BT_unit*)       (setq *global_BT_unit* "0"))       ; 0: VN2000, 1: Project
(if (null *global_BT_placeText*)  (setq *global_BT_placeText* "0"))  ; 0: No, 1: Yes
(if (null *global_BT_sortOpt*)    (setq *global_BT_sortOpt* "1"))    ; 1..8

(defun c:BT (/ *error* acadObj doc ms oldos oldcmd olddyn
               dclFile f dclID dclStatus sortLabels _UpdateUI
               mode prefix startIndex contIndex numDigits txtH
               coordSys unitChoice placeText sortOpt
               ;; Helper functions
               _PadName _GetRectInfo _GroupAndSort _CreateTableAndText
               _Run_B1 _Run_B5)

  (vl-load-com)

  ;;========================================
  ;; THONG TIN HO TRO
  ;;========================================
  (setq *BT_Author* "Support: Thanh Binh | Email: nguyenthanhbinhthu3110@gmail.com")

  ;;========================================
  ;; CAC HAM HO TRO DUNG CHUNG
  ;;========================================
  (defun _PadName (pfx num digits / s)
    (setq s (itoa num))
    (while (< (strlen s) digits)
      (setq s (strcat "0" s))
    )
    (strcat pfx s)
  )

  (defun _GetRectInfo (obj / minPt maxPt p1 p2 dx dy cx cy diag)
    (vla-GetBoundingBox obj 'minPt 'maxPt)
    (setq p1 (vlax-safearray->list minPt))
    (setq p2 (vlax-safearray->list maxPt))
    (setq dx (abs (- (car p2) (car p1))))
    (setq dy (abs (- (cadr p2) (cadr p1))))
    (setq cx (* 0.5 (+ (car p1) (car p2))))
    (setq cy (* 0.5 (+ (cadr p1) (cadr p2))))
    (setq diag (sqrt (+ (* dx dx) (* dy dy))))
    (list (list cx cy 0.0) (* 0.5 (min dx dy)) diag)
  )

  ;; Gom nhom theo cot/hang truoc roi moi sort trong nhom (tranh loi thu tu)
  (defun _GroupAndSort (lst opt tolX tolY / byRow primaryDesc secondaryDesc
                        tol sortedByPrimary groups curGroup curKey item key result)
    ;; opt:
    ;; 1: L->R, then Top->Down  (nhom theo X tang, trong nhom Y giam)
    ;; 2: L->R, then Down->Top  (nhom theo X tang, trong nhom Y tang)
    ;; 3: R->L, then Top->Down  (nhom theo X giam, trong nhom Y giam)
    ;; 4: R->L, then Down->Top  (nhom theo X giam, trong nhom Y tang)
    ;; 5: Top->Down, then L->R  (nhom theo Y giam, trong nhom X tang)
    ;; 6: Top->Down, then R->L  (nhom theo Y giam, trong nhom X giam)
    ;; 7: Down->Top, then L->R  (nhom theo Y tang, trong nhom X tang)
    ;; 8: Down->Top, then R->L  (nhom theo Y tang, trong nhom X giam)
    (setq byRow (member opt '("5" "6" "7" "8")))
    (setq primaryDesc (member opt '("3" "4" "5" "6")))
    (setq secondaryDesc (member opt '("1" "3" "6" "8")))
    (setq tol (if byRow tolY tolX))

    ;; Buoc 1: Sort theo truc chinh (nhom cot/hang)
    (setq sortedByPrimary
      (vl-sort lst
        (function
          (lambda (a b / va vb)
            (setq va (if byRow (cadadr a) (car (cadr a))))
            (setq vb (if byRow (cadadr b) (car (cadr b))))
            (if primaryDesc (> va vb) (< va vb))
          )
        )
      )
    )

    ;; Buoc 2: Tach thanh cac nhom theo dung sai
    (setq groups nil curGroup nil curKey nil)
    (foreach item sortedByPrimary
      (setq key (if byRow (cadadr item) (car (cadr item))))
      (if (or (null curGroup) (> (abs (- key curKey)) tol))
        (progn
          (if curGroup (setq groups (cons curGroup groups)))
          (setq curGroup (list item))
          (setq curKey key)
        )
        (setq curGroup (cons item curGroup))
      )
    )
    (if curGroup (setq groups (cons curGroup groups)))
    (setq groups (reverse groups))

    ;; Buoc 3: Sort tung nhom theo truc phu roi noi lai
    (setq result nil)
    (foreach grp groups
      (setq grp
        (vl-sort grp
          (function
            (lambda (a b / va vb)
              (setq va (if byRow (car (cadr a)) (cadadr a)))
              (setq vb (if byRow (car (cadr b)) (cadadr b)))
              (if secondaryDesc (> va vb) (< va vb))
            )
          )
        )
      )
      (setq result (append result grp))
    )
    result
  )

  (defun _CreateTableAndText (ptList insPtUCS startNum / hRowH dRowH colW0 colW1 colW2
                              numRows numCols tbl r c row currNum
                              ptPair wcsPt ucsPt itemX itemY strX strY pName)
    (setq hRowH (* txtH 2.5))
    (setq dRowH (* txtH 2.0))
    (setq colW0 (* txtH 7.0))
    (setq colW1 (* txtH 15.0))
    (setq colW2 (* txtH 15.0))

    (setq numRows (+ (length ptList) 1))
    (setq numCols 3)

    (setq tbl (vla-addtable ms (vlax-3d-point (trans insPtUCS 1 0)) numRows numCols dRowH colW1))
    (vla-put-RegenerateTableSuppressed tbl :vlax-true)
    (vl-catch-all-apply 'vla-unmergecells (list tbl 0 0 0 (1- numCols)))

    (vla-setcolumnwidth tbl 0 colW0)
    (vla-setcolumnwidth tbl 1 colW1)
    (vla-setcolumnwidth tbl 2 colW2)

    (vla-setrowheight tbl 0 hRowH)
    (setq r 1)
    (while (< r numRows)
      (vla-setrowheight tbl r dRowH)
      (setq r (1+ r))
    )

    (vla-settext tbl 0 0 "PILE")
    (vla-settext tbl 0 1 "Xp\n(M)")
    (vla-settext tbl 0 2 "Yp\n(M)")

    (setq row 1)
    (setq currNum startNum)

    (foreach ptPair ptList
      (setq wcsPt (car ptPair))
      (setq ucsPt (cadr ptPair))

      (if (= coordSys "1")
        (setq itemX (cadr ucsPt) itemY (car ucsPt))
        (setq itemX (car ucsPt)  itemY (cadr ucsPt))
      )

      (if (= unitChoice "0")
        (setq strX (rtos itemX 2 3) strY (rtos itemY 2 3))
        (setq strX (rtos (/ itemX 1000.0) 2 3) strY (rtos (/ itemY 1000.0) 2 3))
      )

      (setq pName (_PadName prefix currNum numDigits))

      (vla-settext tbl row 0 pName)
      (vla-settext tbl row 1 strX)
      (vla-settext tbl row 2 strY)

      (if (= placeText "1")
        (entmake
          (list
            '(0 . "TEXT")
            (cons 8 (getvar "CLAYER"))
            (cons 10 wcsPt)
            (cons 11 wcsPt)
            (cons 40 txtH)
            (cons 1 pName)
            '(72 . 1)
            '(73 . 2)
          )
        )
      )

      (setq row (1+ row))
      (setq currNum (1+ currNum))
    )

    (setq r 0)
    (while (< r numRows)
      (setq c 0)
      (while (< c numCols)
        (vla-setcellalignment tbl r c acMiddleCenter)
        (vl-catch-all-apply 'vla-setcelltextheight (list tbl r c (if (= r 0) (* txtH 1.1) txtH)))
        (setq c (1+ c))
      )
      (setq r (1+ r))
    )

    (vla-put-RegenerateTableSuppressed tbl :vlax-false)
    currNum
  )

  ;;========================================
  ;; CHE DO B1: 1 POLYLINE -> TABLE
  ;;========================================
  (defun _Run_B1 (/ ss ent entObj coords elev i ocsPt wcsPt ucsPt ptsList ptPlacement nextIdx)
    (prompt "\n[Coordinate Table] Select Polyline (LWPOLYLINE) route: ")
    (setq ss (ssget ":S" '((0 . "LWPOLYLINE"))))
    (if (null ss)
      (prompt "\nNo Polyline selected.")
      (progn
        (setq ent    (ssname ss 0))
        (setq entObj (vlax-ename->vla-object ent))
        (setq coords (vlax-get entObj 'Coordinates))
        (setq elev   (vlax-get entObj 'Elevation))

        (setq ptsList nil i 0)
        (while (< i (length coords))
          (setq ocsPt (list (nth i coords) (nth (1+ i) coords) elev))
          (setq wcsPt (trans ocsPt ent 0))
          (setq ucsPt (trans wcsPt 0 1))
          (setq ptsList (cons (list wcsPt ucsPt) ptsList))
          (setq i (+ i 2))
        )
        (setq ptsList (reverse ptsList))

        (setq ptPlacement (getpoint "\nSpecify insertion point for Coordinate Table: "))
        (if (null ptPlacement)
          (prompt "\nTable placement cancelled.")
          (progn
            (setvar "OSMODE" 0)
            (setq ms (vla-get-modelspace doc))
            (setq nextIdx (_CreateTableAndText ptsList ptPlacement startIndex))
            (if (= contIndex "1")
              (setq *global_BT_startIndex* nextIdx)
              (setq *global_BT_startIndex* 1)
            )
            (setvar "OSMODE" oldos)
            (vla-regen doc acActiveViewport)
            (prompt (strcat "\n[Success]: Created coordinate table for " (itoa (length ptsList)) " points (Units: M)."))
          )
        )
      )
    )
  )

  ;;========================================
  ;; CHE DO B5: DANH SO COC & VE PLINE TUYEN
  ;;========================================
  (defun _Run_B5 (/ sampleEnt sampleEd sampleType sampleLayer sampleSize sampleRad
                    rectInfo tolY tolX ss i ent ed curRad curSize centerPt lst sortedLst
                    currNum textHeight newStr)
    (setq sampleEnt (car (entsel "\n[Pile Numbering] Select sample pile (CIRCLE or SQUARE/RECT LWPOLYLINE): ")))
    (cond
      ((null sampleEnt) (prompt "\nNo entity selected."))
      ((not (wcmatch (cdr (assoc 0 (entget sampleEnt))) "CIRCLE,LWPOLYLINE"))
       (prompt "\nSelected entity is not a CIRCLE or LWPOLYLINE."))
      (t
        (setq sampleEd    (entget sampleEnt))
        (setq sampleType  (cdr (assoc 0 sampleEd)))
        (setq sampleLayer (cdr (assoc 8 sampleEd)))
        (if (= sampleType "CIRCLE")
          (setq sampleRad (cdr (assoc 40 sampleEd)) sampleSize sampleRad)
          (progn
            (setq rectInfo   (_GetRectInfo (vlax-ename->vla-object sampleEnt)))
            (setq sampleRad  (cadr rectInfo))
            (setq sampleSize (caddr rectInfo))
          )
        )

        ;; Dung sai nho de tranh gom nham cac coc lech nhau thanh 1 cot/hang
        (setq tolY (* sampleRad 0.2))
        (setq tolX (* sampleRad 0.2))

        (prompt (strcat "\nSelect boundary window containing matching " sampleType " piles: "))
        (setq ss (ssget (list (cons 0 sampleType) (cons 8 sampleLayer))))
        (if ss
          (progn
            (setq lst '() i 0)
            (while (< i (sslength ss))
              (setq ent (ssname ss i) ed (entget ent))
              (if (= sampleType "CIRCLE")
                (if (equal (cdr (assoc 40 ed)) sampleSize (* sampleSize 0.01))
                  (setq lst (cons (list ent (cdr (assoc 10 ed))) lst))
                )
                (progn
                  (setq rectInfo (_GetRectInfo (vlax-ename->vla-object ent)))
                  (if (equal (caddr rectInfo) sampleSize (* sampleSize 0.01))
                    (setq lst (cons (list ent (car rectInfo)) lst))
                  )
                )
              )
              (setq i (1+ i))
            )

            (if (null lst)
              (prompt (strcat "\nNo matching " sampleType " piles found."))
              (progn
                (setq sortedLst (_GroupAndSort lst sortOpt tolX tolY))

                (if (>= (length sortedLst) 2)
                  (entmake
                    (append
                      (list '(0 . "LWPOLYLINE") '(100 . "AcDbEntity") (cons 8 sampleLayer)
                            '(100 . "AcDbPolyline") (cons 90 (length sortedLst)) '(70 . 0))
                      (mapcar '(lambda (item) (cons 10 (list (car (cadr item)) (cadr (cadr item))))) sortedLst)
                    )
                  )
                )

                (setq currNum startIndex)
                (setq textHeight (if (> txtH 0.0) txtH (max (* sampleRad 0.6) 1.0)))
                (foreach item sortedLst
                  (setq centerPt (cadr item))
                  (setq newStr (_PadName prefix currNum numDigits))
                  (entmake
                    (list '(0 . "TEXT") (cons 8 sampleLayer) (cons 10 centerPt) (cons 11 centerPt)
                          (cons 40 textHeight) (cons 1 newStr) '(72 . 1) '(73 . 2))
                  )
                  (setq currNum (1+ currNum))
                )

                ;; Chi giu va tang tiep neu nguoi dung co tick o Continue start Index
                (if (= contIndex "1")
                  (setq *global_BT_startIndex* currNum)
                  (setq *global_BT_startIndex* 1)
                )

                (vla-regen doc acActiveViewport)
                (prompt (strcat "\n[Success]: Numbered " (itoa (length sortedLst)) " piles."
                                (if (= contIndex "1")
                                  (strcat " Next index: " (itoa currNum))
                                  " Start Index reset to 1."
                                )))
              )
            )
          )
          (prompt "\nNo valid pile objects selected.")
        )
      )
    )
  )

  ;;========================================
  ;; XU LY LOI, UNDO & TAT DYNMODE
  ;;========================================
  (setq acadObj (vlax-get-acad-object))
  (setq doc (vla-get-activedocument acadObj))
  (vla-startundomark doc)
  (setq oldos  (getvar "OSMODE")
        oldcmd (getvar "CMDECHO")
        olddyn (getvar "DYNMODE"))

  (defun *error* (msg)
    (if (and dclFile (findfile dclFile)) (vl-file-delete dclFile))
    (if oldos  (setvar "OSMODE" oldos))
    (if oldcmd (setvar "CMDECHO" oldcmd))
    (if olddyn (setvar "DYNMODE" olddyn))
    (vla-endundomark doc)
    (if (and msg (not (wcmatch (strcase msg) "*BREAK*,*CANCEL*,*EXIT*")))
      (princ (strcat "\n[Error]: " msg))
    )
    (princ)
  )
  (setvar "CMDECHO" 0)
  (setvar "DYNMODE" 0)

  ;; Danh sach huong danh so: 1-4 uu tien cot (L<->R), 5-8 uu tien hang (Top<->Down)
  (setq sortLabels '(
    "1: L -> R, then Top -> Down"
    "2: L -> R, then Down -> Top"
    "3: R -> L, then Top -> Down"
    "4: R -> L, then Down -> Top"
    "5: Top -> Down, then L -> R"
    "6: Top -> Down, then R -> L"
    "7: Down -> Top, then L -> R"
    "8: Down -> Top, then R -> L"
  ))

  ;;========================================
  ;; HIEN BANG DCL (CHAY 1 LAN ROI THOAT)
  ;;========================================
  (setq dclFile (vl-filename-mktemp "bt_suite" nil ".dcl"))
  (setq f (open dclFile "w"))
  (write-line "BT_Dialog : dialog {" f)
  (write-line "  label = \"PILE & COORDINATE TOOLS (BT)\";" f)
  (write-line "  : boxed_column {" f)
  (write-line "    label = \"1. Operation Mode\";" f)
  (write-line "    : popup_list { key = \"pl_mode\"; label = \"Select Tool:\"; width = 40; }" f)
  (write-line "  }" f)
  (write-line "  : boxed_column {" f)
  (write-line "    label = \"2. Common Annotation Settings\";" f)
  (write-line "    : row {" f)
  (write-line "      : edit_box { key = \"eb_prefix\"; label = \"Prefix:\"; edit_width = 10; }" f)
  (write-line "      : edit_box { key = \"eb_start\"; label = \"Start Index:\"; edit_width = 8; }" f)
  (write-line "    }" f)
  (write-line "    : row {" f)
  (write-line "      : edit_box { key = \"eb_digits\"; label = \"Padding (2 -> 01):\"; edit_width = 10; }" f)
  (write-line "      : edit_box { key = \"eb_txth\"; label = \"Text Height:\"; edit_width = 8; }" f)
  (write-line "    }" f)
  (write-line "    : toggle { key = \"tg_contindex\"; label = \"Continue start Index\"; }" f)
  (write-line "  }" f)
  (write-line "  : boxed_column {" f)
  (write-line "    label = \"3. Table & Coordinate Settings\";" f)
  (write-line "    : popup_list { key = \"pl_coordsys\"; label = \"Axis System:\"; width = 40; }" f)
  (write-line "    : popup_list { key = \"pl_unit\"; label = \"Coordinate System:\"; width = 40; }" f)
  (write-line "    : toggle { key = \"tg_placetext\"; label = \"Place Pile Labels (Text) at Coordinates\"; }" f)
  (write-line "  }" f)
  (write-line "  : boxed_column {" f)
  (write-line "    label = \"4. Numbering Order (B5)\";" f)
  (write-line "    : popup_list { key = \"pl_sort\"; label = \"Direction:\"; width = 40; }" f)
  (write-line "  }" f)
  (write-line "  : text { key = \"txt_author\"; alignment = centered; }" f)
  (write-line "  : row {" f)
  (write-line "    : spacer { width = 1; }" f)
  (write-line "    : button { key = \"accept\"; label = \"Select Objects\"; is_default = true; width = 16; }" f)
  (write-line "    : button { key = \"cancel\"; label = \"Close\"; is_cancel = true; width = 12; }" f)
  (write-line "  }" f)
  (write-line "}" f)
  (close f)

  (setq dclID (load_dialog dclFile))
  (if (not (new_dialog "BT_Dialog" dclID))
    (progn
      (if (findfile dclFile) (vl-file-delete dclFile))
      (prompt "\n[Error]: Unable to load DCL dialog.")
    )
    (progn
      ;; Nap danh sach
      (start_list "pl_mode")
      (add_list "Coordinate Table (Single Polyline)")
      (add_list "Pile Numbering & Route Polyline")
      (end_list)

      (start_list "pl_coordsys")
      (add_list "CAD Standard (X = X, Y = Y)")
      (add_list "Survey / Geodetic (X = Y_cad, Y = X_cad)")
      (end_list)

      (start_list "pl_unit")
      (add_list "VN2000 (Keep Raw: e.g. 1307868.318)")
      (add_list "Project (Divided by 1000: e.g. 1307.868)")
      (end_list)

      (start_list "pl_sort")
      (mapcar 'add_list sortLabels)
      (end_list)

      ;; Neu khong tick Continue start Index thi luon reset Start Index ve 1
      (if (/= *global_BT_contIndex* "1")
        (setq *global_BT_startIndex* 1)
      )

      ;; Gan gia tri mac dinh
      (set_tile "pl_mode"      *global_BT_mode*)
      (set_tile "eb_prefix"    *global_BT_prefix*)
      (set_tile "eb_start"     (itoa *global_BT_startIndex*))
      (set_tile "eb_digits"    (itoa *global_BT_numDigits*))
      (set_tile "eb_txth"      (rtos *global_BT_txtH* 2 2))
      (set_tile "tg_contindex" *global_BT_contIndex*)
      (set_tile "pl_coordsys"  *global_BT_coordSys*)
      (set_tile "pl_unit"      *global_BT_unit*)
      (set_tile "tg_placetext" *global_BT_placeText*)
      (set_tile "pl_sort"      (itoa (1- (atoi *global_BT_sortOpt*))))
      (set_tile "txt_author"   *BT_Author*)

      ;; Ham khoa/mo UI theo che do
      (defun _UpdateUI (/ m)
        (setq m (get_tile "pl_mode"))
        (if (= m "1")
          (progn ; Pile Numbering mode
            (mode_tile "pl_coordsys" 1)
            (mode_tile "pl_unit" 1)
            (mode_tile "tg_placetext" 1)
            (mode_tile "pl_sort" 0)
          )
          (progn ; Coordinate Table mode
            (mode_tile "pl_coordsys" 0)
            (mode_tile "pl_unit" 0)
            (mode_tile "tg_placetext" 0)
            (mode_tile "pl_sort" 1)
          )
        )
      )
      (_UpdateUI)

      (action_tile "pl_mode" "(_UpdateUI)")
      (action_tile "accept"
        (strcat
          "(setq mode       (get_tile \"pl_mode\"))"
          "(setq prefix     (get_tile \"eb_prefix\"))"
          "(setq startIndex (atoi (get_tile \"eb_start\")))"
          "(setq contIndex  (get_tile \"tg_contindex\"))"
          "(setq numDigits  (atoi (get_tile \"eb_digits\")))"
          "(setq txtH       (atof (get_tile \"eb_txth\")))"
          "(setq coordSys   (get_tile \"pl_coordsys\"))"
          "(setq unitChoice (get_tile \"pl_unit\"))"
          "(setq placeText  (get_tile \"tg_placetext\"))"
          "(setq sortOpt    (itoa (1+ (atoi (get_tile \"pl_sort\")))))"
          "(done_dialog 1)"
        )
      )
      (action_tile "cancel" "(done_dialog 0)")

      (setq dclStatus (start_dialog))
      (unload_dialog dclID)
      (if (findfile dclFile) (vl-file-delete dclFile))

      ;; Thuc thi 1 lan roi thoat
      (if (= dclStatus 1)
        (progn
          (if (or (= prefix "") (null prefix)) (setq prefix "P"))
          (if (< startIndex 1)  (setq startIndex 1))
          (if (<= numDigits 0)  (setq numDigits 2))
          (if (<= txtH 0.0)     (setq txtH 2.5))

          (setq *global_BT_mode*       mode
                *global_BT_prefix*     prefix
                *global_BT_contIndex*  contIndex
                *global_BT_numDigits*  numDigits
                *global_BT_txtH*       txtH
                *global_BT_coordSys*   coordSys
                *global_BT_unit*       unitChoice
                *global_BT_placeText*  placeText
                *global_BT_sortOpt*    sortOpt)

          ;; Luu tam startIndex theo lua chon tick/bo tick
          (if (= contIndex "1")
            (setq *global_BT_startIndex* startIndex)
            (setq *global_BT_startIndex* 1)
          )

          (cond
            ((= mode "0") (_Run_B1))
            ((= mode "1") (_Run_B5))
          )
        )
        (prompt "\n[BT Closed].")
      )
    )
  )

  (if oldos  (setvar "OSMODE" oldos))
  (if oldcmd (setvar "CMDECHO" oldcmd))
  (if olddyn (setvar "DYNMODE" olddyn))
  (vla-endundomark doc)
  (princ)
)

(princ "\n[Pile & Coordinate Suite Loaded] Type BT to run.")
(princ)