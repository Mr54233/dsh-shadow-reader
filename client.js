window.__ModuleLoader__.load({
  id: '@local/dsh-shadow-reader',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useState, useEffect, useRef, useCallback } = React;

    const NS = 'shadowReader';
    const LS_KEY = 'shadow-reader:state:v1';
    const IDB_NAME = 'shadow-reader';
    const IDB_VERSION = 2;
    const IDB_STORE = 'books';
    const IDB_CHAPTERS = 'chapters';

    const DEFAULT_SHORTCUTS = { prev: 'Alt+Comma', next: 'Alt+Period', boss: 'Alt+Slash' };
    const DEFAULT_SETTINGS = {
      pageSize: 20,
      idleSeconds: 10,
      bossText: 'Hello world',
      textColor: 'var(--dsw-alias-label-secondary)',
      colorMode: 'colorThemeSecondary',
      customColor: '#5b8def',
      popupEnabled: true,
      shortcuts: { ...DEFAULT_SHORTCUTS },
    };
    const SHORTCUT_ACTIONS = ['prev', 'next', 'boss'];
    const MOUSE_BUTTONS = { 0: 'mouseLeft', 1: 'mouseMiddle', 2: 'mouseRight', 3: 'mouseBack', 4: 'mouseForward' };
    const COLOR_PRESETS = [
      { key: 'colorThemeSecondary', value: 'var(--dsw-alias-label-secondary)' },
      { key: 'colorThemePrimary', value: 'var(--dsw-alias-label-primary)' },
      { key: 'colorThemeBrand', value: 'var(--dsw-alias-brand-primary)' },
      { key: 'colorGray', value: '#8a8f98' },
      { key: 'colorBlue', value: '#5b8def' },
      { key: 'colorGreen', value: '#4caf7d' },
      { key: 'colorOrange', value: '#d08a3e' },
      { key: 'colorRed', value: '#d9534f' },
    ];

    const zh = {
      appName: 'shadow reader',
      addBook: '添加本地书籍',
      importing: '正在导入…',
      importFailed: '导入失败：{error}',
      emptyFile: '文件是空的。',
      books: '书籍',
      chaptersShow: '选择章节',
      chaptersHide: '收起章节选择',
      chapterSearchPlaceholder: '搜索章节标题…',
      chapterSelectPlaceholder: '选择一个章节…',
      chapterNoMatch: '没有匹配的章节。',
      chaptersLoading: '正在读取章节…',
      chaptersEmpty: '没有可识别的章节标题。',
      chaptersError: '读取章节失败。',
      chapterJumped: '已跳转到：{title}',
      noBooks: '还没有书，点上面的按钮添加 .txt 或 .epub',
      emptyHint: '点击这里添加书籍',
      delete: '删除',
      rename: '改名',
      save: '保存',
      nameRequired: '书名不能为空。',
      confirmDelete: '确认删除',
      searchPlaceholder: '搜索内容，或输入 12% 跳转',
      search: '搜索',
      searchPrev: '搜上一个',
      searchNext: '搜下一个',
      notFound: '后面没有找到匹配内容',
      notFoundBack: '前面没有找到匹配内容',
      jumped: '已跳转到 {percent}%',
      found: '已找到',
      foundWrap: '已从头继续找到',
      foundWrapBack: '已从末尾继续找到',
      settingsNav: '摸鱼阅读',
      readingSection: '阅读',
      popupEnabled: '点击弹出快捷小窗',
      colorSection: '文字颜色',
      colorPreview: '阅读文字在当前颜色下的效果',
      colorHint: '改色后会自动选中「自定义」并保存；原生取色器只显示十六进制颜色，其他格式请用右侧输入框。支持 #hex、rgb()、hsl()、颜色名或 var(--dsw-alias-*)。',
      colorPickerHexOnly: '原生取色器只支持十六进制；请用右侧输入框编辑当前自定义色。',
      colorThemeSecondary: '皮肤·次要文字',
      colorThemePrimary: '皮肤·主要文字',
      colorThemeBrand: '皮肤·品牌色',
      colorGray: '灰',
      colorBlue: '蓝',
      colorGreen: '绿',
      colorOrange: '橙',
      colorRed: '红',
      colorCustom: '自定义',
      pageSize: '每页显示字数（翻页步长）',
      pageSizeHint: '建议 15–24 字；设得太多会被工具行宽度截断',
      idleSeconds: '翻页后自动隐藏（秒，0 关闭）',
      bossText: '老板键文本',
      shortcuts: '快捷键',
      shortcutsHint: '支持键盘组合，以及 Ctrl/Alt/Shift + 鼠标左键、中键、右键、侧键；输入框内仅带 Ctrl/Alt 的组合生效',
      shortcutPrev: '上一页',
      shortcutNext: '下一页',
      shortcutBoss: '老板键',
      record: '录制',
      recording: '请按键或鼠标…',
      cancel: '取消',
      reset: '重置',
      clear: '清除',
      unset: '未设置',
      mouseLeft: '鼠标左键',
      mouseMiddle: '鼠标中键',
      mouseRight: '鼠标右键',
      mouseBack: '鼠标后退键',
      mouseForward: '鼠标前进键',
      close: '关闭',
      loading: '正在打开…',
      searchEmpty: '请输入要搜索的内容',
      noBook: '请先添加一本书',
      loadFailed: '无法读取书籍内容。',
      storageHint: '书籍与进度保存在当前浏览器本地（IndexedDB + localStorage）。',
    };
    const en = {
      appName: 'shadow reader',
      addBook: 'Add local book',
      importing: 'Importing…',
      importFailed: 'Import failed: {error}',
      emptyFile: 'The file is empty.',
      books: 'Books',
      chaptersShow: 'Choose chapter',
      chaptersHide: 'Hide chapter selector',
      chapterSearchPlaceholder: 'Search chapter titles…',
      chapterSelectPlaceholder: 'Choose a chapter…',
      chapterNoMatch: 'No matching chapters.',
      chaptersLoading: 'Loading chapters…',
      chaptersEmpty: 'No recognizable chapter titles.',
      chaptersError: 'Could not read chapters.',
      chapterJumped: 'Jumped to: {title}',
      noBooks: 'No books yet. Add a .txt or .epub file above.',
      emptyHint: 'Click to add a book',
      delete: 'Delete',
      rename: 'Rename',
      save: 'Save',
      nameRequired: 'Book name cannot be empty.',
      confirmDelete: 'Confirm delete',
      searchPlaceholder: 'Search text, or type 12% to jump',
      searchPrev: 'Previous match',
      searchNext: 'Next match',
      notFound: 'No match ahead',
      notFoundBack: 'No match before',
      jumped: 'Jumped to {percent}%',
      found: 'Found',
      foundWrap: 'Wrapped from the start',
      foundWrapBack: 'Wrapped from the end',
      settingsNav: 'Shadow reader',
      readingSection: 'Reading',
      popupEnabled: 'Show quick popup on click',
      colorSection: 'Text color',
      colorPreview: 'Preview of the reading text in this color',
      colorHint: 'Editing selects and saves Custom automatically. The native picker only represents hex colors; use the text field for other formats. Accepts #hex, rgb(), hsl(), color names, or var(--dsw-alias-*).',
      colorPickerHexOnly: 'The native picker only supports hex; edit this custom color in the text field.',
      colorThemeSecondary: 'Skin · secondary',
      colorThemePrimary: 'Skin · primary',
      colorThemeBrand: 'Skin · brand',
      colorGray: 'Gray',
      colorBlue: 'Blue',
      colorGreen: 'Green',
      colorOrange: 'Orange',
      colorRed: 'Red',
      colorCustom: 'Custom',
      pageSize: 'Characters shown per page (page step)',
      pageSizeHint: '15–24 recommended; higher values are clipped by the tool row',
      idleSeconds: 'Auto-hide after last page turn (seconds, 0 = off)',
      bossText: 'Boss key text',
      shortcuts: 'Shortcuts',
      shortcutsHint: 'Keyboard combos and Ctrl/Alt/Shift + left, middle, right or side mouse buttons; in inputs only combos with Ctrl/Alt fire',
      shortcutPrev: 'Previous page',
      shortcutNext: 'Next page',
      shortcutBoss: 'Boss key',
      record: 'Record',
      recording: 'Press a key or mouse button…',
      cancel: 'Cancel',
      reset: 'Reset',
      clear: 'Clear',
      unset: 'Not set',
      mouseLeft: 'Mouse left',
      mouseMiddle: 'Mouse middle',
      mouseRight: 'Mouse right',
      mouseBack: 'Mouse back',
      mouseForward: 'Mouse forward',
      close: 'Close',
      loading: 'Opening…',
      searchEmpty: 'Type something to search',
      noBook: 'Add a book first',
      loadFailed: 'Could not load the book text.',
      storageHint: 'Books and progress are stored locally in this browser (IndexedDB + localStorage).',
    };

    const CSS_TEXT = `
.sr-dock { display: inline-flex; align-items: center; min-width: 0; max-width: 100%; order: 9999; margin-left: auto; font-family: inherit; line-height: 1.4; }
.sr-line { -webkit-app-region: no-drag; appearance: none; border: 0; background: transparent; padding: 2px 4px; margin: 0; min-width: 0; max-width: min(46vw, 520px); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 12px; line-height: 1.5; cursor: pointer; border-radius: 4px; }
.sr-checkbox { width: 16px; height: 16px; accent-color: var(--dsw-alias-brand-primary); cursor: pointer; }
.sr-menu { -webkit-app-region: no-drag; box-sizing: border-box; width: 340px; max-width: calc(100vw - 24px); overflow: auto; padding: 12px; border-radius: 10px; background: var(--dsw-alias-bg-overlay); border: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-primary); box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18); font-size: 13px; }
.sr-menu-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
.sr-title { font-size: 13px; font-weight: 600; }
.sr-icon-btn { appearance: none; border: 0; background: transparent; color: var(--dsw-alias-label-secondary); font-size: 16px; line-height: 1; padding: 2px 6px; border-radius: 4px; cursor: pointer; }
.sr-icon-btn:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.sr-section { padding: 8px 0; }
.sr-section + .sr-section { border-top: 1px solid var(--dsw-alias-border-l1); }
.sr-section-title { font-size: 12px; color: var(--dsw-alias-label-secondary); margin-bottom: 6px; }
.sr-row { display: flex; gap: 8px; align-items: center; }
.sr-btn { appearance: none; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; padding: 4px 10px; border-radius: 6px; cursor: pointer; white-space: nowrap; }
.sr-btn:hover { border-color: var(--dsw-alias-border-l2); }
.sr-btn:disabled { opacity: 0.55; cursor: default; }
.sr-btn-primary { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary); }
.sr-btn-recording { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary); }
.sr-input { box-sizing: border-box; flex: 1; min-width: 0; font: inherit; font-size: 12px; padding: 4px 8px; border-radius: 6px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); outline: none; }
.sr-input:focus { border-color: var(--dsw-alias-brand-primary); }
.sr-input-num { width: 72px; flex: none; }
.sr-select { flex: none; }
.sr-msg { margin-top: 6px; font-size: 12px; color: var(--dsw-alias-label-secondary); word-break: break-word; }
.sr-empty { font-size: 12px; color: var(--dsw-alias-label-secondary); }
.sr-book-list { display: flex; flex-direction: column; gap: 2px; max-height: 150px; overflow: auto; }
.sr-chapter-picker { display: flex; flex-direction: column; gap: 6px; margin-top: 6px; }
.sr-chapter-select { display: block; width: 100%; min-width: 0; height: 34px; }
.sr-book-row { display: flex; align-items: center; gap: 6px; border-radius: 6px; }
.sr-book-row:hover { background: var(--dsw-alias-bg-layer-2); }
.sr-book-btn { flex: 1; min-width: 0; appearance: none; border: 0; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; text-align: left; padding: 4px 6px; cursor: pointer; display: flex; align-items: center; gap: 6px; }
.sr-book-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.sr-book-name-input { flex: 1; min-width: 0; padding: 3px 6px; }
.sr-book-actions { display: inline-flex; flex: none; align-items: center; gap: 2px; }
.sr-book-action { padding: 3px 5px; font-size: 11px; }
.sr-badge { flex: none; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.sr-book-current .sr-book-name { font-weight: 600; }
.sr-link-danger { appearance: none; border: 0; background: transparent; color: var(--dsw-alias-state-error-primary); font: inherit; font-size: 11px; padding: 4px 6px; cursor: pointer; border-radius: 4px; }
.sr-link-danger:hover { background: var(--dsw-alias-bg-layer-2); }
.sr-search-row { display: flex; gap: 6px; }
.sr-settings-grid { display: flex; flex-direction: column; gap: 8px; }
.sr-field { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.sr-label { font-size: 12px; color: var(--dsw-alias-label-secondary); }
.sr-hint { margin-top: 4px; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.sr-shortcut-row { display: flex; align-items: center; gap: 6px; }
.sr-shortcut-name { flex: 1; min-width: 0; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.sr-shortcut-key { flex: none; max-width: 130px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; color: var(--dsw-alias-label-primary); }
.sr-shortcut-btn { padding: 2px 6px; font-size: 11px; }
.sr-page { display: flex; flex-direction: column; gap: 16px; max-width: 680px; padding: 4px 0 24px; font-family: inherit; color: var(--dsw-alias-label-primary); }
.sr-card { box-sizing: border-box; border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; padding: 14px 16px; background: var(--dsw-alias-bg-layer-1); display: flex; flex-direction: column; gap: 10px; }
.sr-card-title { font-size: 13px; font-weight: 600; }
.sr-card .sr-field { font-size: 13px; }
.sr-card .sr-label { font-size: 13px; color: var(--dsw-alias-label-primary); }
.sr-card .sr-input { font-size: 13px; padding: 6px 10px; }
.sr-card .sr-input-num { width: 88px; }
.sr-card .sr-hint { font-size: 12px; margin-top: 0; }
.sr-color-row { display: flex; flex-wrap: wrap; gap: 8px; }
.sr-swatch { display: inline-flex; align-items: center; gap: 6px; appearance: none; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; padding: 4px 10px; border-radius: 999px; cursor: pointer; }
.sr-swatch:hover { border-color: var(--dsw-alias-border-l2); }
.sr-swatch-active { border-color: var(--dsw-alias-brand-primary); box-shadow: 0 0 0 1px var(--dsw-alias-brand-primary); }
.sr-swatch-dot { width: 12px; height: 12px; border-radius: 50%; flex: none; border: 1px solid var(--dsw-alias-border-l1); }
.sr-color-custom { display: flex; align-items: center; gap: 8px; }
.sr-color-input { width: 40px; height: 30px; padding: 0; border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px; background: transparent; cursor: pointer; flex: none; }
.sr-color-preview { font-size: 13px; padding: 2px 0; }
`;

    function isValidColor(value) {
      if (typeof value !== 'string') return false;
      const v = value.trim();
      if (!v) return false;
      if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(v)) return true;
      if (/^var\(--[a-zA-Z0-9-]+\)$/.test(v)) return true;
      if (/^rgba?\(\s*[0-9.,\s%]+\)$/.test(v)) return true;
      if (/^hsla?\(\s*[0-9.,\s%deg]+\)$/.test(v)) return true;
      if (/^[a-zA-Z]{3,20}$/.test(v)) return true;
      return false;
    }

    function hexColorOf(value) {
      if (typeof value !== 'string') return null;
      const v = value.trim();
      if (/^#[0-9a-fA-F]{6}$/.test(v)) return v;
      if (/^#[0-9a-fA-F]{3}$/.test(v)) return '#' + v[1] + v[1] + v[2] + v[2] + v[3] + v[3];
      return null;
    }

    function sanitizeShortcuts(raw) {
      const r = raw && typeof raw === 'object' ? raw : {};
      const out = {};
      for (let i = 0; i < SHORTCUT_ACTIONS.length; i++) {
        const key = SHORTCUT_ACTIONS[i];
        const v = r[key];
        out[key] =
          typeof v === 'string' && (v === '' || /^(?:[A-Za-z]+\+)*(?:Mouse[0-4]|(?!Mouse)[A-Za-z0-9]+)$/.test(v))
            ? v
            : DEFAULT_SHORTCUTS[key];
      }
      return out;
    }

    function sanitizeSettings(raw) {
      const r = raw && typeof raw === 'object' ? raw : {};
      const pageSizeNum = Number(r.pageSize);
      const idleNum = Number(r.idleSeconds);
      const color = typeof r.textColor === 'string' && isValidColor(r.textColor) ? r.textColor.trim() : DEFAULT_SETTINGS.textColor;
      const customColor =
        typeof r.customColor === 'string' && isValidColor(r.customColor)
          ? r.customColor.trim()
          : !COLOR_PRESETS.some((preset) => preset.value === color)
            ? color
            : DEFAULT_SETTINGS.customColor;
      const colorMode =
        typeof r.colorMode === 'string' &&
        (r.colorMode === 'custom' || COLOR_PRESETS.some((preset) => preset.key === r.colorMode))
          ? r.colorMode
          : COLOR_PRESETS.find((preset) => preset.value === color)?.key || 'custom';
      return {
        pageSize: Number.isFinite(pageSizeNum)
          ? Math.max(5, Math.min(200, Math.round(pageSizeNum)))
          : DEFAULT_SETTINGS.pageSize,
        idleSeconds: Number.isFinite(idleNum)
          ? Math.max(0, Math.min(3600, Math.round(idleNum)))
          : DEFAULT_SETTINGS.idleSeconds,
        bossText: typeof r.bossText === 'string' ? r.bossText : DEFAULT_SETTINGS.bossText,
        textColor: color,
        colorMode,
        customColor,
        popupEnabled: typeof r.popupEnabled === 'boolean' ? r.popupEnabled : DEFAULT_SETTINGS.popupEnabled,
        shortcuts: sanitizeShortcuts(r.shortcuts),
      };
    }

    function isModifierCode(code) {
      return /^(Control|Shift|Alt|Meta|OS)(Left|Right)?$/.test(code || '');
    }

    function modsFromEvent(e) {
      const parts = [];
      if (e.ctrlKey) parts.push('Ctrl');
      if (e.altKey) parts.push('Alt');
      if (e.shiftKey) parts.push('Shift');
      if (e.metaKey) parts.push('Meta');
      return parts;
    }

    function comboFromKeyEvent(e) {
      const parts = modsFromEvent(e);
      parts.push(e.code || e.key || '');
      return parts.join('+');
    }

    function comboFromMouseEvent(e) {
      const parts = modsFromEvent(e);
      parts.push('Mouse' + e.button);
      return parts.join('+');
    }

    function bindingHasPrimaryModifier(binding) {
      return /(^|\+)(Ctrl|Alt|Meta)\+/.test(binding || '');
    }

    function keyMatches(binding, e) {
      if (!binding || binding.indexOf('Mouse') >= 0) return false;
      const code = e.code || e.key || '';
      if (!code || isModifierCode(code)) return false;
      if (comboFromKeyEvent(e) === binding) return true;
      if (binding.indexOf('Shift+') < 0 && e.shiftKey) {
        const noShift = comboFromKeyEvent({
          ctrlKey: e.ctrlKey,
          altKey: e.altKey,
          shiftKey: false,
          metaKey: e.metaKey,
          code: e.code,
          key: e.key,
        });
        if (noShift === binding) return true;
      }
      return false;
    }

    function mouseMatches(binding, e) {
      if (!binding || binding.indexOf('Mouse') < 0) return false;
      return comboFromMouseEvent(e) === binding;
    }

    function formatKeyPart(part) {
      if (part === 'Comma') return ',';
      if (part === 'Period') return '.';
      if (part === 'Slash') return '/';
      if (part === 'Space') return 'Space';
      if (/^Key[A-Z]$/.test(part)) return part.slice(3);
      if (/^Digit\d$/.test(part)) return part.slice(5);
      if (part === 'ArrowLeft') return '←';
      if (part === 'ArrowRight') return '→';
      if (part === 'ArrowUp') return '↑';
      if (part === 'ArrowDown') return '↓';
      return part;
    }

    function formatBinding(binding, t) {
      if (!binding) return t('unset');
      const parts = binding.split('+');
      const trigger = parts.pop();
      const mouseMatch = /^Mouse([0-4])$/.exec(trigger);
      const triggerText = mouseMatch ? t(MOUSE_BUTTONS[Number(mouseMatch[1])] || 'unset') : formatKeyPart(trigger);
      return parts.concat(triggerText).join('+');
    }

    function loadState() {
      const fallback = { books: [], currentId: null, settings: sanitizeSettings(null) };
      try {
        const raw = localStorage.getItem(LS_KEY);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw);
        const books = Array.isArray(parsed.books)
          ? parsed.books
              .filter((b) => b && typeof b.id === 'string')
              .map((b) => ({
                id: b.id,
                name: String(b.name || ''),
                size: Number(b.size) || 0,
                offset: Math.max(0, Math.floor(Number(b.offset) || 0)),
              }))
          : [];
        const currentId = books.some((b) => b.id === parsed.currentId)
          ? parsed.currentId
          : books.length
            ? books[0].id
            : null;
        const version = parsed.settingsVersion || 1;
        const rawSettings = { ...(parsed.settings || {}) };
        if (version < 2) rawSettings.pageSize = DEFAULT_SETTINGS.pageSize;
        if (version < 3) rawSettings.idleSeconds = DEFAULT_SETTINGS.idleSeconds;
        if (version < 4 && Number(rawSettings.pageSize) > 24) rawSettings.pageSize = DEFAULT_SETTINGS.pageSize;
        const settings = sanitizeSettings(rawSettings);
        const loaded = { books, currentId, settings, settingsVersion: 4 };
        if (version !== 4) saveState(loaded);
        return loaded;
      } catch (e) {
        return fallback;
      }
    }

    function saveState(state) {
      try {
        localStorage.setItem(LS_KEY, JSON.stringify(state));
      } catch (e) {
        /* storage unavailable or full */
      }
    }

    let sharedState = null;
    const stateListeners = new Set();
    function getSharedState() {
      if (!sharedState) sharedState = loadState();
      return sharedState;
    }
    function setSharedState(next) {
      sharedState = next;
      saveState(next);
      stateListeners.forEach((fn) => {
        try {
          fn(next);
        } catch (e) {
          /* listener failure must not break others */
        }
      });
    }
    function useSharedState() {
      const [state, setState] = useState(getSharedState);
      useEffect(() => {
        stateListeners.add(setState);
        setState(getSharedState());
        return () => {
          stateListeners.delete(setState);
        };
      }, []);
      const commit = useCallback((updater) => {
        const prev = getSharedState();
        const next = typeof updater === 'function' ? updater(prev) : updater;
        setSharedState(next);
      }, []);
      return [state, commit];
    }

    let shortcutRecording = false;

    let sharedBook = { id: null, text: '', lower: '', encoding: '', hasChapters: false, loading: false, error: false };
    const bookListeners = new Set();
    function emitBook() {
      bookListeners.forEach((fn) => {
        try {
          fn(sharedBook);
        } catch (e) {
          /* listener failure must not break others */
        }
      });
    }
    function ensureBook(id) {
      if (sharedBook.id === id) return;
      sharedBook = { id: id || null, text: '', lower: '', encoding: '', hasChapters: false, loading: !!id, error: false };
      emitBook();
      if (!id) return;
      idbGet(id)
        .then((rec) => {
          if (sharedBook.id !== id) return;
          const text = rec && typeof rec.text === 'string' ? rec.text : '';
          sharedBook = {
            id,
            text,
            lower: text.toLowerCase(),
            encoding: rec?.encoding || '',
            hasChapters: rec?.hasChapters === true || rec?.encoding === 'EPUB',
            loading: false,
            error: false,
          };
          emitBook();
        })
        .catch(() => {
          if (sharedBook.id !== id) return;
          sharedBook = { id, text: '', lower: '', encoding: '', hasChapters: false, loading: false, error: true };
          emitBook();
        });
    }
    function useSharedBook(currentId) {
      const [snap, setSnap] = useState(sharedBook);
      useEffect(() => {
        bookListeners.add(setSnap);
        ensureBook(currentId);
        setSnap(sharedBook);
        return () => {
          bookListeners.delete(setSnap);
        };
      }, [currentId]);
      return snap.id === currentId
        ? snap
        : { id: currentId, text: '', lower: '', encoding: '', hasChapters: false, loading: !!currentId, error: false };
    }

    let moduleLastTurn = Date.now();
    function markTurn() {
      moduleLastTurn = Date.now();
    }

    let sharedUi = { hidden: false };
    const uiListeners = new Set();
    function setUiHidden(next) {
      if (sharedUi.hidden === next) return;
      sharedUi = { hidden: next };
      uiListeners.forEach((fn) => {
        try {
          fn(sharedUi);
        } catch (e) {
          /* listener failure must not break others */
        }
      });
    }
    function useUiHidden() {
      const [ui, setUi] = useState(sharedUi);
      useEffect(() => {
        uiListeners.add(setUi);
        setUi(sharedUi);
        return () => {
          uiListeners.delete(setUi);
        };
      }, []);
      return ui.hidden;
    }

    let dbPromise = null;
    function openDb() {
      if (dbPromise) return dbPromise;
      dbPromise = new Promise((resolve, reject) => {
        try {
          const req = indexedDB.open(IDB_NAME, IDB_VERSION);
          req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(IDB_STORE)) {
              db.createObjectStore(IDB_STORE, { keyPath: 'id' });
            }
            if (!db.objectStoreNames.contains(IDB_CHAPTERS)) {
              db.createObjectStore(IDB_CHAPTERS, { keyPath: 'id' });
            }
          };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => {
            dbPromise = null;
            reject(req.error || new Error('indexedDB open failed'));
          };
        } catch (e) {
          dbPromise = null;
          reject(e);
        }
      });
      return dbPromise;
    }

    function idbPut(record) {
      return openDb().then(
        (db) =>
          new Promise((resolve, reject) => {
            const tx = db.transaction(IDB_STORE, 'readwrite');
            tx.objectStore(IDB_STORE).put(record);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error || new Error('indexedDB write failed'));
          }),
      );
    }

    function idbGet(id) {
      return openDb().then(
        (db) =>
          new Promise((resolve, reject) => {
            const tx = db.transaction(IDB_STORE, 'readonly');
            const req = tx.objectStore(IDB_STORE).get(id);
            req.onsuccess = () => resolve(req.result || null);
            req.onerror = () => reject(req.error || new Error('indexedDB read failed'));
          }),
      );
    }

    function idbPutChapters(id, chapters) {
      return openDb().then(
        (db) =>
          new Promise((resolve, reject) => {
            const tx = db.transaction(IDB_CHAPTERS, 'readwrite');
            tx.objectStore(IDB_CHAPTERS).put({ id, chapters });
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error || new Error('indexedDB chapter write failed'));
          }),
      );
    }

    function idbGetChapters(id) {
      return openDb().then(
        (db) =>
          new Promise((resolve, reject) => {
            const tx = db.transaction(IDB_CHAPTERS, 'readonly');
            const req = tx.objectStore(IDB_CHAPTERS).get(id);
            req.onsuccess = () => {
              if (Array.isArray(req.result?.chapters) && req.result.chapters.length) {
                resolve(req.result.chapters);
                return;
              }
              idbGet(id)
                .then((book) => {
                  const text = book?.text || '';
                  resolve(book?.encoding === 'EPUB' ? detectLegacyEpubChapters(text) : detectTextChapters(text));
                })
                .catch(reject);
            };
            req.onerror = () => reject(req.error || new Error('indexedDB chapter read failed'));
          }),
      );
    }

    function idbDelete(id) {
      return openDb().then(
        (db) =>
          new Promise((resolve, reject) => {
            const tx = db.transaction([IDB_STORE, IDB_CHAPTERS], 'readwrite');
            tx.objectStore(IDB_STORE).delete(id);
            tx.objectStore(IDB_CHAPTERS).delete(id);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error || new Error('indexedDB delete failed'));
          }),
      );
    }

    function decodeUtf32(bytes, littleEndian) {
      const chars = [];
      let chunk = [];
      for (let i = 0; i + 3 < bytes.length; i += 4) {
        const cp = littleEndian
          ? (bytes[i] | (bytes[i + 1] << 8) | (bytes[i + 2] << 16) | (bytes[i + 3] << 24)) >>> 0
          : ((bytes[i] << 24) | (bytes[i + 1] << 16) | (bytes[i + 2] << 8) | bytes[i + 3]) >>> 0;
        if (cp === 0xfeff) continue;
        if (cp >= 0 && cp <= 0x10ffff && !(cp >= 0xd800 && cp <= 0xdfff)) {
          chunk.push(String.fromCodePoint(cp));
          if (chunk.length >= 4096) {
            chars.push(chunk.join(''));
            chunk = [];
          }
        }
      }
      if (chunk.length) chars.push(chunk.join(''));
      return chars.join('');
    }

    const COMMON_HANZI = new Set(
      '的一是不了在人有我他这个们中来上大为和国地到以说时要就出会可也你对生能而子那得于着下自之年过发后作里用道行所然家种事成方多经么去法学如都同现当没动面起看定天分还进好小部其些主样理心她本前开但因只从想实日军者意无力它与长把机十民第公此已工使情明性知全三又关点正业外将两高间由问很最重并物手应战向头文体政美相见被利什二等产或新己制身果加西斯月话合回特代内信表化老给世位次度门任常先海通教儿原东声提立及比员解水名真论处走义各入几口认条平系气题活尔更别打女变四神总何电数安少报才结反受目太量再感建务做接必场件计管期市直德资命山金指克许统区保至队形社便空决治展马科司五基眼书非则听白却界达光放强即像难且权思王象完设式色路记南品住告类求据程北边死张该交规万取拉格望觉术领共确传师观清今切院让识候带导争运笑飞风步改收根干造言联持组每济车亲极林服快办议往元英士证近失转夫令准布始怎呢存未远叫台单影具罗字爱击流备兵连调深商算质团集百需价花党华城石级整府离况亚请技际约示复病息究线似官火断精满支视消越器容照须九增研写称企八功吗包片史委乎查轻易早曾除农找装广显吧阿李标谈吃图念六引历首医局突专费号尽另周较注语仅考落青随选列武红响虽推势参希古众构房半节土投某案黑维革划敌致陈律足态护七兴派孩验责营星够章音跟志底站严巴例防族供效续施留讲型料终答紧黄绝奇察母京段依批群项故按河米围江织害斗双境客纪采举杀攻父苏密低朝友诉止细愿千值仍男钱破网热助倒育属坐帝限船脸职速刻乐否刚威毛状率甚独球般普怕弹校苦创假久错承印晚兰试股拿脑预谁益阳若哪微尼继送急血惊伤素药适波夜省初喜卫源食险待述陆习置居劳财环排福纳欢雷警获模充负云停木游龙树疑层冷洲冲射略范竟句室异激汉村哈策演简卡罪判担州静退既衣您宗积余痛检差富灵协角占配征修皮挥胜降阶审沉坚善妈刘读啊超免压银买皇养伊怀执副乱抗犯追帮宣佛岁航优怪香著田铁控税左右份穿艺背阵草脚概恶块顿敢守酒岛托央户烈洋哥索胡款靠评版宝座释景顾弟登货互付伯慢欧换闻危忙核暗姐介坏讨丽良序升监临亮露永呼味野架域沙掉括舰鱼杂误湾吉减编楚肯测败屋跑梦散温困剑渐封救贵枪缺楼县尚毫移娘朋画班智亦耳恩短掌恐遗固席松秘谢鲁遇康虑幸均销钟诗藏赶剧票损忽巨炮旧端探湖录叶春乡附吸予礼港雨呀板庭妇归睛饭额含顺输摇招婚脱补谓督毒油疗旅泽材灭逐莫笔亡鲜词圣择寻厂睡博勒烟授诺伦岸奥唐卖俄炸载洛健堂旁宫喝借君禁阴园谋避抓荣姑孙逃牙束跳顶玉镇雪午练迫爷篇肉嘴馆遍凡础洞卷坦牛宁纸诸训私庄祖丝翻暴森塔默握戏隐熟骨访弱蒙歌店鬼软典欲萨伙遭盘爸扩盖弄雄稳忘亿刺拥徒姆杨齐赛趣曲刀床迎冰虚玩析窗醒妻透购替塞努休虎扬途侵刑绿兄迅套贸毕唯谷轮库迹尤竞街促延震弃甲伟麻川申缓潜闪售灯针哲络抵朱埃抱鼓植纯夏忍页杰筑折郑贝尊吴秀混臣雅振染盛怒舞圆搞狂措姓残秋培迷诚宽宇猛摆梅毁伸摩盟末乃悲拍丁赵貌沿躺諸個們這來時說會對裡為國學進種還發見長電愛開關讓給嗎麼樣經與從無東門問間頭實點現當動處義應過買賣書車馬鳥魚網語詞記憶閱讀架籍度設置閉刪除搜尋頁碼老闆鍵隱藏顯示位置視窗為',
    );

    function badScore(text) {
      let bad = 0;
      const sample = text.length > 200000 ? text.slice(0, 200000) : text;
      for (let i = 0; i < sample.length; i++) {
        const c = sample.charCodeAt(i);
        if (c === 0xfffd) bad += 10;
        else if (c >= 0xe000 && c <= 0xf8ff) bad += 10;
        else if (c < 0x20 && c !== 9 && c !== 10 && c !== 13) bad += 2;
        else if (c >= 0x4e00 && c <= 0x9fff) {
          if (COMMON_HANZI.has(sample[i])) bad -= 1;
          else bad += 1;
        }
      }
      return bad;
    }

    function decodeBook(buffer) {
      const bytes = new Uint8Array(buffer);
      if (bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xfe && bytes[2] === 0 && bytes[3] === 0) {
        return { text: decodeUtf32(bytes.subarray(4), true), encoding: 'UTF-32LE' };
      }
      if (bytes.length >= 4 && bytes[0] === 0 && bytes[1] === 0 && bytes[2] === 0xfe && bytes[3] === 0xff) {
        return { text: decodeUtf32(bytes.subarray(4), false), encoding: 'UTF-32BE' };
      }
      if (bytes.length >= 3 && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
        return { text: new TextDecoder('utf-8').decode(bytes.subarray(3)), encoding: 'UTF-8' };
      }
      if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xfe) {
        return { text: new TextDecoder('utf-16le').decode(bytes.subarray(2)), encoding: 'UTF-16LE' };
      }
      if (bytes.length >= 2 && bytes[0] === 0xfe && bytes[1] === 0xff) {
        return { text: new TextDecoder('utf-16be').decode(bytes.subarray(2)), encoding: 'UTF-16BE' };
      }
      const sample = bytes.subarray(0, Math.min(bytes.length, 4096));
      if (sample.length > 16) {
        let evenNul = 0;
        let oddNul = 0;
        for (let i = 0; i < sample.length; i++) {
          if (sample[i] === 0) {
            if (i % 2 === 0) evenNul++;
            else oddNul++;
          }
        }
        if (oddNul > sample.length / 4 && evenNul < sample.length / 16) {
          return { text: new TextDecoder('utf-16le').decode(bytes), encoding: 'UTF-16LE' };
        }
        if (evenNul > sample.length / 4 && oddNul < sample.length / 16) {
          return { text: new TextDecoder('utf-16be').decode(bytes), encoding: 'UTF-16BE' };
        }
      }
      try {
        return { text: new TextDecoder('utf-8', { fatal: true }).decode(bytes), encoding: 'UTF-8' };
      } catch (e) {
        /* not valid UTF-8 */
      }
      const sampleBytes = bytes.subarray(0, Math.min(bytes.length, 65536));
      const gbSample = new TextDecoder('gb18030').decode(sampleBytes);
      const big5Sample = new TextDecoder('big5').decode(sampleBytes);
      return badScore(gbSample) <= badScore(big5Sample)
        ? { text: new TextDecoder('gb18030').decode(bytes), encoding: 'GB18030' }
        : { text: new TextDecoder('big5').decode(bytes), encoding: 'Big5' };
    }

    function detectTextChapters(text) {
      const headingPattern =
        /^(?:第[0-9０-９一二三四五六七八九十百千万零〇两]+[章节回卷部篇].{0,80}|(?:序章|序幕|楔子|引子|前言|尾声|后记|番外(?:篇)?)(?:\s*[:：-].*)?|chapter\s+(?:\d+|[ivxlcdm]+)(?:\b.*)?|(?:prologue|epilogue|afterword|preface)(?:\b.*)?)$/i;
      const starts = [];
      let start = 0;
      while (start < text.length) {
        const newline = text.indexOf('\n', start);
        const end = newline < 0 ? text.length : newline;
        const title = text.slice(start, end).trim();
        if (title.length <= 100 && headingPattern.test(title)) starts.push({ title, start });
        if (newline < 0) break;
        start = newline + 1;
      }
      return starts.map((chapter, index) => ({
        ...chapter,
        end: index + 1 < starts.length ? starts[index + 1].start : text.length,
      }));
    }

    function detectLegacyEpubChapters(text) {
      const parts = text.split('\n\n').filter((part) => part.length > 0);
      let offset = 0;
      return parts.map((part, index) => {
        const chinese = /^(第[0-9０-９一二三四五六七八九十百千万零〇两]+[章节回卷部篇])(?:\s+([^\s，。！？:：]{1,24}))?/.exec(part);
        const english = /^(Chapter\s+(?:\d+|[ivxlcdm]+)(?:(?:\s*[:：-]\s*|\s+)[^\s,.:;!?]{1,24})?)/i.exec(part);
        const match = chinese || english;
        const title = match ? match[0].trim() : '第' + (index + 1) + '章';
        const chapter = { title, start: offset, end: offset + part.length };
        offset = chapter.end + 2;
        return chapter;
      });
    }

    function decodeXmlBytes(bytes) {
      if (bytes.length >= 3 && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
        return new TextDecoder('utf-8').decode(bytes.subarray(3));
      }
      if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xfe) {
        return new TextDecoder('utf-16le').decode(bytes.subarray(2));
      }
      if (bytes.length >= 2 && bytes[0] === 0xfe && bytes[1] === 0xff) {
        return new TextDecoder('utf-16be').decode(bytes.subarray(2));
      }
      return new TextDecoder('utf-8').decode(bytes);
    }

    async function inflateRaw(bytes) {
      if (typeof DecompressionStream === 'undefined') throw new Error('当前浏览器不支持解压 EPUB');
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      return new Uint8Array(await new Response(stream).arrayBuffer());
    }

    async function readZip(buffer) {
      const bytes = new Uint8Array(buffer);
      const view = new DataView(buffer);
      let eocd = -1;
      for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
        if (view.getUint32(i, true) === 0x06054b50) {
          eocd = i;
          break;
        }
      }
      if (eocd < 0) throw new Error('无效的 EPUB：找不到 ZIP 目录');
      const count = view.getUint16(eocd + 10, true);
      let p = view.getUint32(eocd + 16, true);
      const files = new Map();
      for (let i = 0; i < count; i++) {
        if (p + 46 > bytes.length || view.getUint32(p, true) !== 0x02014b50) {
          throw new Error('无效的 EPUB：中央目录损坏');
        }
        const method = view.getUint16(p + 10, true);
        const compSize = view.getUint32(p + 20, true);
        const nameLen = view.getUint16(p + 28, true);
        const extraLen = view.getUint16(p + 30, true);
        const commentLen = view.getUint16(p + 32, true);
        const localOffset = view.getUint32(p + 42, true);
        const name = new TextDecoder('utf-8').decode(bytes.subarray(p + 46, p + 46 + nameLen));
        p += 46 + nameLen + extraLen + commentLen;
        if (localOffset + 30 > bytes.length || view.getUint32(localOffset, true) !== 0x04034b50) {
          throw new Error('无效的 EPUB：文件头损坏');
        }
        const lNameLen = view.getUint16(localOffset + 26, true);
        const lExtraLen = view.getUint16(localOffset + 28, true);
        const start = localOffset + 30 + lNameLen + lExtraLen;
        if (start + compSize > bytes.length) throw new Error('无效的 EPUB：文件内容截断');
        files.set(name, { method, data: bytes.subarray(start, start + compSize) });
      }
      return files;
    }

    function normalizeZipPath(path) {
      const parts = [];
      const clean = decodeURIComponent(path.split('#')[0].split('?')[0]).replace(/\\/g, '/');
      for (const part of clean.split('/')) {
        if (!part || part === '.') continue;
        if (part === '..') parts.pop();
        else parts.push(part);
      }
      return parts.join('/');
    }

    async function readZipText(files, path) {
      const entry = files.get(normalizeZipPath(path));
      if (!entry) return null;
      let data = entry.data;
      if (entry.method === 8) data = await inflateRaw(data);
      else if (entry.method !== 0) throw new Error('不支持的 EPUB 压缩方式：' + entry.method);
      return decodeXmlBytes(data);
    }

    function htmlToText(html, fallbackTitle) {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const documentTitle = doc.querySelector('title');
      const junk = doc.querySelectorAll('script, style, nav');
      for (let i = 0; i < junk.length; i++) junk[i].remove();
      const body = doc.body || doc.documentElement;
      const bodyText = (body.textContent || '').replace(/\s+/g, ' ');
      const leadingTrim = bodyText.length - bodyText.trimStart().length;
      const text = bodyText.trim();
      const headings = [];
      const elements = doc.querySelectorAll('h1, h2, h3, h4, h5, h6');
      for (let i = 0; i < elements.length; i++) {
        const title = (elements[i].textContent || '').replace(/\s+/g, ' ').trim();
        if (!title) continue;
        const range = doc.createRange();
        range.selectNodeContents(body);
        range.setEndBefore(elements[i]);
        const prefix = range.toString().replace(/\s+/g, ' ');
        const start = Math.max(0, prefix.length - leadingTrim);
        headings.push({ title, start });
      }
      const title = headings[0]?.title || (documentTitle?.textContent || '').replace(/\s+/g, ' ').trim();
      return { title: title || fallbackTitle, text, headings };
    }

    async function decodeEpub(buffer) {
      const files = await readZip(buffer);
      const containerText = await readZipText(files, 'META-INF/container.xml');
      if (!containerText) throw new Error('无效的 EPUB：缺少 container.xml');
      const cdoc = new DOMParser().parseFromString(containerText, 'application/xml');
      const rootfile = cdoc.querySelector('rootfile');
      const opfPath = rootfile && rootfile.getAttribute('full-path');
      if (!opfPath) throw new Error('无效的 EPUB：缺少 OPF 路径');
      const opfText = await readZipText(files, opfPath);
      if (!opfText) throw new Error('无效的 EPUB：缺少 OPF 文件');
      const odoc = new DOMParser().parseFromString(opfText, 'application/xml');
      const slash = opfPath.lastIndexOf('/');
      const baseDir = slash >= 0 ? opfPath.slice(0, slash + 1) : '';
      const manifest = new Map();
      const items = odoc.querySelectorAll('manifest > item');
      for (let i = 0; i < items.length; i++) {
        const id = items[i].getAttribute('id');
        const href = items[i].getAttribute('href');
        const type = items[i].getAttribute('media-type') || '';
        if (id && href) manifest.set(id, { href, type });
      }
      const bodyParts = [];
      const chapterStarts = [];
      let offset = 0;
      let spineIndex = 0;
      const spine = odoc.querySelectorAll('spine > itemref');
      for (let i = 0; i < spine.length; i++) {
        const item = manifest.get(spine[i].getAttribute('idref'));
        if (!item || !/xhtml|html|xml/.test(item.type)) continue;
        const html = await readZipText(files, baseDir + item.href);
        if (!html) continue;
        const section = htmlToText(html, '第' + (spineIndex + 1) + '章');
        if (!section.text) continue;
        bodyParts.push(section.text);
        if (section.headings.length) {
          for (const heading of section.headings) chapterStarts.push({ title: heading.title, start: offset + heading.start });
        } else {
          chapterStarts.push({ title: section.title, start: offset });
        }
        offset += section.text.length + 2;
        spineIndex++;
      }
      if (!bodyParts.length) throw new Error('EPUB 中没有可读取的正文');
      const text = bodyParts.join('\n\n');
      const chapters = chapterStarts.map((chapter, index) => ({
        ...chapter,
        end: chapterStarts[index + 1]?.start ?? text.length,
      }));
      return { text, encoding: 'EPUB', chapters };
    }

    async function parseBookBuffer(buffer) {
      const head = new Uint8Array(buffer, 0, Math.min(4, buffer.byteLength));
      if (head.length >= 4 && head[0] === 0x50 && head[1] === 0x4b) {
        return decodeEpub(buffer);
      }
      const decoded = decodeBook(buffer);
      const text = decoded.text.replace(/\r\n?/g, '\n');
      return { ...decoded, text, chapters: detectTextChapters(text) };
    }

    function NumberField({ label, value, min, max, onCommit }) {
      const [draft, setDraft] = useState(String(value));
      useEffect(() => {
        setDraft(String(value));
      }, [value]);
      const commit = () => {
        const n = Number(draft);
        if (Number.isFinite(n)) onCommit(Math.max(min, Math.min(max, Math.round(n))));
        else setDraft(String(value));
      };
      return h(
        'label',
        { className: 'sr-field' },
        h('span', { className: 'sr-label' }, label),
        h('input', {
          className: 'sr-input sr-input-num',
          type: 'number',
          min,
          max,
          value: draft,
          onChange: (e) => {
            const v = e.target.value;
            setDraft(v);
            const n = Number(v);
            if (v.trim() !== '' && Number.isFinite(n) && n >= min && n <= max) onCommit(Math.round(n));
          },
          onBlur: commit,
          onKeyDown: (e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              commit();
            }
          },
        }),
      );
    }

    function TextField({ label, value, onCommit }) {
      const [draft, setDraft] = useState(value);
      useEffect(() => {
        setDraft(value);
      }, [value]);
      return h(
        'label',
        { className: 'sr-field' },
        h('span', { className: 'sr-label' }, label),
        h('input', {
          className: 'sr-input',
          type: 'text',
          value: draft,
          onChange: (e) => {
            setDraft(e.target.value);
            onCommit(e.target.value);
          },
          onBlur: () => onCommit(draft),
          onKeyDown: (e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              onCommit(draft);
            }
          },
        }),
      );
    }

    function ShadowReader({ ctx, t, slotProps }) {
      const [, setTick] = useState(0);
      useEffect(() => ctx.locale.subscribe(() => setTick((x) => x + 1)), [ctx]);
      const DocumentPortal =
        slotProps && typeof slotProps.useDocumentPortal === 'function' ? slotProps.useDocumentPortal() : null;

      const [state, commit] = useSharedState();
      const book = useSharedBook(state.currentId);
      const hidden = useUiHidden();
      const [open, setOpen] = useState(false);
      const [searchText, setSearchText] = useState('');
      const [message, setMessage] = useState('');
      const [busyImport, setBusyImport] = useState(false);
      const [confirmDelete, setConfirmDelete] = useState(null);
      const [editingBookId, setEditingBookId] = useState(null);
      const [bookNameDraft, setBookNameDraft] = useState('');
      const [menuPos, setMenuPos] = useState(null);
      const [chaptersOpen, setChaptersOpen] = useState(false);
      const [chapterSearch, setChapterSearch] = useState('');
      const [chapters, setChapters] = useState([]);
      const [chaptersLoading, setChaptersLoading] = useState(false);
      const [chaptersError, setChaptersError] = useState(false);

      const fileInputRef = useRef(null);
      const rootRef = useRef(null);
      const menuRef = useRef(null);
      const lineRef = useRef(null);
      const searchInputRef = useRef(null);
      const mouseHandledRef = useRef(null);
      const stateRef = useRef(state);
      stateRef.current = state;
      const bookRef = useRef(book);
      bookRef.current = book;
      const hiddenRef = useRef(hidden);
      hiddenRef.current = hidden;
      const openRef = useRef(open);
      openRef.current = open;

      useEffect(() => {
        if (book.id === state.currentId && !book.loading && !book.error) markTurn();
      }, [book.id, book.loading, book.error, state.currentId]);

      const currentBook = state.books.find((b) => b.id === state.currentId) || null;
      const settings = state.settings;
      const pageSize = settings.pageSize;
      const patchSettings = useCallback(
        (patch) => {
          commit((prev) => ({
            ...prev,
            settings: sanitizeSettings({ ...prev.settings, ...patch }),
          }));
        },
        [commit],
      );

      useEffect(() => {
        if (!chaptersOpen || !currentBook || !book.hasChapters) return;
        let active = true;
        setChapters([]);
        setChaptersLoading(true);
        setChaptersError(false);
        idbGetChapters(currentBook.id)
          .then((items) => {
            if (!active) return;
            setChapters(items);
            setChaptersLoading(false);
          })
          .catch(() => {
            if (!active) return;
            setChaptersError(true);
            setChaptersLoading(false);
          });
        return () => {
          active = false;
        };
      }, [chaptersOpen, currentBook && currentBook.id, book.id, book.hasChapters]);

      const updateOffset = useCallback(
        (newOffset) => {
          commit((prev) => {
            if (!prev.currentId) return prev;
            const text = bookRef.current.text || '';
            const max = Math.max(0, text.length - 1);
            const clamped = Math.max(0, Math.min(Math.floor(newOffset), max));
            return {
              ...prev,
              books: prev.books.map((b) => (b.id === prev.currentId ? { ...b, offset: clamped } : b)),
            };
          });
        },
        [commit],
      );

      const turnPage = useCallback(
        (dir) => {
          if (hiddenRef.current) setUiHidden(false);
          const current = bookRef.current;
          if (current.loading || current.error || !current.text) return;
          if (current.id !== stateRef.current.currentId) return;
          const cur = stateRef.current.books.find((b) => b.id === stateRef.current.currentId);
          if (!cur) return;
          const offset = cur.offset;
          let next = offset;
          if (dir > 0) {
            const candidate = offset + stateRef.current.settings.pageSize;
            if (candidate >= current.text.length) return;
            next = candidate;
          } else {
            next = Math.max(0, offset - stateRef.current.settings.pageSize);
            if (next === offset) return;
          }
          markTurn();
          updateOffset(next);
        },
        [updateOffset],
      );

      const toggleBoss = useCallback(() => {
        const next = !hiddenRef.current;
        if (next) setOpen(false);
        else markTurn();
        setUiHidden(next);
      }, []);

      useEffect(() => {
        const timer = window.setInterval(() => {
          const secs = stateRef.current.settings.idleSeconds;
          const current = bookRef.current;
          const hasBook =
            !!stateRef.current.currentId &&
            current.id === stateRef.current.currentId &&
            !current.loading &&
            !current.error;
          if (hasBook && secs > 0 && !hiddenRef.current && Date.now() - moduleLastTurn >= secs * 1000) {
            setOpen(false);
            setUiHidden(true);
          }
        }, 1000);
        return () => window.clearInterval(timer);
      }, []);

      useEffect(() => {
        const isEditableEvent = (e) => {
          const path = typeof e.composedPath === 'function' ? e.composedPath() : [e.target];
          for (let i = 0; i < path.length; i++) {
            const el = path[i];
            if (!el || el.nodeType !== 1) continue;
            const tag = el.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable) return true;
          }
          return false;
        };
        const isBlocked = () => document.querySelector('[aria-modal="true"]') !== null;
        const findKeyAction = (e) => {
          const sc = stateRef.current.settings.shortcuts;
          for (let i = 0; i < SHORTCUT_ACTIONS.length; i++) {
            const binding = sc[SHORTCUT_ACTIONS[i]];
            if (keyMatches(binding, e)) return { action: SHORTCUT_ACTIONS[i], binding };
          }
          return null;
        };
        const findMouseAction = (e) => {
          const sc = stateRef.current.settings.shortcuts;
          for (let i = 0; i < SHORTCUT_ACTIONS.length; i++) {
            const binding = sc[SHORTCUT_ACTIONS[i]];
            if (mouseMatches(binding, e)) return { action: SHORTCUT_ACTIONS[i], binding };
          }
          return null;
        };
        const runAction = (action) => {
          if (action === 'prev') turnPage(-1);
          else if (action === 'next') turnPage(1);
          else if (action === 'boss') toggleBoss();
        };
        const onKey = (e) => {
          if (shortcutRecording || e.defaultPrevented || e.isComposing) return;
          if (isBlocked()) return;
          const match = findKeyAction(e);
          if (!match) return;
          if (isEditableEvent(e) && !bindingHasPrimaryModifier(match.binding)) return;
          e.preventDefault();
          if (match.action === 'boss' && e.repeat) return;
          runAction(match.action);
        };
        const onMouseDown = (e) => {
          if (shortcutRecording || isBlocked()) return;
          if (e.button < 0 || e.button > 4) return;
          const match = findMouseAction(e);
          if (!match) return;
          e.preventDefault();
          e.stopPropagation();
          mouseHandledRef.current = { button: e.button, at: Date.now() };
          runAction(match.action);
        };
        const onMouseSuppress = (e) => {
          const handled = mouseHandledRef.current;
          if (!handled || handled.button !== e.button || Date.now() - handled.at > 1000) return;
          e.preventDefault();
          e.stopPropagation();
          if (e.type === 'auxclick' || e.type === 'click') mouseHandledRef.current = null;
        };
        window.addEventListener('keydown', onKey);
        window.addEventListener('mousedown', onMouseDown, true);
        window.addEventListener('mouseup', onMouseSuppress, true);
        window.addEventListener('auxclick', onMouseSuppress, true);
        window.addEventListener('contextmenu', onMouseSuppress, true);
        window.addEventListener('click', onMouseSuppress, true);
        window.addEventListener('dblclick', onMouseSuppress, true);
        return () => {
          window.removeEventListener('keydown', onKey);
          window.removeEventListener('mousedown', onMouseDown, true);
          window.removeEventListener('mouseup', onMouseSuppress, true);
          window.removeEventListener('auxclick', onMouseSuppress, true);
          window.removeEventListener('contextmenu', onMouseSuppress, true);
          window.removeEventListener('click', onMouseSuppress, true);
          window.removeEventListener('dblclick', onMouseSuppress, true);
        };
      }, [turnPage, toggleBoss]);

      useEffect(() => {
        if (!open) {
          setConfirmDelete(null);
          setEditingBookId(null);
          setBookNameDraft('');
          return;
        }
        const onEsc = (e) => {
          if (e.key === 'Escape' && !shortcutRecording) {
            e.preventDefault();
            e.stopPropagation();
            if (editingBookId !== null) {
              setEditingBookId(null);
              setBookNameDraft('');
              return;
            }
            setOpen(false);
          }
        };
        document.addEventListener('keydown', onEsc, true);
        const focusTimer = window.setTimeout(() => {
          if (searchInputRef.current) searchInputRef.current.focus();
        }, 0);
        return () => {
          document.removeEventListener('keydown', onEsc, true);
          window.clearTimeout(focusTimer);
        };
      }, [open, editingBookId]);

      useEffect(() => {
        if (!open) return;
        const onDown = (e) => {
          if (shortcutRecording) return;
          const inRoot = rootRef.current && rootRef.current.contains(e.target);
          const inMenu = menuRef.current && menuRef.current.contains(e.target);
          if (!inRoot && !inMenu) setOpen(false);
        };
        const onResize = () => setOpen(false);
        document.addEventListener('pointerdown', onDown, true);
        window.addEventListener('resize', onResize);
        return () => {
          document.removeEventListener('pointerdown', onDown, true);
          window.removeEventListener('resize', onResize);
        };
      }, [open]);

      const onPickFile = useCallback(() => {
        setMessage('');
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
          fileInputRef.current.click();
        }
      }, []);

      const onFileChosen = useCallback(
        async (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          setBusyImport(true);
          setMessage(t('importing'));
          try {
            const buf = await file.arrayBuffer();
            const decoded = await parseBookBuffer(buf);
            const text = decoded.text.replace(/\r\n?/g, '\n');
            if (!text.trim()) throw new Error(t('emptyFile'));
            const id = 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
            const name = (file.name || 'book.txt').replace(/\.(txt|epub)$/i, '') || 'book';
            await idbPut({
              id,
              name,
              text,
              encoding: decoded.encoding,
              hasChapters: !!(decoded.chapters && decoded.chapters.length),
              size: file.size,
            });
            if (decoded.chapters && decoded.chapters.length) await idbPutChapters(id, decoded.chapters);
            commit((prev) => ({
              ...prev,
              books: [...prev.books, { id, name, size: file.size, offset: 0 }],
              currentId: id,
            }));
            setChaptersOpen(false);
            setChapters([]);
            markTurn();
            setMessage('');
            setOpen(false);
            setUiHidden(false);
          } catch (err) {
            setMessage(t('importFailed', { error: (err && err.message) || String(err) }));
          } finally {
            setBusyImport(false);
          }
        },
        [commit, t],
      );

      const selectBook = useCallback(
        (id) => {
          commit((prev) => ({ ...prev, currentId: id }));
          setChaptersOpen(false);
          setChapters([]);
          markTurn();
          setMessage('');
          setConfirmDelete(null);
        },
        [commit],
      );

      const deleteBook = useCallback(
        (id) => {
          setChaptersOpen(false);
          setChapters([]);
          idbDelete(id).catch(() => {});
          commit((prev) => {
            const books = prev.books.filter((b) => b.id !== id);
            let currentId = prev.currentId;
            if (currentId === id) currentId = books.length ? books[0].id : null;
            return { ...prev, books, currentId };
          });
        },
        [commit],
      );

      const saveBookName = useCallback(
        (id) => {
          const name = bookNameDraft.trim();
          if (!name) {
            setMessage(t('nameRequired'));
            return;
          }
          commit((prev) => ({
            ...prev,
            books: prev.books.map((book) => (book.id === id ? { ...book, name } : book)),
          }));
          setEditingBookId(null);
          setBookNameDraft('');
          setMessage('');
        },
        [bookNameDraft, commit, t],
      );

      const runSearch = useCallback(
        (dir) => {
          const backward = dir < 0;
          const current = bookRef.current;
          if (stateRef.current.currentId && (current.id !== stateRef.current.currentId || current.loading)) {
            setMessage(t('loading'));
            return;
          }
          const text = current.text || '';
          const cur = stateRef.current.books.find((b) => b.id === stateRef.current.currentId);
          if (!text || !cur) {
            setMessage(t('noBook'));
            return;
          }
          const q = searchText.trim();
          if (!q) {
            setMessage(t('searchEmpty'));
            return;
          }
          const pct = /^(\d+(?:\.\d+)?)\s*%$/.exec(q);
          if (pct) {
            const p = Math.max(0, Math.min(100, parseFloat(pct[1])));
            const target = Math.floor((p / 100) * Math.max(0, text.length - 1));
            updateOffset(target);
            setMessage(t('jumped', { percent: Math.round(p) }));
            return;
          }
          const hay = current.lower || text.toLowerCase();
          const needle = q.toLowerCase();
          let idx = backward
            ? hay.lastIndexOf(needle, Math.max(0, cur.offset - 1))
            : hay.indexOf(needle, cur.offset + 1);
          let wrapped = false;
          if (idx < 0) {
            idx = backward ? hay.lastIndexOf(needle) : hay.indexOf(needle);
            wrapped = idx >= 0;
          }
          if (idx < 0) {
            setMessage(t(backward ? 'notFoundBack' : 'notFound'));
            return;
          }
          updateOffset(idx);
          setMessage(wrapped ? t(backward ? 'foundWrapBack' : 'foundWrap') : t('found'));
        },
        [searchText, t, updateOffset],
      );

      const maxStart = Math.max(0, book.text.length - 1);
      const safeOffset = currentBook ? Math.min(currentBook.offset, maxStart) : 0;
      const percent = book.text.length > 0 ? Math.min(100, Math.round((safeOffset / book.text.length) * 100)) : 0;
      const rawPage = book.text ? book.text.slice(safeOffset, safeOffset + pageSize) : '';
      const pageDisplay = rawPage.replace(/\s+/g, ' ').trim();
      const activeChapterIndex = chapters.findIndex((chapter) => safeOffset >= chapter.start && safeOffset < chapter.end);
      const chapterQuery = chapterSearch.trim().toLocaleLowerCase();
      const filteredChapters = chaptersOpen
        ? chapters
            .map((chapter, index) => ({ chapter, index }))
            .filter(({ chapter }) => !chapterQuery || chapter.title.toLocaleLowerCase().includes(chapterQuery))
        : [];
      const lineText = hidden
        ? settings.bossText
        : book.error && currentBook
          ? t('loadFailed')
          : currentBook
            ? pageDisplay || (book.loading ? t('loading') : settings.bossText)
            : t('emptyHint');

      const toggleMenu = useCallback(() => {
        if (openRef.current) {
          setOpen(false);
          return;
        }
        const el = lineRef.current;
        if (el) {
          const r = el.getBoundingClientRect();
          const width = Math.min(340, window.innerWidth - 24);
          const left = Math.max(12, Math.min(r.right - width, window.innerWidth - width - 12));
          const spaceAbove = r.top - 12;
          const placeAbove = spaceAbove >= 260;
          const maxHeight = Math.max(180, Math.min(560, placeAbove ? spaceAbove : window.innerHeight - r.bottom - 12));
          setMenuPos(
            placeAbove
              ? { left, width, maxHeight, bottom: window.innerHeight - r.top + 6 }
              : { left, width, maxHeight, top: r.bottom + 6 },
          );
        }
        setOpen(true);
      }, []);

      const onLineClick = useCallback(() => {
        if (!stateRef.current.settings.popupEnabled) return;
        setMessage('');
        toggleMenu();
      }, [toggleMenu]);

      const menuStyle = menuPos
        ? {
            position: 'fixed',
            zIndex: 2147483000,
            left: menuPos.left + 'px',
            width: menuPos.width + 'px',
            maxHeight: menuPos.maxHeight + 'px',
            ...(menuPos.bottom != null ? { bottom: menuPos.bottom + 'px' } : { top: menuPos.top + 'px' }),
          }
        : null;

      const menuBody = open && menuStyle
          ? h(
              'div',
              {
                ref: menuRef,
                className: 'sr-menu',
                style: menuStyle,
                role: 'dialog',
                'aria-label': t('appName'),
              },
              h(
                'div',
                { className: 'sr-menu-head' },
                h('strong', { className: 'sr-title' }, t('appName')),
                h(
                  'button',
                  {
                    className: 'sr-icon-btn',
                    type: 'button',
                    onClick: () => setOpen(false),
                    'aria-label': t('close'),
                  },
                  '×',
                ),
              ),
              h(
                'div',
                { className: 'sr-section' },
                h(NumberField, {
                  label: t('pageSize'),
                  value: settings.pageSize,
                  min: 5,
                  max: 200,
                  onCommit: (value) => patchSettings({ pageSize: value }),
                }),
              ),
              h(
                'div',
                { className: 'sr-section' },
                h(
                  'div',
                  { className: 'sr-row' },
                  h(
                    'button',
                    {
                      className: 'sr-btn sr-btn-primary',
                      type: 'button',
                      disabled: busyImport,
                      onClick: onPickFile,
                    },
                    busyImport ? t('importing') : t('addBook'),
                  ),
                  h('input', {
                    ref: fileInputRef,
                    type: 'file',
                    accept: '.txt,.epub,text/plain,application/epub+zip',
                    style: { display: 'none' },
                    onChange: onFileChosen,
                  }),
                ),
                message ? h('div', { className: 'sr-msg', role: 'status' }, message) : null,
              ),
              h(
                'div',
                { className: 'sr-section' },
                h('div', { className: 'sr-section-title' }, t('books')),
                state.books.length === 0
                  ? h('div', { className: 'sr-empty' }, t('noBooks'))
                  : h(
                      'div',
                      { className: 'sr-book-list' },
                      state.books.map((b) => {
                        const isCur = b.id === state.currentId;
                        return h(
                          'div',
                          { key: b.id, className: 'sr-book-row' + (isCur ? ' sr-book-current' : '') },
                          editingBookId === b.id
                            ? h('input', {
                                className: 'sr-input sr-book-name-input',
                                type: 'text',
                                value: bookNameDraft,
                                autoFocus: true,
                                'aria-label': t('rename'),
                                onChange: (e) => setBookNameDraft(e.target.value),
                                onKeyDown: (e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    saveBookName(b.id);
                                  } else if (e.key === 'Escape') {
                                    e.preventDefault();
                                    setEditingBookId(null);
                                    setBookNameDraft('');
                                  }
                                },
                              })
                            : h(
                                'button',
                                {
                                  className: 'sr-book-btn',
                                  type: 'button',
                                  onClick: () => selectBook(b.id),
                                  title: b.name,
                                },
                                h('span', { className: 'sr-book-name' }, b.name),
                                isCur ? h('span', { className: 'sr-badge' }, percent + '%') : null,
                              ),
                          h(
                            'div',
                            { className: 'sr-book-actions' },
                            editingBookId === b.id
                              ? h(
                                  React.Fragment,
                                  null,
                                  h(
                                    'button',
                                    {
                                      className: 'sr-btn sr-book-action',
                                      type: 'button',
                                      onClick: () => saveBookName(b.id),
                                    },
                                    t('save'),
                                  ),
                                  h(
                                    'button',
                                    {
                                      className: 'sr-btn sr-book-action',
                                      type: 'button',
                                      onClick: () => {
                                        setEditingBookId(null);
                                        setBookNameDraft('');
                                      },
                                    },
                                    t('cancel'),
                                  ),
                                )
                              : h(
                                  'button',
                                  {
                                    className: 'sr-link-danger',
                                    type: 'button',
                                    onClick: () => {
                                      setConfirmDelete(null);
                                      setEditingBookId(b.id);
                                      setBookNameDraft(b.name);
                                    },
                                  },
                                  t('rename'),
                                ),
                            editingBookId === b.id
                              ? null
                              : h(
                                  'button',
                                  {
                                    className: 'sr-link-danger',
                                    type: 'button',
                                    onClick: () => {
                                      if (confirmDelete === b.id) {
                                        setConfirmDelete(null);
                                        deleteBook(b.id);
                                      } else {
                                        setConfirmDelete(b.id);
                                      }
                                    },
                                  },
                                  confirmDelete === b.id ? t('confirmDelete') : t('delete'),
                                ),
                          ),
                        );
                      }),
                    ),
              ),
              currentBook && book.hasChapters
                ? h(
                    'div',
                    { className: 'sr-section' },
                    h(
                      'button',
                      {
                        className: 'sr-btn',
                        type: 'button',
                        'aria-expanded': chaptersOpen,
                        disabled: book.loading,
                        onClick: () => {
                          setChapterSearch('');
                          setChaptersOpen((value) => !value);
                        },
                      },
                      chaptersOpen ? t('chaptersHide') : t('chaptersShow'),
                    ),
                    chaptersOpen
                      ? h(
                          'div',
                          { className: 'sr-chapter-picker' },
                          chaptersLoading
                            ? h('div', { className: 'sr-empty', role: 'status' }, t('chaptersLoading'))
                            : chaptersError
                              ? h('div', { className: 'sr-empty', role: 'status' }, t('chaptersError'))
                              : chapters.length === 0
                                ? h('div', { className: 'sr-empty' }, t('chaptersEmpty'))
                                : h(
                                    React.Fragment,
                                    null,
                                    h('input', {
                                      className: 'sr-input',
                                      type: 'search',
                                      value: chapterSearch,
                                      placeholder: t('chapterSearchPlaceholder'),
                                      onChange: (e) => setChapterSearch(e.target.value),
                                      'aria-label': t('chapterSearchPlaceholder'),
                                    }),
                                    filteredChapters.length === 0
                                      ? h('div', { className: 'sr-empty' }, t('chapterNoMatch'))
                                      : h(
                                          'select',
                                          {
                                            className: 'sr-input sr-chapter-select',
                                            value: activeChapterIndex >= 0 && filteredChapters.some(({ index }) => index === activeChapterIndex)
                                              ? String(activeChapterIndex)
                                              : '',
                                            onChange: (e) => {
                                              const chapter = chapters[Number(e.target.value)];
                                              if (!chapter) return;
                                              markTurn();
                                              setUiHidden(false);
                                              updateOffset(chapter.start);
                                              setMessage(t('chapterJumped', { title: chapter.title }));
                                            },
                                            'aria-label': t('chaptersShow'),
                                          },
                                          h('option', { value: '', disabled: true }, t('chapterSelectPlaceholder')),
                                          filteredChapters.map(({ chapter, index }) =>
                                            h('option', { key: index, value: String(index) }, chapter.title),
                                          ),
                                        ),
                                  ),
                        )
                      : null,
                  )
                : null,
              h(
                'div',
                { className: 'sr-section' },
                h(
                  'div',
                  { className: 'sr-search-row' },
                  h('input', {
                    ref: searchInputRef,
                    className: 'sr-input',
                    type: 'text',
                    value: searchText,
                    placeholder: t('searchPlaceholder'),
                    onChange: (e) => setSearchText(e.target.value),
                    onKeyDown: (e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        runSearch(e.shiftKey ? -1 : 1);
                      }
                    },
                  }),
                  h('button', { className: 'sr-btn', type: 'button', onClick: () => runSearch(-1) }, t('searchPrev')),
                  h('button', { className: 'sr-btn', type: 'button', onClick: () => runSearch(1) }, t('searchNext')),
                ),
              ),
            )
          : null;

      const menu = menuBody ? (DocumentPortal ? h(DocumentPortal, null, menuBody) : menuBody) : null;

      return h(
        'div',
        { ref: rootRef, className: 'sr-dock' },
        h(
          'button',
          {
            ref: lineRef,
            className: 'sr-line',
            type: 'button',
            title: hidden ? undefined : t('appName'),
            'aria-label': hidden ? undefined : t('appName'),
            'aria-haspopup': 'dialog',
            'aria-expanded': open,
            style: {
              color: settings.textColor,
              opacity: 1,
              maxWidth: 'min(calc(' + (pageSize * 2 + 2) + 'ch + 8px), 55vw, 640px)',
              pointerEvents: !settings.popupEnabled ? 'none' : 'auto',
            },
            onClick: onLineClick,
            tabIndex: -1,
          },
          lineText || ' ',
        ),
        menu,
      );
    }

    function ShadowReaderSettings({ ctx, t }) {
      const [, setTick] = useState(0);
      useEffect(() => ctx.locale.subscribe(() => setTick((x) => x + 1)), [ctx]);

      const [state, commit] = useSharedState();
      const settings = state.settings;
      const [recording, setRecording] = useState(null);
      const [colorDraft, setColorDraft] = useState(settings.customColor);
      const recordingRef = useRef(recording);
      recordingRef.current = recording;
      const settingsRef = useRef(settings);
      settingsRef.current = settings;
      const mouseHandledRef = useRef(null);

      useEffect(() => {
        setColorDraft(settings.customColor);
      }, [settings.customColor]);

      const patchSettings = useCallback(
        (patch) => {
          commit((prev) => ({
            ...prev,
            settings: sanitizeSettings({ ...prev.settings, ...patch }),
          }));
        },
        [commit],
      );

      useEffect(() => {
        if (!recording) {
          shortcutRecording = false;
          return;
        }
        shortcutRecording = true;
        const action = recording;
        const onKey = (e) => {
          if (e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            setRecording(null);
            return;
          }
          e.preventDefault();
          e.stopPropagation();
          if (e.repeat) return;
          const code = e.code || e.key || '';
          if (!code || isModifierCode(code)) return;
          const combo = comboFromKeyEvent(e);
          patchSettings({ shortcuts: { ...settingsRef.current.shortcuts, [action]: combo } });
          setRecording(null);
        };
        const onMouseDown = (e) => {
          if (e.button < 0 || e.button > 4) return;
          const hasModifier = e.ctrlKey || e.altKey || e.shiftKey || e.metaKey;
          if (e.button === 0 && !hasModifier) return;
          e.preventDefault();
          e.stopPropagation();
          mouseHandledRef.current = { button: e.button, at: Date.now() };
          patchSettings({ shortcuts: { ...settingsRef.current.shortcuts, [action]: comboFromMouseEvent(e) } });
          setRecording(null);
        };
        const onMouseSuppress = (e) => {
          const handled = mouseHandledRef.current;
          if (handled && handled.button === e.button && Date.now() - handled.at < 1000) {
            e.preventDefault();
            e.stopPropagation();
          }
          if (e.button === 0 && e.ctrlKey) {
            e.preventDefault();
            e.stopPropagation();
          }
        };
        window.addEventListener('keydown', onKey, true);
        window.addEventListener('mousedown', onMouseDown, true);
        window.addEventListener('mouseup', onMouseSuppress, true);
        window.addEventListener('auxclick', onMouseSuppress, true);
        window.addEventListener('contextmenu', onMouseSuppress, true);
        window.addEventListener('click', onMouseSuppress, true);
        window.addEventListener('dblclick', onMouseSuppress, true);
        return () => {
          shortcutRecording = false;
          window.removeEventListener('keydown', onKey, true);
          window.removeEventListener('mousedown', onMouseDown, true);
          window.removeEventListener('mouseup', onMouseSuppress, true);
          window.removeEventListener('auxclick', onMouseSuppress, true);
          window.removeEventListener('contextmenu', onMouseSuppress, true);
          window.removeEventListener('click', onMouseSuppress, true);
          window.removeEventListener('dblclick', onMouseSuppress, true);
        };
      }, [recording, patchSettings]);

      const onCustomColor = (value) => {
        setColorDraft(value);
        const v = value.trim();
        if (isValidColor(v)) patchSettings({ textColor: v, customColor: v, colorMode: 'custom' });
      };
      const customHex = hexColorOf(settings.customColor);

      return h(
        'div',
        { className: 'sr-page' },
        h(
          'div',
          { className: 'sr-card' },
          h('div', { className: 'sr-card-title' }, t('readingSection')),
          h(
            'div',
            { className: 'sr-settings-grid' },
            h(NumberField, {
              label: t('pageSize'),
              value: settings.pageSize,
              min: 5,
              max: 200,
              onCommit: (v) => patchSettings({ pageSize: v }),
            }),
            h('div', { className: 'sr-hint' }, t('pageSizeHint')),
            h(NumberField, {
              label: t('idleSeconds'),
              value: settings.idleSeconds,
              min: 0,
              max: 3600,
              onCommit: (v) => patchSettings({ idleSeconds: v }),
            }),
            h(TextField, {
              label: t('bossText'),
              value: settings.bossText,
              onCommit: (v) => patchSettings({ bossText: v }),
            }),
            h(
              'label',
              { className: 'sr-field' },
              h('span', { className: 'sr-label' }, t('popupEnabled')),
              h('input', {
                className: 'sr-checkbox',
                type: 'checkbox',
                checked: settings.popupEnabled,
                onChange: (e) => patchSettings({ popupEnabled: e.target.checked }),
              }),
            ),
          ),
        ),
        h(
          'div',
          { className: 'sr-card' },
          h('div', { className: 'sr-card-title' }, t('colorSection')),
          h(
            'div',
            { className: 'sr-color-row' },
            COLOR_PRESETS.map((preset) =>
              h(
                'button',
                {
                  key: preset.key,
                  type: 'button',
                  className: 'sr-swatch' + (settings.colorMode === preset.key ? ' sr-swatch-active' : ''),
                  onClick: () => patchSettings({ textColor: preset.value, colorMode: preset.key }),
                },
                h('span', { className: 'sr-swatch-dot', style: { background: preset.value } }),
                h('span', null, t(preset.key)),
              ),
            ),
            h(
              'button',
              {
                key: 'colorCustom',
                type: 'button',
                className: 'sr-swatch' + (settings.colorMode === 'custom' ? ' sr-swatch-active' : ''),
                onClick: () => patchSettings({ textColor: settings.customColor, colorMode: 'custom' }),
              },
              h('span', { className: 'sr-swatch-dot', style: { background: settings.customColor } }),
              h('span', null, t('colorCustom')),
            ),
          ),
          h(
            'div',
            { className: 'sr-color-custom' },
            customHex
              ? h('input', {
                  className: 'sr-color-input',
                  type: 'color',
                  value: customHex,
                  onChange: (e) =>
                    patchSettings({
                      textColor: e.target.value,
                      customColor: e.target.value,
                      colorMode: 'custom',
                    }),
                  'aria-label': t('colorCustom'),
                })
              : h('span', { className: 'sr-hint' }, t('colorPickerHexOnly')),
            h('input', {
              className: 'sr-input',
              type: 'text',
              value: colorDraft,
              placeholder: 'var(--dsw-alias-label-secondary) / #888888',
              onChange: (e) => onCustomColor(e.target.value),
              onBlur: () => setColorDraft(settings.customColor),
              onKeyDown: (e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  onCustomColor(colorDraft);
                }
              },
            }),
          ),
          h('div', { className: 'sr-hint' }, t('colorHint')),
          h('div', { className: 'sr-color-preview', style: { color: settings.textColor } }, t('colorPreview')),
        ),
        h(
          'div',
          { className: 'sr-card' },
          h('div', { className: 'sr-card-title' }, t('shortcuts')),
          h(
            'div',
            { className: 'sr-settings-grid' },
            SHORTCUT_ACTIONS.map((action) => {
              const binding = settings.shortcuts[action];
              const isRec = recording === action;
              const actionLabel =
                action === 'prev' ? t('shortcutPrev') : action === 'next' ? t('shortcutNext') : t('shortcutBoss');
              return h(
                'div',
                { key: action, className: 'sr-shortcut-row' },
                h('span', { className: 'sr-shortcut-name' }, actionLabel),
                h('span', { className: 'sr-shortcut-key' }, isRec ? t('recording') : formatBinding(binding, t)),
                h(
                  'button',
                  {
                    className: 'sr-btn sr-shortcut-btn' + (isRec ? ' sr-btn-recording' : ''),
                    type: 'button',
                    onClick: () => setRecording(isRec ? null : action),
                  },
                  isRec ? t('cancel') : t('record'),
                ),
                h(
                  'button',
                  {
                    className: 'sr-btn sr-shortcut-btn',
                    type: 'button',
                    onClick: () =>
                      patchSettings({
                        shortcuts: { ...settingsRef.current.shortcuts, [action]: DEFAULT_SHORTCUTS[action] },
                      }),
                  },
                  t('reset'),
                ),
                h(
                  'button',
                  {
                    className: 'sr-btn sr-shortcut-btn',
                    type: 'button',
                    onClick: () =>
                      patchSettings({
                        shortcuts: { ...settingsRef.current.shortcuts, [action]: '' },
                      }),
                  },
                  t('clear'),
                ),
              );
            }),
          ),
          h('div', { className: 'sr-hint' }, t('shortcutsHint')),
        ),
        h('div', { className: 'sr-hint' }, t('storageHint')),
      );
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'shadow-reader: dictionaries');
        const t = ctx.locale.bind(NS);
        ctx.effect(() => {
          const style = document.createElement('style');
          style.textContent = CSS_TEXT;
          document.head.appendChild(style);
          return () => {
            style.remove();
          };
        }, 'shadow-reader: styles');
        ctx.slots.inject('conversation.input.left', () =>
          ctx.slots.register(
            { name: 'conversation.input.left', id: 'shadow-reader', order: 9999, locale: NS },
            function ShadowReaderSlot(props) {
              return h(ShadowReader, { ctx, t, slotProps: props });
            },
          ),
        );
        ctx.slots.inject('settings.section', () =>
          ctx.slots.register(
            {
              name: 'settings.section',
              id: 'shadow-reader',
              order: 60,
              label: () => t('settingsNav'),
              locale: NS,
              inject: () => ({ t }),
            },
            function ShadowReaderSettingsSlot() {
              return h(ShadowReaderSettings, { ctx, t });
            },
          ),
        );
      },
    };
  },
});
