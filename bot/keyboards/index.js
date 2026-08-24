/**
 * Keyboard Layouts - نت‌رین سایبراسفیر
 * All inline and reply keyboards for the bot
 */

const { Markup } = require('telegraf');

// Main menu keyboard (reply)
const mainMenuKeyboard = Markup.keyboard([
  ['👤 پروفایل', '🏥 بیمارستان'],
  ['💼 شغل', '🏦 بانک'],
  ['👨‍👩‍👧‍👦 خانواده', '🏛️ کشور'],
  ['⚖️ دادگاه', '🌍 سازمان‌ها'],
  ['⚔️ نبرد', '🦸 قهرمانان'],
  ['🔄 تولد مجدد', '❓ راهنما']
]).resize();

// Profile inline keyboard
const profileKeyboard = Markup.inlineKeyboard([
  [Markup.button.callback('📊 آمار کامل', 'stats_full')],
  [Markup.button.callback('🎒 موجودی', 'inventory'), Markup.button.callback('📜 سوابق', 'records')]
]);

// Hospital keyboard
const hospitalKeyboard = Markup.inlineKeyboard([
  [Markup.button.callback('🏥 دولتی (رایگان)', 'hospital_public')],
  [Markup.button.callback('💎 خصوصی (فوری)', 'hospital_private')],
  [Markup.button.callback('📋 وضعیت درمان', 'hospital_status')]
]);

// Job selection keyboard
const jobKeyboard = Markup.inlineKeyboard([
  [Markup.button.callback('👷 کارگر', 'job_worker')],
  [Markup.button.callback('👨‍💼 کارمند', 'job_employee')],
  [Markup.button.callback('👨‍🔬 دانشمند', 'job_scientist')],
  [Markup.button.callback('👨‍⚕️ پزشک', 'job_doctor')],
  [Markup.button.callback('👨‍🏫 معلم', 'job_teacher')],
  [Markup.button.callback('👮 پلیس', 'job_police')],
  [Markup.button.callback('🪖 سرباز', 'job_soldier')],
  [Markup.button.callback('💼 تأسیس شرکت', 'job_company')]
]);

// Country management keyboard (for leaders)
const countryLeaderKeyboard = Markup.inlineKeyboard([
  [Markup.button.callback('👥 شهروندان', 'country_citizens')],
  [Markup.button.callback('💰 خزانه', 'country_treasury')],
  [Markup.button.callback('📜 قوانین', 'country_laws')],
  [Markup.button.callback('🎖️ نظامی', 'country_military')],
  [Markup.button.callback('🗳️ انتخابات', 'country_election')],
  [Markup.button.callback('🏛️ تغییر ایدئولوژی', 'country_ideology')]
]);

// Country citizen keyboard
const countryCitizenKeyboard = Markup.inlineKeyboard([
  [Markup.button.callback('📋 اطلاعات کشور', 'country_info')],
  [Markup.button.callback('👥 لیست شهروندان', 'country_members')],
  [Markup.button.callback('🚪 خروج از کشور', 'country_leave')]
]);

// Ideology selection keyboard
const ideologyKeyboard = (availableIdeologies) => {
  const buttons = availableIdeologies.map(ideo => 
    Markup.button.callback(ideo.name, `ideology_${ideo.key}`)
  );
  
  const rows = [];
  for (let i = 0; i < buttons.length; i += 2) {
    rows.push(buttons.slice(i, i + 2));
  }
  
  return Markup.inlineKeyboard(rows);
};

// Government role assignment keyboard
const roleAssignmentKeyboard = (roles) => {
  const buttons = roles.map(role => 
    Markup.button.callback(role, `role_${role}`)
  );
  
  const rows = [];
  for (let i = 0; i < buttons.length; i += 2) {
    rows.push(buttons.slice(i, i + 2));
  }
  
  return Markup.inlineKeyboard(rows);
};

// Organization keyboard
const organizationKeyboard = (orgId, isPresident = false) => {
  const buttons = [
    [Markup.button.callback('📋 اطلاعات', `org_info_${orgId}`)],
    [Markup.button.callback('💰 کمک مالی', `org_donate_${orgId}`)]
  ];
  
  if (isPresident) {
    buttons.push([Markup.button.callback('📝 ایجاد پیشنهاد', `org_proposal_${orgId}`)]);
    buttons.push([Markup.button.callback('📅 دستور جلسه', `org_agenda_${orgId}`)]);
  }
  
  buttons.push([Markup.button.callback('🚪 خروج', `org_leave_${orgId}`)]);
  
  return Markup.inlineKeyboard(buttons);
};

// Organizations list keyboard
const organizationsListKeyboard = (organizations) => {
  const buttons = organizations.map(org => 
    Markup.button.callback(org.name, `org_select_${org.id}`)
  );
  
  const rows = [];
  for (let i = 0; i < buttons.length; i += 2) {
    rows.push(buttons.slice(i, i + 2));
  }
  
  return Markup.inlineKeyboard(rows);
};

