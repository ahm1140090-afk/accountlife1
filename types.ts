
export type Language = 'ar' | 'en';

export type View = 'dashboard' | 'transactions' | 'bills' | 'customers' | 'suppliers' | 'chart_of_accounts' | 'invoices' | 'reports' | 'customer_comprehensive_report' | 'payment_receipts' | 'payment_vouchers' | 'settings' | 'employees' | 'employee_custodies' | 'payroll' | 'therapist_payroll' | 'hr_forms' | 'journal_entries' | 'users' | 'purchase_returns' | 'sales_returns' | 'recurring_transactions' | 'fixed_assets' | 'bank_reconciliation' | 'petty_cash' | 'budgets' | 'payment_history' | 'time_tracking' | 'accrued_expenses' | 'cost_centers' | 'inventory' | 'ai_assistant' | 'year_closing' | 'statements' | 'software_update' | 'installments' | 'google_sheets' | 'clinics_services' | 'price_quotations' | 'purchase_orders' | 'sales_commissions' | 'appointments' | 'excel_templates';

declare global {
  interface Window {
    handlePrint: (id: string) => void;
    handleExportCSV: (data: any[], headers: any, fileName: string) => void;
    handleExportExcel: (data: any[], headers: any, fileName: string) => void;
    handleImportExcel: (file: File, callback: (headers: string[], rows: any[]) => void) => void;
    ensurePdfLibsLoaded: () => Promise<void>;
    html2canvas: any;
    jspdf: any;
  }
}

export enum AccountType {
  ASSET = 'ASSET',
  LIABILITY = 'LIABILITY',
  EQUITY = 'EQUITY',
  REVENUE = 'REVENUE',
  EXPENSE = 'EXPENSE'
}

export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense',
  TRANSFER = 'transfer'
}

export enum UserRole {
  ADMIN = 'admin',
  ACCOUNTANT = 'accountant',
  VIEWER = 'viewer'
}

export enum SaveState {
  IDLE = 'idle',
  SAVING = 'saving',
  SAVED = 'saved'
}

export interface Attachment { id: string; name: string; type: string; data: string; }

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: TransactionType;
  accountId?: string;
  assetAccountId?: string;
  toAssetAccountId?: string;
  journalEntryId?: string;
  entityType?: EntityType;
  entityId?: string;
  attachments?: Attachment[];
  costCenterId?: string;
  payrollMonth?: string;
  paymentVoucherId?: string;
  invoiceId?: string;
  billId?: string;
  paymentReceiptId?: string;
  updatedAt?: number;
}

export interface JournalEntryLine {
  id: string;
  accountId: string;
  debit: number;
  credit: number;
  description: string;
  entityType?: EntityType;
  entityId?: string;
  costCenterId?: string;
  reconciliationId?: string;
}

export interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  lines: JournalEntryLine[];
  entityName?: string;
  invoiceNumber?: string;
  updatedAt?: number;
}

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  parentId: string | null;
  balance: number;
  accountNumber?: string;
  iban?: string;
  updatedAt?: number;
}

export type EntityType = 'customer' | 'supplier' | 'employee';

export interface Customer { 
  id: string; 
  customerNumber: string; 
  name: string; 
  email: string; 
  phone: string; 
  address?: string; 
  idNumber?: string; 
  idExpirationDate?: string; 
  guardianName?: string; // اسم ولي الأمر
  guardianCivilId?: string; // الرقم المدني لولي الأمر
  updatedAt?: number; 
}

export type AppointmentStatus = 'confirmed' | 'completed' | 'postponed' | 'cancelled';

