/* ============================================================
   资料 · 术语库 / 诗词集
   ============================================================ */
(function(){
  'use strict';
  var YX = window.YX, ui = YX.ui, D = YX.data, F = YX.fmt, E = YX.util.esc;

  var tab = 'terms';
  var termQuery = '';
  var termCategory = 'all';
  var termFavOnly = false;
  var poemQuery = '';
  var poemFavOnly = false;
  var poemTest = { id: '', revealed: 0 };

  function emptyState(mark, title, desc, actions){
    return '<div class="empty"><div class="empty-mark">' + ui.icon(mark) + '</div>'
      + '<p><b style="font-size:14px;color:var(--ink)">' + title + '</b><br>' + desc + '</p>'
      + (actions || '') + '</div>';
  }
  function catList(){
    var map = {};
    YX.state.terms.forEach(function(t){ if(t.category) map[t.category] = true; });
    return Object.keys(map).sort();
  }
  function filteredTerms(){
    var q = termQuery.trim().toLowerCase();
    return YX.state.terms.filter(function(t){
      if(termFavOnly && !t.favorite) return false;
      if(termCategory !== 'all'){
        if(termCategory === '__none' && t.category) return false;
        if(termCategory !== '__none' && t.category !== termCategory) return false;
      }
      if(!q) return true;
      return (t.abbr + ' ' + (t.full || '') + ' ' + (t.cn || '') + ' ' + (t.desc || '') + ' ' + (t.category || '') + ' ' + (t.tags || []).join(' ')).toLowerCase().indexOf(q) !== -1;
    }).sort(function(a, b){ return a.abbr.localeCompare(b.abbr); });
  }
  function termCard(t){
    var tags = (t.tags || []).slice(0, 2).map(function(x){ return '<span class="tag">' + E(x) + '</span>'; }).join('');
    return '<div class="term-card" data-action="openTermDetail" data-id="' + t.id + '">'
      + '<div class="term-abbr">' + E(t.abbr) + '</div>'
      + '<div class="term-main"><div class="row-between" style="gap:6px">'
      + '<div class="term-name">' + E(t.abbr) + '</div>'
      + '<button class="fav-btn' + (t.favorite ? ' on' : '') + '" data-action="toggleTermFav" data-id="' + t.id + '" aria-label="收藏">'
      + ui.icon(t.favorite ? 'star' : 'starOutline') + '</button></div>'
      + (t.full ? '<div class="term-full">' + E(t.full) + '</div>' : '')
      + '<div class="term-cn">' + E(t.cn) + '</div>'
      + (t.category || tags ? '<div class="row" style="gap:5px;margin-top:5px;flex-wrap:wrap">'
        + (t.category ? '<span class="badge future">' + E(t.category) + '</span>' : '') + tags + '</div>' : '')
      + '</div></div>';
  }
  function filteredPoems(){
    var q = poemQuery.trim().toLowerCase();
    return YX.state.poems.filter(function(p){
      if(poemFavOnly && !p.favorite) return false;
      if(!q) return true;
      return (p.title + ' ' + (p.author || '') + ' ' + (p.dynasty || '') + ' ' + (p.content || '') + ' ' + (p.tags || []).join(' ')).toLowerCase().indexOf(q) !== -1;
    });
  }
  function poemCard(p){
    return '<article class="poem-card" data-action="openPoemDetail" data-id="' + p.id + '">'
      + '<div class="poem-card-main"><div class="poem-name">' + E(p.title) + '</div>'
      + '<div class="poem-sub">' + E([p.dynasty, p.author].filter(Boolean).join(' · ') || '佚名') + '</div></div>'
      + '<button class="fav-btn' + (p.favorite ? ' on' : '') + '" data-action="togglePoemFav" data-id="' + p.id + '" aria-label="收藏">'
      + ui.icon(p.favorite ? 'star' : 'starOutline') + '</button></article>';
  }

  /* ---------------- 资料首页 ---------------- */
  YX.views.resources = {
    topbar: function(){
      return {
        title: '资料',
        sub: '术语库与诗词集相互独立',
        actions: '<button class="tb-btn" data-action="resourceAdd" aria-label="添加">' + ui.icon('plus') + '</button>'
          + '<button class="tb-btn" data-action="openProfile" aria-label="我的"><span class="avatar">忆</span></button>'
      };
    },
    render: function(){
      var tabs = '<div class="seg" style="margin-bottom:16px">'
        + '<button class="' + (tab === 'terms' ? 'active' : '') + '" data-action="resourceTab" data-tab="terms">' + ui.icon('term') + ' 术语库</button>'
        + '<button class="' + (tab === 'poems' ? 'active' : '') + '" data-action="resourceTab" data-tab="poems">' + ui.icon('poem') + ' 诗词集</button>'
        + '</div>';
      return '<div>' + tabs + (tab === 'terms' ? termsPage() : poemsPage()) + '</div>';
    },
    mount: function(){
      if(tab === 'terms'){
        var input = document.getElementById('termSearch');
        if(input){
          input.value = termQuery;
          input.addEventListener('input', function(){
            termQuery = input.value;
            var box = document.getElementById('termListBox');
            if(box) box.innerHTML = termsListHtml();
            var count = document.getElementById('termCount');
            if(count) count.textContent = '全部术语（' + filteredTerms().length + '）';
          });
        }
      }else{
        var pInput = document.getElementById('poemSearch');
        if(pInput){
          pInput.value = poemQuery;
          pInput.addEventListener('input', function(){
            poemQuery = pInput.value;
            var box = document.getElementById('poemListBox');
            if(box) box.innerHTML = poemsListHtml();
          });
        }
      }
    }
  };

  function termsPage(){
    var cats = catList();
    var chips = '<div class="chip-row" style="margin-bottom:10px">'
      + '<button class="chip' + (termCategory === 'all' ? ' active' : '') + '" data-action="termCat" data-cat="all">全部</button>'
      + cats.map(function(c){
          return '<button class="chip' + (termCategory === c ? ' active' : '') + '" data-action="termCat" data-cat="' + E(c) + '">' + E(c) + '</button>';
        }).join('')
      + (YX.state.terms.some(function(t){ return !t.category; })
        ? '<button class="chip' + (termCategory === '__none' ? ' active' : '') + '" data-action="termCat" data-cat="__none">未分类</button>' : '')
      + '<button class="chip' + (termFavOnly ? ' active' : '') + '" data-action="termFavFilter">' + ui.icon('star') + ' 收藏</button>'
      + '</div>';
    return '<div class="row-between" style="margin-bottom:10px;align-items:flex-start;gap:10px">'
      + '<div style="flex:1;min-width:0"><div class="section-title">术语库</div><div class="section-note">缩写、全称、中文释义与说明</div></div>'
      + '<div class="btn-row" style="flex:0 0 auto;flex-wrap:nowrap"><button class="btn btn-sm btn-outline" data-action="openTermManage">管理</button>'
      + '<button class="btn btn-sm btn-primary" data-action="openTermForm">' + ui.icon('plus') + '添加</button></div></div>'
      + '<div class="search-box" style="margin-bottom:10px">' + ui.icon('search')
      + '<input class="search-input" id="termSearch" placeholder="搜索简称、全称、含义或分类" autocomplete="off"></div>'
      + chips
      + '<div class="section-head" style="margin-top:8px"><span class="section-title" id="termCount">全部术语（' + filteredTerms().length + '）</span>'
      + '<span class="section-note">按简称排序</span></div>'
      + '<div id="termListBox">' + termsListHtml() + '</div>';
  }
  function termsListHtml(){
    var list = filteredTerms();
    if(!list.length){
      return emptyState('term', termQuery || termFavOnly || termCategory !== 'all' ? '没有匹配的术语' : '还没有术语',
        termQuery || termFavOnly || termCategory !== 'all' ? '换个关键词或清除筛选试试。' : '记录第一个计算机概念或缩写，之后可以随时搜索。',
        termQuery || termFavOnly || termCategory !== 'all'
          ? '<button class="btn btn-sm btn-outline" data-action="clearTermFilter">清除筛选</button>'
          : '<button class="btn btn-sm btn-primary" data-action="openTermForm">添加术语</button>');
    }
    return list.map(termCard).join('');
  }
  function poemsPage(){
    return '<div class="row-between" style="margin-bottom:10px;align-items:flex-start;gap:10px">'
      + '<div style="flex:1;min-width:0"><div class="section-title">诗词集</div><div class="section-note">只作收藏与阅读，不进入记忆曲线</div></div>'
      + '<div class="btn-row" style="flex:0 0 auto;flex-wrap:nowrap"><button class="btn btn-sm btn-outline" data-action="openPoemManage">管理</button>'
      + '<button class="btn btn-sm btn-primary" data-action="openPoemForm">' + ui.icon('plus') + '添加</button></div></div>'
      + '<div class="search-box" style="margin-bottom:10px">' + ui.icon('search')
      + '<input class="search-input" id="poemSearch" placeholder="搜索标题、作者或诗句" autocomplete="off"></div>'
      + '<div class="chip-row" style="margin-bottom:12px">'
      + '<button class="chip' + (poemFavOnly ? ' active' : '') + '" data-action="poemFavFilter">' + ui.icon('star') + ' 只看收藏</button>'
      + '<span class="chip plain">共 ' + YX.state.poems.length + ' 首</span></div>'
      + '<div id="poemListBox">' + poemsListHtml() + '</div>';
  }
  function poemsListHtml(){
    var list = filteredPoems();
    if(!list.length){
      return emptyState('poem', poemQuery || poemFavOnly ? '没有找到诗词' : '还没有收藏的诗词',
        poemQuery || poemFavOnly ? '换个关键词试试。' : '添加一首喜欢的诗或词，生成一张纸笺卡片。',
        poemQuery || poemFavOnly
          ? '<button class="btn btn-sm btn-outline" data-action="clearPoemFilter">清除筛选</button>'
          : '<button class="btn btn-sm btn-primary" data-action="openPoemForm">添加诗词</button>');
    }
    return '<div class="poem-grid">' + list.map(poemCard).join('') + '</div>';
  }

  /* ---------------- 术语详情 ---------------- */
  YX.views.termDetail = {
    topbar: function(params){
      var t = D.termById(params.id);
      return {
        title: t ? t.abbr : '术语详情',
        actions: '<button class="btn btn-sm btn-outline" data-action="openTermManage">管理</button>'
      };
    },
    render: function(params){
      var t = D.termById(params.id);
      if(!t) return emptyState('warn', '术语不存在', '', '');
      var tags = (t.tags || []).map(function(x){ return '<span class="tag">' + E(x) + '</span>'; }).join('');
      return '<div>'
        + '<div class="term-hero"><div class="row-between"><div class="term-big">' + E(t.abbr) + '</div>'
        + '<button class="fav-btn' + (t.favorite ? ' on' : '') + '" data-action="toggleTermFav" data-id="' + t.id + '" aria-label="收藏">'
        + ui.icon(t.favorite ? 'star' : 'starOutline') + '</button></div>'
        + (t.full ? '<div class="term-full">' + E(t.full) + '</div>' : '')
        + '<div class="term-cn">' + E(t.cn) + '</div>'
        + (t.category || tags ? '<div class="row" style="gap:6px;margin-top:12px;flex-wrap:wrap;position:relative">'
          + (t.category ? '<span class="badge future" style="background:#fff">' + E(t.category) + '</span>' : '') + tags + '</div>' : '')
        + '</div>'
        + '<div class="card" style="margin-top:14px"><div class="card-title">含义 / 说明</div>'
        + '<div class="desc-text" style="margin-top:8px">' + E(t.desc || '暂无说明，可以在管理页补充。') + '</div></div>'
        + '</div>';
    }
  };

  /* ---------------- 术语管理 / 表单 ---------------- */
  YX.views.termManage = {
    topbar: function(){ return { title: '管理术语' }; },
    render: function(){
      var list = YX.state.terms.slice().sort(function(a, b){ return a.abbr.localeCompare(b.abbr); });
      var rows = list.length ? list.map(function(t){
        return '<div class="manage-item">'
          + '<div class="term-abbr">' + E(t.abbr) + '</div>'
          + '<div class="manage-info"><div class="manage-title-row"><span class="manage-title-text">' + E(t.abbr) + '</span>'
          + (t.favorite ? '<span class="badge amber">收藏</span>' : '') + '</div>'
          + '<div class="manage-meta">' + (t.full ? E(t.full) + ' · ' : '') + E(t.cn) + (t.category ? ' · ' + E(t.category) : '') + '</div></div>'
          + '<div class="manage-actions-icons">'
          + '<button class="btn-icon plain" data-action="openTermForm" data-id="' + t.id + '" aria-label="编辑">' + ui.icon('edit') + '</button>'
          + '<button class="btn-icon danger" data-action="deleteTerm" data-id="' + t.id + '" aria-label="删除">' + ui.icon('trash') + '</button>'
          + '</div></div>';
      }).join('') : '<div class="info-box">还没有术语，点下方按钮添加。</div>';
      return '<div>'
        + '<div class="manage-hero"><div class="row-between"><span class="mode-chip">管理模式</span>'
        + '<button class="btn btn-sm btn-tonal" data-action="openTermForm">添加术语</button></div>'
        + '<div class="manage-title">术语库</div>'
        + '<div class="manage-meta">共 ' + list.length + ' 个术语 · 编辑或删除只在这里进行</div></div>'
        + '<div class="section-head"><span class="section-title">全部术语（' + list.length + '）</span></div>'
        + rows + '</div>';
    }
  };

  YX.views.termForm = {
    topbar: function(params){ return { title: params.id ? '编辑术语' : '添加术语' }; },
    render: function(params){
      var t = params.id ? D.termById(params.id) : null;
      var cats = catList();
      return '<div><form class="form" id="termForm" novalidate>'
        + '<div class="field" id="f-abbr"><label class="field-label" for="termAbbr">简称 / 术语<span class="req">*</span></label>'
        + '<input class="input" id="termAbbr" maxlength="20" placeholder="例如：TCP" value="' + (t ? E(t.abbr) : '') + '">'
        + '<div class="field-error">请填写简称或术语</div></div>'
        + '<div class="field"><label class="field-label" for="termFull">英文全称（可选）</label>'
        + '<input class="input" id="termFull" maxlength="80" placeholder="例如：Transmission Control Protocol" value="' + (t ? E(t.full || '') : '') + '"></div>'
        + '<div class="field" id="f-cn"><label class="field-label" for="termCn">中文含义<span class="req">*</span></label>'
        + '<input class="input" id="termCn" maxlength="50" placeholder="例如：传输控制协议" value="' + (t ? E(t.cn) : '') + '">'
        + '<div class="field-error">请填写中文含义</div></div>'
        + '<div class="field"><label class="field-label" for="termDesc">解释 / 备注（可选）</label>'
        + '<textarea class="textarea" id="termDesc" placeholder="含义、常见场景、容易混淆的点……">' + (t ? E(t.desc || '') : '') + '</textarea></div>'
        + '<div class="inline-fields">'
        + '<div class="field"><label class="field-label" for="termCategory">分类（可选）</label>'
        + '<input class="input" id="termCategory" maxlength="20" list="termCatList" placeholder="如：计算机网络" value="' + (t ? E(t.category || '') : '') + '">'
        + '<datalist id="termCatList">' + cats.map(function(c){ return '<option value="' + E(c) + '">'; }).join('') + '</datalist></div>'
        + '<div class="field"><label class="field-label" for="termTags">标签（可选）</label>'
        + '<input class="input" id="termTags" maxlength="40" placeholder="用逗号分隔" value="' + (t ? E((t.tags || []).join('，')) : '') + '"></div></div>'
        + '<div class="field"><label class="field-label">收藏</label>'
        + '<div class="row-between card soft" style="padding:12px 14px"><span class="small muted">在术语列表里置顶展示</span>'
        + '<button type="button" class="switch' + (t && t.favorite ? ' on' : '') + '" id="termFavSwitch" aria-label="收藏"></button></div></div>'
        + '<div class="form-actions"><button class="btn btn-primary btn-wide" type="submit">' + (t ? '保存修改' : '保存术语') + '</button></div>'
        + '</form></div>';
    },
    mount: function(params){
      var form = document.getElementById('termForm');
      if(!form) return;
      var favSwitch = document.getElementById('termFavSwitch');
      if(favSwitch) favSwitch.addEventListener('click', function(){ favSwitch.classList.toggle('on'); });
      form.addEventListener('submit', function(e){
        e.preventDefault();
        var abbrEl = document.getElementById('termAbbr');
        var cnEl = document.getElementById('termCn');
        var abbr = abbrEl.value.trim();
        var cn = cnEl.value.trim();
        if(!abbr){ document.getElementById('f-abbr').classList.add('invalid'); abbrEl.focus(); return; }
        if(!cn){ document.getElementById('f-cn').classList.add('invalid'); cnEl.focus(); return; }
        var tags = document.getElementById('termTags').value.split(/[,，、\s]+/).filter(Boolean).slice(0, 6);
        var data = {
          abbr: abbr, full: document.getElementById('termFull').value.trim(), cn: cn,
          desc: document.getElementById('termDesc').value.trim(),
          category: document.getElementById('termCategory').value.trim(),
          tags: tags, favorite: favSwitch && favSwitch.classList.contains('on')
        };
        if(params.id){
          var t = D.termById(params.id);
          if(!t){ ui.toast('术语不存在'); return; }
          Object.keys(data).forEach(function(k){ t[k] = data[k]; });
          ui.toast('术语已更新');
        }else{
          data.id = YX.uid('term');
          data.createdAt = new Date().toISOString();
          YX.state.terms.push(data);
          ui.toast('术语已保存');
        }
        YX.save();
        ui.back();
      });
    }
  };

  /* ---------------- 诗词详情 ---------------- */
  YX.views.poemDetail = {
    topbar: function(params){
      var p = D.poemById(params.id);
      return {
        title: p ? p.title : '诗词',
        actions: '<button class="btn btn-sm btn-outline" data-action="openPoemManage">管理</button>'
      };
    },
    render: function(params){
      var p = D.poemById(params.id);
      if(!p) return emptyState('warn', '诗词不存在', '', '');
      var lines = String(p.content || '').split('\n');
      var testing = poemTest.id === p.id;
      var content;
      if(testing){
        content = lines.map(function(line, i){
          if(!line.trim()) return '<div style="height:10px"></div>';
          return '<div class="poem-line' + (i >= poemTest.revealed ? ' hidden' : '') + '">' + E(line) + '</div>';
        }).join('');
      }else{
        content = E(p.content || '');
      }
      var tags = (p.tags || []).map(function(x){ return '<span class="tag">' + E(x) + '</span>'; }).join('');
      return '<div>'
        + '<div class="poem-paper">'
        + '<div class="row-between"><div class="poem-title-lg">' + E(p.title) + '</div>'
        + '<button class="fav-btn' + (p.favorite ? ' on' : '') + '" data-action="togglePoemFav" data-id="' + p.id + '" aria-label="收藏">'
        + ui.icon(p.favorite ? 'star' : 'starOutline') + '</button></div>'
        + '<div class="poem-author">' + E([p.dynasty, p.author].filter(Boolean).join(' · ') || '佚名') + '</div>'
        + '<div class="poem-divider"></div>'
        + '<div class="poem-content' + (testing ? ' testing' : '') + '" style="--poem-size:' + (YX.state.settings.poemFontSize || 19) + 'px"'
        + (testing ? ' data-action="poemRevealLine"' : '') + '>' + content + '</div>'
        + (tags ? '<div class="row" style="gap:6px;margin-top:16px;flex-wrap:wrap">' + tags + '</div>' : '')
        + '</div>'
        + '<div class="poem-toolbar">'
        + '<button class="btn btn-sm btn-outline" data-action="poemFont" data-delta="-1">字号 −</button>'
        + '<button class="btn btn-sm btn-outline" data-action="poemFont" data-delta="1">字号 +</button>'
        + '<button class="btn btn-sm btn-tonal" data-action="poemToggleTest">' + (testing ? '结束自测' : '逐句自测') + '</button>'
        + (testing ? '<button class="btn btn-sm btn-outline" data-action="poemResetTest">重新遮住</button>' : '')
        + '</div>'
        + (testing ? '<div class="poem-cover-tip">已显示 ' + Math.min(poemTest.revealed, lines.length) + ' / ' + lines.length + ' 句 · 点击正文显示下一句</div>' : '')
        + '</div>';
    }
  };

  /* ---------------- 诗词管理 / 表单 ---------------- */
  YX.views.poemManage = {
    topbar: function(){ return { title: '管理诗词' }; },
    render: function(){
      var list = YX.state.poems;
      var rows = list.length ? list.map(function(p){
        var preview = String(p.content || '').replace(/\s+/g, ' ').slice(0, 20);
        return '<div class="manage-item">'
          + '<div class="manage-leading paper">诗</div>'
          + '<div class="manage-info"><div class="manage-title-row"><span class="manage-title-text">' + E(p.title) + '</span>'
          + (p.favorite ? '<span class="badge amber">收藏</span>' : '') + '</div>'
          + '<div class="manage-meta">' + E([p.dynasty, p.author].filter(Boolean).join(' · ') || '佚名') + (preview ? ' · ' + E(preview) : '') + '</div></div>'
          + '<div class="manage-actions-icons">'
          + '<button class="btn-icon plain" data-action="openPoemForm" data-id="' + p.id + '" aria-label="编辑">' + ui.icon('edit') + '</button>'
          + '<button class="btn-icon danger" data-action="deletePoem" data-id="' + p.id + '" aria-label="删除">' + ui.icon('trash') + '</button>'
          + '</div></div>';
      }).join('') : '<div class="info-box">还没有诗词，点下方按钮添加。</div>';
      return '<div>'
        + '<div class="manage-hero"><div class="row-between"><span class="mode-chip">管理模式</span>'
        + '<button class="btn btn-sm btn-tonal" data-action="openPoemForm">添加诗词</button></div>'
        + '<div class="manage-title">我喜欢的诗词</div>'
        + '<div class="manage-meta">共 ' + list.length + ' 首 · 编辑或删除只在这里进行</div></div>'
        + '<div class="section-head"><span class="section-title">全部诗词（' + list.length + '）</span></div>'
        + rows + '</div>';
    }
  };

  YX.views.poemForm = {
    topbar: function(params){ return { title: params.id ? '编辑诗词' : '添加诗词' }; },
    render: function(params){
      var p = params.id ? D.poemById(params.id) : null;
      return '<div><form class="form" id="poemForm" novalidate>'
        + '<div class="field" id="f-ptitle"><label class="field-label" for="poemTitle">标题<span class="req">*</span></label>'
        + '<input class="input" id="poemTitle" maxlength="40" placeholder="例如：如梦令·常记溪亭日暮" value="' + (p ? E(p.title) : '') + '">'
        + '<div class="field-error">请填写标题</div></div>'
        + '<div class="inline-fields"><div class="field"><label class="field-label" for="poemAuthor">作者（可选）</label>'
        + '<input class="input" id="poemAuthor" maxlength="20" placeholder="例如：李清照" value="' + (p ? E(p.author || '') : '') + '"></div>'
        + '<div class="field"><label class="field-label" for="poemDynasty">朝代（可选）</label>'
        + '<input class="input" id="poemDynasty" maxlength="10" placeholder="例如：宋" value="' + (p ? E(p.dynasty || '') : '') + '"></div></div>'
        + '<div class="field" id="f-pcontent"><label class="field-label" for="poemContent">正文<span class="req">*</span></label>'
        + '<textarea class="textarea" id="poemContent" style="min-height:170px" placeholder="诗句按行输入，原样保留换行……">' + (p ? E(p.content) : '') + '</textarea>'
        + '<div class="field-error">请填写正文</div></div>'
        + '<div class="field"><label class="field-label" for="poemTags">标签（可选）</label>'
        + '<input class="input" id="poemTags" maxlength="40" placeholder="用逗号分隔，如：宋词，婉约" value="' + (p ? E((p.tags || []).join('，')) : '') + '"></div>'
        + '<div class="field"><label class="field-label">收藏</label>'
        + '<div class="row-between card soft" style="padding:12px 14px"><span class="small muted">保存后会出现在诗词集</span>'
        + '<button type="button" class="switch' + (!p || p.favorite ? ' on' : '') + '" id="poemFavSwitch" aria-label="收藏"></button></div></div>'
        + '<div class="form-actions">'
        + '<button class="btn btn-primary btn-wide" type="submit" data-submit="back">' + (p ? '保存修改' : '保存并返回') + '</button>'
        + (p ? '' : '<button class="btn btn-tonal btn-wide" type="submit" data-submit="continue">保存并继续添加</button>')
        + '</div></form></div>';
    },
    mount: function(params){
      var form = document.getElementById('poemForm');
      if(!form) return;
      var favSwitch = document.getElementById('poemFavSwitch');
      if(favSwitch) favSwitch.addEventListener('click', function(){ favSwitch.classList.toggle('on'); });
      var submitMode = 'back';
      form.querySelectorAll('[data-submit]').forEach(function(btn){
        btn.addEventListener('click', function(){ submitMode = btn.dataset.submit; });
      });
      form.addEventListener('submit', function(e){
        e.preventDefault();
        var titleEl = document.getElementById('poemTitle');
        var contentEl = document.getElementById('poemContent');
        var title = titleEl.value.trim();
        var content = contentEl.value.trim();
        if(!title){ document.getElementById('f-ptitle').classList.add('invalid'); titleEl.focus(); return; }
        if(!content){ document.getElementById('f-pcontent').classList.add('invalid'); contentEl.focus(); return; }
        var tags = document.getElementById('poemTags').value.split(/[,，、\s]+/).filter(Boolean).slice(0, 8);
        var data = {
          title: title, author: document.getElementById('poemAuthor').value.trim(),
          dynasty: document.getElementById('poemDynasty').value.trim(), content: content,
          tags: tags, favorite: favSwitch && favSwitch.classList.contains('on')
        };
        if(params.id){
          var p = D.poemById(params.id);
          if(!p){ ui.toast('诗词不存在'); return; }
          Object.keys(data).forEach(function(k){ p[k] = data[k]; });
          ui.toast('诗词已更新');
          ui.back();
          return;
        }
        data.id = YX.uid('poem');
        data.createdAt = new Date().toISOString();
        YX.state.poems.unshift(data);
        YX.save();
        if(submitMode === 'continue'){
          form.reset();
          if(favSwitch) favSwitch.classList.add('on');
          document.getElementById('poemTitle').focus();
          ui.toast('已保存，可以继续添加');
        }else{
          ui.toast('诗词已保存');
          ui.back();
        }
      });
    }
  };

  /* ---------------- 动作 ---------------- */
  YX.actions = YX.actions || {};
  YX.actions.resourceTab = function(ds){ tab = ds.tab; ui.rerender(); };
  YX.actions.resourceAdd = function(){
    if(tab === 'terms') ui.navigate('termForm');
    else ui.navigate('poemForm');
  };
  YX.actions.termCat = function(ds){ termCategory = ds.cat; ui.rerender(); };
  YX.actions.termFavFilter = function(){ termFavOnly = !termFavOnly; ui.rerender(); };
  YX.actions.poemFavFilter = function(){ poemFavOnly = !poemFavOnly; ui.rerender(); };
  YX.actions.clearTermFilter = function(){ termQuery = ''; termCategory = 'all'; termFavOnly = false; ui.rerender(); };
  YX.actions.clearPoemFilter = function(){ poemQuery = ''; poemFavOnly = false; ui.rerender(); };
  YX.actions.toggleTermFav = function(ds){
    var t = D.termById(ds.id);
    if(!t) return;
    t.favorite = !t.favorite;
    YX.save();
    ui.rerender();
  };
  YX.actions.togglePoemFav = function(ds){
    var p = D.poemById(ds.id);
    if(!p) return;
    p.favorite = !p.favorite;
    YX.save();
    ui.rerender();
  };
  YX.actions.openTermDetail = function(ds){ ui.navigate('termDetail', { id: ds.id }); };
  YX.actions.openTermForm = function(ds){ ui.navigate('termForm', ds.id ? { id: ds.id } : {}); };
  YX.actions.openTermManage = function(){ ui.navigate('termManage'); };
  YX.actions.openPoemDetail = function(ds){ poemTest = { id: '', revealed: 0 }; ui.navigate('poemDetail', { id: ds.id }); };
  YX.actions.openPoemForm = function(ds){ ui.navigate('poemForm', ds.id ? { id: ds.id } : {}); };
  YX.actions.openPoemManage = function(){ ui.navigate('poemManage'); };
  YX.actions.deleteTerm = function(ds){
    var t = D.termById(ds.id);
    if(!t) return;
    ui.confirm({
      title: '删除术语？', message: '「' + t.abbr + '」及其说明会被删除，且不可恢复。',
      confirmText: '删除', danger: true,
      onConfirm: function(){ YX.removeTerm(t.id); ui.toast('术语已删除'); ui.rerender(); }
    });
  };
  YX.actions.deletePoem = function(ds){
    var p = D.poemById(ds.id);
    if(!p) return;
    ui.confirm({
      title: '删除诗词？', message: '「' + p.title + '」会从诗词集移除，且不可恢复。',
      confirmText: '删除', danger: true,
      onConfirm: function(){ YX.removePoem(p.id); ui.toast('诗词已删除'); ui.rerender(); }
    });
  };
  YX.actions.poemFont = function(ds){
    var delta = Number(ds.delta) || 0;
    YX.state.settings.poemFontSize = Math.min(28, Math.max(15, (YX.state.settings.poemFontSize || 19) + delta));
    YX.save();
    ui.rerender();
  };
  YX.actions.poemToggleTest = function(){
    var cur = ui.current();
    var id = cur.params.id;
    if(poemTest.id === id){
      poemTest = { id: '', revealed: 0 };
    }else{
      poemTest = { id: id, revealed: 0 };
    }
    ui.rerender();
  };
  YX.actions.poemRevealLine = function(){
    if(!poemTest.id) return;
    poemTest.revealed++;
    ui.rerender();
  };
  YX.actions.poemResetTest = function(){
    poemTest.revealed = 0;
    ui.rerender();
  };
})();