// Family keyboard
const familyKeyboard = Markup.inlineKeyboard([
  [Markup.button.callback('💕 ازدواج', 'family_marriage')],
  [Markup.button.callback('👶 بچه‌دار شدن', 'family_children')],
  [Markup.button.callback('🏠 مدیریت خانواده', 'family_manage')],
  [Markup.button.callback('💔 طلاق', 'family_divorce')]
]);

// Court keyboard
const courtKeyboard = Markup.inlineKeyboard([
  [Markup.button.callback('⚖️ تشکیل پرونده', 'court_case')],
  [Markup.button.callback('📋 پرونده‌های من', 'court_my_cases')],
  [Markup.button.callback('💰 پرداخت وثیقه', 'court_bail')]
]);

// Battle/War keyboard
const battleKeyboard = Markup.inlineKeyboard([
  [Markup.button.callback('⚔️ حمله به بازیکن', 'battle_player')],
  [Markup.button.callback('🏰 حمله به کشور', 'battle_country')],
  [Markup.button.callback('🛡️ دفاع', 'battle_defend')],
  [Markup.button.callback('📊 آمار جنگ', 'battle_stats')]
]);

// Hero/Villain path keyboard
const powerPathKeyboard = Markup.inlineKeyboard([
  [Markup.button.callback('🔮 جادو', 'path_magic')],
  [Markup.button.callback('🔬 تکنولوژی', 'path_technology')],
  [Markup.button.callback('🥋 هنرهای رزمی', 'path_martial')],
  [Markup.button.callback('✨ ذاتی', 'path_innate')],
  [Markup.button.callback('❌ انصراف', 'path_none')]
]);

// Faction selection keyboard
const factionKeyboard = Markup.inlineKeyboard([
  [Markup.button.callback('🦸 قهرمان', 'faction_hero')],
  [Markup.button.callback('🦹 شرور', 'faction_villain')],
  [Markup.button.callback('😐 خنثی', 'faction_neutral')]
]);

// Play mode selection keyboard
const playModeKeyboard = Markup.inlineKeyboard([
  [Markup.button.callback('👤 تک‌نفره', 'mode_solo')],
  [Markup.button.callback('👥 گروهی', 'mode_group')]
]);

// Yes/No confirmation keyboard
const confirmKeyboard = (yesCallback, noCallback) => Markup.inlineKeyboard([
  [Markup.button.callback('✅ بله', yesCallback), Markup.button.callback('❌ خیر', noCallback)]
]);

// Back button
const backKeyboard = (callback) => Markup.inlineKeyboard([
  [Markup.button.callback('🔙 بازگشت', callback)]
]);

// Pagination keyboard
const paginationKeyboard = (page, totalPages, prefix) => {
  const buttons = [];
  
  if (page > 1) {
    buttons.push(Markup.button.callback('◀️ قبلی', `${prefix}_page_${page - 1}`));
  }
  
  buttons.push(Markup.button.callback(`${page}/${totalPages}`, 'page_info'));
  
  if (page < totalPages) {
    buttons.push(Markup.button.callback('بعدی ▶️', `${prefix}_page_${page + 1}`));
  }
  
  return Markup.inlineKeyboard([buttons]);
};

// Rebirth keyboard
const rebirthKeyboard = Markup.inlineKeyboard([
  [Markup.button.callback('🔄 تولد در همین کشور', 'rebirth_same')],
  [Markup.button.callback('🌍 تولد در کشور جدید', 'rebirth_new')],
  [Markup.button.callback('👨‍👩‍👧‍👦 پیوستن به خانواده', 'rebirth_family')]
]);

// Admin keyboard (for bot admins)
const adminKeyboard = Markup.inlineKeyboard([
  [Markup.button.callback('📊 آمار کلی', 'admin_stats')],
  [Markup.button.callback('👥 کاربران', 'admin_users')],
  [Markup.button.callback('🏛️ کشورها', 'admin_countries')],
  [Markup.button.callback('💾 ذخیره دستی', 'admin_save')],
  [Markup.button.callback('🔄 ریست', 'admin_reset')]
]);

module.exports = {
  mainMenuKeyboard,
  profileKeyboard,
  hospitalKeyboard,
  jobKeyboard,
  countryLeaderKeyboard,
  countryCitizenKeyboard,
  ideologyKeyboard,
  roleAssignmentKeyboard,
  organizationKeyboard,
  organizationsListKeyboard,
  familyKeyboard,
  courtKeyboard,
  battleKeyboard,
  powerPathKeyboard,
  factionKeyboard,
  playModeKeyboard,
  confirmKeyboard,
  backKeyboard,
  paginationKeyboard,
  rebirthKeyboard,
  adminKeyboard
};