export interface Appointment {
  id: string;
  appointmentNumber: string; // e.g. APT-001
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  customerId?: string; // عميل مسجل اختياري
  clientName: string; // اسم العميل (مسجل أو يدوي)
  clientPhone?: string;
  guardianName?: string; // اسم ولي الأمر
  guardianCivilId?: string; // الرقم المدني لولي الأمر
  status: AppointmentStatus; // تم | اتاجل | إلغاء | مؤكد
  postponedToDate?: string;
  postponedToTime?: string;
  serviceId?: string;
  serviceName?: string;
  clinicId?: string;
  clinicName?: string;
  therapistId?: string;
  therapistName?: string;
  cost?: number;
  notes?: string;
  updatedAt?: number;
}
export interface Supplier { id: string; supplierNumber: string; name: string; email: string; phone: string; address?: string; idNumber?: string; updatedAt?: number; }
export interface Employee { 
  id: string; 
  employeeNumber: string; 
  name: string; 
  position: string; 
  paymentType: 'Salaried' | 'Hourly' | 'CommissionOnly'; 
  baseSalary: number; 
  hourlyRate: number; 
  email: string; 
  phone: string; 
  address?: string; 
  hireDate?: string; 
  terminationDate?: string; 
  standardWorkHours?: number; 
  bankAccountId?: string; 
  iban?: string; 
  isTherapist?: boolean;
  isSalesRep?: boolean;
  defaultTherapistCommissionRate?: number;
  defaultTherapistCommissionMaxAmount?: number;
  defaultSalesRepCommissionRate?: number;
  defaultSalesRepCommissionMaxAmount?: number;
  annualLeaveDays?: number; // رصيد الإجازة السنوية الافتراضي (مثلاً 21 أو 30 يوم)
  updatedAt?: number; 
}

export interface EmployeeAdvance {
  id: string;
  advanceNumber: string; // رقم السلفة e.g. ADV-001
  employeeId: string;
  employeeName?: string;
  amount: number; // إجمالي مبلغ السلفة
  date: string; // تاريخ صرف السلفة
  repaymentType: 'monthly_deduction' | 'lump_sum'; // طريقة السداد: أقساط شهرية أو دفعة واحدة
  monthlyDeductionAmount: number; // القسط الشهري المخصوم
  paidBackAmount: number; // المبلغ المسدد حتى الآن
  status: 'active' | 'fully_paid' | 'cancelled'; // نشطة | مسددة بالكامل | ملغاة
  assetAccountId: string; // حساب الصرف (خزينة / بنك)
  advanceAccountId?: string; // حساب سلف الموظفين الافتراضي
  journalEntryId?: string;
  notes?: string;
  updatedAt?: number;
}

export interface EndOfServiceSettlement {
  id: string;
  settlementNumber: string; // رقم المخالصة e.g. EOS-001
  employeeId: string;
  employeeName: string;
  employeeNumber?: string;
  hireDate: string;
  terminationDate: string;
  settlementDate: string;
  tenureYears: number;
  tenureMonths: number;
  tenureDays: number;
  calculationReason: string;
  baseSalary: number;
  gratuityAmount: number;
  leaveDays: number;
  leaveEncashmentAmount: number;
  advanceDeductions: number;
  custodyDeductions: number;
  netSettlementAmount: number;
  paymentVoucherNumber?: string;
  journalEntryNumber?: string;
  assetAccountId?: string;
  notes?: string;
  updatedAt?: number;
}
export interface ProductBatch {
  id: string;
  quantity: number;
  unitCost: number;
  date: string;
  billId: string;
}

export interface Product { id: string; sku: string; name: string; unit: string; currentStock: number; unitCost: number; salePrice: number; reorderPoint: number; category?: string; batches?: ProductBatch[]; updatedAt?: number; }

export interface Clinic {
  id: string;
  name: string;
  code?: string;
  updatedAt?: number;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  clinicIds: string[];
  description?: string;
  updatedAt?: number;
}

export interface CostCenter {
  id: string;
  name: string;
  code?: string;
  isActive: boolean;
  updatedAt?: number;
}

