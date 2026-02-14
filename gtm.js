// إصدار مجاني بالكامل - بدون أي قيود أو مدفوعات
// Google Tag Manager Container - Free Version
// Version: 69 (تم تعديله للإصدار المجاني)

(function() {
  // ==================== الإعدادات الأساسية ====================
  const data = {
    "resource": {
      "version": "69",
      "macros": [],
      "tags": [],
      "predicates": [],
      "rules": []
    },
    "runtime": [],
    "entities": {},
    "blob": {
      "1": "69",
      "5": "GTM-FREE-VERSION",
      "10": "GTM-FREE-VERSION",
      "20": "",
      "21": "www.googletagmanager.com"
    },
    "permissions": {},
    "security_groups": {}
  };

  // ==================== المتغيرات الأساسية ====================
  const w = window;
  const d = document;
  const n = navigator;
  const dataLayer = w.dataLayer || [];
  const containerId = 'GTM-FREE-VERSION';
  
  // ==================== أدوات مساعدة ====================
  const getType = (value) => {
    if (value === null) return 'null';
    if (value === undefined) return 'undefined';
    if (Array.isArray(value)) return 'array';
    return typeof value;
  };

  const makeString = (value) => {
    if (value === null) return 'null';
    if (value === undefined) return 'undefined';
    return String(value);
  };

  const makeNumber = (value) => {
    const num = Number(value);
    return isNaN(num) ? 0 : num;
  };

  const makeBoolean = (value) => {
    if (value === 'false' || value === '0' || value === false) return false;
    return Boolean(value);
  };

  // ==================== معالجة URL ====================
  const parseUrl = (url) => {
    try {
      const a = d.createElement('a');
      a.href = url || w.location.href;
      return {
        href: a.href,
        protocol: a.protocol.replace(':', ''),
        host: a.hostname,
        port: a.port,
        path: a.pathname,
        query: a.search.replace('?', ''),
        hash: a.hash.replace('#', ''),
        origin: a.origin
      };
    } catch (e) {
      return {
        href: '',
        protocol: '',
        host: '',
        port: '',
        path: '',
        query: '',
        hash: '',
        origin: ''
      };
    }
  };

  const getUrlParameter = (name, url) => {
    const parsed = parseUrl(url);
    if (!parsed.query) return '';
    
    const params = new URLSearchParams(parsed.query);
    return params.get(name) || '';
  };

  // ==================== معالجة الكوكيز ====================
  const getCookie = (name) => {
    const match = d.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    return match ? decodeURIComponent(match[2]) : '';
  };

  const setCookie = (name, value, days = 30) => {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = 'expires=' + date.toUTCString();
    d.cookie = name + '=' + encodeURIComponent(value) + ';' + expires + ';path=/';
  };

  // ==================== Local Storage ====================
  const getLocalStorage = (key) => {
    try {
      return localStorage.getItem(key) || '';
    } catch (e) {
      return '';
    }
  };

  const setLocalStorage = (key, value) => {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (e) {
      return false;
    }
  };

  // ==================== الأحداث الأساسية ====================
  const pushToDataLayer = (event) => {
    dataLayer.push(event);
    return dataLayer.length;
  };

  const addEventListener = (element, event, handler) => {
    if (element && element.addEventListener) {
      element.addEventListener(event, handler);
      return true;
    }
    return false;
  };

  // ==================== أدوات تحليل الصفحة ====================
  const getPageTitle = () => d.title || '';
  
  const getPageUrl = () => w.location.href;
  
  const getReferrer = () => d.referrer || '';
  
  const getUserAgent = () => n.userAgent || '';
  
  const getScreenResolution = () => {
    const s = w.screen;
    return (s && s.width && s.height) ? s.width + 'x' + s.height : '';
  };

  const getViewportSize = () => {
    const ww = w.innerWidth || d.documentElement.clientWidth || 0;
    const wh = w.innerHeight || d.documentElement.clientHeight || 0;
    return ww + 'x' + wh;
  };

  const getScrollDepth = () => {
    const scrollTop = w.pageYOffset || d.documentElement.scrollTop || 0;
    const docHeight = d.documentElement.scrollHeight - (w.innerHeight || d.documentElement.clientHeight);
    return docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0;
  };

  // ==================== أدوات الروابط ====================
  const isExternalLink = (url) => {
    if (!url) return false;
    const currentHost = w.location.hostname;
    const linkHost = parseUrl(url).host;
    return linkHost && linkHost !== currentHost;
  };

  const isDownloadLink = (url) => {
    if (!url) return false;
    const extensions = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'zip', 'rar', '7z', 'exe', 'apk', 'dmg', 'iso', 'mp3', 'mp4', 'avi', 'mov', 'wmv'];
    const ext = url.split('.').pop().toLowerCase().split('?')[0];
    return extensions.includes(ext);
  };

  const isMailtoLink = (url) => url && url.startsWith('mailto:');
  
  const isTelLink = (url) => url && url.startsWith('tel:');

  // ==================== أدوات العناصر ====================
  const getElementText = (element) => {
    if (!element) return '';
    return element.innerText || element.textContent || '';
  };

  const getElementId = (element) => element?.id || '';
  
  const getElementClasses = (element) => element?.className || '';

  const getElementHref = (element) => element?.href || '';

  // ==================== الماكرو الأساسي ====================
  const macro = (name, defaultValue = '') => {
    const macros = {
      // ماكرو User Agent
      'navigator.userAgent': getUserAgent(),
      
      // ماكرو URL
      'url': getPageUrl(),
      'pageUrl': getPageUrl(),
      'referrer': getReferrer(),
      'host': parseUrl().host,
      'path': parseUrl().path,
      'query': parseUrl().query,
      
      // ماكرو الصفحة
      'pageTitle': getPageTitle(),
      'screenResolution': getScreenResolution(),
      'viewportSize': getViewportSize(),
      'scrollDepth': getScrollDepth(),
      
      // ماكرو الوقت
      'timestamp': Date.now(),
      'timestampISO': new Date().toISOString(),
      
      // ماكرو عشوائي
      'random': Math.random(),
      'randomString': Math.random().toString(36).substring(2, 15),
      
      // ماكرو أدوات
      'isMobile': /Mobile|Android|iPhone|iPad|iPod/i.test(getUserAgent()),
      'isTablet': /Tablet|iPad/i.test(getUserAgent()),
      'language': n.language || n.userLanguage || '',
      'platform': n.platform || '',
      'cookieEnabled': n.cookieEnabled || false,
      'doNotTrack': n.doNotTrack || w.doNotTrack || '',
      
      // ماكرو الكوكيز
      '_ga': getCookie('_ga'),
      '_gid': getCookie('_gid'),
      '_fbp': getCookie('_fbp'),
      
      // ماكرو Local Storage
      'localStorage.test': getLocalStorage('test'),
      
      // ماكرو متغيرات الـ dataLayer
      'event': '',
      'eventModel': '',
      'gtm.element': '',
      'gtm.elementUrl': '',
      'gtm.elementId': '',
      'gtm.elementClasses': '',
      'gtm.elementTarget': '',
      'gtm.elementText': ''
    };
    
    return macros[name] !== undefined ? macros[name] : defaultValue;
  };

  // ==================== التاج الأساسي ====================
  const tag = {
    // تاج الـ Page View
    pageView: (eventData = {}) => {
      pushToDataLayer({
        event: 'page_view',
        pageTitle: macro('pageTitle'),
        pageUrl: macro('pageUrl'),
        pageHost: macro('host'),
        pagePath: macro('path'),
        referrer: macro('referrer'),
        screenResolution: macro('screenResolution'),
        viewportSize: macro('viewportSize'),
        timestamp: macro('timestamp'),
        ...eventData
      });
    },
    
    // تاج الـ Click
    click: (element, eventData = {}) => {
      if (!element) return;
      
      const tagName = element.tagName?.toLowerCase() || '';
      const elementUrl = getElementHref(element);
      
      pushToDataLayer({
        event: 'click',
        elementId: getElementId(element),
        elementClasses: getElementClasses(element),
        elementText: getElementText(element).substring(0, 100),
        elementUrl: elementUrl,
        elementTag: tagName,
        isExternal: isExternalLink(elementUrl),
        isDownload: isDownloadLink(elementUrl),
        isMailto: isMailtoLink(elementUrl),
        isTel: isTelLink(elementUrl),
        pageUrl: macro('pageUrl'),
        ...eventData
      });
      
      // تاج إضافي للروابط الخارجية
      if (isExternalLink(elementUrl)) {
        pushToDataLayer({
          event: 'outbound_click',
          linkUrl: elementUrl,
          linkText: getElementText(element).substring(0, 100),
          pageUrl: macro('pageUrl')
        });
      }
      
      // تاج إضافي لروابط التحميل
      if (isDownloadLink(elementUrl)) {
        pushToDataLayer({
          event: 'file_download',
          fileUrl: elementUrl,
          fileName: elementUrl.split('/').pop()?.split('?')[0] || '',
          pageUrl: macro('pageUrl')
        });
      }
    },
    
    // تاج الـ Scroll
    scroll: (threshold = 25) => {
      const depth = macro('scrollDepth');
      
      // تتبع عند كل 25%
      if (depth >= threshold && depth < threshold + 25) {
        pushToDataLayer({
          event: 'scroll_depth',
          scrollDepth: depth,
          scrollThreshold: threshold,
          pageUrl: macro('pageUrl')
        });
      }
      
      // تتبع عند 100%
      if (depth >= 100) {
        pushToDataLayer({
          event: 'scroll_depth_100',
          scrollDepth: 100,
          pageUrl: macro('pageUrl')
        });
      }
    },
    
    // تاج الوقت على الصفحة
    timeOnPage: (seconds = 30) => {
      setTimeout(() => {
        pushToDataLayer({
          event: 'time_on_page',
          seconds: seconds,
          pageUrl: macro('pageUrl')
        });
      }, seconds * 1000);
    },
    
    // تاج الـ Form Submit
    formSubmit: (form, eventData = {}) => {
      if (!form) return;
      
      const formData = {};
      if (form.elements) {
        for (let i = 0; i < form.elements.length; i++) {
          const el = form.elements[i];
          if (el.name && el.value) {
            formData[el.name] = el.value.substring(0, 100);
          }
        }
      }
      
      pushToDataLayer({
        event: 'form_submit',
        formId: form.id || '',
        formClasses: form.className || '',
        formName: form.name || '',
        formData: formData,
        pageUrl: macro('pageUrl'),
        ...eventData
      });
    },
    
    // تاج الـ Custom Event
    customEvent: (eventName, eventData = {}) => {
      if (!eventName) return;
      
      pushToDataLayer({
        event: eventName,
        timestamp: macro('timestamp'),
        pageUrl: macro('pageUrl'),
        ...eventData
      });
    },
    
    // تاج الـ User Engagement
    userEngagement: () => {
      // تتبع التمرير
      let lastScrollCheck = 0;
      let scrollListener = () => {
        const now = Date.now();
        if (now - lastScrollCheck > 1000) {
          lastScrollCheck = now;
          tag.scroll();
        }
      };
      
      addEventListener(w, 'scroll', scrollListener);
      
      // تتبع وقت المكوث
      tag.timeOnPage(30);
      tag.timeOnPage(60);
      tag.timeOnPage(120);
      
      // تتبع الخروج من الصفحة
      addEventListener(w, 'beforeunload', () => {
        pushToDataLayer({
          event: 'page_exit',
          timeOnPage: Math.round((Date.now() - macro('timestamp')) / 1000),
          scrollDepth: macro('scrollDepth'),
          pageUrl: macro('pageUrl')
        });
      });
    },
    
    // تاج ربط جميع عناصر الصفحة
    trackAllClicks: () => {
      addEventListener(d, 'click', (e) => {
        const target = e.target;
        tag.click(target);
      });
    },
    
    // تاج ربط جميع النماذج
    trackAllForms: () => {
      addEventListener(d, 'submit', (e) => {
        tag.formSubmit(e.target);
      });
    },
    
    // تاج ربط جميع الروابط الخارجية
    trackExternalLinks: () => {
      addEventListener(d, 'click', (e) => {
        const target = e.target.closest('a');
        if (target && isExternalLink(target.href)) {
          tag.click(target, { event: 'external_link_click' });
        }
      });
    },
    
    // تاج تحليلات كاملة
    fullAnalytics: () => {
      // صفحة
      tag.pageView();
      
      // تفاعل المستخدم
      tag.userEngagement();
      
      // نقرات
      tag.trackAllClicks();
      
      // نماذج
      tag.trackAllForms();
      
      // روابط خارجية
      tag.trackExternalLinks();
      
      // صفحة كل 30 ثانية
      setInterval(() => {
        tag.pageView({ event: 'page_view_heartbeat' });
      }, 30000);
    }
  };

  // ==================== تهيئة الحاوية ====================
  const initContainer = () => {
    // إضافة وظائف الـ dataLayer
    if (!w.dataLayer) {
      w.dataLayer = dataLayer;
    }
    
    // تشغيل تحليلات كاملة تلقائياً
    if (d.readyState === 'loading') {
      d.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => tag.fullAnalytics(), 100);
      });
    } else {
      setTimeout(() => tag.fullAnalytics(), 100);
    }
    
    // إضافة مستمع دائم للتمرير
    let scrollDepth = 0;
    addEventListener(w, 'scroll', () => {
      const newDepth = getScrollDepth();
      if (newDepth !== scrollDepth) {
        scrollDepth = newDepth;
        // يمكنك إضافة حدث التمرير هنا إذا أردت
      }
    });
    
    console.log('✅ GTM Container Initialized - Free Version');
    console.log('Container ID:', containerId);
    console.log('Version:', data.resource.version);
  };

  // ==================== بدء التشغيل ====================
  if (d.readyState === 'loading') {
    d.addEventListener('DOMContentLoaded', initContainer);
  } else {
    initContainer();
  }

  // ==================== إضافة إلى النافذة للوصول العام ====================
  w.gtmFree = {
    dataLayer: dataLayer,
    macro: macro,
    tag: tag,
    utils: {
      getUrlParameter: getUrlParameter,
      getCookie: getCookie,
      setCookie: setCookie,
      getLocalStorage: getLocalStorage,
      setLocalStorage: setLocalStorage,
      parseUrl: parseUrl,
      isExternalLink: isExternalLink,
      isDownloadLink: isDownloadLink,
      getScrollDepth: getScrollDepth,
      getPageTitle: getPageTitle,
      getUserAgent: getUserAgent
    }
  };

})();