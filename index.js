document.addEventListener('DOMContentLoaded', () => {
    // أزرار اللغة والنصوص متعددة اللغات (كنستثني language selector)
    const langButtons = document.querySelectorAll('.lang-btn');
    const allLangElements = Array.from(document.querySelectorAll('[data-lang]'))
      .filter(el => !el.closest('.language-selector'));

    // عناصر الفلترة
    const sportItems = document.querySelectorAll('.sport-item');
    const muscleOptions = document.querySelectorAll('.filter-option[data-muscle]');
    const levelOptions = document.querySelectorAll('.filter-option[data-level]');
    const exerciseCards = document.querySelectorAll('.exercise-card');

    // الحالة الحالية
    const state = {
      lang: document.querySelector('.lang-btn.active')?.dataset.lang || 'ar',
      sport: document.querySelector('.sport-item.active')?.dataset.sport || 'all',
      muscle: document.querySelector('.filter-option[data-muscle].active')?.dataset.muscle || 'all',
      level: document.querySelector('.filter-option[data-level].active')?.dataset.level || 'all',
    };

    function applyLang() {
      const dir = state.lang === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.setAttribute('dir', dir);
      document.documentElement.setAttribute('lang', state.lang);
      // نخلي body متزامن مع html باش قواعد CSS تشتغل
      document.body.setAttribute('dir', dir);

      allLangElements.forEach(el => {
        el.style.display = el.getAttribute('data-lang') === state.lang ? '' : 'none';
      });
    }

    function applyFilters() {
      exerciseCards.forEach(card => {
        const matchSport = state.sport === 'all' || card.dataset.sport === state.sport;
        const matchMuscle = state.muscle === 'all' || card.dataset.muscle === state.muscle || card.dataset.muscle === 'all';
        const matchLevel = state.level === 'all' || card.dataset.level === state.level;
        card.style.display = (matchSport && matchMuscle && matchLevel) ? '' : 'none';
      });
    }

    // تهيئة
    applyLang();
    applyFilters();

    // تبديل اللغة (كنخلي أزرار اللغات باينين)
    langButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        langButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.lang = btn.dataset.lang;
        applyLang();
      });
    });

    // فلترة الرياضة
    sportItems.forEach(item => {
      item.addEventListener('click', () => {
        sportItems.forEach(i => {
          i.classList.remove('active');
          i.setAttribute('aria-pressed', 'false');
        });
        item.classList.add('active');
        item.setAttribute('aria-pressed', 'true');
        state.sport = item.dataset.sport || 'all';
        applyFilters();
      });
    });

    // فلترة العضلة
    muscleOptions.forEach(opt => {
      opt.addEventListener('click', () => {
        muscleOptions.forEach(o => {
          o.classList.remove('active');
          o.setAttribute('aria-pressed', 'false');
        });
        opt.classList.add('active');
        opt.setAttribute('aria-pressed', 'true');
        state.muscle = opt.dataset.muscle || 'all';
        applyFilters();
      });
    });

    // فلترة المستوى
    levelOptions.forEach(opt => {
      opt.addEventListener('click', () => {
        levelOptions.forEach(o => {
          o.classList.remove('active');
          o.setAttribute('aria-pressed', 'false');
        });
        opt.classList.add('active');
        opt.setAttribute('aria-pressed', 'true');
        state.level = opt.dataset.level || 'all';
        applyFilters();
      });
    });

    // دعم الكيبورد للعناصر القابلة للنقر
    document.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.sport-item, .filter-option')) {
        if (e.key === ' ') e.preventDefault();
        e.target.click();
      }
    });
});