/* ============================================================
   课程 · 学期 · 知识点 · 难度反馈复习
   ============================================================ */
(function(){
  'use strict';
  var YX = window.YX, ui = YX.ui, P = YX.plan, D = YX.data, F = YX.fmt, E = YX.util.esc;

  var semesterViewId = null;
  var detailTab = 'points';
  var timelineFilter = 'all';
  var pointSearch = '';
  var lastCourseId = null;
  var endedQuery = '';
  var review = null;
  var reviewKey = '';

  /* ---------------- 通用 ---------------- */
  function courseStats(c){
    var pts = D.pointsOf(c.id);
    var due = 0, next = null, last = null;
    pts.forEach(function(p){
      var plan = P.knowledgePlan(c, p);
      if(plan.next){
        if(plan.next.date <= F.todayISO()) due++;
        if(!next || plan.next.date < next) next = plan.next.date;
      }
      if(p.lastReviewed && (!last || p.lastReviewed > last)) last = p.lastReviewed;
    });
    return { points: pts.length, due: due, next: next, last: last };
  }
  function examBadge(c){
    if(c.archived) return '<span class="badge future">已结束</span>';
    if(!c.examISO) return '<span class="badge future">未设考试</span>';
    var d = F.diffISO(F.todayISO(), c.examISO);
    if(d < 0) return '<span class="badge future">已考完</span>';
    if(d === 0) return '<span class="badge amber">今天考试</span>';
    if(d <= 7) return '<span class="badge overdue">还有 ' + d + ' 天</span>';
    return '<span class="badge today">还有 ' + d + ' 天</span>';
  }
  function emptyState(mark, title, desc, actions){
    return '<div class="empty"><div class="empty-mark">' + ui.icon(mark) + '</div>'
      + '<p><b style="font-size:14px;color:var(--ink)">' + title + '</b><br>' + desc + '</p>'
      + (actions || '') + '</div>';
  }
  function semesterName(id){
    var s = D.semesterById(id);
    return s ? s.name : '未分学期';
  }
  function currentViewSemester(){
    if(semesterViewId && D.semesterById(semesterViewId)) return D.semesterById(semesterViewId);
    return D.currentSemester();
  }
  function courseCard(c){
    var st = courseStats(c);
    var sem = D.semesterById(c.semesterId);
    var examText = c.examISO ? '考试 ' + F.fmtMD(c.examISO) : '未设置考试日期';
    var nextText = st.next
      ? (st.next < F.todayISO() ? '最早到期 ' + F.fmtMD(st.next) : '下次复习 ' + F.fmtMD(st.next))
      : (st.points ? '暂无后续节点' : '还没有知识点');
    var status = c.archived || (sem && sem.archivedAt) ? '<span class="badge future">已结束</span>' : examBadge(c);
    return '<article class="course-card" data-action="openCourseDetail" data-id="' + c.id + '">'
      + '<div class="row-between" style="align-items:flex-start"><div style="min-width:0">'
      + '<div class="course-name">' + E(c.name) + '</div>'
      + '<div class="course-meta"><span>' + E(semesterName(c.semesterId)) + '</span><span>' + examText + '</span></div>'
      + '</div>' + status + '</div>'
      + '<div class="course-foot"><div class="row" style="gap:12px;flex-wrap:wrap">'
      + '<span>' + st.points + ' 个知识点</span>'
      + '<span class="' + (st.due ? 'badge today' : 'muted') + '">' + (st.due ? '今日 ' + st.due + ' 条' : '今日 0 条') + '</span>'
      + '<span class="muted">' + nextText + '</span>'
      + '</div>' + ui.icon('chevronRight', 'chev') + '</div></article>';
  }

  /* ---------------- 课程列表 ---------------- */
  YX.views.courses = {
    topbar: function(){
      return {
        title: '课程',
        sub: '按学期整理知识点',
        actions: '<button class="tb-btn" data-action="openCourseForm" aria-label="添加课程">' + ui.icon('plus') + '</button>'
          + '<button class="tb-btn" data-action="openProfile" aria-label="我的"><span class="avatar">忆</span></button>'
      };
    },
    render: function(){
      var sem = currentViewSemester();
      semesterViewId = sem ? sem.id : null;
      var courses = sem ? D.coursesOf(sem.id) : [];
      var active = courses.filter(function(c){ return D.courseReviewing(c); });
      var ended = D.endedCourses();
      var overdueCount = D.shelvedPoints().length + D.shelvedGroups().length;
      var coursesHtml = courses.length ? '<div class="grid-2">' + courses.map(courseCard).join('') + '</div>'
        : emptyState('book', '这个学期还没有课程', '添加课程，设置考试日期后，知识点会自动排进复习计划。',
          '<button class="btn btn-sm btn-primary" data-action="openCourseForm">添加课程</button>');
      var semOptions = YX.state.semesters.map(function(s){
        return '<option value="' + s.id + '"' + (sem && s.id === sem.id ? ' selected' : '') + '>' + E(s.name) + (s.archivedAt ? '（已结束）' : '') + '</option>';
      }).join('');
      var archiveBanner = '';
      if(sem && sem.archivedAt){
        archiveBanner = '<div class="course-ended-banner" style="margin-bottom:12px">' + ui.icon('clock')
          + '<div style="flex:1"><b>这个学期已结束</b><br>全部知识点与复习记录仍保留，默认停止提醒。</div>'
          + '<button class="btn btn-sm btn-outline" data-action="openSemesterForm">新建学期</button></div>';
      }else if(sem && sem.endISO && sem.endISO < F.todayISO()){
        archiveBanner = '<div class="course-ended-banner" style="margin-bottom:12px;background:var(--amber-soft);color:#7A5514">' + ui.icon('warn')
          + '<div style="flex:1"><b>学期已到结束日期</b><br>可以归档学期，或先继续复习。</div>'
          + '<button class="btn btn-sm btn-outline" data-action="endSemester" data-id="' + sem.id + '">结束学期</button></div>';
      }
      return '<div>'
        + '<div class="row-between" style="margin-bottom:14px">'
        + '<select class="semester-select" id="semesterSelect" aria-label="选择学期">' + semOptions + '</select>'
        + '<button class="link" data-action="openSemesterManage">管理学期</button></div>'
        + archiveBanner
        + '<div class="row-between" style="margin-bottom:10px">'
        + '<div><div class="section-title">' + (sem ? E(sem.name) : '当前学期') + '</div>'
        + '<div class="section-note">' + (sem ? F.fmtMD(sem.startISO) + ' – ' + F.fmtMD(sem.endISO) : '') + '</div></div>'
        + '<button class="btn btn-sm btn-primary" data-action="openCourseForm">' + ui.icon('plus') + '添加课程</button>'
        + '</div>'
        + coursesHtml
        + '<div class="section-head"><span class="section-title">课程状态</span></div>'
        + '<div class="tile-list">'
        + '<div class="tile" data-action="openOverdueTasks"><div class="tile-icon">' + ui.icon('warn') + '</div>'
        + '<div class="tile-main"><div class="tile-title">逾期任务</div><div class="tile-sub">'
        + (overdueCount ? overdueCount + ' 项 · 已从今日移出，可稍后补做' : '0 项 · 暂无逾期任务') + '</div></div>'
        + ui.icon('chevronRight', 'chev') + '</div>'
        + '<div class="tile" data-action="openEndedCourses"><div class="tile-icon">' + ui.icon('clock') + '</div>'
        + '<div class="tile-main"><div class="tile-title">已结束课程</div><div class="tile-sub">' + ended.length + ' 门 · 保留知识点与复习记录</div></div>'
        + ui.icon('chevronRight', 'chev') + '</div>'
        + '<div class="tile" data-action="openSemesterManage"><div class="tile-icon">' + ui.icon('calendar') + '</div>'
        + '<div class="tile-main"><div class="tile-title">学期管理</div><div class="tile-sub">新增、编辑或结束学期</div></div>'
        + ui.icon('chevronRight', 'chev') + '</div></div>'
        + '</div>';
    },
    mount: function(){
      var sel = document.getElementById('semesterSelect');
      if(sel) sel.addEventListener('change', function(){
        semesterViewId = sel.value;
        ui.rerender();
      });
    }
  };

  /* ---------------- 课程详情 ---------------- */
  YX.views.courseDetail = {
    topbar: function(params){
      var c = D.courseById(params.courseId);
      return {
        title: c ? c.name : '课程详情',
        sub: c ? semesterName(c.semesterId) : '',
        actions: c ? '<button class="btn btn-sm btn-outline" data-action="openCourseManage" data-id="' + c.id + '">管理</button>' : ''
      };
    },
    render: function(params){
      var c = D.courseById(params.courseId);
      if(!c) return emptyState('warn', '没有找到这门课程', '它可能已经被删除。', '<button class="btn btn-sm btn-outline" data-action="back">返回</button>');
      var pts = D.pointsOf(c.id);
      var st = courseStats(c);
      var ended = D.courseEnded(c);
      var tabs = '<div class="seg" style="margin-top:16px">'
        + '<button class="' + (detailTab === 'points' ? 'active' : '') + '" data-action="courseTab" data-tab="points">知识点</button>'
        + '<button class="' + (detailTab === 'timeline' ? 'active' : '') + '" data-action="courseTab" data-tab="timeline">时间线</button></div>';
      var body = detailTab === 'timeline' ? timelineHtml(c, pts) : pointsTabHtml(c, pts);
      var reviewBtn = ended
        ? '<button class="btn btn-sm btn-outline" data-action="resumeCourse" data-id="' + c.id + '">继续复习</button>'
        : st.due > 0
          ? '<button class="btn btn-sm btn-tonal" data-action="startCourseReview" data-id="' + c.id + '">' + ui.icon('play') + '开始本课程复习 · ' + st.due + ' 条</button>'
          : '';
      var reviewHint = '';
      if(!ended){
        if(st.due > 0){
          reviewHint = '只复习本课程今天到期或逾期的知识点，不包含其他课程和六级单词。';
        }else if(pts.length){
          reviewHint = '今天没有到期的知识点' + (st.next ? '，下次复习 ' + F.fmtMD(st.next) : '') + '。本课程复习只针对今日到期内容。';
        }else{
          reviewHint = '添加知识点后，到期时可以在这里开始本课程复习。';
        }
      }
      return '<div>'
        + '<div class="card primary-soft">'
        + '<div class="row-between"><div class="row">'
        + '<div class="type-mark" style="background:#fff">' + ui.icon('book') + '</div>'
        + '<div><div class="card-title" style="font-size:18px">' + E(c.name) + '</div>'
        + '<div class="card-sub">' + E(semesterName(c.semesterId)) + (c.examISO ? ' · 考试 ' + F.fmtMD(c.examISO) : '') + '</div></div>'
        + '</div>' + examBadge(c) + '</div>'
        + '<div class="row" style="gap:16px;margin-top:14px;flex-wrap:wrap">'
        + '<div><div class="tiny muted">知识点</div><b style="font-size:20px">' + pts.length + '</b></div>'
        + '<div><div class="tiny muted">今日待复习</div><b style="font-size:20px;color:var(--primary-strong)">' + st.due + '</b></div>'
        + '<div><div class="tiny muted">' + (st.next && st.next < F.todayISO() ? '最早到期' : '下次复习') + '</div><b style="font-size:14px">' + (st.next ? F.fmtMD(st.next) : '—') + '</b></div></div>'
        + '<div class="btn-row" style="margin-top:16px">'
        + '<button class="btn btn-sm btn-primary" data-action="openPointForm" data-course-id="' + c.id + '">' + ui.icon('plus') + '添加知识点</button>'
        + reviewBtn
        + '</div>'
        + (reviewHint ? '<div class="helper" style="margin-top:10px">' + reviewHint + '</div>' : '')
        + '</div>'
        + (ended ? '<div class="course-ended-banner" style="margin-top:12px">' + ui.icon('clock')
          + '<div style="flex:1"><b>复习提醒已停止</b><br>课程已结束，知识点、难度历史仍可查看；可随时继续复习。</div></div>' : '')
        + (c.note ? '<div class="card" style="margin-top:12px"><div class="card-title">备注</div><div class="card-sub" style="white-space:pre-line">' + E(c.note) + '</div></div>' : '')
        + tabs + body
        + '</div>';
    },
    mount: function(params){
      var c = D.courseById(params.courseId);
      if(!c) return;
      var input = document.getElementById('pointSearch');
      if(input){
        input.value = pointSearch;
        input.addEventListener('input', function(){
          pointSearch = input.value;
          var box = document.getElementById('coursePointList');
          if(box) box.innerHTML = pointCardsHtml(c, pointSearch);
        });
      }
    }
  };

  function pointsTabHtml(c, pts){
    var list = pts.length ? pointCardsHtml(c, pointSearch) : emptyState('book', '还没有知识点',
      '把一章内容拆成几个知识点添加，保存后会立刻生成复习计划。',
      '<button class="btn btn-sm btn-primary" data-action="openPointForm" data-course-id="' + c.id + '">添加知识点</button>');
    return '<div class="section-head"><span class="section-title">全部知识点（' + pts.length + '）</span>'
      + '<span class="section-note">点击查看详情</span></div>'
      + '<div class="search-box" style="margin-bottom:10px">' + ui.icon('search')
      + '<input class="search-input" id="pointSearch" placeholder="搜索知识点标题或标签" autocomplete="off"></div>'
      + '<div id="coursePointList">' + list + '</div>';
  }
  function pointCardsHtml(c, q){
    var pts = D.pointsOf(c.id);
    q = (q || '').trim().toLowerCase();
    var filtered = pts.filter(function(p){
      if(!q) return true;
      return (p.title + ' ' + (p.content || '') + ' ' + (p.tag || '')).toLowerCase().indexOf(q) !== -1;
    });
    if(!filtered.length){
      return '<div class="card soft"><div class="card-sub" style="margin:0;text-align:center">没有匹配的知识点</div></div>';
    }
    return filtered.map(function(p){
      var plan = P.knowledgePlan(c, p);
      var lastDiff = p.history && p.history.length ? p.history[p.history.length - 1].diff : '';
      var overdueDays = plan.next && plan.next.date < F.todayISO() ? F.diffISO(plan.next.date, F.todayISO()) : 0;
      var dueText = p.shelvedAt ? '<span class="badge amber">逾期任务</span>' : plan.done ? '所有节点已完成' : (overdueDays === P.overdueLimit()
        ? '<span class="badge amber">最后一次提醒</span>'
        : plan.next.date <= F.todayISO()
          ? '<span class="badge ' + (plan.next.date < F.todayISO() ? 'overdue' : 'today') + '">' + (plan.next.date < F.todayISO() ? '逾期 ' + overdueDays + ' 天' : '今天') + '</span>'
          : '<span class="badge future">' + F.fmtMD(plan.next.date) + '</span>');
      return '<div class="manage-item" data-action="openPointDetail" data-course-id="' + c.id + '" data-point-id="' + p.id + '">'
        + '<div class="manage-leading' + (plan.done ? ' done' : '') + '">' + (plan.done ? ui.icon('check') : '<b>' + (p.step + 1) + '</b>') + '</div>'
        + '<div class="manage-info"><div class="manage-title-row"><span class="manage-title-text">' + E(p.title) + '</span>' + dueText + '</div>'
        + '<div class="manage-meta">创建 ' + F.fmtMD(p.firstStudyISO) + ' · 第 ' + (p.step + 1) + ' / ' + plan.nodes.length + ' 次'
        + (lastDiff ? ' · 上次 ' + F.diffLabel(lastDiff) : '') + (p.tag ? ' · #' + E(p.tag) : '') + '</div></div>'
        + ui.icon('chevronRight', 'chev') + '</div>';
    }).join('');
  }

  function timelineHtml(c, pts){
    var today = F.todayISO();
    var rows = [];
    pts.forEach(function(p){
      var plan = P.knowledgePlan(c, p);
      plan.nodes.forEach(function(n, i){
        var status = 'future';
        if(plan.done || i < p.step) status = 'done';
        else if(i === p.step) status = n.date < today ? 'overdue' : n.date === today ? 'today' : 'future';
        rows.push({ date: n.date, name: n.name, point: p, status: status, idx: i });
      });
    });
    var filters = [
      { k: 'all', l: '全部' }, { k: 'due', l: '待复习' }, { k: 'overdue', l: '逾期' }, { k: 'future', l: '未来' }
    ];
    var chips = '<div class="chip-row" style="margin-bottom:8px">' + filters.map(function(f){
      return '<button class="chip' + (timelineFilter === f.k ? ' active' : '') + '" data-action="timelineFilter" data-filter="' + f.k + '">' + f.l + '</button>';
    }).join('') + '</div>';
    var list = rows.filter(function(r){
      if(timelineFilter === 'all') return true;
      if(timelineFilter === 'due') return r.status === 'today' || r.status === 'overdue';
      if(timelineFilter === 'overdue') return r.status === 'overdue';
      return r.status === 'future';
    }).sort(function(a, b){ return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
    if(!list.length){
      return chips + '<div class="card soft"><div class="card-sub" style="margin:0;text-align:center">这个筛选下没有安排</div></div>';
    }
    return chips + '<div class="card" style="padding:8px 14px">' + list.map(function(r){
      var state = r.status === 'done' ? '已完成' : r.status === 'overdue' ? '已逾期' : r.status === 'today' ? '今天' : '未开始';
      var dot = r.status === 'done' ? 'done' : r.status === 'today' || r.status === 'overdue' ? 'current' : 'future';
      return '<div class="node-row"><span class="node-dot ' + dot + '"></span>'
        + '<span class="node-date">' + F.fmtMD(r.date) + '</span>'
        + '<span class="node-name">' + E(r.point.title) + '<br><span class="muted tiny">' + r.name + '</span></span>'
        + '<span class="node-state">' + state + '</span></div>';
    }).join('') + '</div>';
  }

  /* ---------------- 课程管理 ---------------- */
  YX.views.courseManage = {
    topbar: function(params){
      var c = D.courseById(params.courseId);
      return { title: c ? '管理 · ' + c.name : '管理课程' };
    },
    render: function(params){
      var c = D.courseById(params.courseId);
      if(!c) return emptyState('warn', '课程不存在', '', '');
      var pts = D.pointsOf(c.id);
      var st = courseStats(c);
      var rows = pts.length ? pts.map(function(p, i){
        var plan = P.knowledgePlan(c, p);
        return '<div class="manage-item">'
          + '<div class="manage-leading' + (plan.done ? ' done' : '') + '">' + (plan.done ? ui.icon('check') : '<b>' + (i + 1) + '</b>') + '</div>'
          + '<div class="manage-info"><div class="manage-title-row"><span class="manage-title-text">' + E(p.title) + '</span>'
          + (plan.done ? '<span class="badge done">已完成</span>' : '<span class="badge future">' + (plan.next ? F.fmtMD(plan.next.date) : '—') + '</span>') + '</div>'
          + '<div class="manage-meta">第 ' + (p.step + 1) + ' / ' + plan.nodes.length + ' 次' + (p.tag ? ' · #' + E(p.tag) : '') + '</div></div>'
          + '<div class="manage-actions-icons">'
          + '<button class="btn-icon plain" data-action="openPointForm" data-course-id="' + c.id + '" data-point-id="' + p.id + '" aria-label="编辑">' + ui.icon('edit') + '</button>'
          + '<button class="btn-icon danger" data-action="deletePoint" data-course-id="' + c.id + '" data-point-id="' + p.id + '" aria-label="删除">' + ui.icon('trash') + '</button>'
          + '</div></div>';
      }).join('') : '<div class="info-box">还没有知识点，点下方按钮添加。</div>';
      return '<div>'
        + '<div class="manage-hero"><div class="row-between"><span class="mode-chip">课程管理</span>' + examBadge(c) + '</div>'
        + '<div class="manage-title">' + E(c.name) + '</div>'
        + '<div class="manage-meta">' + E(semesterName(c.semesterId)) + ' · ' + pts.length + ' 个知识点 · 今日待复习 ' + st.due + '</div>'
        + '<div class="manage-actions">'
        + '<button class="btn btn-sm btn-tonal" data-action="openCourseForm" data-id="' + c.id + '">编辑课程</button>'
        + '<button class="btn btn-sm btn-danger" data-action="deleteCourse" data-id="' + c.id + '">删除课程</button>'
        + '</div></div>'
        + '<div class="section-head"><span class="section-title">知识点（' + pts.length + '）</span>'
        + '<button class="link" data-action="openPointForm" data-course-id="' + c.id + '">+ 添加知识点</button></div>'
        + rows
        + '<div class="info-box" style="margin-top:14px">删除课程会同时删除该课程下的全部知识点和复习记录，且不可恢复。担心误删时，可先在「我的 → 备份与恢复」导出数据。</div>'
        + '</div>';
    }
  };

  /* ---------------- 课程表单 ---------------- */
  YX.views.courseForm = {
    topbar: function(params){
      return { title: params.courseId ? '编辑课程' : '添加课程' };
    },
    render: function(params){
      var c = params.courseId ? D.courseById(params.courseId) : null;
      var today = F.todayISO();
      var covering = !params.courseId ? D.semesterForDate(today) : null;
      var suggested = (!params.courseId && !covering) ? YX.suggestSemester(today) : null;
      var newSug = YX.suggestSemester(today);
      var semId = c ? c.semesterId : (covering ? covering.id : '__suggested__');
      var semOptions = (suggested
          ? '<option value="__suggested__" selected>' + E(suggested.name) + '（推荐新建）</option>'
          : '')
        + YX.state.semesters.map(function(s){
          return '<option value="' + s.id + '"' + (s.id === semId ? ' selected' : '') + '>' + E(s.name) + (s.archivedAt ? '（已结束）' : '') + '</option>';
        }).join('');
      return '<div>'
        + '<form class="form" id="courseForm" novalidate>'
        + '<div class="field" id="f-name"><label class="field-label" for="courseName">课程名称<span class="req">*</span></label>'
        + '<input class="input" id="courseName" maxlength="30" placeholder="例如：数据结构" value="' + (c ? E(c.name) : '') + '">'
        + '<div class="field-error">请填写课程名称</div></div>'
        + '<div class="field" id="f-sem"><label class="field-label" for="courseSemester">所属学期<span class="req">*</span></label>'
        + '<select class="select" id="courseSemester">' + semOptions + '</select>'
        + '<div class="helper" id="courseSemHint"></div>'
        + '<div class="helper">没有合适的学期？<button type="button" class="link" id="showNewSem">新建学期</button></div>'
        + '<div class="field-error">请选择学期</div></div>'
        + '<div id="newSemBlock" class="card soft" style="margin-bottom:16px" hidden>'
        + '<div class="field" style="margin-bottom:10px"><label class="field-label" for="newSemName">新学期名称</label>'
        + '<input class="input" id="newSemName" value="' + E(newSug.name) + '" placeholder="例如：2027 春季学期"></div>'
        + '<div class="inline-fields"><div class="field" style="margin-bottom:10px"><label class="field-label" for="newSemStart">开始日期</label>'
        + '<input class="input" type="date" id="newSemStart" value="' + newSug.startISO + '"></div>'
        + '<div class="field" style="margin-bottom:10px"><label class="field-label" for="newSemEnd">结束日期</label>'
        + '<input class="input" type="date" id="newSemEnd" value="' + newSug.endISO + '"></div></div>'
        + '<button type="button" class="btn btn-sm btn-tonal" id="createSemBtn">创建并选中</button></div>'
        + '<div class="field"><label class="field-label" for="courseExam">考试日期（可选）</label>'
        + '<input class="input" type="date" id="courseExam" value="' + (c && c.examISO ? c.examISO : '') + '">'
        + '<div class="helper">复习节点安排到考试前一天；不填写则按标准间隔持续复习。</div></div>'
        + '<div class="field"><label class="field-label" for="courseNote">备注（可选）</label>'
        + '<textarea class="textarea" id="courseNote" placeholder="教材、章节范围、老师强调的内容……">' + (c ? E(c.note || '') : '') + '</textarea></div>'
        + '<div class="form-actions"><button class="btn btn-primary btn-wide" type="submit">' + (c ? '保存修改' : '保存课程') + '</button></div>'
        + '</form></div>';
    },
    mount: function(params){
      var form = document.getElementById('courseForm');
      if(!form) return;
      var semSel = document.getElementById('courseSemester');
      var semHint = document.getElementById('courseSemHint');
      function updateSemHint(){
        if(!semSel || !semHint) return;
        if(semSel.value === '__suggested__'){
          var sug = YX.suggestSemester(F.todayISO());
          semHint.textContent = '保存时会自动创建「' + sug.name + '」（' + F.fmtMD(sug.startISO) + ' – ' + F.fmtMD(sug.endISO) + '）';
          semHint.style.color = 'var(--primary-strong)';
          return;
        }
        var sem = D.semesterById(semSel.value);
        semHint.textContent = sem && sem.archivedAt ? '这个学期已结束，课程保存后会进入已结束课程，默认不再提醒。' : '';
        semHint.style.color = sem && sem.archivedAt ? 'var(--amber)' : '';
      }
      if(semSel){ semSel.addEventListener('change', updateSemHint); updateSemHint(); }
      var showNew = document.getElementById('showNewSem');
      var block = document.getElementById('newSemBlock');
      if(showNew) showNew.addEventListener('click', function(){
        block.hidden = !block.hidden;
        if(!block.hidden){
          var name = document.getElementById('newSemName');
          if(name && !name.value){
            var sug = YX.suggestSemester();
            name.value = sug.name;
          }
        }
      });
      var createBtn = document.getElementById('createSemBtn');
      if(createBtn) createBtn.addEventListener('click', function(){
        var nameEl = document.getElementById('newSemName');
        var startEl = document.getElementById('newSemStart');
        var endEl = document.getElementById('newSemEnd');
        var name = nameEl.value.trim();
        var start = startEl.value;
        var end = endEl.value;
        if(!name){ ui.toast('请填写学期名称'); nameEl.focus(); return; }
        if(!start || !end){ ui.toast('请选择学期起止日期'); return; }
        if(end < start){ ui.toast('结束日期不能早于开始日期'); return; }
        var sem = { id: YX.uid('sem'), name: name, startISO: start, endISO: end, archivedAt: null };
        YX.state.semesters.push(sem);
        YX.state.settings.currentSemesterId = sem.id;
        semesterViewId = sem.id;
        YX.save();
        var sel = document.getElementById('courseSemester');
        var opt = document.createElement('option');
        opt.value = sem.id;
        opt.textContent = sem.name;
        sel.appendChild(opt);
        sel.value = sem.id;
        block.hidden = true;
        updateSemHint();
        ui.toast('学期已创建并选中');
      });
      form.addEventListener('submit', function(e){
        e.preventDefault();
        var nameEl = document.getElementById('courseName');
        var semEl = document.getElementById('courseSemester');
        var examEl = document.getElementById('courseExam');
        var noteEl = document.getElementById('courseNote');
        var name = nameEl.value.trim();
        var semId = semEl.value;
        var ok = true;
        if(!name){ nameEl.closest('.field').classList.add('invalid'); ok = false; }
        else nameEl.closest('.field').classList.remove('invalid');
        if(!semId){ semEl.closest('.field').classList.add('invalid'); ok = false; }
        else semEl.closest('.field').classList.remove('invalid');
        if(!ok) return;
        if(semId === '__suggested__'){
          var sug = YX.suggestSemester(F.todayISO());
          var sem = { id: sug.id, name: sug.name, startISO: sug.startISO, endISO: sug.endISO, archivedAt: null };
          YX.state.semesters.push(sem);
          YX.state.settings.currentSemesterId = sem.id;
          semesterViewId = sem.id;
          semId = sem.id;
        }
        var exam = examEl.value;
        var note = noteEl.value.trim();
        var target;
        if(params.courseId){
          target = D.courseById(params.courseId);
          if(!target){ ui.toast('课程不存在'); return; }
          target.name = name;
          target.semesterId = semId;
          target.examISO = exam;
          target.note = note;
        }else{
          target = {
            id: YX.uid('course'), name: name, semesterId: semId, examISO: exam, note: note,
            archived: false, archivedAt: null, createdAt: new Date().toISOString()
          };
          YX.state.courses.push(target);
        }
        YX.save();
        semesterViewId = semId;
        ui.toast(params.courseId ? '课程已更新，未完成节点已按考试日期重新计算' : '课程已保存');
        ui.navigate('courseDetail', { courseId: target.id }, { replace: true });
      });
    }
  };

  /* ---------------- 知识点表单 ---------------- */
  YX.views.pointForm = {
    topbar: function(params){
      return { title: params.pointId ? '编辑知识点' : '添加知识点' };
    },
    render: function(params){
      var editing = params.pointId ? D.pointById(params.pointId) : null;
      var presetCourse = editing ? editing.courseId : (params.courseId || '');
      var courses = YX.state.courses.filter(function(c){ return D.courseReviewing(c) || c.id === presetCourse; });
      if(!courses.length){
        return emptyState('warn', '还没有进行中的课程', '先在课程页添加课程，再录入知识点。',
          '<button class="btn btn-sm btn-primary" data-action="openCourseForm">添加课程</button>');
      }
      var options = courses.map(function(c){
        return '<option value="' + c.id + '"' + (c.id === presetCourse ? ' selected' : '') + '>' + E(c.name) + '</option>';
      }).join('');
      var firstDate = editing ? editing.firstStudyISO : F.todayISO();
      return '<div><form class="form" id="pointForm" novalidate>'
        + '<div class="field"><label class="field-label" for="pointCourse">所属课程<span class="req">*</span></label>'
        + '<select class="select" id="pointCourse">' + options + '</select>'
        + '<div class="helper" id="pointCourseHint"></div></div>'
        + '<div class="field" id="f-title"><label class="field-label" for="pointTitle">知识点名称<span class="req">*</span></label>'
        + '<input class="input" id="pointTitle" maxlength="40" placeholder="例如：哈希表冲突处理" value="' + (editing ? E(editing.title) : '') + '">'
        + '<div class="field-error">请填写知识点名称</div></div>'
        + '<div class="field"><label class="field-label" for="pointContent">详细内容 / 答案（可选）</label>'
        + '<textarea class="textarea" id="pointContent" style="min-height:150px" placeholder="关键词、公式、易错点、完整答案……">' + (editing ? E(editing.content || '') : '') + '</textarea>'
        + '<div class="helper">复习时会直接显示这里的内容；如果只当提醒用，可以留空。</div></div>'
        + '<div class="inline-fields">'
        + '<div class="field"><label class="field-label" for="pointTag">标签（可选）</label>'
        + '<input class="input" id="pointTag" maxlength="20" placeholder="如：重点 / 第三章" value="' + (editing ? E(editing.tag || '') : '') + '"></div>'
        + '<div class="field"><label class="field-label" for="pointFirst">首次学习日期</label>'
        + '<input class="input" type="date" id="pointFirst" value="' + firstDate + '"></div></div>'
        + '<div class="info-box">复习节点：首次学习后 <b>+1 / +2 / +4 / +7 / +15 / +30 天</b>；有考试日期时在考前一天总复习。<br>'
        + '复习后选择「轻松 / 一般 / 吃力」；「吃力」会把下一次复习提前到约 ' + P.shortDays() + ' 天后。</div>'
        + '<div class="form-actions">'
        + '<button class="btn btn-primary btn-wide" type="submit" data-submit="back">' + (editing ? '保存修改' : '保存并返回') + '</button>'
        + (editing ? '' : '<button class="btn btn-tonal btn-wide" type="submit" data-submit="continue">保存并继续添加</button>')
        + '</div></form></div>';
    },
    mount: function(params){
      var form = document.getElementById('pointForm');
      if(!form) return;
      var courseEl = document.getElementById('pointCourse');
      var hint = document.getElementById('pointCourseHint');
      function updateHint(){
        var c = D.courseById(courseEl.value);
        hint.textContent = c && c.examISO
          ? '考试日期 ' + F.fmtMD(c.examISO) + ' · ' + (F.diffISO(F.todayISO(), c.examISO) >= 0 ? '还有 ' + F.diffISO(F.todayISO(), c.examISO) + ' 天' : '已到考试日期')
          : (c ? '未设置考试日期，按标准间隔复习' : '');
      }
      updateHint();
      courseEl.addEventListener('change', updateHint);
      var submitMode = 'back';
      form.querySelectorAll('[data-submit]').forEach(function(btn){
        btn.addEventListener('click', function(){ submitMode = btn.dataset.submit; });
      });
      form.addEventListener('submit', function(e){
        e.preventDefault();
        var titleEl = document.getElementById('pointTitle');
        var contentEl = document.getElementById('pointContent');
        var tagEl = document.getElementById('pointTag');
        var firstEl = document.getElementById('pointFirst');
        var title = titleEl.value.trim();
        var course = D.courseById(courseEl.value);
        if(!title){
          document.getElementById('f-title').classList.add('invalid');
          titleEl.focus();
          return;
        }
        document.getElementById('f-title').classList.remove('invalid');
        if(!course){ ui.toast('请选择课程'); return; }
        var first = firstEl.value || F.todayISO();
        if(course.examISO && first >= course.examISO){
          ui.toast('首次学习日期需要早于考试日期');
          firstEl.focus();
          return;
        }
        var target;
        if(params.pointId){
          target = D.pointById(params.pointId);
          if(!target){ ui.toast('知识点不存在'); return; }
          target.title = title;
          target.content = contentEl.value.trim();
          target.tag = tagEl.value.trim();
          target.firstStudyISO = first;
          target.courseId = course.id;
          YX.save();
          ui.toast('知识点已更新，复习计划已重新计算');
          ui.back();
          return;
        }
        target = {
          id: YX.uid('pt'), courseId: course.id, title: title, content: contentEl.value.trim(),
          tag: tagEl.value.trim(), firstStudyISO: first, step: 0, postponedTo: null,
          history: [], lastReviewed: null, createdAt: new Date().toISOString()
        };
        YX.state.points.push(target);
        YX.save();
        var plan = P.knowledgePlan(course, target);
        var nextText = plan.next ? '下次复习 ' + F.fmtMD(plan.next.date) : '已排入复习计划';
        if(submitMode === 'continue'){
          titleEl.value = '';
          contentEl.value = '';
          tagEl.value = '';
          firstEl.value = F.todayISO();
          document.getElementById('pointTitle').focus();
          ui.toast('已保存，' + nextText);
          ui.refreshChrome();
        }else{
          ui.toast('已添加，' + nextText);
          ui.back();
        }
      });
    }
  };

  /* ---------------- 知识点详情 ---------------- */
  YX.views.pointDetail = {
    topbar: function(params){
      var p = D.pointById(params.pointId);
      var c = p ? D.courseById(p.courseId) : null;
      return {
        title: p ? p.title : '知识点',
        sub: c ? c.name : '',
        actions: c ? '<button class="btn btn-sm btn-outline" data-action="openCourseManage" data-id="' + c.id + '">管理</button>' : ''
      };
    },
    render: function(params){
      var p = D.pointById(params.pointId);
      if(!p) return emptyState('warn', '知识点不存在', '', '');
      var c = D.courseById(p.courseId);
      if(!c) return emptyState('warn', '所属课程不存在', '', '');
      var plan = P.knowledgePlan(c, p);
      var nodes = plan.nodes.map(function(n, i){
        var state = '未开始', dot = 'future';
        if(plan.done || i < p.step){ state = '已完成'; dot = 'done'; }
        else if(i === p.step){ dot = 'current'; state = n.date < F.todayISO() ? '已逾期' : n.date === F.todayISO() ? '今天' : '待复习'; }
        return '<div class="node-row"><span class="node-dot ' + dot + '"></span>'
          + '<span class="node-date">' + F.fmtMD(n.date) + '</span>'
          + '<span class="node-name">' + n.name + '</span><span class="node-state">' + state + '</span></div>';
      }).join('');
      var history = (p.history || []).slice().reverse().map(function(h){
        var histNote = h.diff === 'hard' ? '已提前下一次复习' : h.diff === 'shelved' ? '已移入逾期任务，可稍后补做' : h.diff === 'auto' ? '逾期超过七天，自动进入下一节点' : '按计划推进';
        return '<div class="history-row"><span class="history-date">' + F.fmtMD(h.at) + '</span>'
          + '<span class="history-diff ' + F.diffClass(h.diff) + '">' + F.diffLabel(h.diff) + '</span>'
          + '<span class="history-note">' + histNote + '</span></div>';
      }).join('');
      var due = P.pointDue(c, p);
      var statusClass = plan.done ? 'done' : p.shelvedAt ? 'amber' : due ? 'today' : 'future';
      var statusText = plan.done ? '全部节点完成' : p.shelvedAt ? '逾期任务 · 待补做' : due ? '今天待复习' : '下次 ' + F.fmtMD(plan.next.date);
      return '<div>'
        + '<div class="card"><div class="row-between"><div class="card-title" style="font-size:19px">' + E(p.title) + '</div>'
        + '<span class="chip">' + E(c.name) + '</span></div>'
        + '<div class="card-sub">创建于 ' + F.fmtFull(p.firstStudyISO) + (p.tag ? ' · #' + E(p.tag) : '') + '</div>'
        + '<div class="row" style="margin-top:12px;flex-wrap:wrap;gap:8px">'
        + '<span class="badge ' + statusClass + '">' + statusText + '</span>'
        + '<span class="text-tiny muted">第 ' + (p.step + 1) + ' / ' + plan.nodes.length + ' 次</span></div>'
        + (p.shelvedAt
          ? '<div class="info-box amber" style="margin-top:14px">这个知识点已从「今日」移入「课程 → 逾期任务」，原复习节点仍然保留，可以稍后补做。</div>'
            + '<button class="btn btn-primary btn-wide" style="margin-top:12px" data-action="startSingleReview" data-course-id="' + c.id + '" data-point-id="' + p.id + '">' + ui.icon('play') + '立即补做</button>'
          : due ? '<button class="btn btn-primary btn-wide" style="margin-top:14px" data-action="startSingleReview" data-course-id="' + c.id + '" data-point-id="' + p.id + '">' + ui.icon('play') + '复习这个知识点</button>' : '')
        + '</div>'
        + (p.content ? '<div class="card" style="margin-top:12px"><div class="card-title">详细内容</div><div class="desc-text" style="margin-top:8px">' + E(p.content) + '</div></div>' : '')
        + '<div class="card" style="margin-top:12px"><div class="card-title">复习节点</div><div class="node-list">' + nodes + '</div></div>'
        + '<div class="card" style="margin-top:12px"><div class="card-title">难度反馈记录</div>'
        + (history ? '<div style="margin-top:4px">' + history + '</div>' : '<div class="card-sub">还没有复习记录。复习后只会记录感受，不判断掌握或未掌握。</div>')
        + '</div></div>';
    }
  };

  /* ---------------- 复习流程 ---------------- */
  function buildQueue(params){
    if(params.mode === 'single'){
      var c = D.courseById(params.courseId);
      var p = D.pointById(params.pointId);
      if(!c || !p) return [];
      return [{ courseId: c.id, pointId: p.id }];
    }
    var list = P.duePoints(params.mode === 'course' ? params.courseId : null);
    return list.map(function(x){ return { courseId: x.course.id, pointId: x.point.id }; });
  }
  function ensureReview(params){
    var key = JSON.stringify(params || {});
    if(!review || reviewKey !== key){
      reviewKey = key;
      review = {
        phase: 'active', queue: buildQueue(params || {}), index: 0, rating: false,
        stats: { easy: 0, normal: 0, hard: 0 }
      };
    }
    return review;
  }
  function currentReviewItem(){
    if(!review || !review.queue.length) return null;
    var q = review.queue[review.index];
    if(!q) return null;
    var c = D.courseById(q.courseId);
    var p = D.pointById(q.pointId);
    return c && p ? { course: c, point: p } : null;
  }
  function reviewTopbar(){
    var title = '复习';
    if(review){
      if(review.phase === 'active') title = '复习 ' + Math.min(review.index + 1, review.queue.length) + ' / ' + review.queue.length;
      else if(review.phase === 'done') title = '本轮完成';
    }
    return { title: title, back: true, actions: '' };
  }
  YX.views.review = {
    topbar: function(){ return reviewTopbar(); },
    render: function(params){
      var r = ensureReview(params);
      if(!r.queue.length){
        return '<div class="review-shell">' + emptyState('check', '没有待复习的内容',
          '今天的到期任务已经清空，可以去课程页看看后续安排，或复习六级单词。',
          '<div class="btn-row" style="justify-content:center">'
          + '<button class="btn btn-sm btn-primary" data-action="tab" data-tab="courses">去课程</button>'
          + '<button class="btn btn-sm btn-outline" data-action="tab" data-tab="words">去六级</button></div>') + '</div>';
      }
      if(r.phase === 'done') return reviewDoneHtml(r);
      var item = currentReviewItem();
      if(!item){ r.phase = 'done'; return reviewDoneHtml(r); }
      var pct = Math.round((r.index) / r.queue.length * 100);
      var answer = item.point.content ? E(item.point.content) : '';
      return '<div class="review-shell">'
        + '<div class="review-top"><span>' + Math.min(r.index + 1, r.queue.length) + ' / ' + r.queue.length + '</span>'
        + '<span>' + E(item.course.name) + '</span></div>'
        + '<div class="progress"><span style="width:' + pct + '%"></span></div>'
        + '<div class="review-card">'
        + '<div class="review-card-inner">'
        + '<div class="review-label">知识点</div>'
        + '<div class="review-question">' + E(item.point.title) + '</div>'
        + '<div class="review-course">' + E(item.course.name) + ' · 第 ' + (item.point.step + 1) + ' 次复习'
        + (item.point.tag ? ' · #' + E(item.point.tag) : '') + '</div>'
        + (answer ? '<div class="answer-box">' + answer + '</div>' : '')
        + (r.rating
          ? '<div class="diff-wrap"><div class="diff-title">这次复习感觉如何？</div>'
            + '<div class="diff-grid">'
            + '<button class="diff-btn easy" data-action="reviewRate" data-diff="easy">轻松<small>按计划推进</small></button>'
            + '<button class="diff-btn normal" data-action="reviewRate" data-diff="normal">一般<small>按计划推进</small></button>'
            + '<button class="diff-btn hard" data-action="reviewRate" data-diff="hard">吃力<small>' + P.shortDays() + ' 天后再见</small></button>'
            + '</div></div>'
          : '<div class="reveal-btn"><button class="btn btn-primary btn-wide" data-action="reviewFinish">' + ui.icon('check') + '完成复习</button></div>')
        + '</div></div>'
        + '</div>';
    }
  };
  function nextKnowledgeDue(courseId){
    var t = F.todayISO();
    var best = '', n = 0;
    YX.state.courses.forEach(function(c){
      if(!D.courseReviewing(c)) return;
      if(courseId && c.id !== courseId) return;
      D.pointsOf(c.id).forEach(function(p){
        var plan = P.knowledgePlan(c, p);
        if(plan.next && plan.next.date > t){
          if(!best || plan.next.date < best){ best = plan.next.date; n = 1; }
          else if(plan.next.date === best) n++;
        }
      });
    });
    return best ? { date: best, count: n } : null;
  }
  function reviewDoneHtml(r){
    var total = r.stats.easy + r.stats.normal + r.stats.hard;
    var dueAfter = P.duePoints().length;
    var wordsAfter = P.dueWordGroups().length;
    var courseId = null;
    try{
      var params = JSON.parse(reviewKey || '{}');
      courseId = params.courseId || null;
    }catch(err){}
    var nextInfo = nextKnowledgeDue(courseId);
    return '<div class="review-shell"><div class="review-done">'
      + '<div class="done-mark">' + ui.icon('check') + '</div>'
      + '<div class="done-title">本轮完成</div>'
      + '<div class="done-sub">复习了 ' + total + ' 个知识点。只记录这次的感受，不作掌握判断。</div>'
      + '<div class="diff-summary">'
      + '<div class="easy"><b>' + r.stats.easy + '</b><span>轻松</span></div>'
      + '<div class="normal"><b>' + r.stats.normal + '</b><span>一般</span></div>'
      + '<div class="hard"><b>' + r.stats.hard + '</b><span>吃力</span></div>'
      + '</div>'
      + '<div class="info-box" style="margin-top:18px;text-align:left">'
      + (r.stats.hard ? '有 ' + r.stats.hard + ' 条选择了「吃力」，已经提前下一次复习。' : '下一次复习会按各自的计划自动安排。')
      + (nextInfo ? ' 下次到期：' + F.fmtMD(nextInfo.date) + ' · ' + nextInfo.count + ' 个知识点。' : '')
      + (dueAfter ? ' 今天还有 ' + dueAfter + ' 个知识点待复习。' : '')
      + (wordsAfter ? ' 还有 ' + wordsAfter + ' 组六级单词可以继续。' : '')
      + '</div>'
      + '<div class="btn-row" style="margin-top:18px;justify-content:center">'
      + (courseId && D.courseById(courseId)
        ? '<button class="btn btn-primary" data-action="goCourseDetail" data-id="' + courseId + '">返回课程</button>'
        : '<button class="btn btn-primary" data-action="tab" data-tab="today">回到今日</button>')
      + (dueAfter ? '<button class="btn btn-tonal" data-action="reviewAgain">继续复习</button>' : '')
      + (wordsAfter ? '<button class="btn btn-outline" data-action="startWordsReview">去复习单词</button>' : '')
      + '</div></div></div>';
  }

  /* ---------------- 学期管理 ---------------- */
  YX.views.semesterManage = {
    topbar: function(){ return { title: '学期管理' }; },
    render: function(){
      var current = D.currentSemester();
      var rows = YX.state.semesters.slice().sort(function(a, b){ return a.startISO < b.startISO ? 1 : -1; }).map(function(s){
        var courses = D.coursesOf(s.id);
        var pts = 0;
        courses.forEach(function(c){ pts += D.pointsOf(c.id).length; });
        var status = s.archivedAt ? '<span class="badge future">已结束</span>'
          : (current && current.id === s.id ? '<span class="badge today">当前学期</span>' : '<span class="badge amber">进行中</span>');
        return '<div class="card" style="margin-bottom:11px">'
          + '<div class="row-between"><div><div class="card-title">' + E(s.name) + '</div>'
          + '<div class="card-sub">' + F.fmtFull(s.startISO) + ' – ' + F.fmtFull(s.endISO) + '</div></div>' + status + '</div>'
          + '<div class="card-sub">' + courses.length + ' 门课程 · ' + pts + ' 个知识点</div>'
          + '<div class="btn-row" style="margin-top:10px">'
          + (!s.archivedAt && (!current || current.id !== s.id) ? '<button class="btn btn-sm btn-tonal" data-action="setCurrentSemester" data-id="' + s.id + '">设为当前</button>' : '')
          + '<button class="btn btn-sm btn-outline" data-action="openSemesterForm" data-id="' + s.id + '">编辑</button>'
          + (!s.archivedAt ? '<button class="btn btn-sm btn-outline" data-action="endSemester" data-id="' + s.id + '">结束学期</button>' : '')
          + '<button class="btn btn-sm btn-danger" data-action="deleteSemester" data-id="' + s.id + '">删除</button>'
          + '</div></div>';
      }).join('');
      return '<div>'
        + '<div class="btn-row" style="margin-bottom:14px">'
        + '<button class="btn btn-sm btn-primary" data-action="openSemesterForm">' + ui.icon('plus') + '新增学期</button>'
        + '<button class="btn btn-sm btn-outline" data-action="openEndedCourses">已结束课程</button></div>'
        + rows
        + '<div class="info-box" style="margin-top:14px">结束学期不会删除任何内容，只会停止该学期课程的复习提醒；之后仍可查看全部知识点与难度历史，也可以把单门课程「继续复习」。删除学期会再次确认；如果学期下还有课程，会连同这些课程和知识点一起删除，也可以先编辑课程把课程换到其他学期。</div>'
        + '</div>';
    }
  };

  YX.views.semesterForm = {
    topbar: function(params){ return { title: params.id ? '编辑学期' : '新增学期' }; },
    render: function(params){
      var s = params.id ? D.semesterById(params.id) : null;
      var sug = YX.suggestSemester();
      return '<div><form class="form" id="semesterForm" novalidate>'
        + '<div class="field" id="f-semname"><label class="field-label" for="semName">学期名称<span class="req">*</span></label>'
        + '<input class="input" id="semName" maxlength="30" placeholder="例如：2027 春季学期" value="' + (s ? E(s.name) : E(sug.name)) + '">'
        + '<div class="field-error">请填写学期名称</div></div>'
        + '<div class="inline-fields"><div class="field" id="f-semstart"><label class="field-label" for="semStart">开始日期</label>'
        + '<input class="input" type="date" id="semStart" value="' + (s ? s.startISO : sug.startISO) + '"></div>'
        + '<div class="field" id="f-semend"><label class="field-label" for="semEnd">结束日期</label>'
        + '<input class="input" type="date" id="semEnd" value="' + (s ? s.endISO : sug.endISO) + '"></div></div>'
        + '<div class="info-box">结束日期到达后，课程页会提示是否结束学期；不会自动删除或判定内容已掌握。</div>'
        + '<div class="form-actions"><button class="btn btn-primary btn-wide" type="submit">' + (s ? '保存修改' : '创建学期') + '</button></div>'
        + '</form></div>';
    },
    mount: function(params){
      var form = document.getElementById('semesterForm');
      if(!form) return;
      form.addEventListener('submit', function(e){
        e.preventDefault();
        var nameEl = document.getElementById('semName');
        var startEl = document.getElementById('semStart');
        var endEl = document.getElementById('semEnd');
        var name = nameEl.value.trim();
        var start = startEl.value;
        var end = endEl.value;
        if(!name){ document.getElementById('f-semname').classList.add('invalid'); nameEl.focus(); return; }
        if(!start || !end){ ui.toast('请选择起止日期'); return; }
        if(end < start){ ui.toast('结束日期不能早于开始日期'); return; }
        if(params.id){
          var s = D.semesterById(params.id);
          if(!s){ ui.toast('学期不存在'); return; }
          s.name = name; s.startISO = start; s.endISO = end;
          ui.toast('学期已更新');
        }else{
          var sem = { id: YX.uid('sem'), name: name, startISO: start, endISO: end, archivedAt: null };
          YX.state.semesters.push(sem);
          YX.state.settings.currentSemesterId = sem.id;
          semesterViewId = sem.id;
          ui.toast('学期已创建并设为当前');
        }
        YX.save();
        ui.back();
      });
    }
  };

  /* ---------------- 已结束课程 ---------------- */
  YX.views.endedCourses = {
    topbar: function(){ return { title: '已结束课程' }; },
    render: function(){
      var list = D.endedCourses();
      if(!list.length){
        return emptyState('check', '没有已结束的课程', '考试结束或学期归档后，课程会出现在这里，知识点和记录仍会保留。',
          '<button class="btn btn-sm btn-outline" data-action="tab" data-tab="courses">返回课程</button>');
      }
      return '<div>'
        + '<div class="search-box" style="margin-bottom:12px">' + ui.icon('search')
        + '<input class="search-input" id="endedSearch" placeholder="搜索课程或学期" autocomplete="off"></div>'
        + '<div id="endedList">' + endedListHtml(endedQuery) + '</div></div>';
    },
    mount: function(){
      var input = document.getElementById('endedSearch');
      if(!input) return;
      input.value = endedQuery;
      input.addEventListener('input', function(){
        endedQuery = input.value;
        var box = document.getElementById('endedList');
        if(box) box.innerHTML = endedListHtml(endedQuery);
      });
    }
  };
  function endedListHtml(q){
    q = String(q || '').trim().toLowerCase();
    var list = D.endedCourses().filter(function(c){
      if(!q) return true;
      return (c.name + ' ' + semesterName(c.semesterId)).toLowerCase().indexOf(q) !== -1;
    });
    if(!list.length){
      return '<div class="empty compact"><div class="row" style="justify-content:center;gap:7px"><span class="empty-mini">' + ui.icon('search') + '</span>'
        + '<b style="font-size:14px">没有匹配的课程</b></div><p>换个课程名或学期名试试。</p></div>';
    }
    return list.map(function(c){
      var sem = D.semesterById(c.semesterId);
      var pts = D.pointsOf(c.id);
      var reason = c.archived ? '已手动结束' : sem && sem.archivedAt ? '学期已结束' : '已到考试日期';
      return '<div class="card" style="margin-bottom:11px">'
        + '<div class="row-between"><div style="min-width:0"><div class="card-title">' + E(c.name) + '</div>'
        + '<div class="card-sub">' + E(semesterName(c.semesterId)) + ' · ' + reason + '</div></div>'
        + '<span class="badge future">已停止提醒</span></div>'
        + '<div class="card-sub">' + pts.length + ' 个知识点 · ' + (c.examISO ? '考试 ' + F.fmtMD(c.examISO) : '未设置考试') + '</div>'
        + '<div class="btn-row" style="margin-top:10px">'
        + '<button class="btn btn-sm btn-outline" data-action="openCourseDetail" data-id="' + c.id + '">查看详情</button>'
        + '<button class="btn btn-sm btn-tonal" data-action="resumeCourse" data-id="' + c.id + '">继续复习</button>'
        + '</div></div>';
    }).join('');
  }

  /* ---------------- 逾期任务（已从今日移出，可稍后补做） ---------------- */
  YX.views.overdueTasks = {
    topbar: function(){ return { title: '逾期任务' }; },
    render: function(){
      var pts = D.shelvedPoints();
      var gs = D.shelvedGroups();
      if(!pts.length && !gs.length){
        return emptyState('check', '没有逾期任务', '逾期超过设定天数的任务会保存在这里，可以随时补做。',
          '<button class="btn btn-sm btn-outline" data-action="tab" data-tab="courses">返回课程</button>');
      }
      var pointRows = pts.map(function(p){
        var c = D.courseById(p.courseId);
        if(!c) return '';
        var plan = P.knowledgePlan(c, p);
        var dueDate = plan.next ? plan.next.date : '';
        var days = dueDate ? Math.max(0, F.diffISO(dueDate, F.todayISO())) : (p.shelvedOverdueDays || 0);
        return '<div class="manage-item">'
          + '<div class="manage-leading overdue"><b>' + days + '</b><span>天</span></div>'
          + '<div class="manage-info"><div class="manage-title-row"><span class="manage-title-text">' + E(p.title) + '</span>'
          + '<span class="badge amber">逾期任务</span></div>'
          + '<div class="manage-meta">' + E(c.name) + (dueDate ? ' · 原定 ' + F.fmtMD(dueDate) : '') + ' · 第 ' + (p.step + 1) + ' / ' + plan.nodes.length + ' 次</div></div>'
          + '<button class="btn btn-sm btn-tonal" data-action="startSingleReview" data-course-id="' + c.id + '" data-point-id="' + p.id + '">补做</button>'
          + '</div>';
      }).join('');
      var groupRows = gs.map(function(g){
        var plan = P.wordGroupPlan(g);
        var dueDate = plan.next ? plan.next.date : '';
        var days = dueDate ? Math.max(0, F.diffISO(dueDate, F.todayISO())) : (g.shelvedOverdueDays || 0);
        return '<div class="manage-item">'
          + '<div class="manage-leading overdue"><b>' + days + '</b><span>天</span></div>'
          + '<div class="manage-info"><div class="manage-title-row"><span class="manage-title-text">第 ' + g.no + ' 组 · ' + F.fmtMD(g.date) + '</span>'
          + '<span class="badge amber">逾期任务</span></div>'
          + '<div class="manage-meta">' + g.words.length + ' 词' + (dueDate ? ' · 原定 ' + F.fmtMD(dueDate) : '') + ' · 第 ' + (g.step + 1) + ' 次复习</div></div>'
          + '<button class="btn btn-sm btn-tonal" data-action="openWordReview" data-id="' + g.id + '">去复习</button>'
          + '</div>';
      }).join('');
      return '<div>'
        + '<div class="manage-hero"><span class="mode-chip">逾期任务</span>'
        + '<div class="manage-title">稍后补做</div>'
        + '<div class="manage-meta">共 ' + (pts.length + gs.length) + ' 项 · 课程知识点 ' + pts.length + ' 个 · 六级单词组 ' + gs.length + ' 组</div></div>'
        + (pts.length ? '<div class="section-head"><span class="section-title">课程知识点（' + pts.length + '）</span></div>' + pointRows : '')
        + (gs.length ? '<div class="section-head"><span class="section-title">六级单词组（' + gs.length + '）</span></div>' + groupRows : '')
        + '<div class="info-box" style="margin-top:14px">这些任务只是从「今日」移出，原复习节点仍然保留。完成补做后，会按你选择的难度重新安排下一次复习，不会自动跳过。逾期天数阈值可以在「我的 → 复习计划」中修改。</div>'
        + '</div>';
    }
  };

  /* ---------------- 动作 ---------------- */
  YX.actions.openOverdueTasks = function(){ ui.navigate('overdueTasks'); };

  YX.actions = YX.actions || {};
  YX.actions.openCourseDetail = function(ds){
    if(lastCourseId !== ds.id){ pointSearch = ''; detailTab = 'points'; timelineFilter = 'all'; }
    lastCourseId = ds.id;
    ui.navigate('courseDetail', { courseId: ds.id });
  };
  YX.actions.openCourseForm = function(ds){ ui.navigate('courseForm', ds.id ? { courseId: ds.id } : {}); };
  YX.actions.openCourseManage = function(ds){ ui.navigate('courseManage', { courseId: ds.id }); };
  YX.actions.openPointForm = function(ds){
    ui.navigate('pointForm', { courseId: ds.courseId, pointId: ds.pointId });
  };
  YX.actions.openPointDetail = function(ds){
    ui.navigate('pointDetail', { courseId: ds.courseId, pointId: ds.pointId });
  };
  YX.actions.courseTab = function(ds){ detailTab = ds.tab; ui.rerender(); };
  YX.actions.timelineFilter = function(ds){ timelineFilter = ds.filter; ui.rerender(); };
  YX.actions.startSingleReview = function(ds){
    ui.navigate('review', { mode: 'single', courseId: ds.courseId, pointId: ds.pointId });
  };
  YX.actions.startCourseReview = function(ds){
    var due = P.duePoints(ds.id);
    if(!due.length){ ui.toast('这门课今天没有待复习的知识点'); return; }
    ui.navigate('review', { mode: 'course', courseId: ds.id });
  };
  YX.actions.reviewFinish = function(){
    if(!review || review.phase !== 'active') return;
    review.rating = true;
    ui.rerender();
  };
  YX.actions.reviewRate = function(ds){
    if(!review || review.phase !== 'active' || !review.rating) return;
    var item = currentReviewItem();
    if(!item) return;
    var diff = ds.diff || 'normal';
    P.applyPointReview(item.course, item.point, diff);
    review.stats[diff] = (review.stats[diff] || 0) + 1;
    review.index++;
    review.rating = false;
    YX.save();
    if(review.index >= review.queue.length){
      review.phase = 'done';
      ui.refreshChrome();
    }
    ui.rerender();
  };
  YX.actions.reviewAgain = function(){
    var q = buildQueue({ mode: 'today' });
    if(!q.length){ ui.toast('今天已经没有待复习的知识点'); return; }
    review = null;
    reviewKey = '';
    ui.rerender();
  };
  YX.actions.goCourseDetail = function(ds){ ui.navigate('courseDetail', { courseId: ds.id }, { replace: true }); };
  YX.actions.deleteCourse = function(ds){
    var c = D.courseById(ds.id);
    if(!c) return;
    var n = D.pointsOf(c.id).length;
    ui.confirm({
      title: '删除课程？',
      message: '将删除「' + c.name + '」以及它的 ' + n + ' 个知识点和全部复习记录，删除后不可恢复。\n如果只是学期结束，建议使用「结束学期」保留内容。',
      confirmText: '删除课程', danger: true,
      onConfirm: function(){
        YX.removeCourse(c.id);
        ui.toast('课程已删除');
        ui.navigate('courses', {}, { replace: true });
      }
    });
  };
  YX.actions.deletePoint = function(ds){
    var p = D.pointById(ds.pointId);
    if(!p) return;
    var c = D.courseById(ds.courseId);
    ui.confirm({
      title: '删除知识点？',
      message: '「' + p.title + '」及其复习历史会被删除，且不可恢复。',
      confirmText: '删除', danger: true,
      onConfirm: function(){
        YX.removePoint(p.id);
        ui.toast('知识点已删除');
        ui.rerender();
      }
    });
  };
  YX.actions.openSemesterManage = function(){ ui.navigate('semesterManage'); };
  YX.actions.openSemesterForm = function(ds){ ui.navigate('semesterForm', ds.id ? { id: ds.id } : {}); };
  YX.actions.setCurrentSemester = function(ds){
    var s = D.semesterById(ds.id);
    if(!s) return;
    if(s.archivedAt){ ui.toast('已结束的学期不能设为当前学期'); return; }
    YX.state.settings.currentSemesterId = s.id;
    semesterViewId = s.id;
    YX.save();
    ui.toast('已切换到「' + s.name + '」');
    ui.rerender();
  };
  YX.actions.endSemester = function(ds){
    var s = D.semesterById(ds.id);
    if(!s) return;
    var courses = D.coursesOf(s.id);
    var unfinished = 0;
    courses.forEach(function(c){
      D.pointsOf(c.id).forEach(function(p){
        var plan = P.knowledgePlan(c, p);
        if(!plan.done) unfinished++;
      });
    });
    ui.confirm({
      title: '结束「' + s.name + '」？',
      message: '该学期有 ' + courses.length + ' 门课程，其中 ' + unfinished + ' 个知识点仍有未完成节点。\n结束后会保留全部知识点、复习记录与难度历史，只是停止生成新的复习提醒。之后可以把单门课程「继续复习」。',
      confirmText: '结束学期', danger: false,
      onConfirm: function(){
        s.archivedAt = new Date().toISOString();
        var cur = D.currentSemester();
        if(cur && cur.id === s.id){
          var next = YX.state.semesters.filter(function(x){ return x.id !== s.id && !x.archivedAt; })[0];
          if(next) YX.state.settings.currentSemesterId = next.id;
        }
        YX.save();
        ui.toast('学期已结束，内容已保留');
        ui.rerender();
      }
    });
  };
  YX.actions.deleteSemester = function(ds){
    var s = D.semesterById(ds.id);
    if(!s) return;
    var courses = D.coursesOf(s.id);
    if(courses.length){
      var pointCount = 0;
      courses.forEach(function(c){ pointCount += D.pointsOf(c.id).length; });
      ui.confirm({
        title: '删除「' + s.name + '」？',
        message: '这个学期还有 ' + courses.length + ' 门课程、' + pointCount + ' 个知识点。\n删除学期会连同这些课程、知识点和复习记录一起删除，且不可恢复。\n如果只是想把课程换到别的学期，请先编辑课程修改所属学期。',
        confirmText: '连同课程删除', danger: true,
        onConfirm: function(){
          courses.forEach(function(c){ YX.removeCourse(c.id); });
          var r = YX.removeSemester(s.id);
          if(!r.ok){ ui.toast('删除失败，请重试'); return; }
          semesterViewId = YX.state.settings.currentSemesterId;
          ui.toast('学期及其中课程已删除');
          ui.rerender();
        }
      });
      return;
    }
    ui.confirm({
      title: '删除学期？',
      message: '删除「' + s.name + '」？这个学期没有课程，删除后不可恢复。',
      confirmText: '删除学期', danger: true,
      onConfirm: function(){
        var r = YX.removeSemester(s.id);
        if(!r.ok){ ui.toast('删除失败，请重试'); return; }
        semesterViewId = YX.state.settings.currentSemesterId;
        ui.toast('学期已删除');
        ui.rerender();
      }
    });
  };
  YX.actions.resumeCourse = function(ds){
    var c = D.courseById(ds.id);
    if(!c) return;
    var currentSem = D.currentSemester();
    var activeSem = currentSem && !currentSem.archivedAt ? currentSem : YX.state.semesters.filter(function(s){ return !s.archivedAt; })[0];
    if(!activeSem){
      ui.toast('请先在学期管理中新建或恢复一个当前学期');
      ui.navigate('semesterManage');
      return;
    }
    var defaultExam = F.addDaysISO(F.todayISO(), 45);
    ui.dialog({
      title: '继续复习「' + c.name + '」',
      message: '会以新的学习起点重新排期，历史难度记录仍然保留。',
      html: '<div class="field"><label class="field-label" for="resumeExam">新的考试日期（可选）</label>'
        + '<input class="input" type="date" id="resumeExam" value="' + defaultExam + '"></div>'
        + '<div class="field" style="margin-bottom:0"><label class="field-label" for="resumeStart">新的复习起点</label>'
        + '<input class="input" type="date" id="resumeStart" value="' + F.todayISO() + '"></div>',
      actions: [
        { label: '取消', className: 'btn-ghost' },
        { label: '开始继续复习', className: 'btn-primary', onClick: function(overlay){
          var exam = overlay.querySelector('#resumeExam').value;
          var start = overlay.querySelector('#resumeStart').value || F.todayISO();
          if(exam && exam <= start){ ui.toast('考试日期需晚于复习起点'); return false; }
          c.archived = false;
          c.archivedAt = null;
          c.semesterId = activeSem.id;
          c.examISO = exam;
          D.pointsOf(c.id).forEach(function(p){
            p.step = 0;
            p.postponedTo = null;
            p.firstStudyISO = start;
          });
          YX.save();
          ui.toast('已重新加入「' + activeSem.name + '」');
          ui.navigate('courseDetail', { courseId: c.id }, { replace: true });
        } }
      ]
    });
  };
  YX.actions.openEndedCourses = function(){ ui.navigate('endedCourses'); };
})();
