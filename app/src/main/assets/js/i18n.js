/* ============================================================
   忆曲线 · 三语界面（中文 / English / Tiếng Việt）
   说明：界面文案在这里集中翻译；课程名、知识点、术语、诗词等
   用户自己输入的内容保持原样。
   ============================================================ */
(function(){
  'use strict';
  var YX = window.YX;
  var P = {};
  function add(obj){ Object.assign(P, obj); }

  /* ---------------- 通用 / 导航 ---------------- */
  add({
    "今日": ["Today", "Hôm nay"],
    "课程": ["Courses", "Khóa học"],
    "资料": ["Resources", "Tài liệu"],
    "自习": ["Focus", "Tự học"],
    "我的": ["Me", "Của tôi"],
    "忆曲线": ["Yiquxian", "Yiquxian"],
    "全部": ["All", "Tất cả"],
    "六级": ["CET-6", "CET-6"],
    "全部课程": ["All courses", "Tất cả khóa học"],
    "管理": ["Manage", "Quản lý"],
    "管理模式": ["Manage mode", "Chế độ quản lý"],
    "添加": ["Add", "Thêm"],
    "编辑": ["Edit", "Sửa"],
    "删除": ["Delete", "Xóa"],
    "修改": ["Edit", "Sửa"],
    "取消": ["Cancel", "Hủy"],
    "保存": ["Save", "Lưu"],
    "保存修改": ["Save changes", "Lưu thay đổi"],
    "保存课程": ["Save course", "Lưu khóa học"],
    "保存术语": ["Save term", "Lưu thuật ngữ"],
    "保存并返回": ["Save and return", "Lưu và quay lại"],
    "保存并继续添加": ["Save and add another", "Lưu và thêm tiếp"],
    "添加课程": ["Add course", "Thêm khóa học"],
    "添加知识点": ["Add knowledge point", "Thêm điểm kiến thức"],
    "添加诗词": ["Add poem", "Thêm bài thơ"],
    "添加术语": ["Add term", "Thêm thuật ngữ"],
    "去课程": ["Go to courses", "Đến khóa học"],
    "去自习": ["Go to focus", "Đến tự học"],
    "去复习": ["Review", "Ôn tập"],
    "开始": ["Start", "Bắt đầu"],
    "返回": ["Back", "Quay lại"],
    "返回课程": ["Back to course", "Quay lại khóa học"],
    "回到今日": ["Back to Today", "Về Hôm nay"],
    "开始今日复习": ["Start today's review", "Bắt đầu ôn tập hôm nay"],
    "开始六级复习": ["Start CET-6 review", "Bắt đầu ôn CET-6"],
    "复习这个知识点": ["Review this point", "Ôn điểm này"],
    "开始继续复习": ["Continue review", "Tiếp tục ôn"],
    "继续复习": ["Continue review", "Tiếp tục ôn"],
    "查看": ["View", "Xem"],
    "知道了": ["OK", "Đã hiểu"],
    "好的": ["OK", "OK"],
    "关闭": ["Close", "Đóng"],
    "可用": ["Available", "Khả dụng"],
    "不可用": ["Unavailable", "Không khả dụng"],
    "未授权": ["Not authorized", "Chưa cấp quyền"],
    "网页版限制": ["Web version limits", "Giới hạn bản web"],
    "关于与隐私": ["About & privacy", "Giới thiệu & quyền riêng tư"],
    "版本信息与本地数据说明": ["Version and local data", "Phiên bản và dữ liệu cục bộ"],
    "通知设置": ["Notification settings", "Cài đặt thông báo"],
    "复习计划": ["Review plan", "Kế hoạch ôn tập"],
    "复习": ["Review", "Ôn tập"],
    "复习计划说明": ["Review plan", "Kế hoạch ôn tập"],
    "学期管理": ["Semester management", "Quản lý học kỳ"],
    "备份与恢复": ["Backup & restore", "Sao lưu & khôi phục"],
    "数据": ["Data", "Dữ liệu"],
    "学习设置": ["Study settings", "Cài đặt học tập"],
    "其他": ["Other", "Khác"],
    "语言": ["Language", "Ngôn ngữ"],
    "中文": ["Chinese", "Tiếng Trung"],
    "英文": ["English", "Tiếng Anh"],
    "中文含义*": ["Chinese meaning *", "Nghĩa tiếng Trung *"],
    "中文释义": ["Chinese meaning", "Nghĩa tiếng Trung"]
  });

  /* ---------------- 今日 ---------------- */
  add({
    "今日复习": ["Today's review", "Ôn tập hôm nay"],
    "今日到期": ["Due today", "Đến hạn hôm nay"],
    "已逾期": ["Overdue", "Đã trễ"],
    "没有逾期": ["No overdue", "Không có mục trễ"],
    "温和补上": ["Catch up gently", "Bù nhẹ nhàng"],
    "今日自习": ["Today's focus", "Tự học hôm nay"],
    "打开专注计时，开始一段安静的学习": ["Open the focus timer for a quiet study session", "Mở đồng hồ tập trung để bắt đầu buổi học yên tĩnh"],
    "投入的时间会保存在学习记录里": ["Focused time is saved in your study records", "Thời gian tập trung được lưu trong lịch sử học"],
    "课程与单词分开复习": ["Courses and words are reviewed separately", "Khóa học và từ vựng được ôn riêng"],
    "今天要做的事": ["Today's tasks", "Việc cần làm hôm nay"],
    "今天没有到期的复习": ["Nothing due today", "Hôm nay không có mục cần ôn"],
    "可以添加知识点、导入单词，或开始一段专注自习。": ["You can add knowledge points, import words, or start a focus session.", "Bạn có thể thêm điểm kiến thức, nhập từ vựng hoặc bắt đầu tự học."],
    "可以添加课程知识点、导入六级单词，或者去诗词与术语里看看。": ["Add course points, import CET-6 words, or explore poems and terms.", "Thêm điểm kiến thức, nhập từ CET-6 hoặc xem thơ và thuật ngữ."],
    "导入单词": ["Import words", "Nhập từ vựng"],
    "去资料": ["Go to resources", "Đến tài liệu"],
    "课程知识点": ["Course knowledge points", "Điểm kiến thức khóa học"],
    "六级单词组": ["CET-6 word groups", "Nhóm từ CET-6"],
    "中文默认遮挡": ["Chinese hidden by default", "Ẩn nghĩa tiếng Trung mặc định"],
    "今天没有待复习的单词组": ["No word groups due today", "Hôm nay không có nhóm từ cần ôn"],
    "背完新词后导入，明天开始按组复习。": ["Import new words after studying; review starts tomorrow by group.", "Nhập từ mới sau khi học; ngày mai bắt đầu ôn theo nhóm."],
    "今天已导入": ["Imported today", "Đã nhập hôm nay"],
    "查看": ["View", "Xem"],
    "管理单词组": ["Manage word groups", "Quản lý nhóm từ"],
    "六级考试": ["CET-6 exam", "Kỳ thi CET-6"],
    "修改": ["Edit", "Sửa"],
    "复习节点截止到考前一天": ["Review nodes end the day before the exam", "Các mốc ôn kết thúc một ngày trước kỳ thi"],
    "今天导入": ["Imported today", "Nhập hôm nay"],
    "今天已复习": ["Reviewed today", "Đã ôn hôm nay"],
    "待复习": ["Due", "Cần ôn"],
    "已经完成": ["Completed", "Đã hoàn thành"],
    "已完成": ["Completed", "Đã hoàn thành"],
    "未开始": ["Not started", "Chưa bắt đầu"],
    "今天": ["Today", "Hôm nay"],
    "明天": ["Tomorrow", "Ngày mai"],
    "最后一天": ["Last day", "Ngày cuối"],
    "最后一次提醒": ["Last reminder", "Nhắc lần cuối"],
    "逾期任务": ["Overdue tasks", "Mục trễ hạn"],
    "稍后补做": ["Catch up later", "Bù sau"],
    "最早到期": ["Earliest due", "Đến hạn sớm nhất"],
    "下次复习": ["Next review", "Ôn tiếp"],
    "预计": ["Estimated", "Dự kiến"],
    "约": ["About", "Khoảng"],
    "中文遮挡": ["Chinese hidden", "Ẩn nghĩa tiếng Trung"],
    "距考试": ["Days to exam", "Ngày đến thi"],
    "考试": ["Exam", "Kỳ thi"],
    "已结束": ["Ended", "Đã kết thúc"],
    "已考完": ["Exam finished", "Đã thi xong"],
    "今天考试": ["Exam today", "Thi hôm nay"],
    "还有": ["Left", "Còn"],
    "逾期": ["Overdue", "Trễ"],
    "天": ["days", "ngày"],
    "项": ["items", "mục"],
    "条": ["items", "mục"],
    "次": ["times", "lần"],
    "组": ["groups", "nhóm"],
    "词": ["words", "từ"],
    "首": ["poems", "bài"],
    "个": ["", ""]
  });

  /* ---------------- 课程 ---------------- */
  add({
    "按学期整理知识点": ["Organized by semester", "Sắp xếp theo học kỳ"],
    "管理学期": ["Manage semesters", "Quản lý học kỳ"],
    "当前学期": ["Current semester", "Học kỳ hiện tại"],
    "课程状态": ["Course status", "Trạng thái khóa học"],
    "已结束课程": ["Ended courses", "Khóa học đã kết thúc"],
    "新增、编辑或结束学期": ["Add, edit, or end semesters", "Thêm, sửa hoặc kết thúc học kỳ"],
    "这个学期还没有课程": ["No courses this semester", "Học kỳ này chưa có khóa học"],
    "添加课程，设置考试日期后，知识点会自动排进复习计划。": ["Add a course and set an exam date; knowledge points will be scheduled automatically.", "Thêm khóa học và đặt ngày thi; điểm kiến thức sẽ được lên lịch tự động."],
    "学期已到结束日期": ["Semester end date reached", "Đã đến ngày kết thúc học kỳ"],
    "可以归档学期，或先继续复习。": ["You can archive the semester or continue reviewing first.", "Bạn có thể lưu trữ học kỳ hoặc tiếp tục ôn trước."],
    "结束学期": ["End semester", "Kết thúc học kỳ"],
    "这个学期已结束": ["This semester has ended", "Học kỳ này đã kết thúc"],
    "全部知识点与复习记录仍保留，默认停止提醒。": ["All points and records are kept; reminders stop by default.", "Tất cả điểm kiến thức và lịch sử được giữ; nhắc nhở dừng mặc định."],
    "新建学期": ["New semester", "Tạo học kỳ mới"],
    "课程详情": ["Course details", "Chi tiết khóa học"],
    "知识点": ["Knowledge points", "Điểm kiến thức"],
    "今日待复习": ["Due today", "Cần ôn hôm nay"],
    "添加知识点": ["Add knowledge point", "Thêm điểm kiến thức"],
    "开始本课程复习": ["Start course review", "Bắt đầu ôn khóa học"],
    "只复习本课程今天到期或逾期的知识点，不包含其他课程和六级单词。": ["Only this course's due/overdue points; no other courses or CET-6 words.", "Chỉ ôn điểm đến hạn/trễ của khóa này, không gồm khóa khác hay từ CET-6."],
    "今天没有到期的知识点": ["No points due today", "Hôm nay không có điểm đến hạn"],
    "本课程复习只针对今日到期内容。": ["Course review only covers items due today.", "Ôn khóa học chỉ gồm nội dung đến hạn hôm nay."],
    "添加知识点后，到期时可以在这里开始本课程复习。": ["After adding points, you can start course review here when due.", "Sau khi thêm điểm, bạn có thể bắt đầu ôn khóa học tại đây khi đến hạn."],
    "点击查看详情": ["Tap to view details", "Nhấn để xem chi tiết"],
    "搜索知识点标题或标签": ["Search title or tag", "Tìm tiêu đề hoặc thẻ"],
    "还没有知识点": ["No knowledge points yet", "Chưa có điểm kiến thức"],
    "把一章内容拆成几个知识点添加，保存后会立刻生成复习计划。": ["Break a chapter into points; a review plan is created on save.", "Chia chương thành các điểm; kế hoạch ôn được tạo khi lưu."],
    "时间线": ["Timeline", "Dòng thời gian"],
    "全部": ["All", "Tất cả"],
    "未来": ["Future", "Sắp tới"],
    "备注": ["Notes", "Ghi chú"],
    "复习节点": ["Review nodes", "Các mốc ôn"],
    "难度反馈记录": ["Difficulty history", "Lịch sử độ khó"],
    "还没有复习记录。复习后只会记录感受，不判断掌握或未掌握。": ["No reviews yet. Only how it felt is recorded, not mastery.", "Chưa có lịch sử. Chỉ ghi cảm nhận, không đánh giá đã nắm hay chưa."],
    "创建于": ["Created", "Tạo ngày"],
    "全部节点完成": ["All nodes completed", "Hoàn thành tất cả mốc"],
    "今天待复习": ["Due today", "Cần ôn hôm nay"],
    "复习进度": ["Review progress", "Tiến độ ôn"],
    "复习节点安排到考试前一天；不填写则按标准间隔持续复习。": ["Review nodes stop the day before the exam; without a date, standard intervals continue.", "Các mốc ôn dừng một ngày trước thi; nếu không có ngày thi, tiếp tục theo khoảng chuẩn."],
    "课程名称*": ["Course name *", "Tên khóa học *"],
    "所属学期*": ["Semester *", "Học kỳ *"],
    "考试日期（可选）": ["Exam date (optional)", "Ngày thi (tùy chọn)"],
    "备注（可选）": ["Notes (optional)", "Ghi chú (tùy chọn)"],
    "没有合适的学期？新建学期": ["No suitable semester? Create one", "Không có học kỳ phù hợp? Tạo mới"],
    "保存时会自动创建": ["Will be created automatically on save", "Sẽ được tạo tự động khi lưu"],
    "创建并选中": ["Create and select", "Tạo và chọn"],
    "学期名称*": ["Semester name *", "Tên học kỳ *"],
    "开始日期": ["Start date", "Ngày bắt đầu"],
    "结束日期": ["End date", "Ngày kết thúc"],
    "创建学期": ["Create semester", "Tạo học kỳ"],
    "编辑学期": ["Edit semester", "Sửa học kỳ"],
    "结束日期到达后，课程页会提示是否结束学期；不会自动删除或判定内容已掌握。": ["When the end date arrives, Courses will ask whether to end the semester; nothing is deleted or marked as mastered.", "Khi đến ngày kết thúc, Khóa học sẽ hỏi có kết thúc học kỳ không; không tự xóa hay đánh dấu đã nắm."],
    "知识点名称*": ["Point name *", "Tên điểm kiến thức *"],
    "所属课程*": ["Course *", "Khóa học *"],
    "详细内容 / 答案（可选）": ["Details / answer (optional)", "Nội dung / đáp án (tùy chọn)"],
    "标签（可选）": ["Tag (optional)", "Thẻ (tùy chọn)"],
    "首次学习日期": ["First study date", "Ngày học đầu tiên"],
    "复习时先回想标题，再显示这里的内容。": ["Recall the title first, then reveal this content.", "Nhớ tiêu đề trước, rồi mở nội dung này."],
    "首次学习后，按以下间隔安排复习：": ["After first study, reviews are scheduled at these intervals:", "Sau lần học đầu, ôn theo các khoảng:"],
    "如果设置了考试日期，节点会在考试前一天截断，并增加一次「考前总复习」；考试当天起不再提醒。": ["If an exam date is set, nodes stop the day before the exam and a pre-exam review is added; reminders stop on exam day.", "Nếu có ngày thi, các mốc dừng một ngày trước thi và thêm một lần ôn trước thi; ngừng nhắc vào ngày thi."],
    "考前总复习": ["Pre-exam review", "Ôn trước kỳ thi"],
    "课程管理": ["Course management", "Quản lý khóa học"],
    "删除课程会同时删除该课程下的全部知识点和复习记录，且不可恢复。担心误删时，可先在「我的 → 备份与恢复」导出数据。": ["Deleting a course removes all its points and review records permanently. Export a backup first from Me → Backup & restore if unsure.", "Xóa khóa học sẽ xóa toàn bộ điểm kiến thức và lịch sử, không thể khôi phục. Hãy sao lưu trước tại Của tôi → Sao lưu & khôi phục."],
    "删除课程？": ["Delete course?", "Xóa khóa học?"],
    "删除课程": ["Delete course", "Xóa khóa học"],
    "编辑课程": ["Edit course", "Sửa khóa học"],
    "按学期整理课程，查看时间线和下次复习": ["Organize courses by semester; view timelines and next reviews", "Sắp xếp khóa học theo học kỳ; xem dòng thời gian và lần ôn tiếp"],
    "课程 / 知识点": ["Courses / points", "Khóa học / điểm"],
    "课程与知识点": ["Courses and knowledge points", "Khóa học và điểm kiến thức"],
    "课程状态": ["Course status", "Trạng thái khóa học"],
    "按到期时间排序": ["Sorted by due date", "Sắp theo ngày đến hạn"],
    "含逾期": ["Including overdue", "Gồm mục trễ"],
    "按自己的节奏补上": ["Catch up at your own pace", "Bù theo nhịp của bạn"],
    "开始后会逐条显示答案与难度反馈": ["Starts a card-by-card answer and difficulty flow", "Bắt đầu hiện đáp án và độ khó từng mục"],
    "可以去课程页添加知识点，或查看后续时间线": ["Add points in Courses or view the timeline", "Thêm điểm trong Khóa học hoặc xem dòng thời gian"],
    "去课程": ["Go to courses", "Đến khóa học"],
    "课程复习": ["Course review", "Ôn khóa học"],
    "项到期": ["due", "đến hạn"],
    "管理 ·": ["Manage ·", "Quản lý ·"]
  });

  /* ---------------- 复习流程 ---------------- */
  add({
    "准备开始": ["Ready to start", "Sẵn sàng bắt đầu"],
    "本轮": ["This round", "Lượt này"],
    "个知识点": ["knowledge points", "điểm kiến thức"],
    "预计": ["Estimated", "Dự kiến"],
    "开始复习": ["Start review", "Bắt đầu ôn"],
    "完成复习": ["Finish review", "Hoàn thành ôn tập"],
    "这次复习感觉如何？": ["How did this review feel?", "Lần ôn này bạn thấy thế nào?"],
    "复习时会直接显示这里的内容；如果只当提醒用，可以留空。": ["This content is shown directly during review; leave it empty if you only need a reminder.", "Nội dung này được hiển thị trực tiếp khi ôn; có thể để trống nếu chỉ cần nhắc."],
    "显示答案": ["Show answer", "Hiện đáp án"],
    "先在脑中回想，再揭开答案": ["Recall it in your mind before revealing", "Nhớ trong đầu trước khi mở đáp án"],
    "这次回想起来感觉如何？": ["How did it feel this time?", "Lần này bạn thấy thế nào?"],
    "轻松": ["Easy", "Dễ"],
    "一般": ["Normal", "Bình thường"],
    "吃力": ["Hard", "Khó"],
    "按计划推进": ["Follow the plan", "Theo kế hoạch"],
    "天后再见": ["days later", "ngày nữa"],
    "撤销上一步": ["Undo last step", "Hoàn tác bước trước"],
    "进度已保存在本机": ["Progress saved on this device", "Tiến độ đã lưu trên máy"],
    "本轮完成": ["Round complete", "Hoàn thành lượt"],
    "复习了": ["Reviewed", "Đã ôn"],
    "只记录这次的感受，不作掌握判断。": ["Only how it felt is recorded, not mastery.", "Chỉ ghi cảm nhận lần này, không đánh giá nắm bắt."],
    "下次到期": ["Next due", "Đến hạn tiếp"],
    "今天还有": ["Still due today", "Còn hôm nay"],
    "继续复习": ["Continue review", "Tiếp tục ôn"],
    "去复习单词": ["Review words", "Ôn từ vựng"],
    "回到今日": ["Back to Today", "Về Hôm nay"],
    "没有待复习的内容": ["Nothing due for review", "Không có mục cần ôn"],
    "今天的到期任务已经清空，可以去课程页看看后续安排，或复习六级单词。": ["Today's due tasks are clear. Check Courses for what's next, or review CET-6 words.", "Hôm nay đã hết mục đến hạn. Xem Khóa học để biết mục tiếp theo hoặc ôn từ CET-6."]
  });

  /* ---------------- 六级单词 ---------------- */
  add({
    "复习单词": ["Review words", "Ôn từ vựng"],
    "编辑单词组": ["Edit word group", "Sửa nhóm từ"],
    "逐条录入": ["One by one", "Nhập từng từ"],
    "批量粘贴": ["Paste in bulk", "Dán hàng loạt"],
    "英文": ["English", "Tiếng Anh"],
    "中文释义": ["Chinese meaning", "Nghĩa tiếng Trung"],
    "例如：ambiguous": ["e.g. ambiguous", "Ví dụ: ambiguous"],
    "例如：模棱两可的；含糊不清的": ["e.g. ambiguous; unclear", "Ví dụ: mơ hồ; không rõ ràng"],
    "添加并继续": ["Add and continue", "Thêm và tiếp tục"],
    "完成并预览": ["Finish and preview", "Hoàn tất và xem trước"],
    "修改第": ["Edit #", "Sửa mục"],
    "已录入": ["Entered", "Đã nhập"],
    "取消修改": ["Cancel edit", "Hủy sửa"],
    "确认今天的单词": ["Confirm today's words", "Xác nhận từ hôm nay"],
    "确认后会打包成一组，明天开始按组复习；有错可以点「修改」。": ["Confirmed words become a group; review starts tomorrow; edit if needed.", "Từ đã xác nhận sẽ thành nhóm; ôn từ mai; có thể sửa."],
    "确认导入": ["Import", "Nhập"],
    "继续添加": ["Add more", "Thêm tiếp"],
    "重复": ["Duplicate", "Trùng"],
    "有": ["There are", "Có"],
    "个单词与已有单词组重复": ["words duplicated in existing groups", "từ bị trùng trong nhóm đã có"],
    "仍然导入": ["Import anyway", "Vẫn nhập"],
    "管理单词组": ["Manage word groups", "Quản lý nhóm từ"],
    "单词组": ["Word groups", "Nhóm từ"],
    "待复习": ["Due", "Cần ôn"],
    "今天导入": ["Imported today", "Nhập hôm nay"],
    "今天已复习": ["Reviewed today", "Đã ôn hôm nay"],
    "按导入日期排序": ["Sorted by import date", "Sắp theo ngày nhập"],
    "显示释义": ["Show meaning", "Hiện nghĩa"],
    "中文已遮挡 · 点击卡片显示": ["Chinese hidden · tap the card to reveal", "Đã ẩn nghĩa · nhấn thẻ để hiện"],
    "记在这里，下次继续": ["Save position for next time", "Lưu vị trí cho lần sau"],
    "上一词": ["Previous word", "Từ trước"],
    "本组复习完成": ["Group complete", "Hoàn thành nhóm"],
    "下次复习": ["Next review", "Ôn tiếp"],
    "再复习一组": ["Review another group", "Ôn nhóm khác"],
    "回到今日": ["Back to Today", "Về Hôm nay"],
    "中文先遮挡": ["Chinese hidden first", "Ẩn nghĩa trước"],
    "中文遮挡": ["Chinese hidden", "Ẩn nghĩa tiếng Trung"],
    "六级考试日期": ["CET-6 exam date", "Ngày thi CET-6"],
    "复习节点会截止到考试前一天；修改后，已完成的复习记录不会删除。": ["Review nodes stop the day before the exam; completed records are kept.", "Các mốc ôn dừng trước ngày thi; lịch sử đã hoàn thành được giữ."],
    "每行一个单词，支持「word 中文」「word, 中文」「word - 中文」或 Tab 分隔。解析后会先预览，不会直接保存。": ["One word per line; supports word + Chinese, comma, dash, or Tab. Parsed results are previewed before saving.", "Mỗi dòng một từ; hỗ trợ từ + nghĩa, dấu phẩy, gạch ngang hoặc Tab. Kết quả được xem trước trước khi lưu."],
    "粘贴单词": ["Paste words", "Dán từ"],
    "解析并预览": ["Parse and preview", "Phân tích và xem trước"],
    "已打包成第": ["Packed as group", "Đã đóng thành nhóm"]
  });

  /* ---------------- 资料 / 术语 / 诗词 ---------------- */
  add({
    "术语库": ["Terms", "Thuật ngữ"],
    "诗词集": ["Poems", "Thơ"],
    "术语库与诗词集相互独立": ["Terms and poems are independent", "Thuật ngữ và thơ độc lập"],
    "缩写、全称、中文释义与说明": ["Abbreviation, full name, Chinese meaning and notes", "Viết tắt, tên đầy đủ, nghĩa và ghi chú"],
    "搜索简称、全称、含义或分类": ["Search abbreviation, full name, meaning or category", "Tìm viết tắt, tên đầy đủ, nghĩa hoặc danh mục"],
    "按简称排序": ["Sorted by abbreviation", "Sắp theo viết tắt"],
    "收藏": ["Favorites", "Yêu thích"],
    "只看收藏": ["Favorites only", "Chỉ yêu thích"],
    "全部术语": ["All terms", "Tất cả thuật ngữ"],
    "还没有术语": ["No terms yet", "Chưa có thuật ngữ"],
    "记录第一个计算机概念或缩写，之后可以随时搜索。": ["Record your first concept or abbreviation; search anytime.", "Ghi khái niệm hoặc viết tắt đầu tiên; có thể tìm bất cứ lúc nào."],
    "简称 / 术语*": ["Abbreviation / term *", "Viết tắt / thuật ngữ *"],
    "英文全称（可选）": ["Full name (optional)", "Tên đầy đủ (tùy chọn)"],
    "中文含义*": ["Chinese meaning *", "Nghĩa tiếng Trung *"],
    "解释 / 备注（可选）": ["Explanation / notes (optional)", "Giải thích / ghi chú (tùy chọn)"],
    "分类（可选）": ["Category (optional)", "Danh mục (tùy chọn)"],
    "标签（可选）": ["Tags (optional)", "Thẻ (tùy chọn)"],
    "在术语列表里置顶展示": ["Show at the top of the term list", "Hiển thị đầu danh sách thuật ngữ"],
    "含义 / 说明": ["Meaning / notes", "Nghĩa / ghi chú"],
    "暂无说明，可以在管理页补充。": ["No notes yet; you can add them in Manage.", "Chưa có ghi chú; có thể thêm trong Quản lý."],
    "管理术语": ["Manage terms", "Quản lý thuật ngữ"],
    "添加术语": ["Add term", "Thêm thuật ngữ"],
    "编辑术语": ["Edit term", "Sửa thuật ngữ"],
    "只作收藏与阅读，不进入记忆曲线": ["For collection and reading only, not the memory curve", "Chỉ để sưu tầm và đọc, không vào đường cong ghi nhớ"],
    "搜索标题、作者或诗句": ["Search title, author or line", "Tìm tiêu đề, tác giả hoặc câu thơ"],
    "添加诗词": ["Add poem", "Thêm bài thơ"],
    "管理诗词": ["Manage poems", "Quản lý thơ"],
    "还没有收藏的诗词": ["No poems yet", "Chưa có bài thơ"],
    "添加一首喜欢的诗或词，生成一张纸笺卡片。": ["Add a poem you like and create a paper card.", "Thêm bài thơ bạn thích và tạo thẻ giấy."],
    "标题*": ["Title *", "Tiêu đề *"],
    "作者（可选）": ["Author (optional)", "Tác giả (tùy chọn)"],
    "朝代（可选）": ["Dynasty (optional)", "Triều đại (tùy chọn)"],
    "正文*": ["Text *", "Nội dung *"],
    "诗句按行输入，原样保留换行……": ["Enter lines; line breaks are preserved...", "Nhập từng dòng; giữ nguyên xuống dòng..."],
    "保存后会出现在诗词集": ["Saved poems appear in Poems", "Bài đã lưu sẽ xuất hiện trong Thơ"],
    "逐句自测": ["Line self-test", "Tự kiểm tra từng câu"],
    "结束自测": ["End self-test", "Kết thúc tự kiểm tra"],
    "重新遮住": ["Hide again", "Ẩn lại"],
    "已显示": ["Shown", "Đã hiện"],
    "句": ["lines", "câu"],
    "点击正文显示下一句": ["Tap the text to show the next line", "Nhấn nội dung để hiện câu tiếp"],
    "字号 −": ["Font size −", "Cỡ chữ −"],
    "字号 +": ["Font size +", "Cỡ chữ +"],
    "编辑诗词": ["Edit poem", "Sửa bài thơ"],
    "我喜欢的诗词": ["My poems", "Thơ tôi thích"],
    "全部诗词": ["All poems", "Tất cả bài thơ"],
    "共": ["Total", "Tổng"]
  });

  /* ---------------- 自习 ---------------- */
  add({
    "专注计时与学习记录": ["Focus timer and study records", "Đồng hồ tập trung và lịch sử học"],
    "今日累计学习": ["Total today", "Tổng hôm nay"],
    "本周累计": ["This week", "Tuần này"],
    "今天专注次数": ["Sessions today", "Số phiên hôm nay"],
    "按本地日期累计 · 跨午夜会自动拆分": ["Accumulated by local date; split across midnight", "Tính theo ngày địa phương; tự tách qua nửa đêm"],
    "倒计时": ["Countdown", "Đếm ngược"],
    "正计时": ["Stopwatch", "Đếm xuôi"],
    "选择专注时长": ["Choose focus duration", "Chọn thời lượng tập trung"],
    "自定义分钟数": ["Custom minutes", "Số phút tùy chỉnh"],
    "点击开始后记录实际学习时长，结束时手动停止。开始后仍可暂停。": ["Records actual study time; stop manually; you can pause.", "Ghi thời gian học thực; dừng thủ công; có thể tạm dừng."],
    "学习内容（可选）": ["Study content (optional)", "Nội dung học (tùy chọn)"],
    "不关联内容": ["No content", "Không liên kết"],
    "选择课程": ["Choose course", "Chọn khóa học"],
    "自定义": ["Custom", "Tùy chỉnh"],
    "例如：整理笔记": ["e.g. Taking notes", "Ví dụ: Ghi chú"],
    "开始专注": ["Start focus", "Bắt đầu tập trung"],
    "暂停": ["Pause", "Tạm dừng"],
    "继续": ["Resume", "Tiếp tục"],
    "结束本次": ["End session", "Kết thúc phiên"],
    "已暂停 · 暂停时间不计入": ["Paused · pause time is excluded", "Đã tạm dừng · không tính thời gian dừng"],
    "倒计时中": ["Counting down", "Đang đếm ngược"],
    "正计时中": ["Counting up", "Đang đếm xuôi"],
    "离开页面后回来，时间仍会接着计算": ["Time keeps counting when you leave the page", "Thời gian vẫn tiếp tục khi rời trang"],
    "最近记录": ["Recent records", "Gần đây"],
    "全部记录": ["All records", "Tất cả bản ghi"],
    "学习记录": ["Study records", "Lịch sử học"],
    "今日": ["Today", "Hôm nay"],
    "本周": ["This week", "Tuần này"],
    "本月": ["This month", "Tháng này"],
    "日": ["Day", "Ngày"],
    "周": ["Week", "Tuần"],
    "月": ["Month", "Tháng"],
    "每日记录": ["Daily records", "Lịch sử theo ngày"],
    "计时记录只保留本月和上月，更早的会在每月自动清理。": ["Focus records keep only this month and last month; older ones are cleaned automatically each month.", "Lịch sử tập trung chỉ giữ tháng này và tháng trước; dữ liệu cũ hơn được tự động dọn mỗi tháng."],
    "可删除误记的记录": ["Delete mistaken records", "Có thể xóa bản ghi sai"],
    "这一周专注": ["This week's focus", "Tập trung tuần này"],
    "这一周还没有学习记录": ["No records this week", "Tuần này chưa có lịch sử"],
    "学习时段分布": ["Time-of-day distribution", "Phân bố theo giờ"],
    "这一周明细": ["This week's details", "Chi tiết tuần này"],
    "这个月专注": ["This month's focus", "Tập trung tháng này"],
    "这个月还没有学习记录": ["No records this month", "Tháng này chưa có lịch sử"],
    "这个月明细": ["This month's details", "Chi tiết tháng này"],
    "周一至周日": ["Monday to Sunday", "Thứ hai đến Chủ nhật"],
    "按自然月统计": ["By calendar month", "Theo tháng dương lịch"],
    "删除这条学习记录？": ["Delete this study record?", "Xóa bản ghi học này?"],
    "如果这是一条误记的时长，删除后统计会同步减少。": ["If it was recorded by mistake, deleting it updates your totals.", "Nếu ghi nhầm, xóa sẽ cập nhật tổng."],
    "记录已删除": ["Record deleted", "Đã xóa bản ghi"],
    "完成一次专注": ["Focus session complete", "Hoàn thành phiên tập trung"],
    "这次专注了": ["You focused for", "Bạn đã tập trung"],
    "已经记录到学习记录里。": ["It has been saved to your study records.", "Đã được lưu vào lịch sử học."],
    "开始第一次自习": ["Start your first focus session", "Bắt đầu phiên tự học đầu tiên"],
    "还没有学习记录": ["No study records yet", "Chưa có lịch sử học"],
    "完成一次专注后，这里会按日期记录时长。": ["After a focus session, your time will be recorded by date.", "Sau một phiên tập trung, thời gian sẽ được ghi theo ngày."],
    "专注": ["Focus", "Tập trung"],
    "倒计时专注": ["Countdown focus", "Tập trung đếm ngược"],
    "正计时专注": ["Stopwatch focus", "Tập trung đếm xuôi"],
    "分钟": ["min", "phút"],
    "小时": ["h", "giờ"]
  });

  /* ---------------- 网页版侧栏（桌面宽屏） ---------------- */
  add({
    "长期记忆 · 安静学习": ["Long-term memory · quiet study", "Ghi nhớ dài hạn · học yên tĩnh"],
    "数据只保存在本机": ["Data stays on this device", "Dữ liệu chỉ lưu trên máy"],
    "离线也能继续复习": ["Keep reviewing offline", "Vẫn ôn tập khi ngoại tuyến"],
    "我的与设置": ["Me & settings", "Tôi & cài đặt"]
  });

  /* ---------------- 我的 / 设置 ---------------- */
  add({
    "长期记忆与日常学习 · 数据保存在本机": ["Long-term memory and daily study · data stays on this device", "Ghi nhớ dài hạn và học hằng ngày · dữ liệu lưu trên máy"],
    "本周自习小时": ["Focus hours this week", "Giờ tự học tuần này"],
    "节点、难度反馈与短间隔设置": ["Nodes, difficulty feedback and short interval", "Mốc ôn, phản hồi độ khó và khoảng ngắn"],
    "当前学期、历史学期与结束学期": ["Current, past and ended semesters", "Học kỳ hiện tại, trước đây và đã kết thúc"],
    "导出全部数据，或从备份文件恢复": ["Export all data or restore from a backup", "Xuất toàn bộ dữ liệu hoặc khôi phục từ bản sao lưu"],
    "当前共保存": ["Currently saved", "Hiện đang lưu"],
    "门课程": ["courses", "môn học"],
    "个知识点": ["knowledge points", "điểm kiến thức"],
    "组单词": ["word groups", "nhóm từ"],
    "个术语": ["terms", "thuật ngữ"],
    "首诗词": ["poems", "bài thơ"],
    "条自习记录": ["focus records", "bản ghi tự học"],
    "通知设置": ["Notification settings", "Cài đặt thông báo"],
    "午夜学习总结": ["Midnight study summary", "Tóm tắt học tập nửa đêm"],
    "提醒时间与通知权限": ["Reminder times and notification permission", "Giờ nhắc và quyền thông báo"],
    "只在每日 00:00 总结刚刚过去的一天。": ["Only at 00:00 each day, summarizing the day that just ended.", "Chỉ lúc 00:00 mỗi ngày, tóm tắt ngày vừa qua."],
    "早上 9:00 · 今日复习": ["9:00 AM · Today's review", "9:00 sáng · Ôn tập hôm nay"],
    "有到期内容时，提醒你今天要复习什么。": ["When something is due, reminds you what to review today.", "Khi có mục đến hạn, nhắc bạn hôm nay cần ôn gì."],
    "晚上 22:30 · 未完成提醒": ["10:30 PM · Unfinished reminder", "22:30 · Nhắc chưa hoàn thành"],
    "今天还有没完成的复习时，提醒剩余任务。": ["If reviews are unfinished, reminds you what is left.", "Nếu còn mục chưa ôn, nhắc bạn những gì còn lại."],
    "早上复习提醒": ["Morning review reminder", "Nhắc ôn tập buổi sáng"],
    "晚上未完成提醒": ["Evening unfinished reminder", "Nhắc chưa xong buổi tối"],
    "已开启早上复习提醒": ["Morning review reminder turned on", "Đã bật nhắc ôn buổi sáng"],
    "已关闭早上复习提醒": ["Morning review reminder turned off", "Đã tắt nhắc ôn buổi sáng"],
    "已开启晚上未完成提醒": ["Evening reminder turned on", "Đã bật nhắc buổi tối"],
    "已关闭晚上未完成提醒": ["Evening reminder turned off", "Đã tắt nhắc buổi tối"],
    "今天没有到期内容，不会发送。": ["Nothing due today; no reminder will be sent.", "Hôm nay không có mục đến hạn; sẽ không gửi nhắc."],
    "今天没有未完成内容，不会发送。": ["Nothing unfinished today; no reminder will be sent.", "Hôm nay không còn mục chưa xong; sẽ không gửi nhắc."],
    "系统通知权限": ["System notification permission", "Quyền thông báo hệ thống"],
    "通知能力": ["Notification support", "Hỗ trợ thông báo"],
    "请求通知权限": ["Request permission", "Yêu cầu quyền"],
    "发送预览通知": ["Send preview notification", "Gửi thông báo xem trước"],
    "没有学习记录时也提醒": ["Notify even without study records", "Nhắc cả khi không có lịch sử học"],
    "默认关闭；关闭时零时长的一天不会发送通知。": ["Off by default; a zero-minute day sends no notification.", "Mặc định tắt; ngày 0 phút sẽ không gửi thông báo."],
    "文案预览": ["Text preview", "Xem trước nội dung"],
    "周末会附上本周累计，月末会附上本月累计；文案温和、具体，不比较也不责备。": ["Weekends include the weekly total; month-end includes the monthly total. The wording is gentle and specific.", "Cuối tuần kèm tổng tuần; cuối tháng kèm tổng tháng. Lời lẽ nhẹ nhàng, cụ thể."],
    "浏览器只有在页面保持打开时才能发出提醒；关闭页面后无法保证送达。Android 版本会在下一阶段接入系统本地通知，并在重启后重新排程。": ["Browsers can send reminders only while the page is open. Android will use system local notifications and reschedule after reboot.", "Trình duyệt chỉ gửi nhắc khi trang đang mở. Bản Android sẽ dùng thông báo hệ thống và lên lịch lại sau khi khởi động."],
    "如果拒绝通知权限，其他功能仍可正常使用；可以稍后在浏览器或系统设置里重新允许。": ["If permission is denied, everything else still works; you can allow it later in browser or system settings.", "Nếu từ chối quyền, các chức năng khác vẫn dùng được; có thể cấp lại sau trong cài đặt trình duyệt hoặc hệ thống."],
    "Android 通知": ["Android notifications", "Thông báo Android"],
    "提醒由系统本地通知发送，锁屏或切到后台也能收到；手机重启后会自动重新排程。部分系统的省电策略可能让提醒晚几分钟。": ["Reminders use system local notifications, so they arrive with the screen locked or the app in the background, and are rescheduled after a reboot. Battery-saving policies on some phones may delay them by a few minutes.", "Nhắc nhở dùng thông báo hệ thống cục bộ, vẫn nhận được khi khóa màn hình hoặc ứng dụng ở nền, và tự lên lịch lại sau khi khởi động. Chính sách tiết kiệm pin trên một số máy có thể làm nhắc trễ vài phút."],
    "请在系统弹窗中允许通知": ["Allow notifications in the system dialog", "Hãy cho phép thông báo trong hộp thoại hệ thống"],
    "请先允许通知权限": ["Allow notification permission first", "Hãy cấp quyền thông báo trước"],
    "当前设备不支持系统通知": ["This device does not support system notifications", "Thiết bị này không hỗ trợ thông báo hệ thống"],
    "通知权限已被阻止，请在系统设置中允许": ["Notifications are blocked; allow them in system settings", "Thông báo đã bị chặn; hãy cho phép trong cài đặt hệ thống"],
    "默认节点": ["Default nodes", "Mốc mặc định"],
    "三种难度反馈": ["Three difficulty feedbacks", "Ba mức phản hồi độ khó"],
    "不设置「已掌握 / 未掌握」，也不统计掌握率。每次反馈只影响下一次复习时间。": ["No mastered/not-mastered state or mastery rate. Each feedback only affects the next review time.", "Không có trạng thái đã nắm/chưa nắm hay tỷ lệ nắm. Mỗi phản hồi chỉ ảnh hưởng lần ôn tiếp."],
    "「吃力」的提前间隔": ["Hard interval", "Khoảng ngắn cho mức Khó"],
    "选择吃力后，会在以下天数后再次安排，并且不会晚于考试前一天。": ["Choosing Hard schedules the next review after the selected days, never later than the day before the exam.", "Chọn Khó sẽ hẹn ôn lại sau số ngày đã chọn, không muộn hơn ngày trước thi."],
    "逾期任务处理": ["Overdue task handling", "Xử lý mục trễ hạn"],
    "逾期多少天后不再在今日提醒": ["Hide from Today after overdue days", "Ẩn khỏi Hôm nay sau số ngày trễ"],
    "超过这个天数会移入「课程 → 逾期任务」，记录不会丢失。": ["After this many days, it moves to Courses → Overdue tasks; the record is kept.", "Sau số ngày này, mục chuyển vào Khóa học → Mục trễ hạn; dữ liệu được giữ."],
    "考试日期与补录": ["Exam date and backfilling", "Ngày thi và nhập bù"],
    "修改考试日期或首次学习日期后，未完成的节点会重新计算；已经完成的复习历史不会删除。补录旧日期时，请留意课程详情里的「时间线」。": ["Changing the exam or first study date recalculates unfinished nodes; completed history is kept. Check the course timeline when backfilling old dates.", "Đổi ngày thi hoặc ngày học đầu sẽ tính lại các mốc chưa xong; lịch sử đã hoàn thành được giữ. Xem dòng thời gian khi nhập ngày cũ."],
    "复习提醒默认关闭。网页版不推送课程/单词提醒；如需提醒，会在 Android 版本中按系统通知能力提供。": ["Review reminders are off by default. The web version does not push course/word reminders; Android will use system notifications.", "Nhắc ôn mặc định tắt. Bản web không đẩy nhắc khóa học/từ vựng; bản Android sẽ dùng thông báo hệ thống."],
    "导出备份": ["Export backup", "Xuất bản sao lưu"],
    "把全部数据保存为一个 JSON 文件，包含课程、学期、知识点、六级单词、术语、诗词、自习记录和设置。": ["Save all data as a JSON file including courses, semesters, points, CET-6 words, terms, poems, focus records and settings.", "Lưu toàn bộ dữ liệu thành tệp JSON gồm khóa học, học kỳ, điểm, từ CET-6, thuật ngữ, thơ, lịch sử tự học và cài đặt."],
    "导出备份文件": ["Export backup file", "Xuất tệp sao lưu"],
    "从备份恢复": ["Restore from backup", "Khôi phục từ bản sao lưu"],
    "恢复会替换当前设备上的全部数据，请先导出当前备份。恢复前会再次确认。": ["Restoring replaces all data on this device. Export a backup first; you will confirm again.", "Khôi phục sẽ thay thế toàn bộ dữ liệu trên máy. Hãy xuất bản sao lưu trước; sẽ xác nhận lại."],
    "选择备份文件": ["Choose backup file", "Chọn tệp sao lưu"],
    "只接受由忆曲线导出的 JSON 备份。": ["Only JSON backups exported by Yiquxian are accepted.", "Chỉ chấp nhận bản sao lưu JSON do Yiquxian xuất."],
    "数据默认保存在本机浏览器存储中。更换设备、清除浏览器数据或卸载应用前，请先导出备份。": ["Data stays in this browser's local storage. Export a backup before changing devices, clearing browser data, or uninstalling.", "Dữ liệu lưu trong bộ nhớ cục bộ của trình duyệt. Hãy xuất bản sao lưu trước khi đổi thiết bị, xóa dữ liệu trình duyệt hoặc gỡ ứng dụng."],
    "关于与隐私": ["About & privacy", "Giới thiệu & quyền riêng tư"],
    "它是什么": ["What it is", "Đây là gì"],
    "长期记忆与日常学习 · 网页版 2.0 预览": ["Long-term memory and daily study · Web 2.0 preview", "Ghi nhớ dài hạn và học hằng ngày · Bản web 2.0"],
    "隐私": ["Privacy", "Quyền riêng tư"],
    "已知限制": ["Known limits", "Giới hạn đã biết"],
    "当前版本为网页阶段，尚未生成 APK。你确认网页版后，才会进行 Android 通知、后台计时和打包。": ["This is the web stage; no APK has been built. Android notifications, background timing and packaging come after your approval.", "Đây là giai đoạn web; chưa tạo APK. Thông báo Android, đếm nền và đóng gói sẽ làm sau khi bạn xác nhận."],
    "所有数据只保存在本机浏览器存储里，不上传、不联网、不收集个人信息。清除浏览器数据或卸载应用会删除内容，请提前导出备份。": ["All data stays in local browser storage; nothing is uploaded or collected. Clearing browser data or uninstalling deletes it, so export a backup first.", "Toàn bộ dữ liệu lưu cục bộ trên trình duyệt; không tải lên hay thu thập. Xóa dữ liệu trình duyệt hoặc gỡ ứng dụng sẽ mất dữ liệu, hãy sao lưu trước."],
    "以长期记忆和日常学习为核心的学生工具：课程知识点与六级单词按间隔复习，术语与诗词独立收藏，自习模块记录真实的专注时间。复习只记录「轻松 / 一般 / 吃力」，不判断掌握率，也不排名。": ["A study tool for long-term memory: course points and CET-6 words are reviewed at intervals, terms and poems are independent collections, and Focus records real study time. Reviews only record Easy / Normal / Hard, without mastery rates or rankings.", "Công cụ học tập cho ghi nhớ dài hạn: điểm kiến thức và từ CET-6 được ôn theo khoảng, thuật ngữ và thơ độc lập, Tự học ghi thời gian thật. Chỉ ghi Dễ / Bình thường / Khó, không xếp hạng."]
  });

  /* ---------------- 补充静态文案 ---------------- */
  add({
    "午夜学习总结": ["Midnight study summary", "Tóm tắt học tập nửa đêm"],
    "当前未授权": ["currently not authorized", "hiện chưa cấp quyền"],
    "已允许": ["Allowed", "Đã cho phép"],
    "已阻止": ["Blocked", "Đã chặn"],
    "浏览器不支持": ["Browser not supported", "Trình duyệt không hỗ trợ"],
    "保留知识点与记录": ["knowledge points and records kept", "giữ điểm kiến thức và lịch sử"],
    "保留知识点与复习记录": ["knowledge points and review records kept", "giữ điểm kiến thức và lịch sử ôn"],
    "新增学期": ["Add semester", "Thêm học kỳ"],
    "导入新组": ["Import new group", "Nhập nhóm mới"],
    "六级单词": ["CET-6 words", "Từ CET-6"],
    "复习截止到考前一天": ["Reviews end the day before the exam", "Ôn đến một ngày trước kỳ thi"],
    "还没有自习记录。开始第一次专注后，这里会显示时长与内容。": ["No focus records yet. After your first session, time and content will appear here.", "Chưa có lịch sử tự học. Sau phiên đầu tiên, thời gian và nội dung sẽ hiện ở đây."],
    "开始自习": ["Start focus", "Bắt đầu tự học"],
    "按艾宾浩斯节点推进": ["Follow the Ebbinghaus nodes", "Theo các mốc Ebbinghaus"],
    "保持当前节点，下一次提前": ["Keep the current node and bring the next review earlier", "Giữ mốc hiện tại và đẩy lần ôn sau sớm hơn"],
    "术语 / 诗词": ["Terms / poems", "Thuật ngữ / thơ"],
    "自习记录": ["Focus records", "Lịch sử tự học"],
    "没有逾期任务": ["No overdue tasks", "Không có mục trễ hạn"],
    "逾期超过设定天数的任务会保存在这里，可以随时补做。": ["Tasks overdue beyond your limit are kept here for later catch-up.", "Các mục trễ quá giới hạn được lưu ở đây để bù sau."],
    "网页版无法在页面关闭后发送系统通知；午夜总结只在页面保持打开时生效。Android 版本会使用系统本地通知，并处理权限、精确闹钟与重启后重新排程。": ["The web version cannot send system notifications after the page closes; the midnight summary only works while it is open. Android will use system local notifications with permissions, exact alarms and rescheduling after reboot.", "Bản web không gửi thông báo hệ thống sau khi đóng trang; tóm tắt nửa đêm chỉ hoạt động khi trang mở. Bản Android sẽ dùng thông báo hệ thống, quyền, báo thức chính xác và lên lịch lại sau khởi động."],
    "结束学期不会删除任何内容，只会停止该学期课程的复习提醒；之后仍可查看全部知识点与难度历史，也可以把单门课程「继续复习」。删除学期会再次确认；如果学期下还有课程，会连同这些课程和知识点一起删除，也可以先编辑课程把课程换到其他学期。": ["Ending a semester deletes nothing; it only stops reminders for its courses. You can still view all points and difficulty history, and continue a course later. Deleting a semester asks for confirmation; if it has courses, they and their points are deleted too, or you can move them to another semester first.", "Kết thúc học kỳ không xóa gì; chỉ dừng nhắc cho các khóa trong kỳ. Bạn vẫn xem được điểm và lịch sử độ khó, và tiếp tục từng khóa sau. Xóa học kỳ sẽ hỏi xác nhận; nếu còn khóa, chúng và điểm kiến thức sẽ bị xóa theo, hoặc hãy chuyển khóa sang kỳ khác trước."],
    "考试日期": ["Exam date", "Ngày thi"],
    "复习截止到考前一天": ["Reviews end the day before the exam", "Ôn đến một ngày trước kỳ thi"],
    "下次": ["Next", "Tiếp"],
    "本周自习": ["Focus this week", "Tự học tuần này"],
    "今日复习": ["Today's review", "Ôn tập hôm nay"],
    "复习单词": ["Review words", "Ôn từ vựng"],
    "下次复习": ["Next review", "Ôn tiếp"],
    "有": ["There are", "Có"],
    "已完成": ["Completed", "Đã hoàn thành"],
    "全部节点已完成": ["All nodes completed", "Đã hoàn thành tất cả mốc"],
    "课程复习": ["Course review", "Ôn khóa học"],
    "项到期": ["due", "đến hạn"],
    "今天已导入": ["Imported today", "Đã nhập hôm nay"],
    "按计划推进": ["Follow the plan", "Theo kế hoạch"],
    "已逾期": ["Overdue", "Đã trễ"],
    "逾期": ["Overdue", "Trễ"],
    "今天": ["Today", "Hôm nay"],
    "明天": ["Tomorrow", "Ngày mai"],
    "最后一天": ["Last day", "Ngày cuối"],
    "最后一次提醒": ["Last reminder", "Nhắc lần cuối"],
    "中文": ["Chinese", "Tiếng Trung"],
    "忆": ["Y", "Y"],
    "未授权": ["not authorized", "chưa cấp quyền"],
    "今日自习": ["Today's focus", "Tự học hôm nay"]
  });

  /* ---------------- 空状态 / 表单补充 ---------------- */
  add({
    "中文": ["Chinese", "Tiếng Trung"],
    "忆": ["Y", "Y"],
    "未授权": ["not authorized", "chưa cấp quyền"],
    "今日自习": ["Today's focus", "Tự học hôm nay"],
    "今天没有到期的课程知识点": ["No course knowledge points due today", "Hôm nay không có điểm kiến thức khóa học đến hạn"],
    "课程复习已经清空": ["Course review is cleared", "Ôn khóa học đã hết"],
    "新知识点会自动排进复习计划。": ["New knowledge points will be scheduled automatically.", "Điểm kiến thức mới sẽ được tự động lên lịch."],
    "前往课程": ["Go to Courses", "Đến Khóa học"],
    "课程名称": ["Course name", "Tên khóa học"],
    "所属学期": ["Semester", "Học kỳ"],
    "学期名称": ["Semester name", "Tên học kỳ"],
    "没有合适的学期？": ["No suitable semester?", "Không có học kỳ phù hợp?"],
    "没有已结束的课程": ["No ended courses", "Không có khóa học đã kết thúc"],
    "考试结束或学期归档后，课程会出现在这里，知识点和记录仍会保留。": ["Courses appear here after the exam or semester ends; knowledge points and records are kept.", "Khóa học xuất hiện ở đây sau khi thi hoặc kết thúc học kỳ; điểm kiến thức và lịch sử được giữ."],
    "还没有单词组，先导入今天背过的单词。": ["No word groups yet. Import the words you studied today first.", "Chưa có nhóm từ. Hãy nhập từ bạn đã học hôm nay trước."],
    "简称 / 术语": ["Abbreviation / term", "Viết tắt / thuật ngữ"],
    "中文含义": ["Chinese meaning", "Nghĩa tiếng Trung"],
    "编辑或删除只在这里进行": ["Edit or delete only here", "Chỉ sửa hoặc xóa tại đây"],
    "还没有术语，点下方按钮添加。": ["No terms yet. Add one with the button below.", "Chưa có thuật ngữ. Thêm bằng nút bên dưới."],
    "标题": ["Title", "Tiêu đề"],
    "正文": ["Text", "Nội dung"],
    "还没有诗词，点下方按钮添加。": ["No poems yet. Add one with the button below.", "Chưa có bài thơ. Thêm bằng nút bên dưới."],
    "周一到周日": ["Monday to Sunday", "Thứ hai đến Chủ nhật"],
    "回到自习开始一次专注，记录会按本地日期累计。": ["Return to Focus to start a session; records accumulate by local date.", "Quay lại Tự học để bắt đầu; lịch sử tính theo ngày địa phương."],
    "开始一次专注后，日历会按每天时长着色。": ["After a focus session, the calendar is colored by daily duration.", "Sau một phiên tập trung, lịch sẽ tô màu theo thời lượng mỗi ngày."],
    "删除学期？": ["Delete semester?", "Xóa học kỳ?"],
    "删除学期": ["Delete semester", "Xóa học kỳ"],
    "删除课程？": ["Delete course?", "Xóa khóa học?"],
    "删除课程": ["Delete course", "Xóa khóa học"],
    "删除术语？": ["Delete term?", "Xóa thuật ngữ?"],
    "删除术语": ["Delete term", "Xóa thuật ngữ"],
    "删除诗词？": ["Delete poem?", "Xóa bài thơ?"],
    "删除诗词": ["Delete poem", "Xóa bài thơ"],
    "删除单词组？": ["Delete word group?", "Xóa nhóm từ?"],
    "删除单词组": ["Delete word group", "Xóa nhóm từ"],
    "删除学期会连同这些课程、知识点和复习记录一起删除，且不可恢复。": ["Deleting the semester also deletes these courses, knowledge points and review records permanently.", "Xóa học kỳ cũng xóa các khóa học, điểm kiến thức và lịch sử ôn vĩnh viễn."],
    "如果只是想把课程换到别的学期，请先编辑课程修改所属学期。": ["If you only want to move the courses, edit each course's semester first.", "Nếu chỉ muốn chuyển khóa học, hãy sửa học kỳ của từng khóa trước."],
    "删除后不可恢复。": ["This cannot be undone.", "Không thể hoàn tác."],
    "预览全部": ["Preview all", "Xem tất cả"],
    "查看列表": ["View list", "Xem danh sách"],
    "确认后会打包成一组，明天开始按组复习。": ["Confirmed words become one group; group review starts tomorrow.", "Từ đã xác nhận sẽ thành một nhóm; mai bắt đầu ôn theo nhóm."],
    "复习时中文默认遮挡；每个词都可以选择「轻松 / 一般 / 吃力」。": ["Chinese is hidden by default; each word can be marked Easy / Normal / Hard.", "Nghĩa tiếng Trung ẩn mặc định; mỗi từ có thể chọn Dễ / Bình thường / Khó."],
    "编辑知识点": ["Edit knowledge point", "Sửa điểm kiến thức"],
    "编辑课程": ["Edit course", "Sửa khóa học"],
    "所属课程": ["Course", "Khóa học"],
    "复习节点：首次学习后 ": ["Review nodes: after first study ", "Các mốc ôn: sau lần học đầu "],
    "复习节点：首次学习后": ["Review nodes: after first study", "Các mốc ôn: sau lần học đầu"],
    "知识点名称": ["Knowledge point title", "Tên điểm kiến thức"],
    "+1 / +2 / +4 / +7 / +15 / +30 天": ["+1 / +2 / +4 / +7 / +15 / +30 days", "+1 / +2 / +4 / +7 / +15 / +30 ngày"],
    "；有考试日期时在考前一天总复习。": ["; with an exam date, a final review is scheduled the day before.", "; có ngày thi sẽ có buổi tổng ôn một ngày trước thi."],
    "已到考试日期": ["Exam date reached", "Đã đến ngày thi"],
    "未设置考试日期，按标准间隔复习": ["No exam date; standard intervals apply", "Chưa có ngày thi; ôn theo khoảng chuẩn"],
    "先复习到期的课程知识点，再复习六级单词。": ["Review due course points first, then CET-6 words.", "Ôn điểm khóa học đến hạn trước, rồi từ CET-6."],
    "没有找到这门课程": ["Course not found", "Không tìm thấy khóa học"],
    "它可能已经被删除。": ["It may have been deleted.", "Có thể khóa học đã bị xóa."]
  });

  /* ---------------- 动态数量 / 日期补充规则 ---------------- */
  var R = [
    [/第 (\d+) 组 · (.+)/g, "Group $1 · $2", "Nhóm $1 · $2"],
    [/^第 (\d+) 组$/g, "Group $1", "Nhóm $1"],
    [/第 (\d+) \/ (\d+) 词/g, "Word $1 / $2", "Từ $1 / $2"],
    [/第 (\d+) \/ (\d+) 次/g, "Session $1 / $2", "Lần $1 / $2"],
    [/第 (\d+) 次复习/g, "Review $1", "Ôn lần $1"],
    [/第 (\d+) 次 · \+(\d+)天/g, "Review $1 · +$2d", "Lần $1 · +$2 ngày"],
    [/第 (\d+) 次/g, "Review $1", "Lần $1"],
    [/第 (\d+) 个单词/g, "Word $1", "Từ $1"],
    [/共 (\d+) 词/g, "$1 words", "$1 từ"],
    [/共 (\d+) 组/g, "$1 groups", "$1 nhóm"],
    [/共 (\d+) 首/g, "$1 poems", "$1 bài"],
    [/共 (\d+) 个术语/g, "$1 terms", "$1 thuật ngữ"],
    [/共 (\d+) 项/g, "$1 items", "$1 mục"],
    [/共 (\d+) 门课程/g, "$1 courses", "$1 môn học"],
    [/共 (\d+) 个知识点/g, "$1 knowledge points", "$1 điểm kiến thức"],
    [/共 (\d+) 个/g, "$1", "$1"],
    [/(\d+) 个知识点/g, "$1 knowledge points", "$1 điểm kiến thức"],
    [/(\d+) 门课程/g, "$1 courses", "$1 môn học"],
    [/(\d+) 组待复习/g, "$1 due groups", "$1 nhóm cần ôn"],
    [/(\d+) 词/g, "$1 words", "$1 từ"],
    [/(\d+) 组/g, "$1 groups", "$1 nhóm"],
    [/(\d+) 首/g, "$1 poems", "$1 bài"],
    [/(\d+) 项/g, "$1 items", "$1 mục"],
    [/(\d+) 条/g, "$1 items", "$1 mục"],
    [/(\d+) 分钟/g, "$1 min", "$1 phút"],
    [/(\d+) 小时/g, "$1 h", "$1 giờ"],
    [/(\d+) 天/g, "$1 days", "$1 ngày"],
    [/逾期 (\d+) 天/g, "Overdue $1d", "Trễ $1 ngày"],
    [/还有 (\d+) 天/g, "$1 days left", "Còn $1 ngày"],
    [/距考试 (\d+) 天/g, "$1 days to exam", "Còn $1 ngày thi"],
    [/约 (\d+) 分钟/g, "~$1 min", "~$1 phút"],
    [/今日 (\d+) 条/g, "$1 today", "$1 hôm nay"],
    [/下次复习 (.+)/g, "Next review $1", "Ôn tiếp $1"],
    [/最早到期 (.+)/g, "Earliest due $1", "Đến hạn sớm nhất $1"],
    [/考试 (.+)/g, "Exam $1", "Thi $1"],
    [/创建于 (.+)/g, "Created $1", "Tạo ngày $1"],
    [/创建 (.+)/g, "Created $1", "Tạo $1"],
    [/原定 (.+)/g, "Originally $1", "Dự kiến $1"],
    [/上次 (.+)/g, "Last: $1", "Lần trước: $1"],
    [/含逾期 (\d+) 项/g, "Including $1 overdue", "Gồm $1 mục trễ"],
    [/按自己的节奏补上/g, "Catch up at your own pace", "Bù theo nhịp của bạn"],
    [/最后一次提醒/g, "Last reminder", "Nhắc lần cuối"],
    [/明天移入逾期任务/g, "Moves to Overdue Tasks tomorrow", "Mai chuyển vào Mục trễ hạn"],
    [/今天有 (\d+) 项逾期任务是最后一次提醒/g, "$1 overdue item(s) get their last reminder today", "Hôm nay có $1 mục trễ được nhắc lần cuối"],
    [/明天会移入「课程 → 逾期任务」，之后仍可补做，不会自动跳过原节点。/g, "They move to Courses → Overdue Tasks tomorrow; you can catch up later without skipping the original node.", "Ngày mai chuyển vào Khóa học → Mục trễ hạn; bạn vẫn có thể bù sau mà không bỏ qua mốc gốc."],
    [/今天有 (\d+) 项待复习/g, "$1 items due today", "$1 mục cần ôn hôm nay"],
    [/有 (\d+) 项已逾期/g, "$1 overdue", "$1 mục trễ"],
    [/课程复习 · (\d+) 项到期/g, "Course review · $1 due", "Ôn khóa học · $1 đến hạn"],
    [/还有 (\d+) 组六级单词可以继续/g, "$1 CET-6 groups to continue", "Còn $1 nhóm CET-6"],
    [/今天还有 (\d+) 个知识点待复习/g, "$1 points still due today", "Còn $1 điểm cần ôn hôm nay"],
    [/下次到期：(.+) · (\d+) 个知识点/g, "Next due: $1 · $2 points", "Đến hạn tiếp: $1 · $2 điểm"],
    [/已逾期 (\d+) 天/g, "Overdue $1d", "Trễ $1 ngày"],
    [/逾期 (\d+) 天/g, "Overdue $1d", "Trễ $1 ngày"],
    [/已录入 (\d+) 个/g, "$1 entered", "Đã nhập $1"],
    [/共 (\d+) 个/g, "$1 total", "Tổng $1"],
    [/全部术语（(\d+)）/g, "All terms ($1)", "Tất cả thuật ngữ ($1)"],
    [/全部诗词（(\d+)）/g, "All poems ($1)", "Tất cả bài thơ ($1)"],
    [/全部知识点（(\d+)）/g, "All knowledge points ($1)", "Tất cả điểm kiến thức ($1)"],
    [/知识点（(\d+)）/g, "Knowledge points ($1)", "Điểm kiến thức ($1)"],
    [/单词组（(\d+)）/g, "Word groups ($1)", "Nhóm từ ($1)"],
    [/课程知识点（(\d+)）/g, "Course points ($1)", "Điểm khóa học ($1)"],
    [/六级单词组（(\d+)）/g, "CET-6 groups ($1)", "Nhóm CET-6 ($1)"],
    [/共 (\d+) 项 · 课程知识点 (\d+) 个 · 六级单词组 (\d+) 组/g, "$1 items · $2 course points · $3 CET-6 groups", "$1 mục · $2 điểm khóa học · $3 nhóm CET-6"],
    [/共 (\d+) 组 · (\d+) 词 · (\d+) 组待复习/g, "$1 groups · $2 words · $3 due", "$1 nhóm · $2 từ · $3 cần ôn"],
    [/（(\d+)）$/g, "($1)", "($1)"]
  ];

  /* 高优先级：包含数字/日期的完整句式，必须先于通用单位替换 */
  var R2 = [
    [/^提醒时间与通知权限 · 当前(.+)$/g, "Reminder times and notification permission · $1", "Giờ nhắc và quyền thông báo · $1"],
    [/复习了 1 个知识点。只记录这次的感受，不作掌握判断。/g, "Reviewed 1 knowledge point. Only how it felt is recorded, not mastery.", "Đã ôn 1 điểm kiến thức. Chỉ ghi cảm nhận, không đánh giá nắm."],
    [/复习了 (\d+) 个知识点。只记录这次的感受，不作掌握判断。/g, "Reviewed $1 knowledge points. Only how it felt is recorded, not mastery.", "Đã ôn $1 điểm kiến thức. Chỉ ghi cảm nhận, không đánh giá nắm."],
    [/下一次复习会按各自的计划自动安排。/g, "The next review will be scheduled automatically.", "Lần ôn tiếp sẽ được lên lịch tự động."],
    [/有 (\d+) 条选择了「吃力」，已经提前下一次复习。/g, "$1 marked Hard; the next review moved earlier.", "$1 mục chọn Khó; lần ôn tiếp được đẩy sớm."],
    [/下次到期：(.+?) · 1 个知识点。/g, "Next due: $1 · 1 knowledge point.", "Đến hạn tiếp: $1 · 1 điểm kiến thức."],
    [/下次到期：(.+?) · (\d+) 个知识点。/g, "Next due: $1 · $2 knowledge points.", "Đến hạn tiếp: $1 · $2 điểm kiến thức."],
    [/今天还有 1 个知识点待复习。/g, "1 knowledge point still due today.", "Còn 1 điểm kiến thức cần ôn hôm nay."],
    [/今天还有 (\d+) 个知识点待复习。/g, "$1 knowledge points still due today.", "Còn $1 điểm kiến thức cần ôn hôm nay."],
    [/还有 1 组六级单词可以继续。/g, "1 CET-6 group to continue.", "Còn 1 nhóm CET-6."],
    [/还有 (\d+) 组六级单词可以继续。/g, "$1 CET-6 groups to continue.", "Còn $1 nhóm CET-6."],
    [/第 (\d+) 组 · 共 1 词。难度只会影响下一次复习时间，不判断掌握。/g, "Group $1 · 1 word. Difficulty only affects the next review time, not mastery.", "Nhóm $1 · 1 từ. Độ khó chỉ ảnh hưởng lần ôn tiếp, không đánh giá nắm."],
    [/第 (\d+) 组 · 共 (\d+) 词。难度只会影响下一次复习时间，不判断掌握。/g, "Group $1 · $2 words. Difficulty only affects the next review time, not mastery.", "Nhóm $1 · $2 từ. Độ khó chỉ ảnh hưởng lần ôn tiếp, không đánh giá nắm."],
    [/共 1 词。难度只会影响下一次复习时间，不判断掌握。/g, "1 word. Difficulty only affects the next review time, not mastery.", "1 từ. Độ khó chỉ ảnh hưởng lần ôn tiếp, không đánh giá nắm."],
    [/共 (\d+) 词。难度只会影响下一次复习时间，不判断掌握。/g, "$1 words. Difficulty only affects the next review time, not mastery.", "$1 từ. Độ khó chỉ ảnh hưởng lần ôn tiếp, không đánh giá nắm."],
    [/下次复习：/g, "Next review: ", "Ôn tiếp: "],
    [/考试日期 (.+?) · 还有 (\d+) 天/g, "Exam $1 · $2 days left", "Thi $1 · còn $2 ngày"],
    [/考试日期 (.+?) · 已到考试日期/g, "Exam $1 · date reached", "Thi $1 · đã đến ngày"],
    [/复习后选择「轻松 \/ 一般 \/ 吃力」；「吃力」会把下一次复习提前到约 1 天后。/g, "After review, choose Easy / Normal / Hard; Hard moves the next review to about 1 day later.", "Sau khi ôn, chọn Dễ / Bình thường / Khó; Khó sẽ đẩy lần ôn tiếp còn khoảng 1 ngày."],
    [/复习后选择「轻松 \/ 一般 \/ 吃力」；「吃力」会把下一次复习提前到约 (\d+) 天后。/g, "After review, choose Easy / Normal / Hard; Hard moves the next review to about $1 days later.", "Sau khi ôn, chọn Dễ / Bình thường / Khó; Khó sẽ đẩy lần ôn tiếp còn khoảng $1 ngày."],
    [/^删除「(.+)」？这个学期没有课程，删除后不可恢复。$/g, "Delete \"$1\"? This semester has no courses; this cannot be undone.", "Xóa \"$1\"? Học kỳ này không có khóa học; không thể hoàn tác."],
    [/^这个学期还有 (\d+) 门课程、(\d+) 个知识点。$/g, "This semester still has $1 courses and $2 knowledge points.", "Học kỳ này còn $1 môn học và $2 điểm kiến thức."],
    [/^删除「(.+)」？$/g, "Delete \"$1\"?", "Xóa \"$1\"?"],
    [/编辑或删除只在这里进行/g, "Edit or delete only here", "Chỉ sửa hoặc xóa tại đây"],
    [/^复习 (\d+) \/ (\d+)$/g, "Review $1 / $2", "Ôn $1 / $2"],
    [/^(\d{4}) 秋季学期（已结束）$/g, "$1 Fall semester (ended)", "Học kỳ Thu $1 (đã kết thúc)"],
    [/^(\d{4}) 春季学期（已结束）$/g, "$1 Spring semester (ended)", "Học kỳ Xuân $1 (đã kết thúc)"],
    [/^1 天后再见$/g, "1 day later", "1 ngày nữa"],
    [/^(\d+) 天后再见$/g, "$1 days later", "$1 ngày nữa"],
    [/^1 天后$/g, "After 1 day", "Sau 1 ngày"],
    [/^(\d+) 天后$/g, "After $1 days", "Sau $1 ngày"],
    [/^1 天$/g, "1 day", "1 ngày"],
    [/^(\d+) 天$/g, "$1 days", "$1 ngày"],
    [/^1 个知识点$/g, "1 knowledge point", "1 điểm kiến thức"],
    [/^1 门课程$/g, "1 course", "1 môn học"],
    [/^1 门$/g, "1 course", "1 môn"],
    [/^1 组单词$/g, "1 word group", "1 nhóm từ"],
    [/^1 组$/g, "1 group", "1 nhóm"],
    [/^1 词$/g, "1 word", "1 từ"],
    [/^1 首诗词$/g, "1 poem", "1 bài thơ"],
    [/^1 首$/g, "1 poem", "1 bài"],
    [/^1 个术语$/g, "1 term", "1 thuật ngữ"],
    [/^1 项$/g, "1 item", "1 mục"],
    [/^1 条自习记录$/g, "1 focus record", "1 bản ghi tự học"],
    [/^1 条$/g, "1 item", "1 mục"],
    [/^1 次$/g, "1 session", "1 lần"],
    [/^1 门 · (.+)$/g, "1 course · $1", "1 môn · $1"],
    [/^共 1 首$/g, "1 poem", "1 bài"],
    [/^共 1 词$/g, "1 word", "1 từ"],
    [/^共 1 组$/g, "1 group", "1 nhóm"],
    [/^共 1 个术语$/g, "1 term", "1 thuật ngữ"],
    [/^共 1 项$/g, "1 item", "1 mục"],
    [/^共 1 门课程$/g, "1 course", "1 môn học"],
    [/^共 1 个知识点$/g, "1 knowledge point", "1 điểm kiến thức"],
    [/^开始本课程复习 · 1 条$/g, "Start course review · 1 item", "Bắt đầu ôn khóa · 1 mục"],
    [/^还有 1 组六级单词可以继续。$/g, "1 CET-6 group to continue.", "Còn 1 nhóm CET-6."],
    [/^今天还有 1 个知识点待复习。$/g, "1 knowledge point still due today.", "Còn 1 điểm kiến thức cần ôn hôm nay."],
    [/^(.+)，今天有 (\d+) 项待复习$/g, "$1, $2 items due today", "$1, $2 mục cần ôn hôm nay"],
    [/^今日自习 (.+)$/g, "Today's focus $1", "Tự học hôm nay $1"],
    [/^未授权$/g, "Not authorized", "Chưa cấp quyền"],
    [/未授权/g, "not authorized", "chưa cấp quyền"],
    [/^逾期第 1–(\d+) 天会继续留在今日列表；第 (\d+) 天标记为「最后一次提醒」；超过 (\d+) 天后会从今日移出，保存到「课程 → 逾期任务」，可以稍后补做。补做时再按难度进入下一节点，不会自动跳过原任务。课程或六级考试结束后不再提醒。$/g, "Days 1–$1 overdue stay in Today; day $2 is marked Last reminder; after $3 days it moves to Courses → Overdue tasks for later catch-up. Completing it reschedules by difficulty and does not skip the original node. Reminders stop after the course/CET-6 exam.", "Trễ ngày 1–$1 vẫn ở Hôm nay; ngày $2 đánh dấu Nhắc lần cuối; sau $3 ngày chuyển vào Khóa học → Mục trễ hạn để bù sau. Hoàn thành sẽ lên lịch lại theo độ khó và không bỏ qua mốc gốc. Nhắc dừng sau kỳ thi khóa/CET-6."],
    [/^今天有 (\d+) 项逾期任务是最后一次提醒$/g, "$1 overdue item(s) get their last reminder today", "Hôm nay có $1 mục trễ được nhắc lần cuối"],
    [/^明天会移入「课程 → 逾期任务」，之后仍可补做，不会自动跳过原节点。$/g, "They move to Courses → Overdue tasks tomorrow; you can catch up later without skipping the original node.", "Ngày mai chuyển vào Khóa học → Mục trễ hạn; bạn vẫn có thể bù sau mà không bỏ qua mốc gốc."],
    [/^有 (\d+) 项逾期任务已移入「课程 → 逾期任务」$/g, "$1 overdue task(s) moved to Courses → Overdue tasks", "$1 mục trễ đã chuyển vào Khóa học → Mục trễ hạn"],
    [/^当前共保存 (\d+) 门课程、(\d+) 个知识点、(\d+) 组单词、(\d+) 个术语、(\d+) 首诗词、(\d+) 条自习记录。$/g, "Currently saved: $1 courses, $2 knowledge points, $3 word groups, $4 terms, $5 poems, $6 focus records.", "Hiện lưu: $1 môn học, $2 điểm kiến thức, $3 nhóm từ, $4 thuật ngữ, $5 bài thơ, $6 bản ghi tự học."],
    [/^(\d+) 门 · 保留知识点与(复习)?记录$/g, "$1 courses · knowledge points and records kept", "$1 môn · giữ điểm kiến thức và lịch sử"],
    [/^(\d+) 项 · 暂无逾期任务$/g, "$1 items · no overdue tasks", "$1 mục · không có mục trễ"],
    [/^(\d+) 项 · 已从今日移出，可稍后补做$/g, "$1 items · moved out of Today; catch up later", "$1 mục · đã chuyển khỏi Hôm nay; bù sau"],
    [/^(.+)记录了 (.+) 学习时间，辛苦了，明天继续按自己的节奏来。$/g, "$1 recorded $2 of study time. Well done; keep going at your own pace tomorrow.", "$1 đã ghi $2 thời gian học. Cố gắng nhé, mai tiếp tục theo nhịp của bạn."],
    [/^今天没有记录学习时间，也没关系，想学时随时回来。$/g, "No study time recorded today. That is okay; come back whenever you want to study.", "Hôm nay không có thời gian học. Không sao; quay lại khi bạn muốn."],
    [/^忆曲线 · 今日学习总结$/g, "Yiquxian · Today's study summary", "Yiquxian · Tóm tắt học hôm nay"],
    [/ 本周累计 (.+)。/g, " This week: $1.", " Tuần này: $1."],
    [/ 本月累计 (.+)。/g, " This month: $1.", " Tháng này: $1."],
    [/^有 (\d+) 项已逾期，不用着急，按自己的节奏补上就好。$/g, "$1 overdue. No rush; catch up at your own pace.", "$1 mục trễ. Đừng vội; bù theo nhịp của bạn."],
    [/^今天有 (\d+) 项待复习$/g, "$1 items due today", "$1 mục cần ôn hôm nay"],
    [/^课程复习 · (\d+) 项到期$/g, "Course review · $1 due", "Ôn khóa học · $1 đến hạn"],
    [/^开始本课程复习 · (\d+) 条$/g, "Start course review · $1 items", "Bắt đầu ôn khóa · $1 mục"],
    [/^还有 (\d+) 组六级单词可以继续。$/g, "$1 CET-6 groups to continue.", "Còn $1 nhóm CET-6."],
    [/^今天还有 (\d+) 个知识点待复习。$/g, "$1 knowledge points still due today.", "Còn $1 điểm kiến thức cần ôn hôm nay."],
    [/^下次到期：(.+) · (\d+) 个知识点。$/g, "Next due: $1 · $2 knowledge points.", "Đến hạn tiếp: $1 · $2 điểm kiến thức."],
    [/^(.+) · 今日复习$/g, "$1 · Today's review", "$1 · Ôn tập hôm nay"],
    [/^含逾期 (\d+) 项，按自己的节奏补上$/g, "Including $1 overdue; catch up at your own pace", "Gồm $1 mục trễ; bù theo nhịp của bạn"],
    [/^还有 (\d+) 天 · 复习(节点)?截止到考前一天$/g, "$1 days left · reviews end the day before the exam", "Còn $1 ngày · ôn đến một ngày trước thi"],
    [/^(\d+) 天(后)?$/g, "After $1 days", "Sau $1 ngày"],
    [/^第 (\d+) 组 · (.+)$/g, "Group $1 · $2", "Nhóm $1 · $2"],
    [/^第 (\d+) 组$/g, "Group $1", "Nhóm $1"],
    [/^第 (\d+) \/ (\d+) 词 · 中文先遮挡$/g, "Word $1 / $2 · Chinese hidden", "Từ $1 / $2 · ẩn nghĩa"],
    [/^第 (\d+) \/ (\d+) 词$/g, "Word $1 / $2", "Từ $1 / $2"],
    [/^第 (\d+) \/ (\d+) 次/g, "Session $1 / $2", "Lần $1 / $2"],
    [/^第 (\d+) 次复习$/g, "Review $1", "Ôn lần $1"],
    [/^第 (\d+) 次 · \+(\d+)天$/g, "Review $1 · +$2d", "Lần $1 · +$2 ngày"],
    [/^第 (\d+) 次$/g, "Review $1", "Lần $1"],
    [/^第 (\d+) 个单词$/g, "Word $1", "Từ $1"],
    [/^共 (\d+) 词 · 第 (\d+) 次复习 · 下次 (.+)$/g, "$1 words · review $2 · next $3", "$1 từ · ôn lần $2 · tiếp $3"],
    [/^(\d+) 词 · 第 (\d+) 次复习 · 下次 (.+)$/g, "$1 words · review $2 · next $3", "$1 từ · ôn lần $2 · tiếp $3"],
    [/^(\d+) 词 · 原定 (.+) · 第 (\d+) 次复习$/g, "$1 words · originally $2 · review $3", "$1 từ · dự kiến $2 · ôn lần $3"],
    [/^共 (\d+) 组 · (\d+) 词 · (\d+) 组待复习$/g, "$1 groups · $2 words · $3 due", "$1 nhóm · $2 từ · $3 cần ôn"],
    [/^共 (\d+) 项 · 课程知识点 (\d+) 个 · 六级单词组 (\d+) 组$/g, "$1 items · $2 course points · $3 CET-6 groups", "$1 mục · $2 điểm khóa · $3 nhóm CET-6"],
    [/^(\d+) 门课程 · (\d+) 个知识点$/g, "$1 courses · $2 knowledge points", "$1 môn · $2 điểm kiến thức"],
    [/^(\d+) 门 · (.+)$/g, "$1 courses · $2", "$1 môn · $2"],
    [/^(\d+) 个知识点$/g, "$1 knowledge points", "$1 điểm kiến thức"],
    [/^(\d+) 门课程$/g, "$1 courses", "$1 môn học"],
    [/^(\d+) 组待复习$/g, "$1 due groups", "$1 nhóm cần ôn"],
    [/^(\d+) 个术语$/g, "$1 terms", "$1 thuật ngữ"],
    [/^(\d+) 首诗词$/g, "$1 poems", "$1 bài thơ"],
    [/^(\d+) 组单词$/g, "$1 word groups", "$1 nhóm từ"],
    [/^(\d+) 条自习记录$/g, "$1 focus records", "$1 bản ghi tự học"],
    [/^(\d+) 词$/g, "$1 words", "$1 từ"],
    [/^(\d+) 组$/g, "$1 groups", "$1 nhóm"],
    [/^(\d+) 首$/g, "$1 poems", "$1 bài"],
    [/^(\d+) 项$/g, "$1 items", "$1 mục"],
    [/^(\d+) 条$/g, "$1 items", "$1 mục"],
    [/^(\d+) 次$/g, "$1 sessions", "$1 lần"],
    [/^(\d+) 分钟$/g, "$1 min", "$1 phút"],
    [/^(\d+) 小时$/g, "$1 h", "$1 giờ"],
    [/^逾期 (\d+) 天$/g, "Overdue $1d", "Trễ $1 ngày"],
    [/^已逾期 (\d+) 天$/g, "Overdue $1d", "Trễ $1 ngày"],
    [/^还有 (\d+) 天$/g, "$1 days left", "Còn $1 ngày"],
    [/^距考试 (\d+) 天$/g, "$1 days to exam", "Còn $1 ngày thi"],
    [/^约 (\d+) 分钟$/g, "~$1 min", "~$1 phút"],
    [/^今日 (\d+) 条$/g, "$1 today", "$1 hôm nay"],
    [/^下次复习 (.+)$/g, "Next review $1", "Ôn tiếp $1"],
    [/^最早到期 (.+)$/g, "Earliest due $1", "Đến hạn sớm nhất $1"],
    [/^考试 (.+)$/g, "Exam $1", "Thi $1"],
    [/^六级考试 · (.+)$/g, "CET-6 exam · $1", "Thi CET-6 · $1"],
    [/^创建于 (.+)$/g, "Created $1", "Tạo ngày $1"],
    [/^创建 (.+)$/g, "Created $1", "Tạo $1"],
    [/^原定 (.+)$/g, "Originally $1", "Dự kiến $1"],
    [/^上次 (.+)$/g, "Last: $1", "Lần trước: $1"],
    [/^全部术语（(\d+)）$/g, "All terms ($1)", "Tất cả thuật ngữ ($1)"],
    [/^全部诗词（(\d+)）$/g, "All poems ($1)", "Tất cả bài thơ ($1)"],
    [/^全部知识点（(\d+)）$/g, "All knowledge points ($1)", "Tất cả điểm kiến thức ($1)"],
    [/^知识点（(\d+)）$/g, "Knowledge points ($1)", "Điểm kiến thức ($1)"],
    [/^单词组（(\d+)）$/g, "Word groups ($1)", "Nhóm từ ($1)"],
    [/^课程知识点（(\d+)）$/g, "Course points ($1)", "Điểm khóa học ($1)"],
    [/^六级单词组（(\d+)）$/g, "CET-6 groups ($1)", "Nhóm CET-6 ($1)"],
    [/本周自习/g, "Focus this week ", "Tự học tuần này "],
    [/^午夜学习总结 · 当前/g, "Midnight study summary · currently ", "Tóm tắt học tập nửa đêm · hiện "],
    [/^(\d{4}) 秋季学期/g, "$1 Fall semester", "Học kỳ Thu $1"],
    [/^(\d{4}) 春季学期/g, "$1 Spring semester", "Học kỳ Xuân $1"],
    [/(\d{4}) 秋季学期/g, "$1 Fall semester", "Học kỳ Thu $1"],
    [/(\d{4}) 春季学期/g, "$1 Spring semester", "Học kỳ Xuân $1"],
    [/^(\d{4}) (秋季|春季)学期（已结束）$/g, "$1 semester (ended)", "Học kỳ $1 (đã kết thúc)"],
    [/^(\d{4}) 年 (\d{1,2}) 月$/g, "Month $2, $1", "Tháng $2, $1"],
    [/^(\d{1,2})月$/g, "Month $1", "Tháng $1"]
  ];
  R = R2.concat(R);

  function lang(){ return (YX.state && YX.state.settings && YX.state.settings.language) || 'zh'; }
  function idx(){ var l = lang(); return l === 'en' ? 0 : l === 'vi' ? 1 : -1; }

  function trLine(line){
    var l = idx();
    if(l < 0 || !/[\u4e00-\u9fff]/.test(line)) return line;
    var m = line.match(/^(\s*)(.*?)(\s*)$/);
    if(!m) return line;
    var lead = m[1], core = m[2], tail = m[3];
    if(!core) return line;
    var exact = P[core];
    if(exact) return lead + exact[l] + tail;
    var special = core;
    if(l >= 0){
      var months = [['Jan','Th1'],['Feb','Th2'],['Mar','Th3'],['Apr','Th4'],['May','Th5'],['Jun','Th6'],['Jul','Th7'],['Aug','Th8'],['Sep','Th9'],['Oct','Th10'],['Nov','Th11'],['Dec','Th12']];
      special = special.replace(/^(\d{1,2})月$/, function(_, mm){
        var n = Number(mm);
        return n >= 1 && n <= 12 ? months[n - 1][l] : _;
      });
      special = special.replace(/^(\d{4}) 年 (\d{1,2}) 月$/, function(_, y, mm){
        var n = Number(mm);
        return n >= 1 && n <= 12 ? months[n - 1][l] + ' ' + y : _;
      });
    }
    if(special !== core) return lead + special + tail;
    var out = core;
    for(var i = 0; i < R.length; i++){
      var rule = R[i];
      var re = new RegExp(rule[0].source, rule[0].flags);
      if(re.test(out)) out = out.replace(new RegExp(rule[0].source, rule[0].flags), l === 0 ? rule[1] : rule[2]);
    }
    return out === core ? line : lead + out + tail;
  }
  function trText(text){
    if(idx() < 0) return text;
    return String(text).split('\n').map(trLine).join('\n');
  }

  function shouldSkip(el){
    if(!el) return false;
    if(el.nodeType === 1 && (el.tagName === 'SCRIPT' || el.tagName === 'STYLE' || el.tagName === 'TEXTAREA')) return true;
    return !!(el.closest && el.closest('[data-i18n-skip]'));
  }

  var applying = false;
  function apply(root){
    if(idx() < 0) return;
    root = root || document.body;
    if(!root || applying) return;
    applying = true;
    try{
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      var nodes = [];
      while(walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function(node){
        if(node.__yxOrig == null) node.__yxOrig = node.nodeValue;
        var src = node.__yxOrig || '';
        if(!/[\u4e00-\u9fff]/.test(src)) return;
        if(shouldSkip(node.parentElement)) return;
        var next = trText(src);
        if(next !== node.nodeValue) node.nodeValue = next;
      });
      var els = root.querySelectorAll ? root.querySelectorAll('[placeholder],[title],[aria-label]') : [];
      Array.prototype.forEach.call(els, function(el){
        if(shouldSkip(el)) return;
        if(!el.__yxOrigAttrs) el.__yxOrigAttrs = {};
        ['placeholder', 'title', 'aria-label'].forEach(function(attr){
          if(el.__yxOrigAttrs[attr] == null){
            var raw = el.getAttribute(attr);
            if(raw == null) return;
            el.__yxOrigAttrs[attr] = raw;
          }
          var v = el.__yxOrigAttrs[attr];
          if(v && /[\u4e00-\u9fff]/.test(v)){
            var nv = trText(v);
            if(nv !== v) el.setAttribute(attr, nv);
          }
        });
      });
    }catch(err){ console.warn('i18n apply failed', err); }
    finally{ applying = false; }
  }

  /* 切回中文时，把静态节点上被替换掉的原文还原 */
  function restore(root){
    root = root || document.body;
    if(!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    while(walker.nextNode()){
      var node = walker.currentNode;
      if(node.__yxOrig != null && node.nodeValue !== node.__yxOrig) node.nodeValue = node.__yxOrig;
    }
    var els = root.querySelectorAll ? root.querySelectorAll('[placeholder],[title],[aria-label]') : [];
    Array.prototype.forEach.call(els, function(el){
      var o = el.__yxOrigAttrs;
      if(!o) return;
      ['placeholder', 'title', 'aria-label'].forEach(function(attr){
        if(o[attr] != null) el.setAttribute(attr, o[attr]);
      });
    });
  }

  var pending = false;
  function scheduleApply(){
    if(pending) return;
    pending = true;
    requestAnimationFrame(function(){ pending = false; apply(document.body); });
  }
  function hasChinese(node){
    if(!node) return false;
    if(node.nodeType === 3) return /[\u4e00-\u9fff]/.test(node.nodeValue || '');
    if(node.nodeType === 1) return /[\u4e00-\u9fff]/.test(node.textContent || '');
    return false;
  }
  function startObserver(){
    if(typeof MutationObserver === 'undefined') return;
    var obs = new MutationObserver(function(records){
      for(var i = 0; i < records.length; i++){
        var r = records[i];
        if(r.type === 'characterData' && hasChinese(r.target)){ scheduleApply(); return; }
        if(r.type === 'childList'){
          for(var j = 0; j < r.addedNodes.length; j++){
            if(hasChinese(r.addedNodes[j])){ scheduleApply(); return; }
          }
        }
      }
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function setLanguage(next){
    if(['zh', 'en', 'vi'].indexOf(next) === -1) next = 'zh';
    YX.state.settings.language = next;
    YX.save();
    document.documentElement.lang = next === 'zh' ? 'zh-CN' : next;
    document.title = next === 'zh' ? '忆曲线' : 'Yiquxian';
    if(next === 'zh') restore(document.body);
    if(YX.ui){
      YX.ui.closeDialog();
      YX.ui.rerender();
    }
    apply(document.body);
  }

  YX.i18n = {
    P: P,
    t: trText,
    apply: apply,
    setLanguage: setLanguage,
    start: function(){
      document.documentElement.lang = lang() === 'zh' ? 'zh-CN' : lang();
      document.title = lang() === 'zh' ? '忆曲线' : 'Yiquxian';
      apply(document.body);
      startObserver();
    }
  };
})();
