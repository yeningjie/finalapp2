/* ============================================================
   忆曲线 · 数据与逻辑核心
   本地存储 v2 + 旧版 localStorage 迁移 + 复习排期 + 自习统计
   ============================================================ */
(function(){
  'use strict';
  var YX = window.YX = window.YX || {};

  /* ---------------- 基础工具 ---------------- */
  function pad2(n){ return (n < 10 ? '0' : '') + n; }
  function uid(prefix){ return (prefix || 'id') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6); }
  function esc(v){
    return String(v == null ? '' : v).replace(/[&<>"']/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }
  function clone(v){ return JSON.parse(JSON.stringify(v)); }
  function parseArray(raw){
    try{
      var v = JSON.parse(raw);
      return Array.isArray(v) ? v : [];
    }catch(err){ return []; }
  }
  function safeGet(k){
    try{ return localStorage.getItem(k); }catch(err){ return null; }
  }
  function safeSet(k, v){
    try{ localStorage.setItem(k, v); return true; }catch(err){ console.warn('localStorage 写入失败', err); return false; }
  }

  var DATA_KEY = 'yiquxian.data.v2';
  var OLD = {
    poems: 'yiquxian.poems.v1',
    groups: 'yiquxian.wordgroups.v1',
    wordExam: 'yiquxian.wordExam.v1',
    knowledge: 'yiquxian.knowledge.v1',
    terms: 'yiquxian.terms.v1',
    notify: 'yiquxian.notify.v1'
  };
  var KNOW_OFFSETS = [1, 2, 4, 7, 15, 30];
  var WORD_OFFSETS = [1, 2, 4, 7, 15, 30];

  function toISO(d){ return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function todayISO(){ return toISO(new Date()); }
  function fromISO(s){
    if(!s) return null;
    var p = String(s).split('-');
    if(p.length < 3) return null;
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }
  function addDaysISO(s, n){
    var d = fromISO(s);
    if(!d) return s;
    d.setDate(d.getDate() + n);
    return toISO(d);
  }
  function diffISO(a, b){
    var da = fromISO(a), db = fromISO(b);
    if(!da || !db) return 0;
    return Math.round((db - da) / 86400000);
  }
  function fmtMD(s){
    var d = fromISO(s);
    if(!d) return '';
    var lang = currentLang();
    if(lang === 'en'){
      return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()] + ' ' + d.getDate();
    }
    if(lang === 'vi'){
      return d.getDate() + ' Th' + (d.getMonth() + 1);
    }
    return (d.getMonth() + 1) + '月' + d.getDate() + '日';
  }
  function weekdayCN(s){
    var d = fromISO(s);
    if(!d) return '';
    return '日一二三四五六'[d.getDay()];
  }
  function weekdayShort(s){
    var d = fromISO(s);
    if(!d) return '';
    var lang = currentLang();
    if(lang === 'en') return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()];
    if(lang === 'vi') return ['CN','T2','T3','T4','T5','T6','T7'][d.getDay()];
    return '周' + '日一二三四五六'[d.getDay()];
  }
  function fmtMDW(s){
    var lang = currentLang();
    if(lang === 'zh') return fmtMD(s) + ' ' + weekdayShort(s);
    return fmtMD(s) + (lang === 'vi' ? ', ' : ' ') + weekdayShort(s);
  }
  function fmtFull(s){
    var d = fromISO(s);
    if(!d) return '';
    var lang = currentLang();
    if(lang === 'en'){
      return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
    }
    if(lang === 'vi'){
      return d.getDate() + ' tháng ' + (d.getMonth() + 1) + ', ' + d.getFullYear();
    }
    return d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日';
  }
  function fmtTodayFull(){
    return fmtMDW(todayISO());
  }
  function greeting(){
    var h = new Date().getHours();
    var lang = currentLang();
    if(lang === 'en'){
      if(h < 5) return 'Late night';
      if(h < 12) return 'Good morning';
      if(h < 14) return 'Good noon';
      if(h < 18) return 'Good afternoon';
      return 'Good evening';
    }
    if(lang === 'vi'){
      if(h < 5) return 'Đêm khuya';
      if(h < 11) return 'Chào buổi sáng';
      if(h < 13) return 'Chào buổi trưa';
      if(h < 18) return 'Chào buổi chiều';
      return 'Chào buổi tối';
    }
    if(h < 5) return '夜深了';
    if(h < 9) return '早上好';
    if(h < 12) return '上午好';
    if(h < 14) return '中午好';
    if(h < 18) return '下午好';
    return '晚上好';
  }
  function startOfWeekISO(s){
    var d = fromISO(s || todayISO());
    if(!d) return todayISO();
    var day = (d.getDay() + 6) % 7;
    d.setDate(d.getDate() - day);
    return toISO(d);
  }
  function endOfWeekISO(s){ return addDaysISO(startOfWeekISO(s), 6); }
  function monthStartISO(s){
    var d = fromISO(s || todayISO());
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-01';
  }
  function monthEndISO(s){
    var d = fromISO(s || todayISO());
    var last = new Date(d.getFullYear(), d.getMonth() + 1, 0);
    return toISO(last);
  }
  function daysInMonth(s){ return Number(monthEndISO(s).split('-')[2]); }
  function isSunday(s){ var d = fromISO(s); return d && d.getDay() === 0; }
  function isMonthEnd(s){ return s === monthEndISO(s); }
  function timeHM(ts){
    var d = new Date(ts);
    return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function minutesText(sec){
    sec = Math.max(0, Math.round(sec || 0));
    var m = Math.floor(sec / 60);
    var lang = currentLang();
    if(lang === 'en'){
      if(m < 1) return sec > 0 ? 'under 1 min' : '0 min';
      var h = Math.floor(m / 60);
      var mm = m % 60;
      if(h && mm) return h + ' h ' + mm + ' min';
      if(h) return h + ' h';
      return mm + ' min';
    }
    if(lang === 'vi'){
      if(m < 1) return sec > 0 ? 'dưới 1 phút' : '0 phút';
      var hv = Math.floor(m / 60);
      var mmv = m % 60;
      if(hv && mmv) return hv + ' giờ ' + mmv + ' phút';
      if(hv) return hv + ' giờ';
      return mmv + ' phút';
    }
    if(m < 1) return sec > 0 ? '不到 1 分钟' : '0 分钟';
    var hz = Math.floor(m / 60);
    var mmz = m % 60;
    if(hz && mmz) return hz + ' 小时 ' + mmz + ' 分钟';
    if(hz) return hz + ' 小时';
    return mmz + ' 分钟';
  }
  function durationParts(sec){
    sec = Math.max(0, Math.round(sec || 0));
    var m = Math.floor(sec / 60);
    var lang = currentLang();
    var mu = lang === 'en' ? 'min' : lang === 'vi' ? 'phút' : '分钟';
    var hu = lang === 'en' ? 'h' : lang === 'vi' ? 'giờ' : '小时';
    if(m < 60) return { v: m < 1 ? (sec > 0 ? '<1' : '0') : String(m), u: mu };
    return { v: String(Math.round(m / 60 * 10) / 10), u: hu };
  }
  function clockText(sec){
    sec = Math.max(0, Math.floor(sec || 0));
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    if(h > 0) return h + ':' + pad2(m) + ':' + pad2(s);
    return pad2(m) + ':' + pad2(s);
  }
  function estimateMinutes(pointsCount, wordsCount){
    var mins = (pointsCount || 0) * 2 + Math.ceil((wordsCount || 0) * 0.4);
    return Math.max(1, mins);
  }
  function diffLabel(diff){
    var lang = currentLang();
    if(lang === 'en') return { easy: 'Easy', normal: 'Normal', hard: 'Hard', auto: 'Auto', shelved: 'Shelved' }[diff] || '';
    if(lang === 'vi') return { easy: 'Dễ', normal: 'Bình thường', hard: 'Khó', auto: 'Tự động', shelved: 'Đã lưu' }[diff] || '';
    return { easy: '轻松', normal: '一般', hard: '吃力', auto: '自动顺延', shelved: '移入逾期' }[diff] || '';
  }
  function diffClass(diff){
    if(diff === 'auto') return 'auto';
    if(diff === 'shelved') return 'shelved';
    return diff === 'easy' ? 'easy' : diff === 'hard' ? 'hard' : 'normal';
  }

  YX.util = {
    pad2: pad2, esc: esc, clone: clone, parseArray: parseArray, safeGet: safeGet, safeSet: safeSet
  };
  YX.fmt = {
    pad2: pad2, toISO: toISO, todayISO: todayISO, fromISO: fromISO,
    addDaysISO: addDaysISO, diffISO: diffISO,
    fmtMD: fmtMD, fmtMDW: fmtMDW, fmtFull: fmtFull, fmtTodayFull: fmtTodayFull,
    weekdayCN: weekdayCN, greeting: greeting, startOfWeekISO: startOfWeekISO,
    endOfWeekISO: endOfWeekISO, monthStartISO: monthStartISO, monthEndISO: monthEndISO,
    daysInMonth: daysInMonth, isSunday: isSunday, isMonthEnd: isMonthEnd, timeHM: timeHM,
    minutesText: minutesText, clockText: clockText,
    durationParts: durationParts, estimateMinutes: estimateMinutes, diffLabel: diffLabel, diffClass: diffClass
  };
  YX.uid = uid;

  /* ---------------- 默认数据 / 学期建议 ---------------- */
  function suggestSemester(dateISO){
    var d = dateISO ? fromISO(dateISO) : new Date();
    if(!d) d = new Date();
    var y = d.getFullYear();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    /* 秋季：9月1日 – 次年1月20日 */
    if(m >= 9 || (m === 1 && day <= 20)){
      var startYear = m >= 9 ? y : y - 1;
      return { id: uid('sem'), name: startYear + ' 秋季学期', startISO: startYear + '-09-01', endISO: (startYear + 1) + '-01-20' };
    }
    /* 春季：2月20日 – 7月10日；1月21日–2月19日建议即将到来的春季 */
    if(m === 1 || m === 2 || (m >= 3 && m <= 6) || (m === 7 && day <= 10)){
      return { id: uid('sem'), name: y + ' 春季学期', startISO: y + '-02-20', endISO: y + '-07-10' };
    }
    /* 7月11日–8月31日建议即将到来的秋季 */
    return { id: uid('sem'), name: y + ' 秋季学期', startISO: y + '-09-01', endISO: (y + 1) + '-01-20' };
  }
  function semesterForDate(dateISO){
    var t = dateISO || todayISO();
    var list = state.semesters.filter(function(s){
      return !s.archivedAt && s.startISO && s.endISO && s.startISO <= t && t <= s.endISO;
    });
    if(!list.length) return null;
    var cur = currentSemester();
    if(cur){
      for(var i = 0; i < list.length; i++) if(list[i].id === cur.id) return cur;
    }
    return list[0];
  }
  function defaultWordExam(){
    var t = todayISO();
    var y = Number(t.slice(0, 4));
    var candidate = y + '-12-19';
    if(diffISO(t, candidate) < 0) candidate = (y + 1) + '-06-13';
    return candidate;
  }
  function defaultState(){
    var sem = suggestSemester();
    return {
      version: 2,
      settings: {
        currentSemesterId: sem.id,
        shortIntervalDays: 1,
        overdueLimitDays: 7,
        language: 'zh',
        poemFontSize: 19,
        notifyEnabled: false,
        notifyNoRecord: false,
        notifyMorning: true,
        notifyEvening: true,
        focusCleanupMonth: '',
        reviewReminder: false,
        reviewWindow: '20:00-22:00',
        reviewTime: '20:00'
      },
      semesters: [sem],
      courses: [],
      points: [],
      wordExamISO: defaultWordExam(),
      wordGroups: [],
      terms: [],
      poems: [],
      focusSessions: [],
      focusActive: null,
      meta: { createdAt: new Date().toISOString(), migratedFromV1: false }
    };
  }

  /* ---------------- 旧数据迁移 ---------------- */
  function migrateLegacy(){
    var s = defaultState();
    var sem = s.semesters[0];
    var migrated = false;
    var oldPoems = safeGet(OLD.poems);
    var oldGroups = safeGet(OLD.groups);
    var oldExam = safeGet(OLD.wordExam);
    var oldKnow = safeGet(OLD.knowledge);
    var oldTerms = safeGet(OLD.terms);

    if(oldPoems !== null){
      parseArray(oldPoems).forEach(function(p){
        if(!p || !p.title || p.id === 'poem-seed-rumengling') return;
        s.poems.push({
          id: p.id || uid('poem'), title: p.title, author: p.author || '', dynasty: '',
          content: p.content || '', tags: [], favorite: true, createdAt: p.createdAt || new Date().toISOString()
        });
      });
      migrated = true;
    }

    if(oldGroups !== null){
      parseArray(oldGroups).forEach(function(g){
        if(!g || !g.words || g.id === 'wg-seed-3' || g.id === 'wg-seed-2') return;
        s.wordGroups.push({
          id: g.id || uid('wg'), date: g.date || todayISO(), no: g.no || 1,
          step: g.step || 0, reviewedOn: g.reviewedOn || null, resumeIndex: g.resumeIndex || 0,
          postponedTo: null, history: [],
          words: g.words.map(function(w){
            return { w: w.w || '', p: w.p || '', m: w.m || '', e: w.e || '', history: [] };
          })
        });
      });
      migrated = true;
    }

    if(oldExam && /^\d{4}-\d{2}-\d{2}$/.test(oldExam)){ s.wordExamISO = oldExam; migrated = true; }

    if(oldKnow !== null){
      parseArray(oldKnow).forEach(function(sub){
        if(!sub || !sub.name || ['data', 'math', 'english', 'history'].indexOf(sub.id) !== -1) return;
        var courseId = 'course-' + (sub.id || uid('c'));
        s.courses.push({
          id: courseId, name: sub.name, semesterId: sem.id,
          examISO: sub.examISO || '', note: '', archived: false, archivedAt: null,
          createdAt: new Date().toISOString()
        });
        (sub.points || []).forEach(function(p){
          if(!p) return;
          s.points.push({
            id: 'pt-' + (p.id || uid('p')), courseId: courseId,
            title: p.title || '未命名知识点', content: p.note || '', tag: '',
            firstStudyISO: p.anchorISO || todayISO(), step: p.step || 0,
            postponedTo: p.postponedTo || null, history: [],
            lastReviewed: p.lastReviewed || null, createdAt: new Date().toISOString()
          });
        });
      });
      migrated = true;
    }

    if(oldTerms !== null){
      parseArray(oldTerms).forEach(function(t){
        if(!t || !t.abbr || ['term-tcp', 'term-api', 'term-acid'].indexOf(t.id) !== -1) return;
        s.terms.push({
          id: t.id || uid('term'), abbr: t.abbr, full: t.full || '', cn: t.cn || '',
          desc: t.desc || '', category: '', tags: [], favorite: false,
          createdAt: new Date().toISOString()
        });
      });
      migrated = true;
    }

    s.meta.migratedFromV1 = migrated;
    s.meta.migratedAt = migrated ? new Date().toISOString() : null;
    return s;
  }

  /* ---------------- 归一化 ---------------- */
  function normalizeState(raw){
    var s = raw && typeof raw === 'object' ? raw : {};
    var base = defaultState();
    s.version = 2;
    s.settings = Object.assign({}, base.settings, s.settings || {});
    s.semesters = Array.isArray(s.semesters) ? s.semesters : [];
    s.courses = Array.isArray(s.courses) ? s.courses : [];
    s.points = Array.isArray(s.points) ? s.points : [];
    s.wordGroups = Array.isArray(s.wordGroups) ? s.wordGroups : [];
    s.terms = Array.isArray(s.terms) ? s.terms : [];
    s.poems = Array.isArray(s.poems) ? s.poems : [];
    s.focusSessions = Array.isArray(s.focusSessions) ? s.focusSessions : [];
    if(!s.focusActive) s.focusActive = null;
    s.wordExamISO = s.wordExamISO && /^\d{4}-\d{2}-\d{2}$/.test(s.wordExamISO) ? s.wordExamISO : base.wordExamISO;
    s.meta = Object.assign({ createdAt: new Date().toISOString(), migratedFromV1: false }, s.meta || {});

    if(!s.semesters.length){
      s.semesters.push(suggestSemester());
      s.settings.currentSemesterId = s.semesters[0].id;
    }
    var semesterIds = {};
    s.semesters.forEach(function(sem){
      if(!sem.id) sem.id = uid('sem');
      sem.name = sem.name || '未命名学期';
      sem.startISO = sem.startISO || todayISO();
      sem.endISO = sem.endISO || addDaysISO(sem.startISO, 120);
      sem.archivedAt = sem.archivedAt || null;
      semesterIds[sem.id] = true;
    });
    if(!semesterIds[s.settings.currentSemesterId]) s.settings.currentSemesterId = s.semesters[0].id;
    s.settings.shortIntervalDays = Math.min(3, Math.max(1, Number(s.settings.shortIntervalDays) || 1));
    s.settings.overdueLimitDays = Math.min(60, Math.max(1, Number(s.settings.overdueLimitDays) || 7));
    s.settings.language = ['zh', 'en', 'vi'].indexOf(s.settings.language) !== -1 ? s.settings.language : 'zh';
    s.settings.focusCleanupMonth = typeof s.settings.focusCleanupMonth === 'string' ? s.settings.focusCleanupMonth : '';
    s.settings.poemFontSize = Math.min(28, Math.max(15, Number(s.settings.poemFontSize) || 19));

    s.courses.forEach(function(c){
      if(!c.id) c.id = uid('course');
      if(!semesterIds[c.semesterId]) c.semesterId = s.settings.currentSemesterId;
      c.name = c.name || '未命名课程';
      c.examISO = c.examISO || '';
      c.archived = !!c.archived;
      c.archivedAt = c.archivedAt || null;
      c.createdAt = c.createdAt || new Date().toISOString();
    });
    s.points.forEach(function(p){
      if(!p.id) p.id = uid('pt');
      p.title = p.title || '未命名知识点';
      p.content = p.content || '';
      p.firstStudyISO = p.firstStudyISO || todayISO();
      p.step = Number(p.step) || 0;
      p.history = Array.isArray(p.history) ? p.history : [];
      p.postponedTo = p.postponedTo || null;
      p.tag = p.tag || '';
      p.shelvedAt = p.shelvedAt || null;
      p.shelvedOverdueDays = Number(p.shelvedOverdueDays) || 0;
    });
    s.wordGroups.forEach(function(g){
      if(!g.id) g.id = uid('wg');
      g.date = g.date || todayISO();
      g.no = Number(g.no) || 1;
      g.step = Number(g.step) || 0;
      g.resumeIndex = Number(g.resumeIndex) || 0;
      g.words = Array.isArray(g.words) ? g.words : [];
      g.words.forEach(function(w){
        w.history = Array.isArray(w.history) ? w.history : [];
        w.w = w.w || '';
        w.m = w.m || '';
        w.nextDue = w.nextDue || '';
        w.createdAt = w.createdAt || g.date;
      });
      g.history = Array.isArray(g.history) ? g.history : [];
      g.postponedTo = g.postponedTo || null;
      g.shelvedAt = g.shelvedAt || null;
      g.shelvedOverdueDays = Number(g.shelvedOverdueDays) || 0;
    });
    s.terms.forEach(function(t){
      if(!t.id) t.id = uid('term');
      t.tags = Array.isArray(t.tags) ? t.tags : [];
      t.favorite = !!t.favorite;
      t.category = t.category || '';
    });
    s.poems.forEach(function(p){
      if(!p.id) p.id = uid('poem');
      p.tags = Array.isArray(p.tags) ? p.tags : [];
      p.favorite = p.favorite !== false;
      p.dynasty = p.dynasty || '';
    });
    s.focusSessions.forEach(function(f){
      if(!f.id) f.id = uid('fs');
      if(!Array.isArray(f.segments)) f.segments = [{ start: f.startTs, end: f.endTs }];
    });
    return s;
  }

  /* ---------------- 读取 / 保存 ---------------- */
  var state = null;
  function load(){
    var raw = safeGet(DATA_KEY);
    if(raw){
      try{
        state = normalizeState(JSON.parse(raw));
      }catch(err){
        console.warn('数据解析失败，改用旧数据迁移', err);
        state = normalizeState(migrateLegacy());
      }
    }else{
      state = normalizeState(migrateLegacy());
    }
    YX.state = state;
    save();
    return state;
  }
  function save(){
    if(!state) return false;
    state.version = 2;
    YX.state = state;
    var ok = safeSet(DATA_KEY, JSON.stringify(state));
    if(ok && YX.notify && YX.notify.syncNative) YX.notify.syncNative();
    return ok;
  }
  function replaceState(next){
    state = normalizeState(next);
    YX.state = state;
    save();
  }
  YX.load = load;
  YX.save = save;
  YX.replaceState = replaceState;

  /* ---------------- 数据查询 ---------------- */
  function semesters(){ return state.semesters; }
  function semesterById(id){
    for(var i = 0; i < state.semesters.length; i++) if(state.semesters[i].id === id) return state.semesters[i];
    return null;
  }
  function currentSemester(){
    return semesterById(state.settings.currentSemesterId) || state.semesters[0] || null;
  }
  function semesterEnded(sem){ return !!(sem && sem.archivedAt); }
  function coursesOf(semesterId){
    return state.courses.filter(function(c){ return !semesterId || c.semesterId === semesterId; });
  }
  function courseById(id){
    for(var i = 0; i < state.courses.length; i++) if(state.courses[i].id === id) return state.courses[i];
    return null;
  }
  function pointsOf(courseId){
    return state.points.filter(function(p){ return p.courseId === courseId; });
  }
  function pointById(id){
    for(var i = 0; i < state.points.length; i++) if(state.points[i].id === id) return state.points[i];
    return null;
  }
  function termById(id){
    for(var i = 0; i < state.terms.length; i++) if(state.terms[i].id === id) return state.terms[i];
    return null;
  }
  function poemById(id){
    for(var i = 0; i < state.poems.length; i++) if(state.poems[i].id === id) return state.poems[i];
    return null;
  }
  function groupById(id){
    for(var i = 0; i < state.wordGroups.length; i++) if(state.wordGroups[i].id === id) return state.wordGroups[i];
    return null;
  }
  function courseReviewing(c){
    if(!c || c.archived) return false;
    var sem = semesterById(c.semesterId);
    if(semesterEnded(sem)) return false;
    if(c.examISO && c.examISO <= todayISO()) return false;
    return true;
  }
  function courseEnded(c){
    if(!c) return true;
    return !courseReviewing(c);
  }
  function activeCourses(){ return state.courses.filter(courseReviewing); }
  function endedCourses(){ return state.courses.filter(function(c){ return courseEnded(c); }); }
  function wordExamStopped(){ return !!(state.wordExamISO && state.wordExamISO <= todayISO()); }

  YX.data = {
    semesters: semesters, semesterById: semesterById, currentSemester: currentSemester,
    semesterEnded: semesterEnded, coursesOf: coursesOf, courseById: courseById,
    pointsOf: pointsOf, pointById: pointById, termById: termById, poemById: poemById,
    groupById: groupById, courseReviewing: courseReviewing, courseEnded: courseEnded,
    activeCourses: activeCourses, endedCourses: endedCourses, wordExamStopped: wordExamStopped,
    semesterForDate: semesterForDate, shelvedPoints: shelvedPoints, shelvedGroups: shelvedGroups
  };

  /* ---------------- 复习排期 ---------------- */
  function currentLang(){ return (state && state.settings && state.settings.language) || 'zh'; }
  function shortDays(){ return Math.min(3, Math.max(1, Number(state.settings.shortIntervalDays) || 1)); }
  function overdueLimit(){ return Math.min(60, Math.max(1, Number(state.settings.overdueLimitDays) || 7)); }

  function knowledgeNodes(anchorISO, examISO){
    var anchor = anchorISO || todayISO();
    var nodes = [];
    var offsets = KNOW_OFFSETS;
    var total = examISO ? diffISO(anchor, examISO) : Infinity;
    offsets.forEach(function(d, i){
      if(d < total) nodes.push({ date: addDaysISO(anchor, d), name: '第 ' + (i + 1) + ' 次 · +' + d + '天', pre: false });
    });
    if(examISO){
      var pre = addDaysISO(examISO, -1);
      if(pre < anchor) pre = anchor;
      if(nodes.length && nodes[nodes.length - 1].date === pre){
        nodes[nodes.length - 1].name = '考前总复习';
        nodes[nodes.length - 1].pre = true;
      }else{
        nodes.push({ date: pre, name: '考前总复习', pre: true });
      }
    }
    return nodes;
  }
  function knowledgePlan(course, point){
    var anchor = point.firstStudyISO || todayISO();
    var exam = course && course.examISO ? course.examISO : '';
    var nodes = knowledgeNodes(anchor, exam);
    var step = Math.max(0, Number(point.step) || 0);
    var done = step >= nodes.length;
    var next = null;
    if(!done){
      var base = nodes[step];
      var date = point.postponedTo || base.date;
      if(exam){
        var cap = addDaysISO(exam, -1);
        if(date > cap) date = cap;
      }else if(date < anchor){
        date = anchor;
      }
      next = { date: date, name: base.name, pre: base.pre };
    }
    return { nodes: nodes, next: next, done: done, step: step };
  }
  function pointDue(course, point){
    if(!courseReviewing(course) || point.shelvedAt) return false;
    var plan = knowledgePlan(course, point);
    if(!plan.next) return false;
    var overdue = diffISO(plan.next.date, todayISO());
    return overdue >= 0 && overdue <= overdueLimit();
  }
  function duePoints(courseId){
    var out = [];
    state.courses.forEach(function(c){
      if(!courseReviewing(c)) return;
      if(courseId && c.id !== courseId) return;
      pointsOf(c.id).forEach(function(p){
        if(pointDue(c, p)) out.push({ course: c, point: p, plan: knowledgePlan(c, p) });
      });
    });
    out.sort(function(a, b){
      var cmp = a.plan.next.date.localeCompare(b.plan.next.date);
      return cmp !== 0 ? cmp : (a.course.name + a.point.title).localeCompare(b.course.name + b.point.title);
    });
    return out;
  }
  function pointSnapshot(point){
    return {
      step: point.step, postponedTo: point.postponedTo, history: clone(point.history || []),
      lastReviewed: point.lastReviewed || null, shelvedAt: point.shelvedAt || null,
      shelvedOverdueDays: Number(point.shelvedOverdueDays) || 0
    };
  }
  function restorePoint(point, snap){
    point.step = snap.step;
    point.postponedTo = snap.postponedTo;
    point.history = snap.history;
    point.lastReviewed = snap.lastReviewed;
    point.shelvedAt = snap.shelvedAt || null;
    point.shelvedOverdueDays = Number(snap.shelvedOverdueDays) || 0;
  }
  function applyPointReview(course, point, diff){
    var t = todayISO();
    var exam = course && course.examISO ? course.examISO : '';
    point.history = point.history || [];
    point.history.push({ at: t, diff: diff });
    point.lastReviewed = t;
    if(diff === 'hard'){
      var d = addDaysISO(t, shortDays());
      if(exam){
        var cap = addDaysISO(exam, -1);
        if(d > cap) d = cap > t ? cap : t;
      }
      point.postponedTo = d;
    }else{
      point.step = (Number(point.step) || 0) + 1;
      point.postponedTo = null;
      var plan = knowledgePlan(course, point);
      if(plan.next && plan.next.date <= t){
        var d2 = addDaysISO(t, 1);
        if(exam){
          var cap2 = addDaysISO(exam, -1);
          if(d2 > cap2) d2 = cap2 > t ? cap2 : null;
        }
        point.postponedTo = d2;
      }
    }
    point.shelvedAt = null;
    point.shelvedOverdueDays = 0;
  }
  function timeTextForDate(date){
    var d = diffISO(todayISO(), date);
    var lang = currentLang();
    if(lang === 'en'){
      if(d < 0) return 'Overdue ' + (-d) + ' d';
      if(d === 0) return 'Today';
      if(d === 1) return 'Tomorrow';
      return d + ' days left';
    }
    if(lang === 'vi'){
      if(d < 0) return 'Trễ ' + (-d) + ' ngày';
      if(d === 0) return 'Hôm nay';
      if(d === 1) return 'Ngày mai';
      return 'Còn ' + d + ' ngày';
    }
    if(d < 0) return '逾期 ' + (-d) + ' 天';
    if(d === 0) return '今天';
    if(d === 1) return '明天';
    return '还有 ' + d + ' 天';
  }

  function wordNodes(g){
    var nodes = [];
    var total = state.wordExamISO ? diffISO(g.date, state.wordExamISO) : Infinity;
    WORD_OFFSETS.forEach(function(d, i){
      if(d < total) nodes.push({ date: addDaysISO(g.date, d), name: '第 ' + (i + 1) + ' 次 · +' + d + '天', pre: false });
    });
    if(state.wordExamISO){
      var pre = addDaysISO(state.wordExamISO, -1);
      if(pre < g.date) pre = g.date;
      if(nodes.length && nodes[nodes.length - 1].date === pre){
        nodes[nodes.length - 1].name = '考前总复习';
        nodes[nodes.length - 1].pre = true;
      }else{
        nodes.push({ date: pre, name: '考前总复习', pre: true });
      }
    }
    return nodes;
  }
  function wordGroupPlan(g){
    var nodes = wordNodes(g);
    var step = Math.max(0, Number(g.step) || 0);
    var done = step >= nodes.length;
    var next = null;
    if(!done){
      var base = nodes[step];
      var date = g.postponedTo || base.date;
      if(state.wordExamISO){
        var cap = addDaysISO(state.wordExamISO, -1);
        if(date > cap) date = cap;
      }
      next = { date: date, name: base.name, pre: base.pre };
    }
    return { nodes: nodes, next: next, done: done, step: step };
  }
  function wordStatus(g){
    var plan = wordGroupPlan(g);
    if(wordExamStopped()) return { kind: 'stopped', plan: plan, next: plan.next };
    if(g.reviewedOn === todayISO()) return { kind: 'reviewed', plan: plan, next: plan.next };
    if(!plan.next) return { kind: 'done', plan: plan, next: null };
    var d = diffISO(todayISO(), plan.next.date);
    if(d < 0) return { kind: 'overdue', days: -d, plan: plan, next: plan.next };
    if(d === 0) return { kind: 'today', days: 0, plan: plan, next: plan.next };
    return { kind: 'future', days: d, plan: plan, next: plan.next };
  }
  function dueWordGroups(){
    if(wordExamStopped()) return [];
    var out = [];
    state.wordGroups.forEach(function(g){
      if(g.shelvedAt) return;
      var st = wordStatus(g);
      if(st.kind === 'overdue' && st.days > overdueLimit()) return;
      if(st.kind === 'today' || st.kind === 'overdue') out.push({ group: g, status: st });
    });
    out.sort(function(a, b){ return a.status.next.date.localeCompare(b.status.next.date); });
    return out;
  }
  function wordGroupTotal(g){
    return (g.words || []).length;
  }
  function applyWordGroupReview(g, diffs){
    var t = todayISO();
    var hard = 0, easy = 0, normal = 0;
    (g.words || []).forEach(function(w, i){
      var diff = diffs[i];
      if(!diff) return;
      if(diff === 'hard') hard++;
      else if(diff === 'easy') easy++;
      else normal++;
      w.history = w.history || [];
      w.history.push({ at: t, diff: diff });
      w.lastDiff = diff;
    });
    g.history = g.history || [];
    g.history.push({ at: t, easy: easy, normal: normal, hard: hard });
    if(hard > 0){
      var d = addDaysISO(t, shortDays());
      if(state.wordExamISO){
        var cap = addDaysISO(state.wordExamISO, -1);
        if(d > cap) d = cap > t ? cap : t;
      }
      g.postponedTo = d;
    }else{
      g.step = (Number(g.step) || 0) + 1;
      g.postponedTo = null;
      var plan = wordGroupPlan(g);
      if(plan.next && plan.next.date <= t){
        var d2 = addDaysISO(t, 1);
        if(state.wordExamISO){
          var cap2 = addDaysISO(state.wordExamISO, -1);
          if(d2 > cap2) d2 = cap2 > t ? cap2 : null;
        }
        g.postponedTo = d2;
      }
    }
    g.reviewedOn = t;
    g.resumeIndex = 0;
    g.shelvedAt = null;
    g.shelvedOverdueDays = 0;
    var finalPlan = wordGroupPlan(g);
    var nextDue = finalPlan.next ? finalPlan.next.date : '';
    (g.words || []).forEach(function(w, i){
      if(diffs[i]) w.nextDue = nextDue;
    });
  }

  /* 逾期超过用户设定天数：移入「课程 → 逾期任务」，保留原复习节点，可稍后补做 */
  function shelveStaleOverdue(){
    var t = todayISO();
    var limit = overdueLimit();
    var changed = 0;
    state.courses.forEach(function(c){
      if(!courseReviewing(c)) return;
      pointsOf(c.id).forEach(function(p){
        if(p.shelvedAt) return;
        var plan = knowledgePlan(c, p);
        if(!plan.next) return;
        var days = diffISO(plan.next.date, t);
        if(days <= limit) return;
        p.shelvedAt = t;
        p.shelvedOverdueDays = days;
        p.history = p.history || [];
        p.history.push({ at: t, diff: 'shelved', note: '逾期超过 ' + limit + ' 天，已移入逾期任务' });
        changed++;
      });
    });
    if(!wordExamStopped()){
      state.wordGroups.forEach(function(g){
        if(g.shelvedAt) return;
        var plan = wordGroupPlan(g);
        if(!plan.next) return;
        var days = diffISO(plan.next.date, t);
        if(days <= limit) return;
        g.shelvedAt = t;
        g.shelvedOverdueDays = days;
        g.history = g.history || [];
        g.history.push({ at: t, shelved: true, note: '逾期超过 ' + limit + ' 天，已移入逾期任务' });
        changed++;
      });
    }
    if(changed) save();
    return changed;
  }
  function shelvedPoints(){ return state.points.filter(function(p){ return !!p.shelvedAt; }); }
  function shelvedGroups(){ return state.wordGroups.filter(function(g){ return !!g.shelvedAt; }); }

  YX.plan = {
    overdueLimit: overdueLimit,
    shortDays: shortDays,
    knowledgeNodes: knowledgeNodes,
    knowledgePlan: knowledgePlan,
    pointDue: pointDue,
    duePoints: duePoints,
    pointSnapshot: pointSnapshot,
    restorePoint: restorePoint,
    applyPointReview: applyPointReview,
    shelveStaleOverdue: shelveStaleOverdue,
    timeTextForDate: timeTextForDate,
    wordNodes: wordNodes,
    wordGroupPlan: wordGroupPlan,
    wordStatus: wordStatus,
    dueWordGroups: dueWordGroups,
    wordGroupTotal: wordGroupTotal,
    applyWordGroupReview: applyWordGroupReview
  };

  /* ---------------- 自习计时与统计 ---------------- */
  function nowMs(){ return Date.now(); }
  function activeElapsedMs(active, now){
    if(!active) return 0;
    var total = Number(active.accumulatedMs) || 0;
    if(active.running && active.runStartedAt) total += (now || nowMs()) - active.runStartedAt;
    return Math.max(0, total);
  }
  function activeSegments(active, now){
    if(!active || !Array.isArray(active.segments)) return [];
    return active.segments.map(function(seg){
      return { start: seg.start, end: seg.end || (now || nowMs()) };
    });
  }
  function activeRemainingSec(active, now){
    if(!active || active.mode !== 'countdown') return 0;
    return Math.max(0, Math.ceil((Number(active.targetSec) || 0) - activeElapsedMs(active, now) / 1000));
  }
  function startFocus(mode, targetSec, labelType, labelId, label){
    var t = nowMs();
    state.focusActive = {
      id: uid('fa'), mode: mode, targetSec: targetSec || 0,
      startTs: t, runStartedAt: t, accumulatedMs: 0, running: true,
      labelType: labelType || 'none', labelId: labelId || '', label: label || '',
      segments: [{ start: t, end: null }]
    };
    save();
    return state.focusActive;
  }
  function pauseFocus(){
    var a = state.focusActive;
    if(!a || !a.running) return;
    var t = nowMs();
    a.accumulatedMs = activeElapsedMs(a, t);
    a.running = false;
    a.runStartedAt = null;
    if(a.segments && a.segments.length){
      a.segments[a.segments.length - 1].end = t;
    }
    save();
  }
  function resumeFocus(){
    var a = state.focusActive;
    if(!a || a.running) return;
    var t = nowMs();
    a.running = true;
    a.runStartedAt = t;
    if(!Array.isArray(a.segments)) a.segments = [];
    a.segments.push({ start: t, end: null });
    save();
  }
  function trimSegmentsMs(segments, maxMs){
    var left = Math.max(0, maxMs);
    var out = [];
    segments.forEach(function(seg){
      if(left <= 0) return;
      var dur = Math.max(0, seg.end - seg.start);
      if(dur <= left){
        out.push({ start: seg.start, end: seg.end });
        left -= dur;
      }else{
        out.push({ start: seg.start, end: seg.start + left });
        left = 0;
      }
    });
    return out;
  }
  function finishFocus(opts){
    opts = opts || {};
    var a = state.focusActive;
    if(!a) return null;
    var t = nowMs();
    var segs = activeSegments(a, t);
    var totalMs = 0;
    segs.forEach(function(seg){ totalMs += Math.max(0, seg.end - seg.start); });
    if(a.mode === 'countdown'){
      var targetMs = (Number(a.targetSec) || 0) * 1000;
      if(totalMs >= targetMs){
        segs = trimSegmentsMs(segs, targetMs);
        totalMs = targetMs;
      }
    }
    var seconds = Math.round(totalMs / 1000);
    state.focusActive = null;
    if(seconds < 1) { save(); return null; }
    var session = {
      id: uid('fs'), mode: a.mode, targetSec: a.targetSec || 0,
      startTs: a.startTs, endTs: t, seconds: seconds,
      labelType: a.labelType || 'none', labelId: a.labelId || '', label: a.label || '',
      segments: segs, createdAt: new Date().toISOString()
    };
    state.focusSessions.push(session);
    save();
    return session;
  }
  function cancelFocus(){
    state.focusActive = null;
    save();
  }
  function sessionSegments(session){
    if(session && Array.isArray(session.segments) && session.segments.length) return session.segments;
    if(session && session.startTs && session.endTs) return [{ start: session.startTs, end: session.endTs }];
    return [];
  }
  function splitSegmentByDay(seg){
    var out = [];
    var start = seg.start, end = seg.end;
    if(!start || !end || end <= start) return out;
    var cur = start;
    var guard = 0;
    while(cur < end && guard++ < 1200){
      var d = new Date(cur);
      var nextMid = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime();
      var stop = Math.min(end, nextMid);
      out.push({ date: toISO(new Date(cur)), seconds: Math.max(0, Math.round((stop - cur) / 1000)) });
      cur = stop;
    }
    return out;
  }
  function sessionDaySeconds(session){
    var map = {};
    sessionSegments(session).forEach(function(seg){
      splitSegmentByDay(seg).forEach(function(x){
        map[x.date] = (map[x.date] || 0) + x.seconds;
      });
    });
    return map;
  }
  function secondsOnDate(iso){
    var total = 0;
    state.focusSessions.forEach(function(s){
      var map = sessionDaySeconds(s);
      if(map[iso]) total += map[iso];
    });
    return total;
  }
  function secondsRange(fromISO, toISO){
    var total = 0;
    state.focusSessions.forEach(function(s){
      var map = sessionDaySeconds(s);
      Object.keys(map).forEach(function(d){
        if(d >= fromISO && d <= toISO) total += map[d];
      });
    });
    return total;
  }
  function todayFocusSec(){ return secondsOnDate(todayISO()); }
  function weekFocusSec(){ return secondsRange(startOfWeekISO(todayISO()), endOfWeekISO(todayISO())); }
  function monthFocusSec(){ return secondsRange(monthStartISO(todayISO()), monthEndISO(todayISO())); }
  function hourBuckets(fromISO, toISO){
    var buckets = new Array(24);
    for(var i = 0; i < 24; i++) buckets[i] = 0;
    var from = fromISO ? new Date(fromISO + 'T00:00:00').getTime() : 0;
    var to = toISO ? new Date(toISO + 'T23:59:59').getTime() : nowMs();
    state.focusSessions.forEach(function(s){
      sessionSegments(s).forEach(function(seg){
        var start = Math.max(seg.start, from);
        var end = Math.min(seg.end, to);
        if(end <= start) return;
        var cur = start;
        var guard = 0;
        while(cur < end && guard++ < 2000){
          var d = new Date(cur);
          var nextHour = new Date(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours() + 1).getTime();
          var stop = Math.min(end, nextHour);
          buckets[d.getHours()] += Math.max(0, Math.round((stop - cur) / 1000));
          cur = stop;
        }
      });
    });
    return buckets;
  }
  function sessionsOnDate(iso){
    var out = [];
    state.focusSessions.forEach(function(s){
      var map = sessionDaySeconds(s);
      if(map[iso]) out.push({ session: s, seconds: map[iso] });
    });
    out.sort(function(a, b){ return b.session.endTs - a.session.endTs; });
    return out;
  }
  function recentSessions(limit){
    return state.focusSessions.slice().sort(function(a, b){ return b.endTs - a.endTs; }).slice(0, limit || 5);
  }
  function focusLabelText(obj){
    if(!obj) return '';
    if(obj.label) return obj.label;
    if(obj.labelType === 'words') return '六级单词';
    if(obj.labelType === 'course' && obj.labelId){
      var c = courseById(obj.labelId);
      return c ? c.name : '课程';
    }
    return '专注自习';
  }
  /* 每月清理一次旧计时：只保留本月和上月，跨月那一周的统计不会缺数据 */
  function cleanupOldFocusSessions(){
    var monthKey = todayISO().slice(0, 7);
    if(state.settings.focusCleanupMonth === monthKey) return 0;
    var keepFromISO = monthStartISO(addDaysISO(monthStartISO(todayISO()), -1));
    var keepFromTs = new Date(keepFromISO + 'T00:00:00').getTime();
    var before = state.focusSessions.length;
    state.focusSessions = state.focusSessions.filter(function(s){
      var ts = Number(s.endTs) || (s.createdAt ? new Date(s.createdAt).getTime() : 0);
      return ts >= keepFromTs;
    });
    state.settings.focusCleanupMonth = monthKey;
    save();
    return before - state.focusSessions.length;
  }
  YX.focus = {
    activeElapsedMs: activeElapsedMs, activeSegments: activeSegments, activeRemainingSec: activeRemainingSec,
    start: startFocus, pause: pauseFocus, resume: resumeFocus, finish: finishFocus, cancel: cancelFocus,
    sessionSegments: sessionSegments, splitSegmentByDay: splitSegmentByDay, sessionDaySeconds: sessionDaySeconds,
    secondsOnDate: secondsOnDate, secondsRange: secondsRange, todayFocusSec: todayFocusSec,
    weekFocusSec: weekFocusSec, monthFocusSec: monthFocusSec, hourBuckets: hourBuckets,
    sessionsOnDate: sessionsOnDate, recentSessions: recentSessions, labelText: focusLabelText,
    cleanupOldSessions: cleanupOldFocusSessions
  };

  /* ---------------- 每日提醒通知 ---------------- */
  var midnightTimer = null;
  var dailyTimers = [];
  var catchUpDone = false;
  var SENT_KEY = 'yiquxian.notify.sent.v1';
  function nativeBridge(){ return window.YXAndroid || null; }
  function isNativeApp(){ return !!nativeBridge(); }
  function notifySupported(){ return isNativeApp() || typeof window.Notification !== 'undefined'; }
  function notifyPermission(){
    var b = nativeBridge();
    if(b && b.permission){
      try{ return String(b.permission()); }catch(err){ return 'unsupported'; }
    }
    if(!notifySupported()) return 'unsupported';
    return Notification.permission;
  }
  function requestNotifyPermission(cb){
    var b = nativeBridge();
    if(b && b.requestPermission){
      try{ b.requestPermission(); }catch(err){ console.warn('请求通知权限失败', err); }
      setTimeout(function(){ if(cb) cb(notifyPermission()); }, 700);
      return;
    }
    if(typeof Notification === 'undefined'){
      if(cb) cb('unsupported');
      return;
    }
    Notification.requestPermission().then(function(res){ if(cb) cb(res); });
  }
  function langText(zh, en, vi){
    var l = currentLang();
    return l === 'en' ? en : l === 'vi' ? vi : zh;
  }
  function clipText(s, n){
    s = String(s == null ? '' : s);
    return s.length > n ? s.slice(0, n) + '…' : s;
  }
  function pendingTasks(){
    var pts = duePoints();
    var groups = dueWordGroups();
    return { points: pts, groups: groups, total: pts.length + groups.length };
  }
  function taskList(limit){
    var t = pendingTasks();
    var names = [];
    t.points.forEach(function(it){
      names.push(it.course.name + ' · ' + clipText(it.point.title, 16));
    });
    if(t.groups.length){
      var gc = t.groups.length;
      names.push(langText('六级单词 ' + gc + ' 组',
        gc + ' CET-6 word group' + (gc > 1 ? 's' : ''),
        gc + ' nhóm từ CET-6'));
    }
    var shown = names.slice(0, limit);
    var list = shown.join(langText('、', ', ', ', '));
    if(t.points.length > limit){
      list += langText('…（共 ' + t.total + ' 项）', '… (' + t.total + ' items)', '… (tổng ' + t.total + ' mục)');
    }
    return list;
  }
  function buildMorningReview(){
    var t = pendingTasks();
    if(!t.total) return null;
    return langText(
      '今天要复习 ' + t.total + ' 项：' + taskList(3) + '。',
      t.total + (t.total === 1 ? ' item' : ' items') + ' due today: ' + taskList(3) + '.',
      'Hôm nay cần ôn ' + t.total + ' mục: ' + taskList(3) + '.'
    );
  }
  function buildEveningReview(){
    var t = pendingTasks();
    if(!t.total) return null;
    return langText(
      '今天还有 ' + t.total + ' 项没完成：' + taskList(3) + '。有精力的话可以现在补上。',
      t.total + (t.total === 1 ? ' item' : ' items') + ' still unfinished today: ' + taskList(3) + '. Catch up if you can.',
      'Hôm nay còn ' + t.total + ' mục chưa xong: ' + taskList(3) + '. Tranh thủ bù nếu có thể.'
    );
  }
  function morningDisplay(){
    return buildMorningReview() || langText(
      '今天没有到期内容，不会发送。',
      'Nothing due today; no reminder will be sent.',
      'Hôm nay không có mục đến hạn; sẽ không gửi nhắc.'
    );
  }
  function eveningDisplay(){
    return buildEveningReview() || langText(
      '今天没有未完成内容，不会发送。',
      'Nothing unfinished today; no reminder will be sent.',
      'Hôm nay không còn mục chưa xong; sẽ không gửi nhắc.'
    );
  }
  /* 给 Android 原生通知的数据快照：标题、下次到期日期、专注记录 */
  function reminderSnapshot(){
    var pts = [];
    state.courses.forEach(function(c){
      if(!courseReviewing(c)) return;
      pointsOf(c.id).forEach(function(p){
        if(p.shelvedAt) return;
        var plan = knowledgePlan(c, p);
        if(!plan.next) return;
        pts.push({ course: c.name || '', title: p.title || '', next: plan.next.date, exam: c.examISO || '' });
      });
    });
    var gs = [];
    if(!wordExamStopped()){
      state.wordGroups.forEach(function(g){
        if(g.shelvedAt) return;
        var st = wordStatus(g);
        if(!st || !st.next) return;
        gs.push({ no: Number(g.no) || 0, next: st.next.date });
      });
    }
    var days = {};
    state.focusSessions.forEach(function(s){
      var m = sessionDaySeconds(s);
      Object.keys(m).forEach(function(d){ days[d] = (days[d] || 0) + m[d]; });
    });
    return {
      lang: currentLang(),
      date: todayISO(),
      overdueLimit: overdueLimit(),
      wordExam: state.wordExamISO || '',
      settings: {
        morning: state.settings.notifyMorning !== false,
        evening: state.settings.notifyEvening !== false,
        midnight: !!state.settings.notifyEnabled,
        noRecord: !!state.settings.notifyNoRecord
      },
      points: pts,
      groups: gs,
      focusDays: days
    };
  }
  function syncNative(){
    var b = nativeBridge();
    if(!b || !b.syncReminders) return;
    try{ b.syncReminders(JSON.stringify(reminderSnapshot())); }
    catch(err){ console.warn('同步原生提醒失败', err); }
  }
  /* 读取 Android 端的提醒状态：精确闹钟、电池优化、下次提醒时间 */
  function nativeStatus(){
    var b = nativeBridge();
    if(!b || !b.reminderStatus) return null;
    try{
      var v = JSON.parse(String(b.reminderStatus()));
      return v && typeof v === 'object' ? v : null;
    }catch(err){ return null; }
  }
  function buildSummary(dateISO, sample){
    var sec = sample ? 80 * 60 : secondsOnDate(dateISO);
    if(sec <= 0 && !sample && !state.settings.notifyNoRecord) return null;
    var text;
    if(sec <= 0){
      text = '今天没有记录学习时间，也没关系，想学时随时回来。';
    }else{
      text = fmtMD(dateISO) + '记录了 ' + minutesText(sec) + ' 学习时间，辛苦了，明天继续按自己的节奏来。';
    }
    if(isSunday(dateISO)){
      var ws = startOfWeekISO(dateISO);
      var wsec = secondsRange(ws, dateISO);
      text += ' 本周累计 ' + minutesText(wsec) + '。';
    }
    if(isMonthEnd(dateISO)){
      var msec = secondsRange(monthStartISO(dateISO), dateISO);
      text += ' 本月累计 ' + minutesText(msec) + '。';
    }
    return text;
  }
  function sendPlainNotification(title, body, tag){
    var b = nativeBridge();
    if(b && b.showNotification){
      try{ b.showNotification(String(title || ''), String(body || ''), String(tag || '')); return true; }
      catch(err){ console.warn('原生通知发送失败', err); return false; }
    }
    if(!notifySupported() || Notification.permission !== 'granted') return false;
    try{
      var n = new Notification(title, { body: body, tag: tag });
      n.onclick = function(){ try{ window.focus(); n.close(); }catch(err){} };
      return true;
    }catch(err){
      console.warn('通知发送失败', err);
      return false;
    }
  }
  function sendSystemNotification(body){
    return sendPlainNotification('忆曲线 · 今日学习总结', body, 'yiquxian-midnight');
  }
  function sendTestNotification(){
    var text = buildSummary(todayISO(), true);
    if(isNativeApp()){
      return sendPlainNotification(
        langText('忆曲线 · 通知预览', 'Yiquxian · Notification preview', 'Yiquxian · Xem trước thông báo'),
        text, 'yiquxian-test');
    }
    return sendSystemNotification(text);
  }
  function readSent(){
    try{
      var v = JSON.parse(safeGet(SENT_KEY) || '{}');
      return v && typeof v === 'object' ? v : {};
    }catch(err){ return {}; }
  }
  function sentToday(kind){
    return readSent()[kind] === todayISO();
  }
  function markSent(kind){
    var v = readSent();
    v[kind] = todayISO();
    safeSet(SENT_KEY, JSON.stringify(v));
  }
  function scheduleMidnight(){
    if(midnightTimer) clearTimeout(midnightTimer);
    midnightTimer = null;
    if(!state.settings.notifyEnabled) return;
    var now = new Date();
    var next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 3);
    var ms = Math.max(1000, next.getTime() - now.getTime());
    midnightTimer = setTimeout(function(){
      try{
        var prev = addDaysISO(todayISO(), -1);
        if(state.settings.notifyEnabled){
          var text = buildSummary(prev, false);
          if(text){
            var sent = sendSystemNotification(text);
            if(!sent && YX.ui && YX.ui.toast) YX.ui.toast('午夜总结：' + text);
          }
        }
      }catch(err){ console.warn(err); }
      scheduleMidnight();
    }, ms);
  }
  function clearDailyTimers(){
    dailyTimers.forEach(function(t){ clearTimeout(t); });
    dailyTimers = [];
  }
  function fireDaily(kind){
    if(kind === 'morning' && state.settings.notifyMorning === false) return;
    if(kind === 'evening' && state.settings.notifyEvening === false) return;
    if(sentToday(kind)) return;
    var body = kind === 'morning' ? buildMorningReview() : buildEveningReview();
    if(!body) return;
    var title = kind === 'morning'
      ? langText('忆曲线 · 今日复习', 'Yiquxian · Today\'s review', 'Yiquxian · Ôn tập hôm nay')
      : langText('忆曲线 · 还没完成', 'Yiquxian · Still unfinished', 'Yiquxian · Chưa hoàn thành');
    if(sendPlainNotification(title, body, 'yiquxian-' + kind)){
      markSent(kind);
    }else if(YX.ui && YX.ui.toast){
      YX.ui.toast(body);
    }
  }
  function scheduleAt(hour, minute, kind){
    var now = new Date();
    var next = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute, 2);
    if(next.getTime() <= now.getTime()) next.setDate(next.getDate() + 1);
    var ms = Math.min(2147483647, Math.max(1000, next.getTime() - now.getTime()));
    var timer = setTimeout(function(){
      try{ fireDaily(kind); }catch(err){ console.warn(err); }
      scheduleAt(hour, minute, kind);
    }, ms);
    dailyTimers.push(timer);
  }
  function scheduleDaily(){
    clearDailyTimers();
    if(!notifySupported() || Notification.permission !== 'granted') return;
    if(state.settings.notifyMorning !== false) scheduleAt(9, 0, 'morning');
    if(state.settings.notifyEvening !== false) scheduleAt(22, 30, 'evening');
    // 页面在提醒时间之后才打开时，补发一次当天提醒（每次打开只补一次）
    if(!catchUpDone){
      catchUpDone = true;
      var now = new Date();
      var mins = now.getHours() * 60 + now.getMinutes();
      if(state.settings.notifyMorning !== false && mins >= 540 && mins < 720) fireDaily('morning');
      if(state.settings.notifyEvening !== false && mins >= 1350) fireDaily('evening');
    }
  }
  function scheduleAll(){
    if(isNativeApp()){ syncNative(); return; }
    scheduleMidnight();
    scheduleDaily();
  }
  YX.notify = {
    supported: notifySupported, permission: notifyPermission,
    isNative: isNativeApp, requestPermission: requestNotifyPermission,
    syncNative: syncNative, status: nativeStatus,
    buildSummary: buildSummary,
    buildMorning: buildMorningReview, buildEvening: buildEveningReview,
    morningText: morningDisplay, eveningText: eveningDisplay,
    sendTest: sendTestNotification, send: sendSystemNotification, schedule: scheduleAll
  };

  /* ---------------- 备份 ---------------- */
  function exportBundle(){
    return JSON.stringify({
      app: 'yiquxian',
      version: 2,
      exportedAt: new Date().toISOString(),
      data: state
    }, null, 2);
  }
  function importBundle(text){
    var parsed;
    try{ parsed = JSON.parse(text); }catch(err){ throw new Error('文件不是有效的 JSON'); }
    var data = parsed && parsed.data ? parsed.data : parsed;
    if(!data || !Array.isArray(data.courses) || !Array.isArray(data.points) || !Array.isArray(data.semesters)){
      throw new Error('备份内容不完整，缺少课程或知识点数据');
    }
    replaceState(data);
    return true;
  }
  function statsCounts(){
    return {
      courses: state.courses.length,
      points: state.points.length,
      terms: state.terms.length,
      poems: state.poems.length,
      groups: state.wordGroups.length,
      sessions: state.focusSessions.length
    };
  }
  YX.backup = { exportBundle: exportBundle, importBundle: importBundle, counts: statsCounts };

  /* ---------------- 数据变更辅助 ---------------- */
  YX.removeCourse = function(id){
    var c = courseById(id);
    if(!c) return;
    state.points = state.points.filter(function(p){ return p.courseId !== id; });
    state.courses = state.courses.filter(function(x){ return x.id !== id; });
    save();
  };
  YX.removeSemester = function(id){
    var s = semesterById(id);
    if(!s) return { ok: false, reason: 'notfound' };
    var has = coursesOf(id);
    if(has.length) return { ok: false, reason: 'hasCourses', count: has.length };
    state.semesters = state.semesters.filter(function(x){ return x.id !== id; });
    if(state.settings.currentSemesterId === id){
      var next = null;
      for(var i = 0; i < state.semesters.length; i++){
        if(!state.semesters[i].archivedAt){ next = state.semesters[i]; break; }
      }
      if(!next){
        next = suggestSemester();
        state.semesters.push(next);
      }
      state.settings.currentSemesterId = next.id;
    }
    save();
    return { ok: true, currentId: state.settings.currentSemesterId };
  };
  YX.removePoint = function(id){
    state.points = state.points.filter(function(p){ return p.id !== id; });
    save();
  };
  YX.removeGroup = function(id){
    state.wordGroups = state.wordGroups.filter(function(g){ return g.id !== id; });
    save();
  };
  YX.removeTerm = function(id){
    state.terms = state.terms.filter(function(t){ return t.id !== id; });
    save();
  };
  YX.removePoem = function(id){
    state.poems = state.poems.filter(function(p){ return p.id !== id; });
    save();
  };
  YX.removeSession = function(id){
    state.focusSessions = state.focusSessions.filter(function(s){ return s.id !== id; });
    save();
  };
  YX.defaultWordExam = defaultWordExam;
  YX.suggestSemester = suggestSemester;
})();