export interface RecurringTransaction {
  id: string;
  name: string;
  frequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
  dayOfMonth?: number; // 1 = بداية الشهر، أو أي يوم من 1 إلى 31
  isActive?: boolean; // true = نشط، false = متوقف مؤقتاً
  lastRunDate?: string; // آخر تاريخ تم إنشاء قيد له تلقائياً
  startDate: string;
  endDate: string | null;
  nextDueDate: string;
  transactionDetails: {
    description: string;
    amount: number;
    type: TransactionType;
    accountId?: string;
    assetAccountId?: string;
    toAssetAccountId?: string;
  };
  updatedAt?: number;
}

export interface FixedAsset {
  id: string;
  name: string;
  acquisitionDate: string;
  acquisitionCost: number;
  usefulLifeYears: number;
  salvageValue: number;
  assetAccountId: string;
  accumulatedDepreciationAccountId: string;
  depreciationExpenseAccountId: string;
  updatedAt?: number;
}

export interface Reconciliation {
  id: string;
  accountId: string;
  statementDate: string;
  statementBalance: number;
  lineIds: string[];
  updatedAt?: number;
}

export interface Budget {
  id: string;
  accountId: string;
  period: string;
  amount: number;
  updatedAt?: number;
}

export interface AccruedExpense {
  id: string;
  date: string;
  description: string;
  amount: number;
  expenseAccountId: string;
  liabilityAccountId: string;
  status: 'Accrued' | 'Paid';
  updatedAt?: number;
}

