/**
 * Xymetron Bot - Keyboards System
 * Dynamic inline and reply keyboards for all game actions
 */

const Markup = require('telegraf/markup');

module.exports = {
  // Main Menu Keyboard
  mainMenu: () => Markup.keyboard([
    ['👤 پروفایل', '🏠 کشور من'],
    ['💼 اقتصاد', '⚔️ نظامی'],
    ['🏛️ دولت', '🌍 دیپلماسی'],
    ['🦸 قهرمانان', '⚕️ سلامت'],
    ['👨‍👩‍👧 خانواده', '🎓 آموزش'],
    ['⚖️ عدالت', '🗺️ نقشه جهان']
  ]).resize().oneTime(),

  // Profile Actions
  profileMenu: () => Markup.inlineKeyboard([
    Markup.button.callback('📊 آمار کامل', 'profile_stats'),
    Markup.button.callback('💳 کیف پول', 'profile_wallet'),
    Markup.button.callback('❤️ وضعیت سلامت', 'profile_health'),
    Markup.button.callback('🔙 بازگشت', 'back_main')
  ]),

  // Country Creation
  createCountry: () => Markup.inlineKeyboard([
    Markup.button.callback('🇮🇷 ایران', 'country_iran'),
    Markup.button.callback('🇺🇸 آمریکا', 'country_usa'),
    Markup.button.callback('🇷🇺 روسیه', 'country_russia'),
    Markup.button.callback('🇨🇳 چین', 'country_china'),
    Markup.button.callback('🇬🇧 انگلیس', 'country_uk'),
    Markup.button.callback('🇫🇷 فرانسه', 'country_france'),
    Markup.button.callback('🇩🇪 آلمان', 'country_germany'),
    Markup.button.callback('🇯🇵 ژاپن', 'country_japan'),
    Markup.button.callback('🇸🇦 عربستان', 'country_saudi'),
    Markup.button.callback('🇹🇷 ترکیه', 'country_turkey'),
    Markup.button.callback('🇮🇳 هند', 'country_india'),
    Markup.button.callback('🇧🇷 برزیل', 'country_brazil'),
    Markup.button.callback('🌍 کشور سفارشی', 'country_custom')
  ]),

  // Government Actions (for leaders/ministers)
  governmentMenu: () => Markup.inlineKeyboard([
    Markup.button.callback('📋 کابینه دولت', 'gov_cabinet'),
    Markup.button.callback('💰 بودجه کشور', 'gov_budget'),
    Markup.button.callback('📜 قوانین جدید', 'gov_laws'),
    Markup.button.callback('🏗️ ساخت‌وساز', 'gov_buildings'),
    Markup.button.callback('📢 سخنرانی عمومی', 'gov_speech'),
    Markup.button.callback('🔙 بازگشت', 'back_main')
  ]),

  // Military Actions
  militaryMenu: () => Markup.inlineKeyboard([
    Markup.button.callback('🎖️ ارتش من', 'military_my_army'),
    Markup.button.callback('⚔️ اعلام جنگ', 'military_declare_war'),
    Markup.button.callback('🕊️ صلح', 'military_peace'),
    Markup.button.callback('🤝 اتحاد', 'military_alliance'),
    Markup.button.callback('🛡️ دفاع', 'military_defense'),
    Markup.button.callback('📊 گزارش نبرد', 'military_report'),
    Markup.button.callback('🔙 بازگشت', 'back_main')
  ]),

  // Diplomacy Actions
  diplomacyMenu: () => Markup.inlineKeyboard([
    Markup.button.callback('📜 معاهدات', 'diplo_treaties'),
    Markup.button.callback('🤝 اتحادهای فعلی', 'diplo_alliances'),
    Markup.button.callback('🚫 تحریم‌ها', 'diplo_sanctions'),
    Markup.button.callback('🛂 ویزا', 'diplo_visa'),
    Markup.button.callback('🌐 سازمان‌های جهانی', 'diplo_orgs'),
    Markup.button.callback('📞 تماس با سفیر', 'diplo_ambassador'),
    Markup.button.callback('🔙 بازگشت', 'back_main')
  ]),

  // Economy Actions
  economyMenu: () => Markup.inlineKeyboard([
    Markup.button.callback('💰 بانک', 'econ_bank'),
    Markup.button.callback('🏢 شرکت من', 'econ_company'),
    Markup.button.callback('💼 شغل', 'econ_job'),
    Markup.button.callback('📈 بازار سهام', 'econ_stock'),
    Markup.button.callback('💸 مالیات', 'econ_tax'),
    Markup.button.callback('🏦 سرمایه‌گذاری', 'econ_invest'),
    Markup.button.callback('🔙 بازگشت', 'back_main')
  ]),

  // Combat Actions
  combatMenu: (targetUser) => Markup.inlineKeyboard([
    Markup.button.callback('👊 حمله فیزیکی', `combat_attack_${targetUser}`),
    Markup.button.callback('🔪 حمله با چاقو', `combat_knife_${targetUser}`),
    Markup.button.callback('🔫 حمله با اسلحه', `combat_gun_${targetUser}`),
    Markup.button.callback('✨ جادو', `combat_magic_${targetUser}`),
    Markup.button.callback('🗡️ ترور مخفیانه', `combat_assassinate_${targetUser}`),
    Markup.button.callback('🔙 فرار', `combat_flee_${targetUser}`)
  ]),

  // Hero Path Selection
  heroPathMenu: () => Markup.inlineKeyboard([
    Markup.button.callback('🔮 مسیر جادو', 'hero_magic'),
    Markup.button.callback('🤖 مسیر تکنولوژی', 'hero_tech'),
    Markup.button.callback('🥋 مسیر هنرهای رزمی', 'hero_martial'),
    Markup.button.callback('⚡ قدرت ذاتی', 'hero_innate'),
    Markup.button.callback('❌ انصراف', 'back_main')
  ]),

  // Faction Selection
  factionMenu: (path) => Markup.inlineKeyboard([
    Markup.button.callback('🌟 قهرمانان', `faction_hero_${path}`),
    Markup.button.callback('🌑 شرورها', `faction_villain_${path}`),
    Markup.button.callback('⚪ بی‌طرف', `faction_neutral_${path}`)
  ]),

  // Hospital Selection
  hospitalMenu: () => Markup.inlineKeyboard([
    Markup.button.callback('🏥 بیمارستان دولتی (رایگان)', 'hospital_public'),
    Markup.button.callback('💎 بیمارستان خصوصی (فوری)', 'hospital_private'),
    Markup.button.callback('❌ درمان نمی‌خواهم', 'hospital_decline')
  ]),

  // Job Selection
  jobMenu: (jobs) => {
    const keyboard = [];
    const rowSize = 2;
    
    for (let i = 0; i < jobs.length; i += rowSize) {
      const row = jobs.slice(i, i + rowSize).map(job => 
        Markup.button.callback(`${job.title} - $${job.salary}`, `job_${job.id}`)
      );
      keyboard.push(row);
    }
    
    keyboard.push([Markup.button.callback('❌ بستن', 'back_economy')]);
    
    return Markup.inlineKeyboard(keyboard);
  },

  // Company Management
  companyMenu: () => Markup.inlineKeyboard([
    Markup.button.callback('📊 گزارش شرکت', 'company_report'),
    Markup.button.callback('👥 استخدام', 'company_hire'),
    Markup.button.callback('❌ اخراج', 'company_fire'),
    Markup.button.callback('📦 محصولات', 'company_products'),
    Markup.button.callback('💰 قیمت‌گذاری', 'company_pricing'),
    Markup.button.callback('📈 تبلیغات', 'company_ads'),
    Markup.button.callback('🔙 بازگشت', 'back_economy')
  ]),

  // Prison Actions (for prisoners)
  prisonMenu: (canBuyFreedom, cost) => {
    const buttons = [
      [Markup.button.callback('📋 پرونده من', 'prison_case')],
      [Markup.button.callback('📞 تماس با وکیل', 'prison_lawyer')]
    ];
    
    if (canBuyFreedom) {
      buttons.push([Markup.button.callback(`💰 خرید آزادی ($${cost})`, 'prison_buy_freedom')]);
    }
    
    buttons.push([Markup.button.callback('⏳ گذراندن دوران حبس', 'prison_serve_time')]);
    
    return Markup.inlineKeyboard(buttons);
  },

  // Court Actions (for judges)
  courtMenu: (caseId) => Markup.inlineKeyboard([
    Markup.button.callback('📄 بررسی پرونده', `court_review_${caseId}`),
    Markup.button.callback('⚖️ صدور حکم', `court_verdict_${caseId}`),
    Markup.button.callback('💰 تعیین جریمه', `court_fine_${caseId}`),
    Markup.button.callback('🔒 زندان', `court_prison_${caseId}`),
    Markup.button.callback('✅ تبرئه', `court_acquit_${caseId}`),
    Markup.button.callback('🔙 بعدی', `court_next_${caseId}`)
  ]),

  // Family Actions
  familyMenu: () => Markup.inlineKeyboard([
    Markup.button.callback('👨‍👩‍👧 اعضای خانواده', 'family_members'),
    Markup.button.callback('💍 ازدواج', 'family_marriage'),
    Markup.button.callback('👶 بچه‌دار شدن', 'family_child'),
    Markup.button.callback('🏠 خانه', 'family_home'),
    Markup.button.callback('💰 حمایت مالی', 'family_support'),
    Markup.button.callback('🔙 بازگشت', 'back_main')
  ]),

  // Marriage Proposal
  marriageProposal: (targetUser) => Markup.inlineKeyboard([
    Markup.button.callback('💍 قبول پیشنهاد', `marry_accept_${targetUser}`),
    Markup.button.callback('❌ رد پیشنهاد', `marry_reject_${targetUser}`)
  ]),

  // School Selection
  schoolMenu: (schools) => {
    const keyboard = schools.map(school => [
      Markup.button.callback(`${school.emoji} ${school.name} - شهریه: $${school.fee}`, `school_${school.id}`)
    ]);
    
    keyboard.push([Markup.button.callback('❌ بستن', 'back_education')]);
    
    return Markup.inlineKeyboard(keyboard);
  },

  // International Organizations
  orgsMenu: () => Markup.inlineKeyboard([
    Markup.button.callback('🌐 سازمان ملل', 'org_un'),
    Markup.button.callback('☢️ آژانس انرژی اتمی', 'org_iaea'),
    Markup.button.callback('👮 اینترپل', 'org_interpol'),
    Markup.button.callback('💰 صندوق بین‌المللی پول', 'org_imf'),
    Markup.button.callback('🏥 سازمان بهداشت جهانی', 'org_who'),
    Markup.button.callback('🔙 بازگشت', 'back_diplomacy')
  ]),

  // War Declaration Confirmation
  warConfirm: (targetCountry) => Markup.inlineKeyboard([
    Markup.button.callback('⚔️ تأیید اعلام جنگ', `war_confirm_${targetCountry}`),
    Markup.button.callback('❌ انصراف', `war_cancel_${targetCountry}`)
  ]),

  // Peace Treaty
  peaceOffer: (targetCountry) => Markup.inlineKeyboard([
    Markup.button.callback('🕊️ پذیرش صلح', `peace_accept_${targetCountry}`),
    Markup.button.callback('⚔️ رد صلح', `peace_reject_${targetCountry}`)
  ]),

  // Attack Type Selection (for countries)
  attackTypeMenu: (targetCountry) => Markup.inlineKeyboard([
    Markup.button.callback('🛡️ حمله زمینی', `attack_land_${targetCountry}`),
    Markup.button.callback('✈️ حمله هوایی', `attack_air_${targetCountry}`),
    Markup.button.callback('🚢 حمله دریایی', `attack_naval_${targetCountry}`),
    Markup.button.callback('☢️ حمله همه‌جانبه', `attack_full_${targetCountry}`),
    Markup.button.callback('❌ انصراف', `attack_cancel_${targetCountry}`)
  ]),

  // Terrorist Actions
  terroristMenu: () => Markup.inlineKeyboard([
    Markup.button.callback('💣 عملیات بمب‌گذاری', 'terror_bomb'),
    Markup.button.callback('🔫 حمله مسلحانه', 'terror_shooting'),
    Markup.button.callback('🚗 ربودن گروگان', 'terror_kidnap'),
    Markup.button.callback('💻 حمله سایبری', 'terror_cyber'),
    Markup.button.callback('🔙 انصراف', 'back_main')
  ]),

  // Police Actions
  policeMenu: () => Markup.inlineKeyboard([
    Markup.button.callback('🔍 تحقیقات', 'police_investigate'),
    Markup.button.callback('🚔 دستگیری', 'police_arrest'),
    Markup.button.callback('🔫 تیراندازی هشدار', 'police_warning_shot'),
    Markup.button.callback('🛡️ محافظت از شهروند', 'police_protect'),
    Markup.button.callback('📊 گزارش جرم', 'police_report'),
    Markup.button.callback('🔙 بازگشت', 'back_justice')
  ]),

  // Back Button
  back: (target) => Markup.inlineKeyboard([
    Markup.button.callback('🔙 بازگشت', `back_${target}`)
  ])
};

