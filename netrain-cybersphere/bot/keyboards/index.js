/**
 * Main Keyboards for Netrain Cybersphere Bot
 */

const { Markup } = require('telegraf');

// Main Menu Keyboard
const mainMenuKeyboard = Markup.keyboard([
  ['👤 پروفایل', '🏥 بیمارستان'],
  ['💼 شغل', '🏦 بانک'],
  ['👨‍👩‍👧‍👦 خانواده', '🏛️ کشور'],
  ['⚖️ دادگاه', '🌍 سازمان‌ها'],
  ['⚔️ نبرد', '🦸 قهرمانان'],
  ['🔄 تولد مجدد', '❓ راهنما']
]).resize().oneTime();

// Profile Menu
const profileMenu = Markup.inlineKeyboard([
  Markup.button.callback('📊 وضعیت کامل', 'status_full'),
  Markup.button.callback('🎒 موجودی', 'inventory'),
  Markup.button.callback('📜 تاریخچه', 'history'),
  Markup.button.callback('🔙 بازگشت', 'back_main')
]);

// Hospital Menu
const hospitalMenu = Markup.inlineKeyboard([
  Markup.button.callback('🏥 بیمارستان دولتی (رایگان)', 'hospital_public'),
  Markup.button.callback('💎 بیمارستان خصوصی (فوری)', 'hospital_private'),
  Markup.button.callback('🔙 بازگشت', 'back_main')
]);

// Job Menu
const jobMenu = Markup.inlineKeyboard([
  Markup.button.callback('🔍 جستجوی شغل', 'job_search'),
  Markup.button.callback('💼 لیست مشاغل', 'job_list'),
  Markup.button.callback('📈 ارتقاء شغلی', 'job_promote'),
  Markup.button.callback('🏢 تأسیس شرکت', 'job_create_company'),
  Markup.button.callback('🔙 بازگشت', 'back_main')
]);

// Bank Menu
const bankMenu = Markup.inlineKeyboard([
  Markup.button.callback('💰 موجودی', 'bank_balance'),
  Markup.button.callback('📤 انتقال وجه', 'bank_transfer'),
  Markup.button.callback('📄 پرداخت مالیات', 'bank_tax'),
  Markup.button.callback('🏦 وام', 'bank_loan'),
  Markup.button.callback('🔙 بازگشت', 'back_main')
]);

// Family Menu
const familyMenu = Markup.inlineKeyboard([
  Markup.button.callback('👨‍👩‍👧‍👦 اعضای خانواده', 'family_members'),
  Markup.button.callback('💍 ازدواج', 'family_marriage'),
  Markup.button.callback('👶 بچه‌دار شدن', 'family_child'),
  Markup.button.callback('🏠 پرورشگاه', 'family_orphanage'),
  Markup.button.callback('🔙 بازگشت', 'back_main')
]);

// Country Menu
const countryMenu = Markup.inlineKeyboard([
  Markup.button.callback('🏛️ اطلاعات کشور', 'country_info'),
  Markup.button.callback('👑 دولت', 'country_government'),
  Markup.button.callback('📜 قوانین', 'country_laws'),
  Markup.button.callback('🤝 پیمان‌ها', 'country_treaties'),
  Markup.button.callback('⚔️ جنگ', 'country_war'),
  Markup.button.callback('🔙 بازگشت', 'back_main')
]);

// Court Menu
const courtMenu = Markup.inlineKeyboard([
  Markup.button.callback('⚖️ شکایت', 'court_complaint'),
  Markup.button.callback('📋 پرونده‌ها', 'court_cases'),
  Markup.button.callback('💰 پرداخت وثیقه', 'court_bail'),
  Markup.button.callback('🔙 بازگشت', 'back_main')
]);

// Organizations Menu
const organizationsMenu = Markup.inlineKeyboard([
  Markup.button.callback('🌍 سازمان ملل', 'org_un'),
  Markup.button.callback('☢️ آژانس انرژی اتمی', 'org_iaea'),
  Markup.button.callback('👮 اینترپل', 'org_interpol'),
  Markup.button.callback('💰 کمک مالی', 'org_donate'),
  Markup.button.callback('🔙 بازگشت', 'back_main')
]);

// Battle Menu
const battleMenu = Markup.inlineKeyboard([
  Markup.button.callback('⚔️ حمله به بازیکن', 'battle_player'),
  Markup.button.callback('🗡️ ترور', 'battle_assassinate'),
  Markup.button.callback('🛡️ دفاع', 'battle_defend'),
  Markup.button.callback('🔙 بازگشت', 'back_main')
]);

// Hero Menu
const heroMenu = Markup.inlineKeyboard([
  Markup.button.callback('🦸 وضعیت قهرمان', 'hero_status'),
  Markup.button.callback('✨ کسب قدرت', 'hero_power'),
  Markup.button.callback('🎓 مدرسه جادوگری', 'hero_magic'),
  Markup.button.callback('🔬 دانشگاه علوم', 'hero_science'),
  Markup.button.callback('🔙 بازگشت', 'back_main')
]);

// Rebirth Menu
const rebirthMenu = Markup.inlineKeyboard([
  Markup.button.callback('🔄 تولد مجدد (هزینه: 1000 سکه)', 'rebirth_confirm'),
  Markup.button.callback('🔙 بازگشت', 'back_main')
]);

// Back Button
const backButton = Markup.inlineKeyboard([
  Markup.button.callback('🔙 بازگشت به منو اصلی', 'back_main')
]);

// Yes/No Confirmation
const confirmKeyboard = Markup.inlineKeyboard([
  Markup.button.callback('✅ بله', 'confirm_yes'),
  Markup.button.callback('❌ خیر', 'confirm_no')
]);

// Country Creation
const countryCreationKeyboard = Markup.inlineKeyboard([
  Markup.button.callback('🏛️ ایجاد کشور جدید', 'country_create'),
  Markup.button.callback('📋 لیست کشورها', 'country_list'),
  Markup.button.callback('🔙 بازگشت', 'back_main')
]);

// Government Positions
const governmentKeyboard = Markup.inlineKeyboard([
  Markup.button.callback('🗳️ انتخابات', 'gov_election'),
  Markup.button.callback('📯 انتصابات', 'gov_appointment'),
  Markup.button.callback('💰 بودجه کشور', 'gov_budget'),
  Markup.button.callback('🔙 بازگشت', 'back_main')
]);

// War Menu
const warMenu = Markup.inlineKeyboard([
  Markup.button.callback('⚔️ اعلام جنگ', 'war_declare'),
  Markup.button.callback('🕊️ صلح', 'war_peace'),
  Markup.button.callback('📊 وضعیت جنگ', 'war_status'),
  Markup.button.callback('🔙 بازگشت', 'back_main')
]);

module.exports = {
  mainMenuKeyboard,
  profileMenu,
  hospitalMenu,
  jobMenu,
  bankMenu,
  familyMenu,
  countryMenu,
  courtMenu,
  organizationsMenu,
  battleMenu,
  heroMenu,
  rebirthMenu,
  backButton,
  confirmKeyboard,
  countryCreationKeyboard,
  governmentKeyboard,
  warMenu
};