export interface InvoiceItem {
  id: string;
  productId?: string;
  serviceId?: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface InvoiceInstallment {
  id: string;
  dueDate: string;
  amount: number;
  isPaid: boolean;
  paymentReceiptId?: string;
}

export interface Invoice {
  id: string; 
  invoiceNumber: string; 
  orderNumber?: string; 
  issueDate: string; 
  customerId: string; 
  customerName?: string; 
  revenueAccountId: string; 
  clinicId?: string; 
  totalAmount: number; 
  discount?: number;
  discountType?: 'fixed' | 'percentage';
  discountValue?: number;
  paidAmount: number; 
  returnedAmount?: number; 
  isCash: boolean; 
  items: InvoiceItem[]; 
  attachments?: Attachment[]; 
  assetAccountId?: string; 
  installments?: InvoiceInstallment[]; 
  therapistId?: string;
  therapistName?: string;
  therapistCommissionType?: 'percentage' | 'fixed';
  therapistCommissionValue?: number;
  therapistCommissionBaseAmount?: number;
  therapistCommissionMaxAmount?: number;
  therapistCommissionAmount?: number;
  salesRepId?: string;
  salesRepName?: string;
  salesRepCommissionType?: 'percentage' | 'fixed';
  salesRepCommissionValue?: number;
  salesRepCommissionBaseAmount?: number;
  salesRepCommissionMaxAmount?: number;
  salesRepCommissionAmount?: number;
  updatedAt?: number;
}

export interface BillInstallment {
  id: string;
  dueDate: string;
  amount: number;
  isPaid: boolean;
  paymentVoucherId?: string;
}

export interface Bill {
  id: string; name: string; billNumber?: string; orderNumber?: string; billDate: string; accountId: string; supplierId: string; supplierName?: string; amount: number; paidAmount: number; returnedAmount?: number; isCash: boolean; items?: any[]; attachments?: Attachment[]; costCenterId?: string; discount?: number; installments?: BillInstallment[]; updatedAt?: number;
}

export interface PriceQuotationItem {
  id: string;
  productId?: string;
  serviceId?: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface PriceQuotation {
  id: string;
  quotationNumber: string;
  date: string;
  customerId: string;
  customerName?: string;
  totalAmount: number;
  discount?: number;
  discountType?: 'fixed' | 'percentage';
  discountValue?: number;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Invoiced';
  items: PriceQuotationItem[];
  notes?: string;
  updatedAt?: number;
}

export interface PurchaseOrderItem {
  id: string;
  productId?: string;
  description: string;
  quantity: number;
  unitCost: number;
}

export interface PurchaseOrder {
  id: string;
  orderNumber: string;
  date: string;
  supplierId: string;
  supplierName?: string;
  totalAmount: number;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Billed';
  items: PurchaseOrderItem[];
  notes?: string;
  updatedAt?: number;
}

export interface InstallmentItem {
  id: string;
  dueDate: string;
  amount: number;
  isPaid: boolean;
  paidDate?: string;
  paymentReceiptId?: string;
  paymentVoucherId?: string;
  label?: string;
  type?: 'down_payment' | 'regular' | 'final_payment';
}

export interface InstallmentPlan {
  id: string;
  description: string;
  partyType: EntityType;
  partyId: string;
  totalAmount: number;
  startDate: string;
  frequency: 'daily' | 'weekly' | 'biweekly' | 'monthly' | 'yearly';
  installmentCount: number;
  debtAccountId: string; // The sub-ledger account (A/R or A/P)
  assetAccountId: string; // The payment source/target account
  installments: InstallmentItem[];
  downPayment?: number;
  downPaymentDate?: string;
  finalPayment?: number;
  finalPaymentDate?: string;
  relatedDocId?: string;
  relatedDocIds?: string[];
  relatedDocType?: 'invoice' | 'bill';
  createdAt: string;
  updatedAt?: number;
}

export interface TherapistCourseSession {
  id: string;
  sessionNumber: number; // رقم الحصة (مثلاً الحصة 1، 2، 3 ...)
  date: string; // تاريخ تنفيذ الحصة (YYYY-MM-DD)
  time?: string; // وقت الحصة إن وجد
  startTime?: string; // من الساعة
  endTime?: string; // إلى الساعة
  hoursCount?: number; // عدد الساعات
  sessionsCount?: number; // عدد الحصص المحتسبة (الساعة = حصة واحدة)
  notes?: string; // ملاحظات الجلسة أو حالة المريض
  recordedAt: number; // وقت التسجيل الفعلي
  commissionAmount?: number; // قيمة العمولة المستحقة عن هذه الحصة
}

export interface TherapistCourseCommission {
  id: string;
  courseCode?: string; // رمز العقد/الكورس e.g. TCC-001
  therapistId: string; // المعالج
  therapistName: string;
  courseName: string; // اسم الكورس (مثل: كورس علاج طبيعي مكثف)
  customerId?: string; // العميل/المريض
  customerName?: string;
  invoiceId?: string; // الفاتورة المرتبطة إن وجدت
  invoiceNumber?: string;
  totalSessions: number; // إجمالي الحصص/الجلسات (مثلاً 12 حصة)
  completedSessions: number; // الحصص المنجزة حتى الآن
  commissionType: 'percentage' | 'fixed'; // نوع النسبة: نسبة مئوية من الكورس أو مبلغ ثابت للحصة/الكورس
  commissionRate: number; // النسبة المئوية (%) أو القيمة الإجمالية
  maxCommissionAmount?: number; // الحد الأقصى لمبلغ العمولة للكورس (اختياري، 0 = بدون حد أقصى)
  coursePrice: number; // السعر الإجمالي للكورس
  commissionCalculationMode?: 'per_session' | 'total_course'; // طريقة حساب عمولة الحصة
  commissionPerSession?: number; // قيمة عمولة الحصة الواحدة المحسوبة
  totalCommissionEarned?: number; // إجمالي العمولة المكتسبة حتى الآن
  sessionsLog?: TherapistCourseSession[]; // سجل الحصص المنفذة بتواريخها وملاحظاتها
  startDate?: string;
  endDate?: string;
  status: 'active' | 'completed' | 'cancelled'; // الحالة
  notes?: string;
  updatedAt?: number;
}

export type CustodyStatus = 'active' | 'partially_settled' | 'settled' | 'cancelled';

export interface CustodyExpenseItem {
  id: string;
  date: string;
  expenseAccountId: string;
  expenseAccountName?: string;
  amount: number;
  description: string;
  invoiceNumber?: string;
  costCenterId?: string;
  attachmentName?: string;
}

export interface CustodySettlement {
  id: string;
  settlementNumber: string;
  date: string;
  totalExpenses: number;
  returnedAmount: number;
  returnAccountId?: string;
  journalEntryId?: string;
  notes?: string;
  items: CustodyExpenseItem[];
  updatedAt?: number;
}

export type CustodyCategoryType = 'financial' | 'in_kind'; // عهدة مالية | عهدة عينية (أصول/ملابس/أختام)
export type InKindStatus = 'in_possession' | 'returned' | 'damaged' | 'lost'; // بذمة الموظف | تم الإرجاع | تالف | مفقود
export type InKindItemCategory = 'uniform' | 'stamp' | 'device' | 'key' | 'tool' | 'document' | 'other';

export interface EmployeeCustody {
  id: string;
  custodyNumber: string;
  custodyType?: CustodyCategoryType; // 'financial' (default) or 'in_kind'
  date: string;
  employeeId: string;
  employeeName: string;

