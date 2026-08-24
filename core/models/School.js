/**
 * School Model - نت‌رین سایبراسفیر
 * Educational institutions for skill development and power path training
 */

const { v4: uuidv4 } = require('uuid');

const SCHOOL_TYPES = {
  MAGIC: {
    name: 'مدرسه جادوگری',
    powerPath: 'magic',
    minAge: 12,
    tuition: 500,
    duration: 365, // days
    skills: ['spell_casting', 'potion_making', 'divination', 'telekinesis']
  },
  TECHNOLOGY: {
    name: 'دانشگاه تکنولوژی',
    powerPath: 'technology',
    minAge: 18,
    tuition: 1000,
    duration: 730, // days (4 years)
    skills: ['programming', 'robotics', 'ai_development', 'cybersecurity']
  },
  MARTIAL: {
    name: 'آکادمی هنرهای رزمی',
    powerPath: 'martial',
    minAge: 8,
    tuition: 300,
    duration: 180, // days
    skills: ['combat', 'meditation', 'stealth', 'weapon_mastery']
  },
  INNATE: {
    name: 'مرکز کشف استعداد ذاتی',
    powerPath: 'innate',
    minAge: 5,
    tuition: 200,
    duration: 90, // days
    skills: ['self_discovery', 'power_awakening', 'energy_control']
  },
  GENERAL: {
    name: 'مدرسه عمومی',
    powerPath: null,
    minAge: 6,
    tuition: 100,
    duration: 3650, // days (10 years)
    skills: ['literacy', 'mathematics', 'science', 'history']
  }
};

class School {
  constructor(name, type, countryId, founderId) {
    this.id = uuidv4();
    this.name = name;
    this.type = type;
    this.countryId = countryId;
    this.founderId = founderId;

    // School info
    const typeInfo = SCHOOL_TYPES[type];
    this.powerPath = typeInfo.powerPath;
    this.minAge = typeInfo.minAge;
    this.baseTuition = typeInfo.tuition;
    this.programDuration = typeInfo.duration;
    this.availableSkills = typeInfo.skills;

    // Students
    this.students = []; // { userId, enrolledAt, progress, skills, paidTuition }
    this.maxStudents = 100;

    // Staff
    this.teachers = []; // { userId, subject, salary, rating }
    this.principalId = founderId;

    // Financials
    this.budget = 0;
    this.revenue = 0;
    this.expenses = 0;

    // Reputation
    this.rating = 50; // 0-100
    this.graduateCount = 0;

    this.createdAt = Date.now();
  }

  // Enroll student
  enrollStudent(user) {
    if (this.students.length >= this.maxStudents) {
      return { success: false, message: 'ظرفیت مدرسه تکمیل است' };
    }

    if (user.age < this.minAge) {
      return { success: false, message: `حداقل سن برای این مدرسه: ${this.minAge} سال` };
    }

    if (user.balance < this.baseTuition) {
      return { success: false, message: `شهریه کافی نیست: ${this.baseTuition}` };
    }

    const existingStudent = this.students.find(s => s.userId === user.id);
    if (existingStudent) {
      return { success: false, message: 'کاربر هم‌اکنون در این مدرسه ثبت‌نام کرده است' };
    }

    // Deduct tuition
    user.removeBalance(this.baseTuition);
    this.budget += this.baseTuition;
    this.revenue += this.baseTuition;

    this.students.push({
      userId: user.id,
      enrolledAt: Date.now(),
      progress: 0,
      skills: [],
      paidTuition: this.baseTuition,
      graduated: false
    });

    return { 
      success: true, 
      message: 'ثبت‌نام موفقیت‌آمیز بود',
      duration: this.programDuration 
    };
  }

  // Remove student
  removeStudent(userId) {
    const index = this.students.findIndex(s => s.userId === userId);
    if (index > -1) {
      this.students.splice(index, 1);
      return true;
    }
    return false;
  }

  // Add teacher
  hireTeacher(userId, subject, salary) {
    const teacher = {
      userId,
      subject,
      salary,
      rating: 50,
      hiredAt: Date.now()
    };

    this.teachers.push(teacher);
    return teacher;
  }

  // Fire teacher
  fireTeacher(userId) {
    const index = this.teachers.findIndex(t => t.userId === userId);
    if (index > -1) {
      this.teachers.splice(index, 1);
      return true;
    }
    return false;
  }

  // Pay teacher salaries
  payTeacherSalaries() {
    let totalSalaries = 0;
    
    for (const teacher of this.teachers) {
      totalSalaries += teacher.salary;
    }

    if (this.budget >= totalSalaries) {
      this.budget -= totalSalaries;
      this.expenses += totalSalaries;
      return { success: true, total: totalSalaries };
    }

    return { success: false, message: 'بودجه کافی برای پرداخت حقوق نیست', needed: totalSalaries };
  }

  // Update student progress
  updateStudentProgress(userId, progressChange) {
    const student = this.students.find(s => s.userId === userId);
    if (!student) {
      return { success: false, message: 'دانش‌آموز یافت نشد' };
    }

    student.progress = Math.max(0, Math.min(100, student.progress + progressChange));

    // Check for graduation
    if (student.progress >= 100 && !student.graduated) {
      return this.graduateStudent(userId);
    }

    return { success: true, progress: student.progress };
  }

  // Graduate student
  graduateStudent(userId) {
    const studentIndex = this.students.findIndex(s => s.userId === userId);
    if (studentIndex === -1) {
      return { success: false, message: 'دانش‌آموز یافت نشد' };
    }

    const student = this.students[studentIndex];
    
    // Award all skills
    const newSkills = [...this.availableSkills];
    student.skills = newSkills;
    student.graduated = true;

    this.graduateCount++;
    this.rating = Math.min(100, this.rating + 2);

    // Remove from students list after graduation
    this.students.splice(studentIndex, 1);

    return { 
      success: true, 
      message: 'تبریک! فارغ‌التحصیل شدید',
      skills: newSkills 
    };
  }

  // Get student by user ID
  getStudent(userId) {
    return this.students.find(s => s.userId === userId) || null;
  }

  // Check if user is enrolled
  isEnrolled(userId) {
    return this.students.some(s => s.userId === userId);
  }

  // Get school statistics
  getStatus() {
    return {
      id: this.id,
      name: this.name,
      type: SCHOOL_TYPES[this.type]?.name || this.type,
      powerPath: this.powerPath || 'عمومی',
      students: this.students.length,
      maxStudents: this.maxStudents,
      teachers: this.teachers.length,
      budget: this.budget,
      revenue: this.revenue,
      expenses: this.expenses,
      rating: this.rating,
      graduates: this.graduateCount
    };
  }

  toJSON() {
    return { ...this };
  }

  static fromJSON(data) {
    const school = new School(data.name, data.type, data.countryId, data.founderId);
    Object.assign(school, data);
    return school;
  }
}

module.exports = { School, SCHOOL_TYPES };
