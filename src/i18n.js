/* ==========================================================================
 * i18n — AR / EN dictionary + language switcher.
 *
 * Usage in index.html
 *   data-i18n="key"                  → textContent
 *   data-i18n-html="key"             → innerHTML (strings below may contain <code>, <mark>, <kbd>, <bdi>)
 *   data-i18n-attr="aria-label:key;title:key2"   → attributes
 *
 * Every entry is { en, ar }. Technical content (maths, code, badges 01–07)
 * is wrapped in dir="ltr" elements in the HTML so it never gets mirrored.
 * ========================================================================== */

const LS_KEY = 'rustcalc.lang';
export const DEFAULT_LANG = 'ar';

const D = {
  /* ------------------------------ meta ------------------------------ */
  'meta.title': {
    en: 'RustCalc (SC-991) — Rust Scientific Calculator Engine',
    ar: 'RustCalc (SC-991) — محرك حساب علمي بـ Rust',
  },
  'meta.desc': {
    en: 'RustCalc (SC-991) is an open-source scientific calculator engine written in Rust. Try the full calculator right on the page: COMP, CMPLX, EQN, MATRIX, TABLE and STAT modes, no server needed.',
    ar: 'RustCalc (SC-991) محرك حساب علمي مفتوح المصدر مكتوب بلغة Rust. جرّب الآلة الحاسبة كاملةً داخل الصفحة: أوضاع COMP وCMPLX وEQN وMATRIX وTABLE وSTAT دون أي خادم.',
  },

  /* ------------------------------ chrome ------------------------------ */
  'a11y.skip': { en: 'Skip to content', ar: 'تخطَّ إلى المحتوى' },
  'nav.label': { en: 'Main navigation', ar: 'التنقل الرئيسي' },
  'nav.try': { en: 'Try', ar: 'جرّب' },
  'nav.overview': { en: 'Overview', ar: 'نظرة عامة' },
  'nav.features': { en: 'Features', ar: 'المزايا' },
  'nav.architecture': { en: 'Architecture', ar: 'البنية' },
  'nav.docs': { en: 'Docs', ar: 'التوثيق' },
  'nav.code': { en: 'Code tour', ar: 'جولة الكود' },
  'nav.install': { en: 'Install', ar: 'التثبيت' },
  'nav.developer': { en: 'Developer', ar: 'المطوّر' },
  'nav.github': { en: 'GitHub', ar: 'GitHub' },
  'ctl.menuOpen': { en: 'Menu', ar: 'القائمة' },
  'ctl.menuClose': { en: 'Close', ar: 'إغلاق' },
  'ctl.menuAria': { en: 'Toggle navigation menu', ar: 'فتح قائمة التنقل أو إغلاقها' },
  'ctl.theme': { en: 'Toggle light / dark theme', ar: 'تبديل الثيم الفاتح / الداكن' },
  'ctl.toDark': { en: 'Dark', ar: 'داكن' },
  'ctl.toLight': { en: 'Light', ar: 'فاتح' },
  'ctl.lang': { en: 'Switch language to Arabic', ar: 'تبديل اللغة إلى الإنجليزية' },
  'ctl.langGroup': { en: 'Language', ar: 'اللغة' },
  'ctl.copy': { en: 'Copy', ar: 'نسخ' },
  'ctl.copied': { en: 'Copied', ar: 'تم النسخ' },
  'ctl.copyAria': { en: 'Copy command to clipboard', ar: 'نسخ الأمر إلى الحافظة' },
  'ctl.top': { en: 'Back to top', ar: 'العودة للأعلى' },

  /* ------------------------------ hero ------------------------------ */
  'hero.tag': { en: 'Open source · MIT · v0.1', ar: 'مفتوح المصدر · MIT · الإصدار 0.1' },
  'hero.title': {
    en: 'Rust <mark>Scientific</mark> Calculator Engine',
    ar: 'محرك حساب <mark>علمي</mark> بـ <bdi dir="ltr">Rust</bdi>',
  },
  'hero.lead': {
    en: 'RustCalc — also called SC-991 — is a fast, memory-safe calculator core with a faithful scientific keypad. Fractions, complex numbers, equations, matrices, tables and statistics. The calculator below runs right in this page.',
    ar: 'RustCalc — ويُسمّى أيضاً SC-991 — نواة حاسبة سريعة وآمنة الذاكرة بلوحة مفاتيح علمية متكاملة: كسور وأعداد عقدية ومعادلات ومصفوفات وجداول وإحصاء. والآلة أدناه تعمل داخل هذه الصفحة مباشرة.',
  },
  'hero.cta.try': { en: 'Try the calculator', ar: 'جرّب الآلة الحاسبة' },
  'hero.cta.github': { en: 'Explore on GitHub', ar: 'استكشف على GitHub' },
  'hero.fact1': { en: '6 modes', ar: '6 أوضاع' },
  'hero.fact2': { en: '15-digit precision', ar: 'دقة 15 خانة' },
  'hero.fact3': { en: 'No server needed', ar: 'بلا خادم' },
  'hero.fact4': { en: 'WASM-ready', ar: 'جاهز لـ WASM' },
  'hero.sticker': { en: 'Try it ↓', ar: 'جرّبها ↓' },
  'spec.title': { en: 'Datasheet', ar: 'ورقة المواصفات' },
  'spec.lang': { en: 'Language', ar: 'اللغة' },
  'spec.modes': { en: 'Modes', ar: 'الأوضاع' },
  'spec.precision': { en: 'Precision', ar: 'الدقة' },
  'spec.digits': { en: '15 digits', ar: '15 خانة' },
  'spec.targets': { en: 'Targets', ar: 'المنصّات' },
  'spec.license': { en: 'License', ar: 'الترخيص' },

  /* ------------------------------ try ------------------------------ */
  'try.badge': { en: 'Try', ar: 'جرّب' },
  'try.title': { en: 'Try the SC-991', ar: 'جرّب SC-991' },
  'try.sub': {
    en: 'A working scientific calculator, embedded. Today the maths runs in JavaScript; the engine has a single hook to swap in the Rust/WASM build.',
    ar: 'آلة حاسبة علمية تعمل فعلاً ومدمجة في الصفحة. الحساب اليوم يجري بـ JavaScript، وفي المحرك نقطة ربط واحدة لاستبداله ببناء Rust/WASM.',
  },
  'try.modes': { en: 'Calculator mode', ar: 'وضع الحاسبة' },
  'try.examples': { en: 'One-click examples', ar: 'أمثلة بضغطة واحدة' },
  'try.examplesHint': {
    en: 'Each example loads the data and runs it on the calculator.',
    ar: 'كل مثال يحمّل بياناته ويشغّله على الآلة مباشرة.',
  },
  'try.howto': { en: 'How to use it', ar: 'طريقة الاستخدام' },
  'try.tip1': {
    en: '<kbd>SHIFT</kbd> unlocks the yellow legends, <kbd>ALPHA</kbd> the red letters (A–F, X, Y, M).',
    ar: 'مفتاح <kbd>SHIFT</kbd> يفعّل الوظائف الصفراء، و<kbd>ALPHA</kbd> يفعّل الحروف الحمراء (A–F وX وY وM).',
  },
  'try.tip2': {
    en: '<kbd>MODE</kbd> switches modes; <kbd>SHIFT</kbd> + <kbd>MODE</kbd> opens SETUP (Deg/Rad, Fix/Sci).',
    ar: 'مفتاح <kbd>MODE</kbd> يبدّل الأوضاع، و<kbd>SHIFT</kbd> + <kbd>MODE</kbd> يفتح الإعدادات (Deg/Rad وFix/Sci).',
  },
  'try.tip3': {
    en: '<kbd>S&lt;=&gt;D</kbd> flips fraction ⇄ decimal (and a+bi ⇄ r∠θ in CMPLX).',
    ar: 'مفتاح <kbd>S&lt;=&gt;D</kbd> يحوّل بين الكسر والعشري (وبين a+bi وr∠θ في CMPLX).',
  },
  'try.tip4': {
    en: 'In EQN, MATRIX, TABLE and STAT type a value and press <kbd>=</kbd> to move to the next cell; <kbd>AC</kbd> goes back.',
    ar: 'في EQN وMATRIX وTABLE وSTAT اكتب القيمة ثم اضغط <kbd>=</kbd> للانتقال للخلية التالية، و<kbd>AC</kbd> للرجوع.',
  },
  'kbd.title': { en: 'Keyboard shortcuts', ar: 'اختصارات لوحة المفاتيح' },
  'kbd.enter': { en: 'Calculate (=)', ar: 'احسب (=)' },
  'kbd.back': { en: 'Delete (DEL)', ar: 'احذف (DEL)' },
  'kbd.esc': { en: 'Clear / back (AC)', ar: 'امسح / ارجع (AC)' },
  'kbd.arrows': { en: 'Move cursor, history, menus', ar: 'تحريك المؤشر والسجل والقوائم' },
  'kbd.letters': { en: 'sin · cos · tan · √ · π · Ans · x²', ar: 'sin · cos · tan · √ · π · Ans · x²' },
  'kbd.vars': { en: 'Capital letters = variables', ar: 'الحروف الكبيرة = المتغيّرات' },
  'try.wasm': {
    en: 'Rust hook: call <code dir="ltr">registerBackend()</code> in <code dir="ltr">src/calc/engine.js</code> to run the maths in WebAssembly.',
    ar: 'نقطة ربط Rust: استدعِ <code dir="ltr">registerBackend()</code> في <code dir="ltr">src/calc/engine.js</code> لتشغيل الحساب عبر WebAssembly.',
  },
  'dev.aria': { en: 'SC-991 scientific calculator', ar: 'الآلة الحاسبة العلمية SC-991' },
  'dev.lcd': { en: 'Calculator display', ar: 'شاشة الآلة الحاسبة' },
  'dev.keys': { en: 'Calculator keys', ar: 'مفاتيح الآلة الحاسبة' },
  'dev.hint': { en: 'Click the keys or type on your keyboard.', ar: 'اضغط المفاتيح أو اكتب من لوحة المفاتيح.' },
  'dev.active': { en: 'Keyboard active — Enter = · Esc AC', ar: 'لوحة المفاتيح مفعّلة — Enter يحسب · Esc يمسح' },
  'dev.off': { en: 'Display is off — press AC to turn on.', ar: 'الشاشة مطفأة — اضغط AC للتشغيل.' },
  'lcd.edit': { en: 'Edit', ar: 'تحرير' },
  'lcd.data': { en: 'Data', ar: 'بيانات' },
  'lcd.type': { en: 'Type', ar: 'النوع' },

  'mode.COMP': { en: 'General maths', ar: 'حساب عام' },
  'mode.CMPLX': { en: 'Complex numbers', ar: 'أعداد عقدية' },
  'mode.EQN': { en: 'Equation solver', ar: 'حل المعادلات' },
  'mode.MAT': { en: 'Matrices', ar: 'مصفوفات' },
  'mode.TABLE': { en: 'Function table', ar: 'جدول دالة' },
  'mode.STAT': { en: 'Statistics', ar: 'إحصاء' },

  'ex.comp1': { en: 'Trig in degrees', ar: 'مثلثات بالدرجات' },
  'ex.comp2': { en: 'Exact fractions', ar: 'كسور دقيقة' },
  'ex.comp3': { en: 'Factorial & combinations', ar: 'مضروب وتوافيق' },
  'ex.comp4': { en: 'Exact surd form', ar: 'صيغة الجذر الدقيقة' },
  'ex.comp5': { en: 'Math ERROR demo', ar: 'مثال خطأ رياضي (Math ERROR)' },
  'ex.comp6': { en: 'Syntax ERROR demo', ar: 'مثال خطأ صياغة (Syntax ERROR)' },
  'ex.cmplx1': { en: 'Multiply complex numbers', ar: 'ضرب عددين عقديين' },
  'ex.cmplx2': { en: 'Modulus |z|', ar: 'المقياس |z|' },
  'ex.cmplx3': { en: 'Square root of −4', ar: 'الجذر التربيعي لـ −4' },
  'ex.cmplx4': { en: 'Complex power', ar: 'قوة عدد عقدي' },
  'ex.eqn1': { en: 'Quadratic, real roots', ar: 'تربيعية بجذور حقيقية' },
  'ex.eqn2': { en: 'Quadratic, complex roots', ar: 'تربيعية بجذور عقدية' },
  'ex.eqn3': { en: 'Two unknowns', ar: 'مجهولان' },
  'ex.eqn4': { en: 'Three unknowns', ar: 'ثلاثة مجاهيل' },
  'ex.eqn5': { en: 'Cubic', ar: 'معادلة تكعيبية' },
  'ex.mat1': { en: 'Determinant', ar: 'المحدِّد' },
  'ex.mat2': { en: 'Matrix product', ar: 'ضرب مصفوفتين' },
  'ex.mat3': { en: 'Inverse', ar: 'المعكوس' },
  'ex.mat4': { en: 'Dim ERROR demo', ar: 'مثال خطأ أبعاد (Dim ERROR)' },
  'ex.table1': { en: 'Parabola', ar: 'قطع مكافئ' },
  'ex.table2': { en: 'sin(X) in degrees', ar: 'sin(X) بالدرجات' },
  'ex.table3': { en: '1/X with a hole at 0', ar: '1/X وثقب عند الصفر' },
  'ex.stat1': { en: 'Mean & deviation', ar: 'المتوسط والانحراف' },
  'ex.stat2': { en: 'Linear regression', ar: 'الانحدار الخطي' },

  /* ------------------------------ sections 01–07 ------------------------------ */
  's1.title': { en: 'What the calculator does', ar: 'ماذا تفعل الآلة' },
  's1.sub': {
    en: 'A scientific calculator in the spirit of the classic handhelds, rebuilt as a clean, testable Rust library.',
    ar: 'آلة حاسبة علمية على نهج الآلات المحمولة الكلاسيكية، أُعيد بناؤها كمكتبة Rust نظيفة وقابلة للاختبار.',
  },
  's1.p1': {
    en: 'Type an expression the way you write it on paper. The engine understands operator precedence, implicit multiplication (<code dir="ltr">2π</code>, <code dir="ltr">3(4+1)</code>), fractions, constants, memory variables and the answer of the last calculation.',
    ar: 'اكتب التعبير كما تكتبه على الورق. يفهم المحرك أولوية العمليات والضرب الضمني (<code dir="ltr">2π</code> و<code dir="ltr">3(4+1)</code>) والكسور والثوابت ومتغيّرات الذاكرة وناتج العملية السابقة.',
  },
  's1.c1.t': { en: 'Evaluate', ar: 'احسب' },
  's1.c1.p': {
    en: 'Trigonometry in degrees or radians, logarithms, powers, roots, factorials, combinations and percentages.',
    ar: 'مثلثات بالدرجات أو الراديان، ولوغاريتمات، وقوى وجذور، ومضروب وتوافيق ونسب مئوية.',
  },
  's1.c2.t': { en: 'Solve', ar: 'حُلّ' },
  's1.c2.p': {
    en: 'Linear systems with two or three unknowns, quadratic and cubic equations, including complex roots.',
    ar: 'أنظمة خطية بمجهولين أو ثلاثة، ومعادلات تربيعية وتكعيبية، بما فيها الجذور العقدية.',
  },
  's1.c3.t': { en: 'Analyse', ar: 'حلّل' },
  's1.c3.p': {
    en: 'Matrices up to 4×4, function tables, one-variable statistics and linear regression.',
    ar: 'مصفوفات حتى 4×4، وجداول للدوال، وإحصاء بمتغير واحد، وانحدار خطي.',
  },

  's2.title': { en: 'Features', ar: 'المزايا' },
  's2.sub': { en: 'Everything is real: no decorative keys, no fake output.', ar: 'كل شيء حقيقي: لا مفاتيح شكلية ولا نتائج مصطنعة.' },
  's2.f1.t': { en: 'Exact & decimal', ar: 'دقيق وعشري' },
  's2.f1.p': {
    en: 'Results appear as fractions, π multiples or surds when exact, and flip to decimals with S<=>D.',
    ar: 'تظهر النتائج كسوراً أو مضاعفات π أو جذوراً حين تكون دقيقة، وتتحول إلى عشرية بمفتاح S<=>D.',
  },
  's2.f2.t': { en: 'Six modes', ar: 'ستة أوضاع' },
  's2.f2.p': {
    en: 'COMP, CMPLX, EQN, MATRIX, TABLE and STAT, each with its own editor on the LCD.',
    ar: 'COMP وCMPLX وEQN وMATRIX وTABLE وSTAT، ولكل منها محرر خاص على الشاشة.',
  },
  's2.f3.t': { en: 'Honest errors', ar: 'أخطاء صادقة' },
  's2.f3.p': {
    en: 'Syntax ERROR, Math ERROR and Dim ERROR appear exactly when the maths calls for them.',
    ar: 'تظهر Syntax ERROR وMath ERROR وDim ERROR بالضبط حين يستدعيها الحساب.',
  },
  's2.f4.t': { en: 'Complex numbers', ar: 'أعداد عقدية' },
  's2.f4.p': {
    en: 'Rectangular a+bi and polar r∠θ, modulus, argument, conjugate and complex powers.',
    ar: 'الصيغة الديكارتية a+bi والقطبية r∠θ، والمقياس والزاوية والمرافق والقوى العقدية.',
  },
  's2.f5.t': { en: 'Memory', ar: 'الذاكرة' },
  's2.f5.p': {
    en: '<code dir="ltr">Ans</code>, variables A–F, X, Y, M, STO / RCL and M+ / M−.',
    ar: '<code dir="ltr">Ans</code> والمتغيّرات A–F وX وY وM والأمران STO / RCL وM+ / M−.',
  },
  's2.f6.t': { en: 'Keyboard-first', ar: 'لوحة المفاتيح أولاً' },
  's2.f6.p': {
    en: 'Enter, Backspace, Escape and the arrow keys behave like the device. Every key is reachable with Tab.',
    ar: 'تعمل Enter وBackspace وEscape والأسهم كما في الجهاز، ويمكن الوصول إلى كل مفتاح بـ Tab.',
  },
  's2.f7.t': { en: 'Light & dark', ar: 'فاتح وداكن' },
  's2.f7.p': {
    en: 'A paper-and-ink look by day, a calm charcoal LCD look by night. Your choice is remembered.',
    ar: 'مظهر ورق وحبر نهاراً، ومظهر فحمي هادئ بشاشة LCD ليلاً. ويُحفظ اختيارك.',
  },
  's2.f8.t': { en: 'Rust + WASM', ar: 'Rust مع WASM' },
  's2.f8.p': {
    en: 'The same engine compiles to a native binary or to WebAssembly for the browser.',
    ar: 'المحرك نفسه يُترجَم إلى برنامج أصلي أو إلى WebAssembly للمتصفح.',
  },

  's3.title': { en: 'Architecture', ar: 'البنية' },
  's3.sub': { en: 'A small pipeline where every stage returns a Result.', ar: 'خط معالجة صغير تعيد كل مرحلة فيه Result.' },
  'pipe.input': { en: 'text', ar: 'نص' },
  'pipe.lexer': { en: 'tokens', ar: 'رموز' },
  'pipe.parser': { en: 'AST', ar: 'شجرة' },
  'pipe.eval': { en: 'Value', ar: 'قيمة' },
  'pipe.format': { en: 'display', ar: 'عرض' },
  's3.n1.t': { en: 'Why Rust', ar: 'لماذا Rust' },
  's3.n1.p': {
    en: 'Ownership and enums make the engine memory-safe and exhaustive: a mode, a token or an error can never be forgotten in a <code dir="ltr">match</code>.',
    ar: 'الملكية والـ enum تجعلان المحرك آمن الذاكرة وشاملاً: لا يمكن نسيان وضع أو رمز أو خطأ داخل <code dir="ltr">match</code>.',
  },
  's3.n2.t': { en: 'Errors are types', ar: 'الأخطاء أنواع' },
  's3.n2.p': {
    en: 'The evaluator never panics. Failures are values of <code dir="ltr">CalcError</code> and map one-to-one to the messages on the LCD.',
    ar: 'لا يُطلق المقيِّم panic أبداً. الإخفاقات قيم من النوع <code dir="ltr">CalcError</code> وتقابل رسائل الشاشة واحداً لواحد.',
  },
  's3.n3.t': { en: 'One core, two targets', ar: 'نواة واحدة بهدفين' },
  's3.n3.p': {
    en: 'The library has no I/O. A thin <code dir="ltr">wasm-bindgen</code> layer exposes it to this page and a CLI exposes it to the terminal.',
    ar: 'المكتبة بلا أي إدخال/إخراج. طبقة رقيقة من <code dir="ltr">wasm-bindgen</code> تعرضها لهذه الصفحة، وواجهة سطر أوامر تعرضها للطرفية.',
  },
  's3.tree': { en: 'Repository layout', ar: 'هيكل المستودع' },

  's4.title': { en: 'Documentation', ar: 'التوثيق' },
  's4.sub': { en: 'Quick reference for modes, functions, errors and precedence.', ar: 'مرجع سريع للأوضاع والدوال والأخطاء وأولوية العمليات.' },
  'doc.modes': { en: 'Modes', ar: 'الأوضاع' },
  'doc.funcs': { en: 'Functions & keys', ar: 'الدوال والمفاتيح' },
  'doc.errors': { en: 'Errors', ar: 'الأخطاء' },
  'doc.prec': { en: 'Precedence & input rules', ar: 'الأولوية وقواعد الإدخال' },
  'doc.col.mode': { en: 'Mode', ar: 'الوضع' },
  'doc.col.purpose': { en: 'What it does', ar: 'وظيفته' },
  'doc.col.how': { en: 'How to use', ar: 'طريقة الاستخدام' },
  'doc.col.keys': { en: 'Keys', ar: 'المفاتيح' },
  'doc.col.meaning': { en: 'Meaning', ar: 'المعنى' },
  'doc.col.err': { en: 'Message', ar: 'الرسالة' },
  'doc.col.cause': { en: 'Typical cause', ar: 'السبب المعتاد' },
  'doc.col.example': { en: 'Example', ar: 'مثال' },
  'doc.m.comp': { en: 'Everyday and scientific expressions.', ar: 'تعبيرات يومية وعلمية.' },
  'doc.m.comp.h': { en: 'Type, then press =. Use Ans to chain.', ar: 'اكتب ثم اضغط =، واستخدم Ans لمتابعة الحساب.' },
  'doc.m.cmplx': { en: 'Arithmetic with complex numbers.', ar: 'حساب بالأعداد العقدية.' },
  'doc.m.cmplx.h': { en: 'Use i. S<=>D flips a+bi and r∠θ. SHIFT+2 opens the CMPLX menu.', ar: 'استخدم i، ومفتاح S<=>D يبدّل بين a+bi وr∠θ، وSHIFT+2 يفتح قائمة CMPLX.' },
  'doc.m.eqn': { en: 'Linear systems, quadratic and cubic equations.', ar: 'أنظمة خطية ومعادلات تربيعية وتكعيبية.' },
  'doc.m.eqn.h': { en: 'Pick a type, fill the coefficients with =, read the roots.', ar: 'اختر النوع واملأ المعاملات بـ = ثم اقرأ الجذور.' },
  'doc.m.mat': { en: 'Matrices up to 4×4 (MatA, MatB, MatC, MatAns).', ar: 'مصفوفات حتى 4×4 (MatA وMatB وMatC وMatAns).' },
  'doc.m.mat.h': { en: 'Define a matrix from the menu, then write MatA×MatB, Det(MatA), MatA⁻¹…', ar: 'عرّف المصفوفة من القائمة ثم اكتب MatA×MatB أو Det(MatA) أو MatA⁻¹…' },
  'doc.m.table': { en: 'Table of f(X) between a start and an end value.', ar: 'جدول قيم f(X) بين بداية ونهاية.' },
  'doc.m.table.h': { en: 'Type f(X), then Start, End and Step (up to 30 rows).', ar: 'اكتب f(X) ثم البداية والنهاية والخطوة (حتى 30 صفاً).' },
  'doc.m.stat': { en: 'One-variable statistics and linear regression.', ar: 'إحصاء بمتغير واحد وانحدار خطي.' },
  'doc.m.stat.h': { en: 'Enter data, press AC, then SHIFT+1 to insert x̄, σx, sx, A, B, r…', ar: 'أدخل البيانات واضغط AC ثم SHIFT+1 لإدراج x̄ وσx وsx وA وB وr…' },
  'doc.f.trig': { en: 'Trigonometry (D / R), inverse with SHIFT, hyperbolic with hyp.', ar: 'مثلثات (D / R)، ومعكوساتها بـ SHIFT، وزائدية بمفتاح hyp.' },
  'doc.f.pow': { en: 'Square, cube, inverse, power, roots.', ar: 'تربيع وتكعيب ومقلوب وأُس وجذور.' },
  'doc.f.log': { en: 'Logarithms and exponentials.', ar: 'لوغاريتمات وأسّيات.' },
  'doc.f.comb': { en: 'Factorial (0–69), combinations, permutations.', ar: 'مضروب (0–69) وتوافيق وتباديل.' },
  'doc.f.frac': { en: 'Fraction input and exact ⇄ decimal.', ar: 'إدخال الكسور والتبديل بين الدقيق والعشري.' },
  'doc.f.mem': { en: 'Last answer, store / recall, memory.', ar: 'الناتج السابق والتخزين والاستدعاء والذاكرة.' },
  'doc.f.misc': { en: 'Absolute value, percent, random number, constants.', ar: 'قيمة مطلقة ونسبة مئوية وعدد عشوائي وثوابت.' },
  'doc.e.syntax': { en: 'The expression is malformed: a missing operand, a stray bracket, two decimal points.', ar: 'التعبير غير سليم: معامل ناقص أو قوس زائد أو فاصلتان عشريتان.' },
  'doc.e.math': { en: 'The maths has no answer: division by zero, √ of a negative in COMP, tan 90°, factorial of 70.', ar: 'الحساب بلا جواب: قسمة على صفر، أو جذر عدد سالب في COMP، أو tan 90°، أو مضروب 70.' },
  'doc.e.dim': { en: 'Sizes do not fit: adding matrices of different size, an undefined matrix, a table longer than 30 rows, an incomplete data row.', ar: 'الأبعاد لا تتوافق: جمع مصفوفتين مختلفتين، أو مصفوفة غير معرّفة، أو جدول أطول من 30 صفاً، أو صف بيانات ناقص.' },
  'doc.p1': { en: 'Order: brackets and functions → powers and postfix (x², x⁻¹, !, %) → fraction bar → unary minus → implicit multiplication → nCr / nPr → × ÷ → + −.', ar: 'الترتيب: الأقواس والدوال ← القوى واللواحق (x² وx⁻¹ و! و%) ← شرطة الكسر ← السالب الأحادي ← الضرب الضمني ← nCr / nPr ← × ÷ ← + −.' },
  'doc.p2': { en: 'Implicit multiplication binds tighter than ÷, so 1÷2π means 1÷(2π), as on the handheld.', ar: 'الضرب الضمني أقوى من ÷، لذا 1÷2π تعني 1÷(2π) كما في الجهاز المحمول.' },
  'doc.p3': { en: 'Closing brackets at the end of an expression are optional.', ar: 'إغلاق الأقواس في نهاية التعبير اختياري.' },
  'doc.p4': { en: 'Results use 10 displayed digits and 15 internal digits.', ar: 'تُعرض النتائج بـ 10 خانات وتُحسب داخلياً بـ 15 خانة.' },

  's5.title': { en: 'Code tour', ar: 'جولة في الكود' },
  's5.sub': { en: 'Five short files, from text to LCD. Pick one.', ar: 'خمسة ملفات قصيرة من النص حتى الشاشة. اختر ملفاً.' },
  's5.tabs': { en: 'Source files', ar: 'ملفات المصدر' },
  's5.plain': { en: 'In plain words', ar: 'بكلمات بسيطة' },
  's5.key': { en: 'Key idea', ar: 'الفكرة الأساسية' },
  'tour.lexer.p': {
    en: 'The lexer walks over the text once and cuts it into tokens: numbers, operators, function names. It always tries the longest name first, so <code dir="ltr">sin⁻¹(</code> is never mistaken for <code dir="ltr">sin(</code>.',
    ar: 'يمرّ المحلل المعجمي على النص مرة واحدة ويقطّعه إلى رموز: أرقام وعمليات وأسماء دوال. ويجرّب الاسم الأطول أولاً، فلا يخلط بين <code dir="ltr">sin⁻¹(</code> و<code dir="ltr">sin(</code>.',
  },
  'tour.lexer.k': { en: 'Longest match wins.', ar: 'الأطول مطابقةً يفوز.' },
  'tour.parser.p': {
    en: 'A Pratt parser gives every operator a binding power. Higher power means "sticks tighter", which is how <code dir="ltr">2+3×4</code> becomes <code dir="ltr">2+(3×4)</code> without a grammar table.',
    ar: 'يمنح محلل Pratt كل عملية «قوة ارتباط». القوة الأعلى تعني التصاقاً أشد، وهكذا تصبح <code dir="ltr">2+3×4</code> مثل <code dir="ltr">2+(3×4)</code> دون جدول قواعد.',
  },
  'tour.parser.k': { en: 'Precedence is just numbers.', ar: 'الأولوية مجرد أرقام.' },
  'tour.eval.p': {
    en: 'The evaluator folds the tree into a <code dir="ltr">Value</code>: a real, a complex number or a matrix. Each operation checks the types it receives and returns an error instead of guessing.',
    ar: 'يطوي المقيِّم الشجرة إلى <code dir="ltr">Value</code>: عدد حقيقي أو عقدي أو مصفوفة. وتتحقق كل عملية من أنواع مدخلاتها وتُرجع خطأً بدل التخمين.',
  },
  'tour.eval.k': { en: 'Types decide the maths.', ar: 'الأنواع تحدد الحساب.' },
  'tour.error.p': {
    en: 'Three variants cover every failure. Their <code dir="ltr">Display</code> text is the exact string you see on the LCD, so UI and engine can never disagree.',
    ar: 'ثلاثة متغيّرات تغطي كل إخفاق. ونص <code dir="ltr">Display</code> لكل منها هو السلسلة نفسها التي تراها على الشاشة، فلا يختلف المحرك عن الواجهة.',
  },
  'tour.error.k': { en: 'Failures are data.', ar: 'الإخفاق بيانات.' },
  'tour.wasm.p': {
    en: 'One exported function takes text and returns JSON. On the web page <code dir="ltr">registerBackend()</code> swaps the JavaScript maths for this call.',
    ar: 'دالة مصدَّرة واحدة تأخذ نصاً وتُرجع JSON. وفي صفحة الويب يستبدل <code dir="ltr">registerBackend()</code> حساب JavaScript بهذا الاستدعاء.',
  },
  'tour.wasm.k': { en: 'A one-function bridge.', ar: 'جسر من دالة واحدة.' },

  's6.title': { en: 'Install & run', ar: 'التثبيت والتشغيل' },
  's6.sub': { en: 'From zero to a running calculator in six steps.', ar: 'من الصفر إلى آلة تعمل في ست خطوات.' },
  's6.note': {
    en: 'Replace <mark class="ph">YOUR-USERNAME</mark> with your GitHub user name. Placeholders are marked with ✎.',
    ar: 'استبدل <mark class="ph">YOUR-USERNAME</mark> باسم مستخدمك على GitHub. العناصر النائبة معلَّمة بالرمز ✎.',
  },
  'st1.t': { en: 'Install Rust', ar: 'ثبّت Rust' },
  'st1.p': { en: 'Rust 1.75 or newer, through rustup.', ar: 'الإصدار 1.75 أو أحدث عبر rustup.' },
  'st2.t': { en: 'Clone the repository', ar: 'انسخ المستودع' },
  'st2.p': { en: 'Get the source and enter the folder.', ar: 'احصل على الشيفرة وادخل المجلد.' },
  'st3.t': { en: 'Build and test', ar: 'ابنِ واختبر' },
  'st3.p': { en: 'Compile in release mode and run the unit tests.', ar: 'ابنِ بوضع الإنتاج وشغّل اختبارات الوحدة.' },
  'st4.t': { en: 'Use it from the terminal', ar: 'استخدمها من الطرفية' },
  'st4.p': { en: 'The CLI evaluates one expression and prints the result.', ar: 'تقيّم واجهة سطر الأوامر تعبيراً واحداً وتطبع النتيجة.' },
  'st5.t': { en: 'Compile to WebAssembly', ar: 'ترجم إلى WebAssembly' },
  'st5.p': { en: 'Produces the package this page can load through registerBackend().', ar: 'ينتج الحزمة التي تحمّلها هذه الصفحة عبر registerBackend().' },
  'st6.t': { en: 'Run the website locally', ar: 'شغّل الموقع محلياً' },
  'st6.p': { en: 'Install the web dependencies and start the dev server.', ar: 'ثبّت اعتماديات الويب وشغّل خادم التطوير.' },
  'deploy.t': { en: 'Deploy to GitHub Pages', ar: 'النشر على GitHub Pages' },
  'deploy.p': {
    en: 'Build once, then publish the generated <code dir="ltr">dist/index.html</code>. In the repository go to Settings → Pages and choose the branch that holds it.',
    ar: 'ابنِ المشروع مرة واحدة ثم انشر الملف الناتج <code dir="ltr">dist/index.html</code>. من إعدادات المستودع اختر Settings ← Pages ثم الفرع الذي يحتويه.',
  },

  's7.title': { en: 'Developer & GitHub', ar: 'المطوّر وروابط GitHub' },
  's7.sub': { en: 'Who maintains it and where to find it.', ar: 'من يطوّره وأين تجده.' },
  'dev.role': { en: 'Author & maintainer', ar: 'المطوّر والمشرف' },
  'dev.bio': {
    en: 'Writes Rust, likes small tools that do one thing well, and believes a calculator should explain its own errors.',
    ar: 'يكتب بلغة Rust ويحب الأدوات الصغيرة التي تتقن مهمة واحدة، ويرى أن الآلة الحاسبة يجب أن تشرح أخطاءها بنفسها.',
  },
  'dev.link.profile': { en: 'GitHub profile', ar: 'الملف الشخصي على GitHub' },
  'dev.link.repo': { en: 'Repository', ar: 'المستودع' },
  'dev.link.issues': { en: 'Report an issue', ar: 'الإبلاغ عن مشكلة' },
  'dev.link.email': { en: 'Email', ar: 'البريد الإلكتروني' },
  'dev.link.x': { en: 'X / Twitter', ar: 'X / تويتر' },
  'dev.link.in': { en: 'LinkedIn', ar: 'LinkedIn' },
  'dev.ph': {
    en: 'Everything marked ✎ is a placeholder. Edit it once in <code dir="ltr">src/config.js</code>.',
    ar: 'كل ما عليه الرمز ✎ عنصر نائب. عدّله مرة واحدة في <code dir="ltr">src/config.js</code>.',
  },
  'dev.contribute': { en: 'Pull requests are welcome.', ar: 'طلبات الدمج مرحَّب بها.' },

  /* ------------------------------ footer ------------------------------ */
  'foot.tag': { en: 'Rust Scientific Calculator Engine', ar: 'محرك حساب علمي بـ Rust' },
  'foot.license': { en: 'Released under the MIT license.', ar: 'مُرخَّص بموجب رخصة MIT.' },
  'foot.links': { en: 'Links', ar: 'روابط' },
  'foot.contact': { en: 'Contact', ar: 'التواصل' },
  'foot.rights': { en: 'All trademarks belong to their owners.', ar: 'جميع العلامات التجارية ملك لأصحابها.' },
};