  // Financial fields
  amount?: number;
  fromAccountId?: string;
  custodyAccountId?: string;
  settledAmount?: number;
  returnedAmount?: number;
  remainingAmount?: number;
  settlements?: CustodySettlement[];
  journalEntryId?: string;

  // In-Kind (non-cash) fields (أختام، ملابس، أجهزة، مفاتيح، إلخ)
  itemName?: string; // اسم العهدة (مثل: ختم الشركة الرسمي، زي العمل، جهاز لابتوب)
  inKindCategory?: InKindItemCategory | string; // تصنيف العهدة العينية
  quantity?: number; // العدد / الكمية
  serialNumber?: string; // الرقم التسلسلي / كود الأصل
  condition?: string; // حالة الصنف عند التسليم (جديد، ممتاز، جيد، مستعمل)
  expectedReturnDate?: string; // تاريخ الإرجاع المتوقع
  actualReturnDate?: string; // تاريخ الإرجاع الفعلي
  returnCondition?: string; // حالة الصنف عند الاسترجاع
  inKindStatus?: InKindStatus; // حالة العهدة العينية

  description: string;
  status: CustodyStatus;
  costCenterId?: string;
  notes?: string;
  updatedAt?: number;
}

export type PaymentMethod = 'cash' | 'knet' | 'link' | 'transfer' | 'check';

export interface InvoiceAllocation {
  invoiceId: string;
  amount: number;
}

export interface PaymentReceipt { 
  id: string; 
  receiptNumber: string; 
  date: string; 
  customerId: string; 
  partyName: string; 
  partyType: EntityType; 
  amount: number; 
  paymentMethod?: PaymentMethod;
  commissionRate?: number;
  commissionAmount?: number;
  netAmount?: number;
  feeAccountId?: string;
  assetAccountId: string; 
  accountId: string; 
  description: string; 
  invoiceId?: string; 
  invoiceAllocations?: InvoiceAllocation[];
  checkNumber?: string; 
  referenceNumber?: string; 
  installmentId?: string; 
  updatedAt?: number; 
}
export interface PaymentVoucher { id: string; voucherNumber: string; date: string; payeeId: string; payeeName: string; payeeType: EntityType; amount: number; paymentMethod?: PaymentMethod; assetAccountId: string; accountId: string; description: string; billId?: string; payrollMonth?: string; costCenterId?: string; employeeId?: string; checkNumber?: string; referenceNumber?: string; updatedAt?: number; }

export interface Timesheet { id: string; employeeId: string; date: string; checkIn: string | null; checkOut: string | null; isHoliday: boolean; isLeave: boolean; isAbsent?: boolean; isHalfDayAbsent?: boolean; deductionHours?: number; deductionDays?: number; notes?: string; updatedAt?: number; }
export interface SalesReturn { id: string; returnNumber: string; date: string; customerId: string; invoiceId: string; amount: number; description: string; items?: any[]; assetAccountId?: string; customerName?: string; updatedAt?: number; }
export interface PurchaseReturn { id: string; returnNumber: string; date: string; supplierId: string; billId: string; amount: number; description: string; items?: any[]; assetAccountId?: string; supplierName?: string; updatedAt?: number; }

export interface SelectableAccount {
  value: string;
  label: string;
  type?: AccountType;
  disabled?: boolean;
}

export interface ChartData {
  name: string;
  دخل: number;
  مصروفات: number;
}

export interface CategoryChartData {
  name: string;
  value: number;
  [key: string]: any;
}

export interface UserPermissions {
  canAdd: boolean;
  canEdit: boolean;
  canDelete: boolean;
}

export interface User {
  id: string;
  username: string;
  password?: string;
  role: UserRole;
  /** If defined, only these view IDs are accessible (admin ignores this) */
  allowedViews?: string[];
  permissions?: UserPermissions;
  updatedAt?: number;
}

export interface PendingUser {
  id: string;
  username: string;
  password: string;
  email: string;
  requestedAt: number;
  note?: string;
  updatedAt?: number;
}

export type AppTheme = 'ocean' | 'emerald' | 'warm' | 'indigo' | 'rose' | 'teal' | 'violet' | 'slate' | 'olive' | 'dark' | 'dark-emerald' | 'dark-purple' | 'dark-charcoal' | 'dark-wine';

export interface AppState {
  language: Language;
  currency: string;
  financialYear: number;
  theme?: AppTheme;
  transactions: Transaction[];
  accounts: Account[];
  customers: Customer[];
  suppliers: Supplier[];
  employees: Employee[];
  bills: Bill[];
  invoices: Invoice[];
  paymentReceipts: PaymentReceipt[];
  paymentVouchers: PaymentVoucher[];
  journalEntries: JournalEntry[];
  users: User[];
  currentUser: User | null;
  products: Product[];
  clinics: Clinic[];
  services: Service[];
  costCenters: CostCenter[];
  recurringTransactions: RecurringTransaction[];
  fixedAssets: FixedAsset[];
  budgets: Budget[];
  timesheets: Timesheet[];
  accruedExpenses: AccruedExpense[];
  reconciliations: Reconciliation[];
  salesReturns: SalesReturn[];
  purchaseReturns: PurchaseReturn[];
  installmentPlans: InstallmentPlan[];
  priceQuotations: PriceQuotation[];
  purchaseOrders: PurchaseOrder[];
  appointments: Appointment[];
  therapistCourseCommissions?: TherapistCourseCommission[];
  employeeCustodies: EmployeeCustody[];
  employeeAdvances: EmployeeAdvance[];
  endOfServiceSettlements: EndOfServiceSettlement[];
  companyInfo: any;
  saveState: SaveState;
  isLoading: boolean;
  canAdd: boolean;
  canEdit: boolean;
  canDelete: boolean;
  deletedIds?: { [id: string]: number };
  sheetSyncUrl?: string;
  sheetSyncEnabled?: boolean;
  lastSyncAt?: number;
  pendingUsers?: PendingUser[];
  adminEmail?: string;
}

export interface AppContextType extends AppState {
  currentView: View;
  setCurrentView: (view: View) => void;
  t: (key: string) => string;
  formatCurrency: (amount: number) => string;
  getCurrencySymbol: () => string;
  getSelectableAccountList: () => SelectableAccount[];
  addCustomer: (c: any) => void;
  bulkUpsertCustomers?: (customers: Customer[]) => void;
  bulkUpsertSuppliers?: (suppliers: Supplier[]) => void;
  deduplicateCustomers?: () => { mergedCount: number; duplicateGroups: number };
  addSupplier: (s: any) => void;
  addInvoice: (inv: any) => void;
  addBill: (b: any) => void;
  addPaymentReceipt: (r: any) => void;
  addPaymentVoucher: (v: any) => void;
  addTransaction: (tx: any) => void;
  addJournalEntry: (je: any) => JournalEntry;
  deleteJournalEntry: (id: string) => void;
  addClinic: (c: any) => void;
  updateClinic: (c: any) => void;
  deleteClinic: (id: string) => void;
  addService: (s: any) => void;
  updateService: (s: any) => void;
  deleteService: (id: string) => void;
  addInstallmentPlan: (plan: any) => void;
  updateInstallmentPlan: (plan: any) => void;
  deleteInstallmentPlan: (id: string) => void;
  addTherapistCourseCommission?: (course: any) => void;
  updateTherapistCourseCommission?: (course: any) => void;
  deleteTherapistCourseCommission?: (id: string) => void;
  addPriceQuotation: (q: any) => void;
  updatePriceQuotation: (q: any) => void;
  deletePriceQuotation: (id: string) => void;
  addPurchaseOrder: (po: any) => void;
  updatePurchaseOrder: (po: any) => void;
  deletePurchaseOrder: (id: string) => void;
  addAppointment: (apt: any) => void;
  updateAppointment: (apt: any) => void;
  deleteAppointment: (id: string) => void;
  deleteAppointments: (ids: string[]) => void;
  deleteCustomers: (ids: string[]) => void;
  deleteSuppliers: (ids: string[]) => void;
  deleteProducts: (ids: string[]) => void;
  deleteInvoices: (ids: string[]) => void;
  deleteServices: (ids: string[]) => void;
  deleteClinics: (ids: string[]) => void;
  deleteJournalEntries: (ids: string[]) => void;
  deletePaymentReceipts: (ids: string[]) => void;
  deletePaymentVouchers: (ids: string[]) => void;
  deleteMultipleEntities?: (key: keyof AppState, ids: string[]) => void;
  addEmployeeCustody: (custody: any) => void;
  updateEmployeeCustody: (custody: any) => void;
  deleteEmployeeCustody: (id: string) => void;
  addEmployeeAdvance: (advance: any) => void;
  updateEmployeeAdvance: (advance: any) => void;
  deleteEmployeeAdvance: (id: string) => void;
  recordAdvanceRepayment: (advanceId: string, amount: number, date?: string, assetAccountId?: string, notes?: string) => void;
  addEndOfServiceSettlement: (settlement: any) => void;
  deleteEndOfServiceSettlement: (id: string) => void;
  addTimesheet: (ts: any) => void;
  updateTimesheet: (ts: any) => void;
  deleteTimesheet: (id: string) => void;
  deleteTimesheets: (ids: string[]) => void;
  settleEmployeeCustody: (custodyId: string, settlement: any) => void;
  updateCustodySettlementItem: (custodyId: string, settlementId: string, itemId: string, updatedFields: Partial<CustodyExpenseItem>) => void;
  deleteCustodySettlementItem: (custodyId: string, settlementId: string, itemId: string) => void;
  returnInKindCustody: (custodyId: string, returnData: any) => void;
  addUser: (user: any) => void;
  updateUser: (user: any) => void;
  deleteUser: (id: string) => void;
  requestNewUser: (req: Omit<PendingUser, 'id' | 'requestedAt'>) => Promise<{ success: boolean; message: string }>;
  approvePendingUser: (id: string) => void;
  rejectPendingUser: (id: string) => void;
  resetData: () => void;
  updateSettings: (patch: Partial<AppState>) => void;
  syncStatus: 'idle' | 'syncing' | 'error';
  syncErrorMessage?: string;
  syncNow: (explicitState?: AppState) => Promise<{ success: boolean; error?: string }>;
  applySyncCode: (code: string) => Promise<{ success: boolean; message: string }>;
  getSyncCode: () => string;
  installmentInitialInvoiceId?: string | null;
  setInstallmentInitialInvoiceId?: (id: string | null) => void;
  [key: string]: any;
}


