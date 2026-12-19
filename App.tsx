
import React, { useEffect } from 'react';
import { useAppContext } from './context/AppContext';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import Transactions from './components/Transactions';
import Bills from './components/Bills';
import Customers from './components/Customers';
import Suppliers from './components/Suppliers';
import ChartOfAccounts from './components/ChartOfAccounts';
import Invoices from './components/Invoices';
import Reports from './components/Reports';
import PaymentReceipts from './components/PaymentReceipts';
import PaymentVouchers from './components/PaymentVouchers';
import Settings from './components/Settings';
import Employees from './components/Employees';
import Payroll from './components/Payroll';
import JournalEntries from './components/JournalEntries';
import YearClosing from './components/YearClosing';
import AIAssistant from './components/AIAssistant';
import PurchaseReturns from './components/PurchaseReturns';
import SalesReturns from './components/SalesReturns';
import RecurringTransactions from './components/RecurringTransactions';
import FixedAssets from './components/FixedAssets';
import BankReconciliation from './components/BankReconciliation';
import PettyCash from './components/PettyCash';
import Budgets from './components/Budgets';
import PaymentHistory from './components/PaymentHistory';
import TimeTracking from './components/TimeTracking';
import AccruedExpenses from './components/AccruedExpenses';
import CostCenters from './components/CostCenters';
import Statements from './components/Statements';
import SoftwareUpdate from './components/SoftwareUpdate';
import Sidebar from './components/Sidebar';
import Login from './components/Login';
import AutoSaveIndicator from './components/AutoSaveIndicator';
import Installments from './components/Installments';
import Users from './components/Users';
import ClinicsServices from './components/ClinicsServices';
import PriceQuotations from './components/PriceQuotations';
import PurchaseOrders from './components/PurchaseOrders';
import SalesCommissions from './components/SalesCommissions';
import Appointments from './components/Appointments';
import ExcelTemplatesHub from './components/ExcelTemplatesHub';
import EmployeeCustodies from './components/EmployeeCustodies';
import CustomerComprehensiveReport from './components/CustomerComprehensiveReport';
import HROfficialForms from './components/HROfficialForms';
import { translateDOM, translateText } from './services/translationService';
import { Lock } from 'lucide-react';

