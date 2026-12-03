/* ============================================================
   今日 · 统一复习中心
   ============================================================ */
(function(){
  'use strict';
  var YX = window.YX, ui = YX.ui, P = YX.plan, D = YX.data, F = YX.fmt;
  var tab = 'all';
  var courseFilter = 'all';

  function todayItems(){
    var today = F.todayISO();
    var items = [];
    P.duePoints().forEach(function(x){
      var d = F.diffISO(today, x.plan.next.date);
      items.push({
        type: 'course', dueISO: x.plan.next.date, overdue: d < 0, overdueDays: d < 0 ? -d : 0,
        course: x.course, point: x.point, plan: x.plan
      });
    });
    P.dueWordGroups().forEach(function(x){
      var d = F.diffISO(today, x.status.next.date);
      items.push({
        type: 'word', dueISO: x.status.next.date, overdue: d < 0, overdueDays: d < 0 ? -d : 0,
        group: x.group, status: x.status
      });
    });
    items.sort(function(a, b){
      if(a.dueISO !== b.dueISO) return a.dueISO < b.dueISO ? -1 : 1;
      return a.type === 'course' ? -1 : 1;
    });
    return items;
  }

  function counts(){
    var today = F.todayISO();
    var items = todayItems();
    var todayCount = 0, overdue = 0;
    items.forEach(function(it){
      if(it.overdue) overdue++;
      else if(it.dueISO === today) todayCount++;
    });
    return { today: todayCount, overdue: overdue, total: items.length };
  }

  function badgeHTML(it){
    if(it.overdue){
      if(it.overdueDays === P.overdueLimit()) return '<span class="badge amber">最后一次提醒</span>';
      return '<span class="badge overdue">逾期 ' + it.overdueDays + ' 天</span>';
    }
    return '<span class="badge today">今天</span>';
  }

  function knowledgeTask(it){
    var last = it.overdue && it.overdueDays === P.overdueLimit();
    var examLeft = it.course.examISO ? F.diffISO(F.todayISO(), it.course.examISO) : null;
    var note = last
      ? '已逾期 ' + P.overdueLimit() + ' 天 · 明天移入逾期任务'
      : (examLeft != null
        ? (examLeft >= 0 ? '距考试 ' + examLeft + ' 天' : '考试日期已到')
        : (it.point.tag || '课程知识点'));
    return '<article class="task' + (it.overdue ? ' overdue' : '') + (last ? ' last-call' : '') + '" data-action="startSingleReview"'
      + ' data-course-id="' + it.course.id + '" data-point-id="' + it.point.id + '">'
      + '<div class="type-mark">' + ui.icon('book') + '</div>'
      + '<div class="task-main">'
      + '<div class="task-title-row"><div class="task-title">' + YX.util.esc(it.point.title) + '</div>' + badgeHTML(it) + '</div>'
      + '<div class="task-meta"><span class="chip plain">' + YX.util.esc(it.course.name) + '</span>'
      + '<span>第 ' + (it.point.step + 1) + ' 次复习</span></div>'
      + '<div class="task-foot"><span class="task-note">' + YX.util.esc(note) + '</span>'
      + '<span class="small muted">' + (last ? '最后一天' : '约 2 分钟') + '</span></div>'
      + '</div>' + ui.icon('chevronRight', 'chev') + '</article>';
  }

  function wordTask(it){
    var g = it.group;
    var last = it.overdue && it.overdueDays === P.overdueLimit();
    var sub = '共 ' + g.words.length + ' 词';
    var note = '';
    if(last) note = '已逾期 ' + P.overdueLimit() + ' 天 · 明天移入逾期任务';
    else if(g.resumeIndex > 0 && g.resumeIndex < g.words.length) note = '上次停在第 ' + (g.resumeIndex + 1) + ' 词';
    else note = '约 ' + Math.max(1, Math.ceil(g.words.length * 0.4)) + ' 分钟';
    return '<article class="task' + (it.overdue ? ' overdue' : '') + (last ? ' last-call' : '') + '" data-action="openWordReview" data-id="' + g.id + '">'
      + '<div class="type-mark words">' + ui.icon('words') + '</div>'
      + '<div class="task-main">'
      + '<div class="task-title-row"><div class="task-title">第 ' + g.no + ' 组 · ' + F.fmtMD(g.date) + '</div>' + badgeHTML(it) + '</div>'
      + '<div class="task-meta"><span class="chip teal">六级单词</span><span>' + sub + '</span>'
      + '<span>第 ' + (g.step + 1) + ' 次复习</span></div>'
      + '<div class="task-foot"><span class="task-note">' + note + '</span>'
      + '<span class="small muted">' + (last ? '最后一天' : '中文遮挡') + '</span></div>'
      + '</div>' + ui.icon('chevronRight', 'chev') + '</article>';
  }

  function taskHTML(it){ return it.type === 'course' ? knowledgeTask(it) : wordTask(it); }

  function lastCallBanner(items){
    var n = items.filter(function(it){ return it.overdue && it.overdueDays === P.overdueLimit(); }).length;
    if(!n) return '';
    return '<div class="last-call-banner">' + ui.icon('warn')
      + '<div><b>今天有 ' + n + ' 项逾期任务是最后一次提醒</b><br>明天会移入「课程 → 逾期任务」，之后仍可补做，不会自动跳过原节点。</div></div>';
  }

  function focusStrip(){
    var sec = YX.focus.todayFocusSec();
    return '<div class="focus-strip" data-action="tab" data-tab="focus">'
      + '<div class="type-mark">' + ui.icon('clock') + '</div>'
      + '<div class="strip-main"><div class="strip-title">今日自习 ' + F.minutesText(sec) + '</div>'
      + '<div class="strip-sub">' + (sec > 0 ? '投入的时间会保存在学习记录里' : '打开专注计时，开始一段安静的学习') + '</div></div>'
      + '<span class="btn btn-sm btn-tonal">去自习</span></div>';
  }

  function wordExamCard(){
    var exam = YX.state.wordExamISO;
    var left = F.diffISO(F.todayISO(), exam);
    var label = left < 0 ? '已结束' : (left === 0 ? '今天考试' : '还有 ' + left + ' 天');
    return '<div class="card" style="margin-bottom:12px">'
      + '<div class="row-between"><div class="row">'
      + '<div class="type-mark words">' + ui.icon('calendar') + '</div>'
      + '<div><div class="card-title">六级考试 · ' + F.fmtMD(exam) + '</div>'
      + '<div class="card-sub">' + (left < 0 ? '复习提醒已停止，单词组仍可查看' : label + ' · 复习节点截止到考前一天') + '</div></div>'
      + '</div><button class="btn btn-sm btn-outline" data-action="openWordExamDialog">修改</button></div></div>';
  }

  function emptyState(mark, title, desc, actions){
    return '<div class="empty"><div class="empty-mark">' + ui.icon(mark) + '</div>'
      + '<p><b style="font-size:14px;color:var(--ink)">' + title + '</b><br>' + desc + '</p>'
      + (actions || '') + '</div>';
  }
  function compactEmpty(mark, title, desc, actions){
    return '<div class="empty compact"><div class="row" style="justify-content:center;gap:7px">'
      + '<span class="empty-mini">' + ui.icon(mark) + '</span><b style="font-size:14px">' + title + '</b></div>'
      + '<p>' + desc + '</p>' + (actions || '') + '</div>';
  }

  function renderAll(items){
    if(!items.length){
      return compactEmpty('check', '今天没有到期的复习',
        '可以添加课程知识点、导入六级单词，或者去诗词与术语里看看。',
        '<div class="btn-row" style="justify-content:center">'
        + '<button class="btn btn-sm btn-primary" data-action="tab" data-tab="courses">去课程</button>'
        + '<button class="btn btn-sm btn-outline" data-action="openWordImport">导入单词</button>'
        + '<button class="btn btn-sm btn-outline" data-action="tab" data-tab="resources">去资料</button></div>');
    }
    return items.map(taskHTML).join('');
  }

  function renderCourses(items){
    var due = items.filter(function(it){ return it.type === 'course'; });
    var courses = YX.state.courses.filter(function(c){ return D.courseReviewing(c); });
    var filters = '<div class="chip-row" style="margin-bottom:10px">'
      + '<button class="chip' + (courseFilter === 'all' ? ' active' : '') + '" data-action="todayCourseFilter" data-id="all">全部课程</button>'
      + courses.map(function(c){
          return '<button class="chip' + (courseFilter === c.id ? ' active' : '') + '" data-action="todayCourseFilter" data-id="' + c.id + '">' + YX.util.esc(c.name) + '</button>';
        }).join('') + '</div>';
    var list = due.filter(function(it){ return courseFilter === 'all' || it.course.id === courseFilter; });
    var content = list.length ? list.map(knowledgeTask).join('') : emptyState('book', '课程复习已经清空',
      courseFilter === 'all' ? '新知识点会自动排进复习计划。' : '这门课今天没有到期知识点。',
      '<button class="btn btn-sm btn-primary" data-action="tab" data-tab="courses">前往课程</button>');
    return filters + content
      + '<div class="card soft" style="margin-top:2px"><div class="row-between"><div>'
      + '<div class="card-title">课程与知识点</div><div class="card-sub">按学期整理课程，查看时间线和下次复习</div></div>'
      + '<button class="btn btn-sm btn-outline" data-action="tab" data-tab="courses">去课程</button></div></div>';
  }

  function renderWords(items){
    var due = items.filter(function(it){ return it.type === 'word'; });
    var today = F.todayISO();
    var importedToday = YX.state.wordGroups.filter(function(g){ return g.date === today && g.step === 0; });
    var examStopped = D.wordExamStopped();
    var actions = '<div class="quick-actions" style="margin-bottom:12px">'
      + (examStopped
        ? '<button class="quick-action" data-action="openWordManage">' + ui.icon('settings') + '<span>管理单词组</span></button>'
          + '<button class="quick-action teal" data-action="openWordExamDialog">' + ui.icon('calendar') + '<span>修改考试日期</span></button>'
        : '<button class="quick-action" data-action="startWordsReview">' + ui.icon('play') + '<span>开始六级复习</span></button>'
          + '<button class="quick-action teal" data-action="openWordImport">' + ui.icon('plus') + '<span>导入单词</span></button>'
          + '<button class="quick-action" data-action="openWordManage">' + ui.icon('settings') + '<span>管理单词组</span></button>')
      + '</div>';
    var list = due.length ? due.map(wordTask).join('') : emptyState('words',
      examStopped ? '六级考试已结束' : '今天没有待复习的单词组',
      examStopped ? '复习提醒已停止，仍可在管理页查看全部单词组。' : '背完新词后导入，明天开始按组复习。',
      '<div class="btn-row" style="justify-content:center">'
      + (examStopped ? '<button class="btn btn-sm btn-outline" data-action="openWordManage">查看单词组</button>'
        : '<button class="btn btn-sm btn-primary" data-action="openWordImport">导入单词</button>')
      + '</div>');
    var imported = importedToday.length
      ? '<div class="card soft" style="margin-top:12px"><div class="row-between"><div>'
        + '<div class="card-title">今天已导入 ' + importedToday.length + ' 组</div>'
        + '<div class="card-sub">共 ' + importedToday.reduce(function(n, g){ return n + g.words.length; }, 0) + ' 词 · 明天开始第一次复习</div></div>'
        + '<button class="link" data-action="openWordManage">查看</button></div></div>'
      : '';
    return wordExamCard() + actions + list + imported;
  }

  YX.views.today = {
    topbar: function(){
      return { title: '今日', sub: F.fmtTodayFull(), actions: null };
    },
    render: function(){
      var c = counts();
      var items = todayItems();
      var heroTitle;
      var heroSub;
      if(c.total > 0){
        heroTitle = F.greeting() + '，今天有 ' + c.total + ' 项待复习';
        heroSub = c.overdue > 0
          ? '有 ' + c.overdue + ' 项已逾期，不用着急，按自己的节奏补上就好。'
          : '先复习到期的课程知识点，再复习六级单词。';
      }else{
        heroTitle = '今天没有到期的复习';
        heroSub = '可以添加知识点、导入单词，或开始一段专注自习。';
      }
      var startBtn = c.total > 0
        ? '<button class="btn btn-primary" data-action="startTodayReview">' + ui.icon('play') + '开始今日复习</button>'
        : '<button class="btn btn-primary" data-action="tab" data-tab="focus">' + ui.icon('clock') + '去自习</button>';
      var tabs = [
        { key: 'all', label: '全部' }, { key: 'courses', label: '课程' }, { key: 'words', label: '六级' }
      ];
      var tabHtml = '<div class="seg">' + tabs.map(function(t){
        return '<button class="' + (tab === t.key ? 'active' : '') + '" data-action="todayTab" data-tab="' + t.key + '">' + t.label + '</button>';
      }).join('') + '</div>';
      var content = tab === 'courses' ? renderCourses(items) : tab === 'words' ? renderWords(items) : renderAll(items);
      var sectionTitle = tab === 'courses' ? '课程知识点' : tab === 'words' ? '六级单词组' : '今天要做的事';
      var sectionNote = tab === 'courses' ? '按到期时间排序' : tab === 'words' ? '中文默认遮挡' : '课程与单词分开复习';
      var overview = '';
      if(tab === 'all'){
        var courseStatClass = c.today > 0 ? 'stat today' : 'stat';
        var overdueStatClass = c.overdue > 0 ? 'stat danger' : 'stat';
        overview = '<div class="hero">'
          + '<div class="hero-eyebrow">' + (c.total > 0 ? F.fmtTodayFull() + ' · 今日复习' : F.greeting() + ' · ' + F.fmtTodayFull()) + '</div>'
          + '<div class="hero-title">' + heroTitle + '</div>'
          + '<div class="hero-sub">' + heroSub + '</div>'
          + '<div class="hero-actions">' + startBtn + '</div>'
          + '</div>'
          + '<div class="stat-grid two" style="margin-top:12px">'
          + '<div class="' + courseStatClass + '"><span>今日到期</span><b>' + c.today + '</b><small>项</small></div>'
          + '<div class="' + overdueStatClass + '"><span>已逾期</span><b>' + c.overdue + '</b><small>' + (c.overdue ? '温和补上' : '没有逾期') + '</small></div>'
          + '</div>'
          + '<div style="margin-top:12px">' + focusStrip() + '</div>';
      }else if(tab === 'courses'){
        var courseDueItems = items.filter(function(it){
          return it.type === 'course' && (courseFilter === 'all' || it.course.id === courseFilter);
        });
        var courseDue = courseDueItems.length;
        var stripAction = courseDue
          ? (courseFilter !== 'all' ? 'startCourseReview' : 'startTodayReview')
          : 'tab';
        var stripActionAttr = courseDue && courseFilter !== 'all' ? ' data-id="' + courseFilter + '"' : (courseDue ? '' : ' data-tab="courses"');
        overview = '<div class="focus-strip" style="margin-top:12px" data-action="' + stripAction + '"' + stripActionAttr + '>'
          + '<div class="type-mark">' + ui.icon('book') + '</div>'
          + '<div class="strip-main"><div class="strip-title">' + (courseDue ? '课程复习 · ' + courseDue + ' 项到期' : '今天没有到期的课程知识点') + '</div>'
          + '<div class="strip-sub">' + (courseDue
            ? (c.overdue ? '含逾期 ' + c.overdue + ' 项，按自己的节奏补上' : '开始后会逐条显示答案与难度反馈')
            : '可以去课程页添加知识点，或查看后续时间线') + '</div></div>'
          + '<span class="btn btn-sm btn-tonal">' + (courseDue ? '开始' : '去课程') + '</span></div>';
      }

      var relevantItems = tab === 'courses'
        ? items.filter(function(it){ return it.type === 'course' && (courseFilter === 'all' || it.course.id === courseFilter); })
        : tab === 'words'
          ? items.filter(function(it){ return it.type === 'word'; })
          : items;
      var lastBanner = lastCallBanner(relevantItems);

      return '<div class="today-page">'
        + '<div style="margin-bottom:14px">' + tabHtml + '</div>'
        + overview
        + lastBanner
        + '<div class="section-head"><span class="section-title">' + sectionTitle + '</span>'
        + '<span class="section-note">' + sectionNote + '</span></div>'
        + '<div>' + content + '</div>'
        + '</div>';
    },
    mount: function(){}
  };

  YX.actions = YX.actions || {};
  YX.actions.todayTab = function(ds){
    tab = ds.tab || 'all';
    ui.rerender();
  };
  YX.actions.todayCourseFilter = function(ds){
    courseFilter = ds.id || 'all';
    ui.rerender();
  };
  YX.actions.startTodayReview = function(){
    var due = P.duePoints();
    if(due.length){
      ui.navigate('review', { mode: 'today' });
      return;
    }
    var wg = P.dueWordGroups();
    if(wg.length){
      YX.actions.openWordReview({ id: wg[0].group.id });
      return;
    }
    ui.toast('今天没有到期的复习');
  };
  YX.actions.startSingleReview = function(ds){
    ui.navigate('review', { mode: 'single', courseId: ds.courseId, pointId: ds.pointId });
  };
  YX.actions.startWordsReview = function(){
    var wg = P.dueWordGroups();
    if(!wg.length){ ui.toast('今天没有待复习的单词组'); return; }
    YX.actions.openWordReview({ id: wg[0].group.id });
  };
})();