/* ---- add key-name translations (aria-labels for the keypad) ---- */
const KEYS = {
  shift: ['Shift — yellow functions', 'شيفت — الوظائف الصفراء'],
  alpha: ['Alpha — red letters', 'ألفا — الحروف الحمراء'],
  left: ['Left', 'يسار'], right: ['Right', 'يمين'], up: ['Up', 'أعلى'], down: ['Down', 'أسفل'],
  mode: ['Mode', 'الأوضاع'], sd: ['Fraction / decimal toggle', 'تبديل كسر / عشري'],
  rcl: ['Recall', 'استدعاء'], mplus: ['Memory plus', 'إضافة للذاكرة'], abs: ['Absolute value', 'قيمة مطلقة'],
  pct: ['Percent', 'نسبة مئوية'], inv: ['Reciprocal', 'مقلوب'], sq: ['Square', 'تربيع'], pow: ['Power', 'أُس'],
  sqrt: ['Square root', 'جذر تربيعي'], log: ['Common logarithm', 'لوغاريتم عشري'], ln: ['Natural logarithm', 'لوغاريتم طبيعي'],
  neg: ['Negative sign', 'إشارة سالب'], frac: ['Fraction', 'كسر'], hyp: ['Hyperbolic', 'زائدي'],
  sin: ['Sine', 'جيب'], cos: ['Cosine', 'جيب التمام'], tan: ['Tangent', 'ظل'],
  lp: ['Open bracket', 'قوس مفتوح'], rp: ['Close bracket', 'قوس مغلق'], ncr: ['Combinations', 'توافيق'],
  imag: ['Imaginary unit i', 'الوحدة التخيلية i'], pi: ['Pi', 'باي'], ran: ['Random number', 'عدد عشوائي'],
  del: ['Delete', 'حذف'], ac: ['All clear', 'مسح الكل'], times: ['Multiply', 'ضرب'], divide: ['Divide', 'قسمة'],
  plus: ['Plus', 'جمع'], minus: ['Minus', 'طرح'], dot: ['Decimal point', 'فاصلة عشرية'],
  exp: ['Times ten to the power', 'ضرب في عشرة أس'], ans: ['Previous answer', 'الناتج السابق'], eq: ['Equals', 'يساوي'],
};
Object.entries(KEYS).forEach(([id, [en, ar]]) => (D[`key.${id}`] = { en, ar }));