const App: React.FC = () => {
    const { currentView, setCurrentView, currentUser, isLoading, language, theme = 'ocean' }: any = useAppContext();

    useEffect(() => {
        const root = document.documentElement;
        root.classList.remove(
            'theme-ocean', 'theme-emerald', 'theme-warm', 'theme-indigo',
            'theme-rose', 'theme-teal', 'theme-violet', 'theme-slate', 'theme-olive',
            'theme-dark', 'theme-dark-emerald', 'theme-dark-purple', 'theme-dark-charcoal', 'theme-dark-wine',
            'dark'
        );
        root.classList.add(`theme-${theme}`);
        if (String(theme).startsWith('dark')) {
            root.classList.add('dark');
        }
    }, [theme]);

    useEffect(() => {
        if (language === 'en') {
            const originalConfirm = window.confirm;
            const originalAlert = window.alert;

            window.confirm = (message?: string) => {
                return originalConfirm(message ? translateText(message) : message);
            };

            window.alert = (message?: any) => {
                originalAlert(message ? translateText(String(message)) : message);
            };

            // Run initial translation on mount
            translateDOM(document.body);

            // Observe DOM changes to translate dynamic content
            let isTranslating = false;
            const observer = new MutationObserver((mutations) => {
                if (isTranslating) return;
                isTranslating = true;

                try {
                    for (const mutation of mutations) {
                        if (mutation.type === 'childList') {
                            mutation.addedNodes.forEach((node) => {
                                translateDOM(node);
                            });
                        } else if (mutation.type === 'characterData') {
                            const node = mutation.target;
                            const val = node.nodeValue || '';
                            if (/[\u0600-\u06FF]/.test(val)) {
                                const translated = translateText(val);
                                if (translated !== val) {
                                    node.nodeValue = translated;
                                }
                            }
                        }
                    }
                } finally {
                    isTranslating = false;
                }
            });

            observer.observe(document.body, {
                childList: true,
                subtree: true,
                characterData: true
            });

            return () => {
                observer.disconnect();
                window.confirm = originalConfirm;
                window.alert = originalAlert;
            };
        }
    }, [language]);

    if (isLoading) {
        const isAr = language === 'ar';
        return (
            <div className={`flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 ${isAr ? 'font-cairo' : 'font-sans'}`} dir={isAr ? 'rtl' : 'ltr'}>
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-sm font-bold text-gray-700 dark:text-gray-300">
                        {isAr ? 'جاري تحميل البيانات...' : 'Loading data...'}
                    </p>
                </div>
            </div>
        );
    }

    if (!currentUser) return <Login />;

    const isAllowedToAccess = (view: string) => {
        if (!currentUser) return false;
        if (currentUser.role === 'admin') return true;
        if (currentUser.allowedViews === undefined) return true;
        return currentUser.allowedViews.includes(view);
    };

    const renderView = () => {
        if (!isAllowedToAccess(currentView)) {
            return (
                <div className="flex flex-col items-center justify-center min-h-[60vh] bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 text-center border border-gray-100 dark:border-gray-700 my-8">
                    <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-3xl flex items-center justify-center mb-6 shadow-inner">
                        <Lock size={40} />
                    </div>
                    <h2 className="text-2xl font-black text-gray-800 dark:text-white mb-2">
                        غير مصرح لك بالوصول لهذه الصفحة
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 max-w-md mb-6 text-sm">
                        عفواً، حسابك لا يمتلك الصلاحيات الكافية لعرض أو استخدام هذه الصفحة. يرجى التواصل مع مدير النظام للحصول على الصلاحية.
                    </p>
                    <button
                        onClick={() => {
                            const firstAllowed = currentUser?.allowedViews?.[0] || 'dashboard';
                            setCurrentView(firstAllowed);
                        }}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-blue-500/20 transition-all text-sm"
                    >
                        الانتقال للصفحة المتاحة
                    </button>
                </div>
            );
        }

        switch (currentView) {
            case 'inventory': return <Inventory />;
            case 'transactions': return <Transactions />;
            case 'bills': return <Bills />;
            case 'customers': return <Customers />;
            case 'suppliers': return <Suppliers />;
            case 'chart_of_accounts': return <ChartOfAccounts />;
            case 'invoices': return <Invoices />;
            case 'reports': return <Reports />;
            case 'customer_comprehensive_report': return <CustomerComprehensiveReport />;
            case 'payment_receipts': return <PaymentReceipts />;
            case 'payment_vouchers': return <PaymentVouchers />;
            case 'settings': return <Settings />;
            case 'employees': return <Employees />;
            case 'payroll': return <Payroll />;
            case 'therapist_payroll': return <Payroll therapistOnly={true} />;
            case 'journal_entries': return <JournalEntries />;
            case 'year_closing': return <YearClosing />;
            case 'ai_assistant': return <AIAssistant />;
            case 'purchase_returns': return <PurchaseReturns />;
            case 'sales_returns': return <SalesReturns />;
            case 'recurring_transactions': return <RecurringTransactions />;
            case 'fixed_assets': return <FixedAssets />;
            case 'bank_reconciliation': return <BankReconciliation />;
            case 'petty_cash': return <PettyCash />;
            case 'budgets': return <Budgets />;
            case 'payment_history': return <PaymentHistory />;
            case 'time_tracking': return <TimeTracking />;
            case 'accrued_expenses': return <AccruedExpenses />;
            case 'cost_centers': return <CostCenters />;
            case 'statements': return <Statements />;
            case 'software_update': return <SoftwareUpdate />;
            case 'installments': return <Installments />;
            case 'users': return <Users />;
            case 'clinics_services': return <ClinicsServices />;
            case 'price_quotations': return <PriceQuotations />;
            case 'purchase_orders': return <PurchaseOrders />;
            case 'sales_commissions': return <SalesCommissions />;
            case 'appointments': return <Appointments />;
            case 'excel_templates': return <ExcelTemplatesHub />;
            case 'employee_custodies': return <EmployeeCustodies />;
            case 'hr_forms': return <HROfficialForms />;
            default: return <Dashboard />;
        }
    };

    return (
        <div className={`app-shell flex min-h-screen bg-slate-50 text-slate-900 ${language === 'ar' ? 'font-cairo' : 'font-sans'}`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
            <Sidebar />
            <main className={`flex-1 p-4 xl:p-8 overflow-y-auto ${language === 'ar' ? 'xl:mr-72' : 'xl:ml-72'}`}>
                <div className="w-full animate-fade-in">
                    {renderView()}
                </div>
                <AutoSaveIndicator />
            </main>
        </div>
    );
};

export default App;
