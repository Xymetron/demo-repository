/**
 * Company Model - نت‌رین سایبراسفیر
 * Private and government companies for employment and economic simulation
 */

const { v4: uuidv4 } = require('uuid');

const COMPANY_TYPES = {
  PRIVATE: {
    name: 'خصوصی',
    taxRate: 0.15,
    canHire: true,
    canFire: true,
    minCapital: 1000
  },
  GOVERNMENT: {
    name: 'دولتی',
    taxRate: 0.05,
    canHire: true,
    canFire: false,
    minCapital: 5000
  },
  COOPERATIVE: {
    name: 'تعاونی',
    taxRate: 0.08,
    canHire: true,
    canFire: true,
    minCapital: 500
  },
  MULTINATIONAL: {
    name: 'چندملیتی',
    taxRate: 0.20,
    canHire: true,
    canFire: true,
    minCapital: 10000
  }
};

const JOB_POSITIONS = {
  WORKER: { title: 'کارگر', baseSalary: 100, requiredSkill: 0 },
  EMPLOYEE: { title: 'کارمند', baseSalary: 200, requiredSkill: 10 },
  MANAGER: { title: 'مدیر', baseSalary: 500, requiredSkill: 30 },
  DIRECTOR: { title: 'مدیر عامل', baseSalary: 1000, requiredSkill: 50 },
  SCIENTIST: { title: 'دانشمند', baseSalary: 600, requiredSkill: 40 },
  DOCTOR: { title: 'پزشک', baseSalary: 800, requiredSkill: 50 },
  TEACHER: { title: 'معلم', baseSalary: 400, requiredSkill: 30 },
  ENGINEER: { title: 'مهندس', baseSalary: 700, requiredSkill: 40 },
  SOLDIER: { title: 'سرباز', baseSalary: 300, requiredSkill: 20 },
  POLICE: { title: 'پلیس', baseSalary: 350, requiredSkill: 25 }
};

class Company {
  constructor(name, ownerId, type = 'PRIVATE', countryId = null) {
    this.id = uuidv4();
    this.name = name;
    this.ownerId = ownerId;
    this.type = type;
    this.countryId = countryId;

    // Economic status
    this.capital = COMPANY_TYPES[type].minCapital;
    this.revenue = 0;
    this.expenses = 0;
    this.profit = 0;
    this.taxPaid = 0;

    // Employees
    this.employees = []; // { userId, position, salary, hiredAt }
    this.maxEmployees = 50;

    // Business stats
    this.industry = null; // tech, healthcare, education, military, etc.
    this.products = [];
    this.clients = [];
    this.reputation = 50; // 0-100

    // Government relations
    this.licenses = [];
    this.violations = [];

    this.createdAt = Date.now();
    this.lastTaxPaymentAt = null;
  }

  // Hire employee
  hireEmployee(userId, position, salary) {
    if (this.employees.length >= this.maxEmployees) {
      return { success: false, message: 'ظرفیت شرکت تکمیل است' };
    }

    const existingEmployment = this.employees.find(e => e.userId === userId);
    if (existingEmployment) {
      return { success: false, message: 'این کاربر هم‌اکنون شاغل است' };
    }

    const jobInfo = JOB_POSITIONS[position.toUpperCase()];
    if (!jobInfo) {
      return { success: false, message: 'موقعیت شغلی نامعتبر است' };
    }

    if (salary < jobInfo.baseSalary) {
      return { success: false, message: `حداقل حقوق برای ${jobInfo.title}: ${jobInfo.baseSalary}` };
    }

    this.employees.push({
      userId,
      position: jobInfo.title,
      salary,
      hiredAt: Date.now(),
      performance: 50 // 0-100
    });

    return { success: true, message: 'کارمند استخدام شد' };
  }

  // Fire employee
  fireEmployee(userId, reason = '') {
    const typeInfo = COMPANY_TYPES[this.type];
    if (!typeInfo.canFire) {
      return { success: false, message: 'این نوع شرکت نمی‌تواند کارمند اخراج کند' };
    }

    const index = this.employees.findIndex(e => e.userId === userId);
    if (index > -1) {
      const employee = this.employees[index];
      this.employees.splice(index, 1);

      // Severance pay
      const severance = Math.floor(employee.salary * 0.5);
      this.capital -= severance;

      return { 
        success: true, 
        message: 'کارمند اخراج شد',
        severance 
      };
    }

    return { success: false, message: 'کارمند یافت نشد' };
  }

  // Pay salaries
  paySalaries() {
    let totalSalaries = 0;
    const payments = [];

    for (const employee of this.employees) {
      const payment = employee.salary;
      totalSalaries += payment;
      payments.push({
        userId: employee.userId,
        amount: payment
      });
    }

    if (this.capital >= totalSalaries) {
      this.capital -= totalSalaries;
      this.expenses += totalSalaries;
      return { success: true, total: totalSalaries, details: payments };
    }

    return { success: false, message: 'سرمایه کافی برای پرداخت حقوق نیست', needed: totalSalaries };
  }

  // Collect revenue
  addRevenue(amount, source = 'sales') {
    this.revenue += amount;
    this.profit = this.revenue - this.expenses;
    return true;
  }

  // Pay taxes
  payTaxes() {
    const typeInfo = COMPANY_TYPES[this.type];
    const taxableIncome = Math.max(0, this.profit);
    const tax = Math.floor(taxableIncome * typeInfo.taxRate);

    if (this.capital >= tax) {
      this.capital -= tax;
      this.taxPaid += tax;
      this.lastTaxPaymentAt = Date.now();
      return { success: true, amount: tax };
    }

    return { success: false, message: 'سرمایه کافی برای پرداخت مالیات نیست', needed: tax };
  }

  // Add product/service
  addProduct(name, price, cost) {
    const product = {
      id: uuidv4(),
      name,
      price,
      cost,
      profitMargin: price - cost,
      salesCount: 0,
      createdAt: Date.now()
    };

    this.products.push(product);
    return product;
  }

  // Sell product
  sellProduct(productId, quantity = 1) {
    const product = this.products.find(p => p.id === productId);
    if (!product) {
      return { success: false, message: 'محصول یافت نشد' };
    }

    const revenue = product.price * quantity;
    const cost = product.cost * quantity;

    this.addRevenue(revenue);
    this.expenses += cost;
    product.salesCount += quantity;

    return { 
      success: true, 
      revenue, 
      cost, 
      profit: revenue - cost 
    };
  }

  // Get employee by user ID
  getEmployee(userId) {
    return this.employees.find(e => e.userId === userId) || null;
  }

  // Update employee performance
  updateEmployeePerformance(userId, performanceChange) {
    const employee = this.getEmployee(userId);
    if (employee) {
      employee.performance = Math.max(0, Math.min(100, employee.performance + performanceChange));
      return true;
    }
    return false;
  }

  // Get company statistics
  getStatus() {
    return {
      id: this.id,
      name: this.name,
      type: COMPANY_TYPES[this.type].name,
      owner: this.ownerId,
      capital: this.capital,
      revenue: this.revenue,
      expenses: this.expenses,
      profit: this.profit,
      employees: this.employees.length,
      maxEmployees: this.maxEmployees,
      products: this.products.length,
      reputation: this.reputation,
      taxPaid: this.taxPaid
    };
  }

  toJSON() {
    return { ...this };
  }

  static fromJSON(data) {
    const company = new Company(data.name, data.ownerId, data.type, data.countryId);
    Object.assign(company, data);
    return company;
  }
}

module.exports = { Company, COMPANY_TYPES, JOB_POSITIONS };