export const translations = { en: {}, ar: {} };
Object.entries(D).forEach(([key, v]) => {
  translations.en[key] = v.en;
  translations.ar[key] = v.ar;
});

/* ------------------------------ runtime ------------------------------ */
let current = DEFAULT_LANG;
const listeners = new Set();

export const getLang = () => current;
export const onLangChange = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

/** Translate a key in the current language (falls back to English, then to the key). */
export function t(key, lang = current) {
  const table = translations[lang] || translations.en;
  return table[key] ?? translations.en[key] ?? key;
}

export function detectLang() {
  try {
    const saved = localStorage.getItem(LS_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch (_) {
    /* storage unavailable */
  }
  return DEFAULT_LANG;
}

/* Latin runs (Rust, GitHub, SHIFT+2, Math ERROR …) are wrapped in <bdi dir="ltr">
 * inside Arabic text so brackets, arrows and operators never get re-ordered. */
const TOKEN = '[A-Za-z][A-Za-z0-9_]*(?:[.+\\-/#]+[A-Za-z0-9_]+)*';
const RUN_RE = new RegExp(`(&\\w+;)|(${TOKEN}(?: ${TOKEN})*)`, 'g');
export function isolateLatin(html) {
  return html
    .split(/(<[^>]+>)/)
    .map((seg, i) => (i % 2 ? seg : seg.replace(RUN_RE, (m, entity, run) => (entity ? entity : `<bdi dir="ltr">${run}</bdi>`))))
    .join('');
}

/** Translated string as safe-to-inject HTML (dictionary values are authored here, not user input). */
export function tHtml(key, lang = current) {
  const v = t(key, lang);
  return lang === 'ar' ? isolateLatin(v) : v;
}

export function applyTranslations(root = document) {
  const translated = [];
  if (root.matches?.('[data-i18n], [data-i18n-html]')) translated.push(root);
  translated.push(...root.querySelectorAll('[data-i18n], [data-i18n-html]'));
  translated.forEach((el) => {
    el.innerHTML = tHtml(el.dataset.i18n || el.dataset.i18nHtml);
  });
  const attributed = [];
  if (root.matches?.('[data-i18n-attr]')) attributed.push(root);
  attributed.push(...root.querySelectorAll('[data-i18n-attr]'));
  attributed.forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':').map((x) => x.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    });
  });
}

function updateMeta() {
  document.title = t('meta.title');
  const set = (sel, value) => {
    const el = document.querySelector(sel);
    if (el) el.setAttribute('content', value);
  };
  set('meta[name="description"]', t('meta.desc'));
  set('meta[property="og:title"]', t('meta.title'));
  set('meta[property="og:description"]', t('meta.desc'));
  set('meta[name="twitter:title"]', t('meta.title'));
  set('meta[name="twitter:description"]', t('meta.desc'));
  set('meta[property="og:locale"]', current === 'ar' ? 'ar_AR' : 'en_US');
}

export function setLang(lang, { persist = true } = {}) {
  current = lang === 'en' ? 'en' : 'ar';
  const html = document.documentElement;
  html.lang = current;
  html.dir = current === 'ar' ? 'rtl' : 'ltr';
  if (persist) {
    try {
      localStorage.setItem(LS_KEY, current);
    } catch (_) {
      /* ignore */
    }
  }
  applyTranslations();
  updateMeta();
  listeners.forEach((fn) => fn(current));
}
