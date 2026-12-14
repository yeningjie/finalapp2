/* ============================================================
   我的 · 通知 / 复习计划 / 备份 / 关于
   ============================================================ */
(function(){
  'use strict';
  var YX = window.YX, ui = YX.ui, P = YX.plan, D = YX.data, F = YX.fmt, E = YX.util.esc;

  function todayDueCount(){
    return P.duePoints().length + P.dueWordGroups().length;
  }
  function tile(title, sub, action, icon, extra){
    return '<div class="tile" data-action="' + action + '"><div class="tile-icon">' + ui.icon(icon) + '</div>'
      + '<div class="tile-main"><div class="tile-title">' + title + '</div><div class="tile-sub">' + sub + '</div></div>'
      + (extra || '') + ui.icon('chevronRight', 'chev') + '</div>';
  }
  function emptyState(mark, title, desc, actions){
    return '<div class="empty"><div class="empty-mark">' + ui.icon(mark) + '</div>'
      + '<p><b style="font-size:14px;color:var(--ink)">' + title + '</b><br>' + desc + '</p>'
      + (actions || '') + '</div>';
  }

  /* ---------------- 我的 ---------------- */
  YX.views.profile = {
    topbar: function(){ return { title: '我的' }; },
    render: function(){
      var c = YX.backup.counts();
      var ended = D.endedCourses().length;
      var perm = YX.notify.permission();
      var permText = perm === 'granted' ? '已允许' : perm === 'denied' ? '已阻止' : perm === 'unsupported' ? '浏览器不支持' : '未授权';
      var weekFocus = F.durationParts(YX.focus.weekFocusSec());
      var lang = YX.state.settings.language || 'zh';
      return '<div>'
        + '<div class="profile-hero"><span class="avatar">忆</span>'
        + '<div><h2>忆曲线</h2><p>长期记忆与日常学习 · 数据保存在本机</p></div></div>'
        + '<div class="profile-stats">'
        + '<div><b>' + todayDueCount() + '</b><span>今日待复习</span></div>'
        + '<div><b>' + weekFocus.v + ' ' + weekFocus.u + '</b><span>本周自习</span></div>'
        + '<div><b>' + ended + '</b><span>已结束课程</span></div></div>'
        + '<div class="tile-list" style="margin-bottom:14px"><div class="tile" style="cursor:default">'
        + '<div class="tile-icon">' + ui.icon('globe') + '</div>'
        + '<div class="tile-main"><div class="tile-title">语言</div><div class="tile-sub">Language / Ngôn ngữ</div></div>'
        + '<select class="semester-select" id="languageSelect" data-i18n-skip style="max-width:120px">'
        + '<option value="zh"' + (lang === 'zh' ? ' selected' : '') + '>中文</option>'
        + '<option value="en"' + (lang === 'en' ? ' selected' : '') + '>English</option>'
        + '<option value="vi"' + (lang === 'vi' ? ' selected' : '') + '>Tiếng Việt</option>'
        + '</select></div></div>'
        + '<div class="section-head" style="margin-top:2px"><span class="section-title">学习设置</span></div>'
        + '<div class="tile-list">'
        + tile('通知设置', '提醒时间与通知权限 · 当前' + permText, 'openNotifySettings', 'bell')
        + tile('复习计划说明', '节点、难度反馈与短间隔设置', 'openPlanInfo', 'target')
        + tile('学期管理', '当前学期、历史学期与结束学期', 'openSemesterManage', 'calendar')
        + '</div>'
        + '<div class="section-head"><span class="section-title">数据</span></div>'
        + '<div class="tile-list">'
        + tile('备份与恢复', '导出全部数据，或从备份文件恢复', 'openBackup', 'database')
        + tile('已结束课程', ended + ' 门 · 保留知识点与记录', 'openEndedCourses', 'clock')
        + '</div>'
        + '<div class="section-head"><span class="section-title">其他</span></div>'
        + '<div class="tile-list">'
        + tile('关于与隐私', '版本信息与本地数据说明', 'openAbout', 'shield')
        + '</div>'
        + '<div class="info-box" style="margin-top:16px">当前共保存 ' + c.courses + ' 门课程、' + c.points + ' 个知识点、'
        + c.groups + ' 组单词、' + c.terms + ' 个术语、' + c.poems + ' 首诗词、' + c.sessions + ' 条自习记录。</div>'
        + '</div>';
    },
    mount: function(){
      var sel = document.getElementById('languageSelect');
      if(sel) sel.addEventListener('change', function(){ YX.i18n.setLanguage(sel.value); });
    }
  };

  /* ---------------- 通知设置 ---------------- */
  function pad2(n){ return (n < 10 ? '0' : '') + n; }
  function timeText(ts){
    if(!ts) return '未安排';
    var d = new Date(Number(ts));
    if(isNaN(d.getTime())) return '未安排';
    var today = new Date();
    var tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    var day;
    if(d.toDateString() === today.toDateString()) day = '今天';
    else if(d.toDateString() === tomorrow.toDateString()) day = '明天';
    else day = (d.getMonth() + 1) + '月' + d.getDate() + '日';
    return day + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function nativeDiagCard(morningOn, eveningOn){
    var st = YX.notify.status ? YX.notify.status() : null;
    if(!st) return '';
    var channelBad = st.channel === 0;
    var rows = '<div class="note-list" style="margin-top:10px">'
      + '<div class="note-row"><span>早上 9:00</span><b>' + (morningOn ? timeText(st.nextMorning) : '已关闭') + '</b></div>'
      + '<div class="note-row"><span>晚上 22:30</span><b>' + (eveningOn ? timeText(st.nextEvening) : '已关闭') + '</b></div>'
      + '<div class="note-row"><span>精确闹钟</span><b>' + (st.exact ? '可用' : '未允许') + '</b></div>'
      + '<div class="note-row"><span>电池优化</span><b>' + (st.batteryIgnored ? '不受限制' : '可能限制后台') + '</b></div>'
      + '<div class="note-row"><span>通知渠道</span><b>' + (channelBad ? '已关闭' : '正常') + '</b></div></div>';
    var buttons = '<div class="btn-row" style="margin-top:12px;flex-wrap:wrap">'
      + (!st.exact ? '<button class="btn btn-sm btn-tonal" data-action="openExactAlarmSettings">允许精确闹钟</button>' : '')
      + (!st.batteryIgnored ? '<button class="btn btn-sm btn-tonal" data-action="requestBatteryIgnore">关闭电池优化</button>' : '')
      + '<button class="btn btn-sm btn-outline" data-action="openSystemNotifySettings">系统通知设置</button></div>';
    return '<div class="card" style="margin-top:12px"><div class="card-title">系统闹钟检查</div>'
      + '<div class="card-sub">到点没收到提醒时，看这里的状态就知道被哪一环拦住了。</div>'
      + rows + buttons
      + (channelBad ? '<div class="info-box danger" style="margin-top:12px">通知渠道被系统关闭了，请在「系统通知设置」里重新打开「学习提醒」。</div>' : '')
      + '</div>';
  }
  YX.views.notifySettings = {
    topbar: function(){ return { title: '通知设置' }; },
    render: function(){
      var perm = YX.notify.permission();
      var supported = YX.notify.supported();
      var enabled = !!YX.state.settings.notifyEnabled;
      var permLabel = perm === 'granted' ? '已允许' : perm === 'denied' ? '已阻止' : perm === 'unsupported' ? '浏览器不支持' : '未授权';
      var permClass = perm === 'granted' ? '' : ' off';
      var preview = YX.notify.buildSummary(F.todayISO(), true);
      var native = YX.notify.isNative();
      var morningOn = YX.state.settings.notifyMorning !== false;
      var eveningOn = YX.state.settings.notifyEvening !== false;
      var morningPreview = YX.notify.morningText();
      var eveningPreview = YX.notify.eveningText();
      return '<div>'
        + '<div class="card"><div class="row-between"><div>'
        + '<div class="card-title">早上 9:00 · 今日复习</div>'
        + '<div class="card-sub">有到期内容时，提醒你今天要复习什么。</div></div>'
        + '<button class="switch' + (morningOn ? ' on' : '') + '" data-action="toggleMorning" aria-label="早上复习提醒"></button></div>'
        + '<div class="preview-note" data-i18n-skip style="margin-top:10px">' + E(morningPreview) + '</div>'
        + '<div class="hr"></div>'
        + '<div class="row-between"><div>'
        + '<div class="card-title">晚上 22:30 · 未完成提醒</div>'
        + '<div class="card-sub">今天还有没完成的复习时，提醒剩余任务。</div></div>'
        + '<button class="switch' + (eveningOn ? ' on' : '') + '" data-action="toggleEvening" aria-label="晚上未完成提醒"></button></div>'
        + '<div class="preview-note" data-i18n-skip style="margin-top:10px">' + E(eveningPreview) + '</div>'
        + '</div>'
        + '<div class="card" style="margin-top:12px"><div class="row-between"><div>'
        + '<div class="card-title">午夜学习总结</div>'
        + '<div class="card-sub">只在每日 00:00 总结刚刚过去的一天。</div></div>'
        + '<button class="switch' + (enabled ? ' on' : '') + '" data-action="toggleNotify" aria-label="午夜通知"></button></div>'
        + '<div class="hr"></div>'
        + '<div class="perm-row"><span>系统通知权限</span><span class="perm-state' + permClass + '">' + permLabel + '</span></div>'
        + '<div class="perm-row"><span>通知能力</span><span class="perm-state' + (supported ? '' : ' off') + '">' + (supported ? '可用' : '不可用') + '</span></div>'
        + '<div class="btn-row" style="margin-top:12px">'
        + (supported && perm === 'default' ? '<button class="btn btn-sm btn-tonal" data-action="requestNotifyPermission">请求通知权限</button>' : '')
        + '<button class="btn btn-sm btn-outline" data-action="sendTestNotify">' + ui.icon('bell') + '发送预览通知</button>'
        + '</div>'
        + (perm === 'denied' ? '<div class="info-box danger" style="margin-top:12px">通知权限已被阻止。请点击浏览器地址栏左侧的站点图标，把「通知」改为允许，然后刷新页面。Android 版本会提供跳转系统设置的入口。</div>' : '')
        + (perm === 'unsupported' ? '<div class="info-box amber" style="margin-top:12px">当前浏览器不支持系统通知，仍可正常使用其他功能。</div>' : '')
        + '</div>'
        + (native ? nativeDiagCard(morningOn, eveningOn) : '')
        + '<div class="card" style="margin-top:12px"><div class="row-between"><div>'
        + '<div class="card-title">没有学习记录时也提醒</div>'
        + '<div class="card-sub">默认关闭；关闭时零时长的一天不会发送通知。</div></div>'
        + '<button class="switch' + (YX.state.settings.notifyNoRecord ? ' on' : '') + '" data-action="toggleNoRecord"' + (!enabled ? ' disabled' : '') + ' aria-label="无记录提醒"></button></div></div>'
        + '<div class="card" style="margin-top:12px"><div class="card-title">文案预览</div>'
        + '<div class="preview-note" style="margin-top:8px"><b>忆曲线 · 今日学习总结</b>' + E(preview || '') + '</div>'
        + '<div class="card-sub" style="margin-top:8px">周末会附上本周累计，月末会附上本月累计；文案温和、具体，不比较也不责备。</div></div>'
        + (native
          ? '<div class="info-box amber" style="margin-top:12px"><b>Android 通知</b><br>提醒由系统本地通知发送，锁屏或切到后台也能收到；手机重启后会自动重新排程。部分系统的省电策略可能让提醒晚几分钟。</div>'
          : '<div class="info-box amber" style="margin-top:12px"><b>网页版限制</b><br>浏览器只有在页面保持打开时才能发出提醒；关闭页面后无法保证送达。Android 版本会在下一阶段接入系统本地通知，并在重启后重新排程。</div>')
        + '<div class="info-box" style="margin-top:10px">如果拒绝通知权限，其他功能仍可正常使用；可以稍后在浏览器或系统设置里重新允许。</div>'
        + '</div>';
    }
  };

  /* ---------------- 复习计划说明 ---------------- */
  YX.views.planInfo = {
    topbar: function(){ return { title: '复习计划' }; },
    render: function(){
      var short = P.shortDays();
      var limit = P.overdueLimit();
      return '<div>'
        + '<div class="card"><div class="card-title">默认节点</div>'
        + '<div class="card-sub">首次学习后，按以下间隔安排复习：</div>'
        + '<div class="chip-row" style="margin-top:10px">' + [1, 2, 4, 7, 15, 30].map(function(d){
          return '<span class="chip">+' + d + ' 天</span>';
        }).join('') + '</div>'
        + '<div class="card-sub" style="margin-top:10px">如果设置了考试日期，节点会在考试前一天截断，并增加一次「考前总复习」；考试当天起不再提醒。</div></div>'
        + '<div class="card" style="margin-top:12px"><div class="card-title">三种难度反馈</div>'
        + '<div class="note-list" style="margin-top:6px">'
        + '<div class="note-row"><span><span class="history-diff easy">轻松</span></span><span>按艾宾浩斯节点推进</span></div>'
        + '<div class="note-row"><span><span class="history-diff normal">一般</span></span><span>按艾宾浩斯节点推进</span></div>'
        + '<div class="note-row"><span><span class="history-diff hard">吃力</span></span><span>保持当前节点，下一次提前</span></div>'
        + '</div>'
        + '<div class="card-sub" style="margin-top:10px">不设置「已掌握 / 未掌握」，也不统计掌握率。每次反馈只影响下一次复习时间。</div></div>'
        + '<div class="card" style="margin-top:12px"><div class="card-title">「吃力」的提前间隔</div>'
        + '<div class="card-sub">选择吃力后，会在以下天数后再次安排，并且不会晚于考试前一天。</div>'
        + '<div class="field" style="margin-top:12px;margin-bottom:0"><select class="select" id="shortIntervalSelect">'
        + [1, 2, 3].map(function(d){
          return '<option value="' + d + '"' + (short === d ? ' selected' : '') + '>' + d + ' 天后</option>';
        }).join('') + '</select></div></div>'
        + '<div class="card" style="margin-top:12px"><div class="card-title">逾期任务处理</div>'
        + '<div class="card-sub">逾期第 1–' + limit + ' 天会继续留在今日列表；第 ' + limit + ' 天标记为「最后一次提醒」；超过 ' + limit + ' 天后会从今日移出，保存到「课程 → 逾期任务」，可以稍后补做。补做时再按难度进入下一节点，不会自动跳过原任务。课程或六级考试结束后不再提醒。</div>'
        + '<div class="field" style="margin-top:12px;margin-bottom:0"><label class="field-label" for="overdueLimitInput">逾期多少天后不再在今日提醒</label>'
        + '<div class="row"><input class="input" id="overdueLimitInput" type="number" min="1" max="60" value="' + limit + '"><span class="small muted">天</span>'
        + '<button class="btn btn-sm btn-tonal" id="saveOverdueLimit">保存</button></div>'
        + '<div class="helper">超过这个天数会移入「课程 → 逾期任务」，记录不会丢失。</div></div></div>'
        + '<div class="card" style="margin-top:12px"><div class="card-title">考试日期与补录</div>'
        + '<div class="card-sub">修改考试日期或首次学习日期后，未完成的节点会重新计算；已经完成的复习历史不会删除。补录旧日期时，请留意课程详情里的「时间线」。</div></div>'
        + '<div class="info-box" style="margin-top:12px">复习提醒默认关闭。网页版不推送课程/单词提醒；如需提醒，会在 Android 版本中按系统通知能力提供。</div>'
        + '</div>';
    },
    mount: function(){
      var sel = document.getElementById('shortIntervalSelect');
      if(sel) sel.addEventListener('change', function(){
        YX.state.settings.shortIntervalDays = Math.min(3, Math.max(1, Number(sel.value) || 1));
        YX.save();
        ui.toast('已设为 ' + YX.state.settings.shortIntervalDays + ' 天后再次复习');
        ui.rerender();
      });
      var limitInput = document.getElementById('overdueLimitInput');
      var saveLimitBtn = document.getElementById('saveOverdueLimit');
      function saveLimit(){
        if(!limitInput) return;
        var v = Math.min(60, Math.max(1, Number(limitInput.value) || 7));
        YX.state.settings.overdueLimitDays = v;
        YX.save();
        var moved = YX.plan.shelveStaleOverdue();
        ui.toast('已保存：逾期 ' + v + ' 天后移入逾期任务' + (moved ? '，当前有 ' + moved + ' 项已移入' : ''));
        ui.rerender();
      }
      if(saveLimitBtn) saveLimitBtn.addEventListener('click', saveLimit);
      if(limitInput) limitInput.addEventListener('keydown', function(e){
        if(e.key === 'Enter'){ e.preventDefault(); saveLimit(); }
      });
    }
  };

  /* ---------------- 备份与恢复 ---------------- */
  function downloadText(filename, text){
    try{
      var blob = new Blob([text], { type: 'application/json;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      setTimeout(function(){
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 400);
      return true;
    }catch(err){
      console.warn(err);
      return false;
    }
  }
  YX.views.backup = {
    topbar: function(){ return { title: '备份与恢复' }; },
    render: function(){
      var c = YX.backup.counts();
      return '<div>'
        + '<div class="card"><div class="card-title">导出备份</div>'
        + '<div class="card-sub">把全部数据保存为一个 JSON 文件，包含课程、学期、知识点、六级单词、术语、诗词、自习记录和设置。</div>'
        + '<div class="note-list" style="margin-top:10px">'
        + '<div class="note-row"><span>课程 / 知识点</span><b>' + c.courses + ' / ' + c.points + '</b></div>'
        + '<div class="note-row"><span>六级单词组</span><b>' + c.groups + ' 组</b></div>'
        + '<div class="note-row"><span>术语 / 诗词</span><b>' + c.terms + ' / ' + c.poems + '</b></div>'
        + '<div class="note-row"><span>自习记录</span><b>' + c.sessions + ' 条</b></div></div>'
        + '<button class="btn btn-primary btn-wide" style="margin-top:14px" data-action="exportBackup">' + ui.icon('download') + '导出备份文件</button></div>'
        + '<div class="card" style="margin-top:12px"><div class="card-title">从备份恢复</div>'
        + '<div class="card-sub">恢复会替换当前设备上的全部数据，请先导出当前备份。恢复前会再次确认。</div>'
        + '<input type="file" id="backupFile" accept=".json,application/json" hidden>'
        + '<button class="btn btn-outline btn-wide" style="margin-top:14px" data-action="pickBackupFile">' + ui.icon('upload') + '选择备份文件</button>'
        + '<div class="helper" style="margin-top:8px">只接受由忆曲线导出的 JSON 备份。</div></div>'
        + '<div class="info-box" style="margin-top:12px">数据默认保存在本机浏览器存储中。更换设备、清除浏览器数据或卸载应用前，请先导出备份。</div>'
        + '</div>';
    },
    mount: function(){
      var input = document.getElementById('backupFile');
      if(input) input.addEventListener('change', function(){
        var file = input.files && input.files[0];
        if(!file) return;
        var reader = new FileReader();
        reader.onload = function(){
          var text = String(reader.result || '');
          var data, parsed;
          try{
            parsed = JSON.parse(text);
            data = parsed && parsed.data ? parsed.data : parsed;
          }catch(err){ ui.toast('文件不是有效的 JSON'); input.value = ''; return; }
          if(!data || !Array.isArray(data.courses) || !Array.isArray(data.points) || !Array.isArray(data.semesters)){
            ui.toast('备份内容不完整，无法恢复');
            input.value = '';
            return;
          }
          var summary = '课程 ' + data.courses.length + ' 门 · 知识点 ' + data.points.length + ' 个 · 单词组 '
            + (data.wordGroups || []).length + ' 组 · 术语 ' + (data.terms || []).length + ' 个 · 诗词 '
            + (data.poems || []).length + ' 首 · 自习记录 ' + (data.focusSessions || []).length + ' 条。';
          ui.confirm({
            title: '用备份替换当前数据？',
            message: '将恢复：' + summary + '\n当前设备上的数据会被替换，建议先导出当前备份。',
            confirmText: '确认恢复', danger: true,
            onConfirm: function(){
              try{
                YX.backup.importBundle(text);
                ui.toast('备份已恢复，正在刷新');
                setTimeout(function(){ location.reload(); }, 400);
              }catch(err){ ui.toast('恢复失败：' + err.message); }
            }
          });
          input.value = '';
        };
        reader.onerror = function(){ ui.toast('读取文件失败'); input.value = ''; };
        reader.readAsText(file, 'utf-8');
      });
    }
  };

  /* ---------------- 关于与隐私 ---------------- */
  YX.views.about = {
    topbar: function(){ return { title: '关于与隐私' }; },
    render: function(){
      return '<div>'
        + '<div class="card" style="text-align:center;padding:26px 20px">'
        + '<span class="avatar" style="width:64px;height:64px;border-radius:22px;font-size:24px;margin:0 auto 12px">忆</span>'
        + '<div class="card-title" style="font-size:20px">忆曲线</div>'
        + '<div class="card-sub">长期记忆与日常学习 · Android 2.4</div></div>'
        + '<div class="card" style="margin-top:12px"><div class="card-title">它是什么</div>'
        + '<div class="desc-text" style="margin-top:8px">以长期记忆和日常学习为核心的学生工具：课程知识点与六级单词按间隔复习，术语与诗词独立收藏，自习模块记录真实的专注时间。复习只记录「轻松 / 一般 / 吃力」，不判断掌握率，也不排名。</div></div>'
        + '<div class="card" style="margin-top:12px"><div class="card-title">隐私</div>'
        + '<div class="card-sub">所有数据只保存在本机浏览器存储里，不上传、不联网、不收集个人信息。清除浏览器数据或卸载应用会删除内容，请提前导出备份。</div></div>'
        + '<div class="card" style="margin-top:12px"><div class="card-title">已知限制</div>'
        + '<div class="card-sub">Android 版本使用系统本地通知，锁屏或切到后台也能收到；手机重启、应用更新后会自动重排。部分系统的省电策略可能拦截后台闹钟，建议在通知设置里关闭电池优化。</div></div>'
        + '<div class="info-box" style="margin-top:12px">当前版本：Android 2.4。每日提醒（9:00、22:30）由系统闹钟触发，午夜总结默认关闭。</div>'
        + '</div>';
    }
  };

  /* ---------------- 动作 ---------------- */
  YX.actions = YX.actions || {};
  YX.actions.openProfile = function(){ ui.navigate('profile'); };
  YX.actions.openNotifySettings = function(){ ui.navigate('notifySettings'); };
  YX.actions.openPlanInfo = function(){ ui.navigate('planInfo'); };
  YX.actions.openBackup = function(){ ui.navigate('backup'); };
  YX.actions.openAbout = function(){ ui.navigate('about'); };

  function withNotifyPermission(onGranted){
    if(!YX.notify.supported()){ ui.toast('当前设备不支持系统通知'); return; }
    var perm = YX.notify.permission();
    if(perm === 'denied'){ ui.toast('通知权限已被阻止，请在系统设置中允许'); return; }
    if(perm === 'default'){
      YX.notify.requestPermission(function(res){
        if(res === 'granted'){
          onGranted();
        }else if(YX.notify.isNative()){
          onGranted();
          ui.toast('请在系统弹窗中允许通知');
        }else{
          ui.toast('未获得通知权限');
        }
      });
      return;
    }
    onGranted();
  }
  function toggleReminder(key, onMsg, offMsg){
    if(YX.state.settings[key]){
      YX.state.settings[key] = false;
      YX.save();
      YX.notify.schedule();
      ui.toast(offMsg);
      ui.rerender();
      return;
    }
    withNotifyPermission(function(){
      YX.state.settings[key] = true;
      YX.save();
      YX.notify.schedule();
      ui.toast(onMsg);
      ui.rerender();
    });
  }
  YX.actions.toggleMorning = function(){
    toggleReminder('notifyMorning', '已开启早上复习提醒', '已关闭早上复习提醒');
  };
  YX.actions.toggleEvening = function(){
    toggleReminder('notifyEvening', '已开启晚上未完成提醒', '已关闭晚上未完成提醒');
  };

  YX.actions.toggleNotify = function(){
    if(YX.state.settings.notifyEnabled){
      YX.state.settings.notifyEnabled = false;
      YX.save();
      YX.notify.schedule();
      ui.toast('已关闭午夜学习总结');
      ui.rerender();
      return;
    }
    if(!YX.notify.supported()){
      ui.toast('当前设备不支持系统通知');
      return;
    }
    var perm = YX.notify.permission();
    if(perm === 'denied'){
      ui.toast('通知权限已被阻止，请在系统设置中允许');
      return;
    }
    if(perm === 'default'){
      YX.notify.requestPermission(function(res){
        if(res === 'granted' || YX.notify.isNative()){
          YX.state.settings.notifyEnabled = true;
          YX.save();
          YX.notify.schedule();
          ui.toast('已开启午夜学习总结');
          ui.rerender();
        }else{
          ui.toast('未获得通知权限');
        }
      });
      return;
    }
    YX.state.settings.notifyEnabled = true;
    YX.save();
    YX.notify.schedule();
    ui.toast('已开启午夜学习总结');
    ui.rerender();
  };
  YX.actions.toggleNoRecord = function(){
    if(!YX.state.settings.notifyEnabled) return;
    YX.state.settings.notifyNoRecord = !YX.state.settings.notifyNoRecord;
    YX.save();
    ui.rerender();
  };
  YX.actions.requestNotifyPermission = function(){
    if(!YX.notify.supported()){ ui.toast('当前设备不支持系统通知'); return; }
    YX.notify.requestPermission(function(res){
      ui.toast(res === 'granted' ? '通知权限已允许' : YX.notify.isNative() ? '请在系统弹窗中允许通知' : '未获得通知权限');
      YX.notify.schedule();
      ui.rerender();
    });
  };
  YX.actions.sendTestNotify = function(){
    if(!YX.notify.supported()){ ui.toast('当前设备不支持系统通知'); return; }
    if(YX.notify.permission() === 'denied'){ ui.toast('通知权限已被阻止，请在系统设置中允许'); return; }
    if(YX.notify.permission() === 'default'){
      YX.notify.requestPermission(function(res){
        if(res === 'granted'){
          var ok = YX.notify.sendTest();
          ui.toast(ok ? '预览通知已发送' : '通知发送失败');
        }else{
          ui.toast(YX.notify.isNative() ? '请先允许通知权限' : '未获得通知权限');
        }
      });
      return;
    }
    var ok = YX.notify.sendTest();
    ui.toast(ok ? '预览通知已发送' : '通知发送失败');
  };
  function callNative(name){
    var b = window.YXAndroid || null;
    if(!b || typeof b[name] !== 'function'){ ui.toast('当前版本不支持该设置'); return false; }
    try{ b[name](); return true; }catch(err){ return false; }
  }
  YX.actions.openSystemNotifySettings = function(){
    if(callNative('openNotificationSettings')) ui.toast('请在系统设置里允许通知');
  };
  YX.actions.openExactAlarmSettings = function(){
    if(callNative('openExactAlarmSettings')) ui.toast('请允许「闹钟和提醒」，保证 9:00 准时提醒');
  };
  YX.actions.requestBatteryIgnore = function(){
    if(callNative('requestIgnoreBattery')) ui.toast('请选择允许，避免提醒被系统清理');
  };
  /* 从系统设置返回后刷新状态 */
  document.addEventListener('visibilitychange', function(){
    if(document.hidden) return;
    try{
      if(ui.current && ui.current().name === 'notifySettings') ui.rerender();
    }catch(err){}
  });
  YX.actions.exportBackup = function(){
    var text = YX.backup.exportBundle();
    var d = new Date();
    var name = 'yiquxian-backup-' + d.getFullYear() + F.pad2(d.getMonth() + 1) + F.pad2(d.getDate()) + '-' + F.pad2(d.getHours()) + F.pad2(d.getMinutes()) + '.json';
    var ok = downloadText(name, text);
    ui.toast(ok ? '备份已导出' : '导出失败，请检查浏览器下载权限');
  };
  YX.actions.pickBackupFile = function(){
    var input = document.getElementById('backupFile');
    if(input) input.click();
  };
})();
