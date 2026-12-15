/**
 * Expense Tracker - Main JavaScript Module
 * Track spending with categories, budgets, and visual charts
 */

class ExpenseTracker {
    constructor() {
        this.transactions = [];
        this.categories = {
            expense: [],
            income: []
        };
        this.settings = {
            currency: 'USD',
            locale: 'en-US',
            budget: { amount: 0, period: 'monthly', alerts: false },
            compact: false,
            animations: true
        };
        this.charts = { category: null, trend: null };
        this.currentFilters = { type: 'all', category: 'all', period: 'month' };
        this.editingId = null;
        this.currentPage = 1;
        this.pageSize = 15;

        // Default categories
        this.defaultExpenseCategories = [
            { name: 'Food & Dining', color: '#ef4444', icon: 'utensils' },
            { name: 'Transportation', color: '#3b82f6', icon: 'car' },
            { name: 'Shopping', color: '#ec4899', icon: 'shopping-bag' },
            { name: 'Housing', color: '#6366f1', icon: 'home' },
            { name: 'Utilities', color: '#f59e0b', icon: 'zap' },
            { name: 'Healthcare', color: '#10b981', icon: 'heart' },
            { name: 'Entertainment', color: '#8b5cf6', icon: 'gamepad' },
            { name: 'Education', color: '#06b6d4', icon: 'book' },
            { name: 'Gifts', color: '#f97316', icon: 'gift' },
            { name: 'Other', color: '#64748b', icon: 'briefcase' }
        ];

        this.defaultIncomeCategories = [
            { name: 'Salary', color: '#10b981', icon: 'briefcase' },
            { name: 'Freelance', color: '#3b82f6', icon: 'laptop' },
            { name: 'Investments', color: '#8b5cf6', icon: 'trending-up' },
            { name: 'Gifts Received', color: '#ec4899', icon: 'gift' },
            { name: 'Refunds', color: '#06b6d4', icon: 'rotate-ccw' },
            { name: 'Other Income', color: '#64748b', icon: 'plus-circle' }
        ];

        this.iconMap = {
            'shopping-bag': '🛍',
            'utensils': '🍽',
            'car': '🚗',
            'home': '🏠',
            'heart': '❤️',
            'book': '📚',
            'gamepad': '🎮',
            'gift': '🎁',
            'briefcase': '💼',
            'zap': '⚡',
            'laptop': '💻',
            'trending-up': '📈',
            'rotate-ccw': '🔄',
            'plus-circle': '➕'
        };

        // DOM Elements
        this.elements = {
            // Summary
            totalIncome: document.getElementById('totalIncome'),
            totalExpense: document.getElementById('totalExpense'),
            totalBalance: document.getElementById('totalBalance'),
            budgetProgress: document.getElementById('budgetProgress'),
            budgetText: document.getElementById('budgetText'),

            // Charts
            categoryChart: document.getElementById('categoryChart'),
            trendChart: document.getElementById('trendChart'),
            categoryLegend: document.getElementById('categoryLegend'),
            categoryChartPeriod: document.getElementById('categoryChartPeriod'),
            trendChartPeriod: document.getElementById('trendChartPeriod'),

            // Form
            transactionForm: document.getElementById('transactionForm'),
            transactionId: document.getElementById('transactionId'),
            transactionType: document.getElementById('transactionType'),
            transTypeBtns: document.querySelectorAll('.type-btn'),
            transAmount: document.getElementById('transAmount'),
            transCategory: document.getElementById('transCategory'),
            transDate: document.getElementById('transDate'),
            transDescription: document.getElementById('transDescription'),
            transNotes: document.getElementById('transNotes'),
            currencySymbol: document.getElementById('currencySymbol'),
            btnSubmit: document.getElementById('btnSubmit'),
            btnCancelEdit: document.getElementById('btnCancelEdit'),
            formTitle: document.getElementById('formTitle'),

            // Transactions
            transactionsBody: document.getElementById('transactionsBody'),
            emptyState: document.getElementById('emptyState'),
            filterType: document.getElementById('filterType'),
            filterCategory: document.getElementById('filterCategory'),
            filterPeriod: document.getElementById('filterPeriod'),
            btnClearFilters: document.getElementById('btnClearFilters'),
            pagination: document.getElementById('pagination'),
            btnPrevPage: document.getElementById('btnPrevPage'),
            btnNextPage: document.getElementById('btnNextPage'),
            pageInfo: document.getElementById('pageInfo'),

            // Modals
            budgetModal: document.getElementById('budgetModal'),
            budgetForm: document.getElementById('budgetForm'),
            budgetAmount: document.getElementById('budgetAmount'),
            budgetPeriod: document.getElementById('budgetPeriod'),
            budgetAlerts: document.getElementById('budgetAlerts'),
            btnOpenBudget: document.getElementById('btnOpenBudget'),
            btnCloseBudgetModal: document.getElementById('btnCloseBudgetModal'),
            btnCancelBudget: document.getElementById('btnCancelBudget'),

            categoryModal: document.getElementById('categoryModal'),
            expenseCategoryList: document.getElementById('expenseCategoryList'),
            incomeCategoryList: document.getElementById('incomeCategoryList'),
            newCategoryForm: document.getElementById('newCategoryForm'),
            newCategoryName: document.getElementById('newCategoryName'),
            newCategoryColor: document.getElementById('newCategoryColor'),
            newCategoryIcon: document.getElementById('newCategoryIcon'),
            newCategoryType: document.getElementById('newCategoryType'),
            tabBtns: document.querySelectorAll('.tab-btn'),
            btnOpenCategories: document.getElementById('btnOpenCategories'),
            btnCloseCategoryModal: document.getElementById('btnCloseCategoryModal'),

            settingsModal: document.getElementById('settingsModal'),
            settingsCurrency: document.getElementById('settingsCurrency'),
            settingsLocale: document.getElementById('settingsLocale'),
            settingsCompact: document.getElementById('settingsCompact'),
            settingsAnimations: document.getElementById('settingsAnimations'),
            btnExportData: document.getElementById('btnExportData'),
            btnExportCSV: document.getElementById('btnExportCSV'),
            importFile: document.getElementById('importFile'),
            btnClearAllData: document.getElementById('btnClearAllData'),
            btnOpenSettings: document.getElementById('btnOpenSettings'),
            btnCloseSettingsModal: document.getElementById('btnCloseSettingsModal'),

            // Header
            btnToggleTheme: document.getElementById('btnToggleTheme'),
            btnExport: document.getElementById('btnExport'),
            btnImport: document.getElementById('btnImport'),
            statsBadge: document.getElementById('statsBadge')
        };

        this.init();
    }

    init() {
        this.loadData();
        this.loadTheme();
        this.setDefaultDate();
        this.setupEventListeners();
        this.renderCategories();
        this.updateCategorySelects();
        this.updateFilterCategorySelect();
        this.renderSummary();
        this.renderTransactions();
        this.renderCharts();
        this.updateBudgetUI();
        this.applySettings();
    }

    // ===== Data Persistence =====
    loadData() {
        try {
            const stored = localStorage.getItem('expense-tracker-data');
            if (stored) {
                const data = JSON.parse(stored);
                this.transactions = data.transactions || [];
                this.categories = data.categories || { expense: [], income: [] };
                this.settings = { ...this.settings, ...data.settings };
            }

            // Initialize with defaults if empty
            if (this.categories.expense.length === 0) {
                this.categories.expense = this.defaultExpenseCategories.map((c, i) => ({ ...c, id: `exp-${i}`, custom: false }));
            }
            if (this.categories.income.length === 0) {
                this.categories.income = this.defaultIncomeCategories.map((c, i) => ({ ...c, id: `inc-${i}`, custom: false }));
            }
        } catch (e) {
            console.error('Failed to load data:', e);
            this.categories.expense = this.defaultExpenseCategories.map((c, i) => ({ ...c, id: `exp-${i}`, custom: false }));
            this.categories.income = this.defaultIncomeCategories.map((c, i) => ({ ...c, id: `inc-${i}`, custom: false }));
        }
    }

    saveData() {
        try {
            const data = {
                transactions: this.transactions,
                categories: this.categories,
                settings: this.settings
            };
            localStorage.setItem('expense-tracker-data', JSON.stringify(data));
        } catch (e) {
            console.error('Failed to save data:', e);
        }
    }

    // ===== Theme Management =====
    loadTheme() {
        const savedTheme = localStorage.getItem('expense-tracker-theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('expense-tracker-theme', newTheme);
        this.destroyCharts();
        this.renderCharts();
    }

    // ===== Event Listeners =====
    setupEventListeners() {
        // Theme toggle
        this.elements.btnToggleTheme.addEventListener('click', () => this.toggleTheme());

        // Export/Import
        this.elements.btnExport.addEventListener('click', () => this.exportData());
        this.elements.btnImport.addEventListener('click', () => this.elements.importFile.click());
        this.elements.importFile.addEventListener('change', (e) => this.importData(e));

        // Type toggle buttons
        this.elements.transTypeBtns.forEach(btn => {
            btn.addEventListener('click', () => this.setTransactionType(btn.dataset.type));
        });

        // Form submission
        this.elements.transactionForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        this.elements.btnCancelEdit.addEventListener('click', () => this.cancelEdit());

        // Filters
        this.elements.filterType.addEventListener('change', () => this.applyFilters());
        this.elements.filterCategory.addEventListener('change', () => this.applyFilters());
        this.elements.filterPeriod.addEventListener('change', () => this.applyFilters());
        this.elements.btnClearFilters.addEventListener('click', () => this.clearFilters());

        // Pagination
        this.elements.btnPrevPage.addEventListener('click', () => this.changePage(-1));
        this.elements.btnNextPage.addEventListener('click', () => this.changePage(1));

        // Chart period selectors
        this.elements.categoryChartPeriod.addEventListener('change', () => this.renderCharts());
        this.elements.trendChartPeriod.addEventListener('change', () => this.renderCharts());

        // Budget Modal
        this.elements.btnOpenBudget.addEventListener('click', () => this.openBudgetModal());
        this.elements.btnCloseBudgetModal.addEventListener('click', () => this.closeModal(this.elements.budgetModal));
        this.elements.btnCancelBudget.addEventListener('click', () => this.closeModal(this.elements.budgetModal));
        this.elements.budgetForm.addEventListener('submit', (e) => this.handleBudgetSubmit(e));

        // Category Modal
        this.elements.btnOpenCategories.addEventListener('click', () => this.openCategoryModal());
        this.elements.btnCloseCategoryModal.addEventListener('click', () => this.closeModal(this.elements.categoryModal));
        this.elements.tabBtns.forEach(btn => {
            btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
        });
        this.elements.newCategoryForm.addEventListener('submit', (e) => this.handleNewCategory(e));

        // Settings Modal
        this.elements.btnOpenSettings.addEventListener('click', () => this.openSettingsModal());
        this.elements.btnCloseSettingsModal.addEventListener('click', () => this.closeModal(this.elements.settingsModal));
        this.elements.settingsCurrency.addEventListener('change', () => this.updateCurrency());
        this.elements.settingsLocale.addEventListener('change', () => this.updateLocale());
        this.elements.settingsCompact.addEventListener('change', () => this.updateCompactMode());
        this.elements.settingsAnimations.addEventListener('change', () => this.updateAnimations());
        this.elements.btnExportData.addEventListener('click', () => this.exportData());
        this.elements.btnExportCSV.addEventListener('click', () => this.exportCSV());
        this.elements.btnClearAllData.addEventListener('click', () => this.clearAllData());

        // Close modals on backdrop click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) this.closeModal(modal);
            });
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboardShortcuts(e));
    }

    handleKeyboardShortcuts(e) {
        // Escape to close modals
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal[open]').forEach(modal => this.closeModal(modal));
        }

        // Ctrl/Cmd + N for new transaction
        if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
            e.preventDefault();
            this.cancelEdit();
            this.elements.transAmount.focus();
        }
    }

    // ===== Transaction Management =====
    setTransactionType(type) {
        this.elements.transactionType.value = type;
        this.elements.transTypeBtns.forEach(btn => {
            const isActive = btn.dataset.type === type;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-checked', isActive);
        });
        this.elements.formTitle.textContent = type === 'expense' ? 'Add Expense' : 'Add Income';
        this.elements.btnSubmit.textContent = type === 'expense' ? 'Add Expense' : 'Add Income';
        this.updateCategorySelects();
    }

    updateCategorySelects() {
        const type = this.elements.transactionType.value;
        const categories = this.categories[type] || [];
        const select = this.elements.transCategory;

        select.innerHTML = '<option value="">Select category</option>';
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.name;
            option.textContent = `${this.iconMap[cat.icon] || '📦'} ${cat.name}`;
            select.appendChild(option);
        });
    }

    handleFormSubmit(e) {
        e.preventDefault();

        const formData = new FormData(this.elements.transactionForm);
        const amount = parseFloat(formData.get('amount'));
        const category = formData.get('category');
        const date = formData.get('date');
        const description = formData.get('description').trim();
        const notes = formData.get('notes').trim();
        const type = this.elements.transactionType.value;

        if (!category) {
            this.showToast('Please select a category', 'error');
            return;
        }

        if (isNaN(amount) || amount <= 0) {
            this.showToast('Please enter a valid amount', 'error');
            return;
        }

        const transaction = {
            id: this.editingId || this.generateId(),
            type,
            amount,
            category,
            date,
            description,
            notes,
            createdAt: this.editingId ? this.getTransaction(this.editingId)?.createdAt : Date.now(),
            updatedAt: Date.now()
        };

        if (this.editingId) {
            const index = this.transactions.findIndex(t => t.id === this.editingId);
            if (index !== -1) {
                this.transactions[index] = transaction;
                this.showToast('Transaction updated', 'success');
            }
        } else {
            this.transactions.unshift(transaction);
            this.showToast('Transaction added', 'success');
        }

        this.saveData();
        this.cancelEdit();
        this.renderSummary();
        this.renderTransactions();
        this.renderCharts();
        this.updateBudgetUI();
    }

    cancelEdit() {
        this.editingId = null;
        this.elements.transactionForm.reset();
        this.elements.transactionId.value = '';
        this.setTransactionType('expense');
        this.elements.btnSubmit.textContent = 'Add Expense';
        this.elements.formTitle.textContent = 'Add Expense';
        this.elements.btnCancelEdit.style.display = 'none';
        this.setDefaultDate();
    }

    editTransaction(id) {
        const transaction = this.getTransaction(id);
        if (!transaction) return;

        this.editingId = id;
        this.elements.transactionId.value = id;
        this.setTransactionType(transaction.type);
        this.elements.transAmount.value = transaction.amount;
        this.elements.transCategory.value = transaction.category;
        this.elements.transDate.value = transaction.date;
        this.elements.transDescription.value = transaction.description || '';
        this.elements.transNotes.value = transaction.notes || '';
        this.elements.btnSubmit.textContent = 'Update Transaction';
        this.elements.formTitle.textContent = 'Edit Transaction';
        this.elements.btnCancelEdit.style.display = 'inline-flex';
        this.elements.transAmount.focus();
    }

    deleteTransaction(id) {
        if (!confirm('Are you sure you want to delete this transaction?')) return;

        this.transactions = this.transactions.filter(t => t.id !== id);
        this.saveData();
        this.renderSummary();
        this.renderTransactions();
        this.renderCharts();
        this.updateBudgetUI();
        this.showToast('Transaction deleted', 'success');
    }

    getTransaction(id) {
        return this.transactions.find(t => t.id === id);
    }

    // ===== Filtering & Pagination =====
    applyFilters() {
        this.currentFilters = {
            type: this.elements.filterType.value,
            category: this.elements.filterCategory.value,
            period: this.elements.filterPeriod.value
        };
        this.currentPage = 1;
        this.renderTransactions();
    }

    clearFilters() {
        this.currentFilters = { type: 'all', category: 'all', period: 'month' };
        this.elements.filterType.value = 'all';
        this.elements.filterCategory.value = 'all';
        this.elements.filterPeriod.value = 'month';
        this.currentPage = 1;
        this.renderTransactions();
    }

    getFilteredTransactions() {
        const now = new Date();
        let filtered = [...this.transactions];

        // Filter by type
        if (this.currentFilters.type !== 'all') {
            filtered = filtered.filter(t => t.type === this.currentFilters.type);
        }

        // Filter by category
        if (this.currentFilters.category !== 'all') {
            filtered = filtered.filter(t => t.category === this.currentFilters.category);
        }

        // Filter by period
        const periodStart = this.getPeriodStart(this.currentFilters.period);
        if (periodStart) {
            filtered = filtered.filter(t => new Date(t.date) >= periodStart);
        }

        // Sort by date (newest first)
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

        return filtered;
    }

    getPeriodStart(period) {
        const now = new Date();
        const start = new Date(now);

        switch (period) {
            case 'week':
                start.setDate(now.getDate() - now.getDay());
                start.setHours(0, 0, 0, 0);
                return start;
            case 'month':
                start.setDate(1);
                start.setHours(0, 0, 0, 0);
                return start;
            case 'year':
                start.setMonth(0, 1);
                start.setHours(0, 0, 0, 0);
                return start;
            case 'all':
            default:
                return null;
        }
    }

    changePage(delta) {
        this.currentPage += delta;
        this.renderTransactions();
    }

    // ===== Rendering =====
    renderSummary() {
        const { income, expense, balance } = this.calculateTotals();

        this.elements.totalIncome.textContent = this.formatCurrency(income);
        this.elements.totalExpense.textContent = this.formatCurrency(expense);
        this.elements.totalBalance.textContent = this.formatCurrency(balance);
        this.elements.totalBalance.style.color = balance >= 0 ? 'var(--success)' : 'var(--danger)';
        this.elements.statsBadge.textContent = `${this.formatCurrency(balance)} total`;
    }

    calculateTotals(transactions = this.transactions) {
        return transactions.reduce((acc, t) => {
            if (t.type === 'income') {
                acc.income += t.amount;
            } else {
                acc.expense += t.amount;
            }
            return acc;
        }, { income: 0, expense: 0, balance: 0 });
    }

    renderTransactions() {
        const filtered = this.getFilteredTransactions();
        const totalPages = Math.ceil(filtered.length / this.pageSize) || 1;
        this.currentPage = Math.min(Math.max(1, this.currentPage), totalPages);

        const start = (this.currentPage - 1) * this.pageSize;
        const end = start + this.pageSize;
        const pageTransactions = filtered.slice(start, end);

        // Toggle empty state
        this.elements.emptyState.hidden = pageTransactions.length > 0;
        this.elements.transactionsBody.innerHTML = '';

        if (pageTransactions.length === 0) {
            this.elements.pagination.hidden = true;
            return;
        }

        this.elements.pagination.hidden = totalPages <= 1;

        pageTransactions.forEach(t => {
            const row = document.createElement('tr');
            const category = this.getCategory(t.type, t.category);
            const icon = category ? this.iconMap[category.icon] : '📦';
            const color = category ? category.color : '#64748b';

            row.innerHTML = `
                <td>${this.formatDate(t.date)}</td>
                <td><span class="type-badge ${t.type}">${t.type}</span></td>
                <td class="category-cell">
                    <span class="category-icon" style="color: ${color}">${icon}</span>
                    <span class="category-name">${this.escapeHtml(t.category)}</span>
                </td>
                <td class="description-cell">${this.escapeHtml(t.description) || '—'}</td>
                <td class="amount-cell ${t.type}">${t.type === 'expense' ? '-' : '+'}${this.formatCurrency(t.amount)}</td>
                <td>
                    <div class="action-btns">
                        <button class="action-btn edit" aria-label="Edit" data-id="${t.id}">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                        </button>
                        <button class="action-btn delete" aria-label="Delete" data-id="${t.id}">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"/>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            </svg>
                        </button>
                    </div>
                </td>
            `;

            this.elements.transactionsBody.appendChild(row);
        });

        // Add event listeners to action buttons
        this.elements.transactionsBody.querySelectorAll('.action-btn.edit').forEach(btn => {
            btn.addEventListener('click', () => this.editTransaction(btn.dataset.id));
        });
        this.elements.transactionsBody.querySelectorAll('.action-btn.delete').forEach(btn => {
            btn.addEventListener('click', () => this.deleteTransaction(btn.dataset.id));
        });

        // Update pagination
        this.elements.pageInfo.textContent = `Page ${this.currentPage} of ${totalPages}`;
        this.elements.btnPrevPage.disabled = this.currentPage <= 1;
        this.elements.btnNextPage.disabled = this.currentPage >= totalPages;
    }

    updateFilterCategorySelect() {
        const select = this.elements.filterCategory;
        const currentValue = select.value;
        select.innerHTML = '<option value="all">All Categories</option>';

        const allCategories = [...this.categories.expense, ...this.categories.income];
        allCategories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.name;
            option.textContent = `${this.iconMap[cat.icon] || '📦'} ${cat.name}`;
            select.appendChild(option);
        });

        select.value = currentValue;
    }

    // ===== Charts =====
    renderCharts() {
        this.renderCategoryChart();
        this.renderTrendChart();
    }

    renderCategoryChart() {
        const ctx = this.elements.categoryChart.getContext('2d');
        const period = this.elements.categoryChartPeriod.value;
        const periodStart = this.getPeriodStart(period);

        let filtered = this.transactions.filter(t => t.type === 'expense');
        if (periodStart) {
            filtered = filtered.filter(t => new Date(t.date) >= periodStart);
        }

        // Aggregate by category
        const categoryTotals = {};
        filtered.forEach(t => {
            categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
        });

        const labels = Object.keys(categoryTotals);
        const data = Object.values(categoryTotals);
        const colors = labels.map(label => {
            const cat = this.getCategory('expense', label);
            return cat ? cat.color : '#64748b';
        });

        if (this.charts.category) {
            this.charts.category.destroy();
        }

        if (labels.length === 0) {
            ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
            ctx.font = '14px Inter';
            ctx.fillStyle = 'var(--text-muted)';
            ctx.textAlign = 'center';
            ctx.fillText('No expense data for this period', ctx.canvas.width / 2, ctx.canvas.height / 2);
            this.elements.categoryLegend.innerHTML = '';
            return;
        }

        this.charts.category = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels,
                datasets: [{
                    data,
                    backgroundColor: colors,
                    borderWidth: 0,
                    hoverOffset: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                cutout: '65%',
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'var(--bg-secondary)',
                        titleColor: 'var(--text-primary)',
                        bodyColor: 'var(--text-secondary)',
                        borderColor: 'var(--border-color)',
                        borderWidth: 1,
                        padding: 12,
                        callbacks: {
                            label: (context) => {
                                const value = context.raw;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return `${context.label}: ${this.formatCurrency(value)} (${percentage}%)`;
                            }
                        }
                    }
                }
            }
        });

        // Render custom legend
        this.elements.categoryLegend.innerHTML = labels.map((label, i) => `
            <div class="legend-item">
                <span class="legend-color" style="background: ${colors[i]}"></span>
                <span>${this.escapeHtml(label)}: ${this.formatCurrency(data[i])}</span>
            </div>
        `).join('');
    }

    renderTrendChart() {
        const ctx = this.elements.trendChart.getContext('2d');
        const period = this.elements.trendChartPeriod.value;

        const { labels, incomeData, expenseData } = this.getTrendData(period);

        if (this.charts.trend) {
            this.charts.trend.destroy();
        }

        if (labels.length === 0) {
            ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
            return;
        }

        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const gridColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)';
        const textColor = isDark ? '#94a3b8' : '#64748b';

        this.charts.trend = new Chart(ctx, {
            type: 'line',
            data: {
                labels,
                datasets: [
                    {
                        label: 'Income',
                        data: incomeData,
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        fill: true,
                        tension: 0.3,
                        pointRadius: 4,
                        pointHoverRadius: 6
                    },
                    {
                        label: 'Expenses',
                        data: expenseData,
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        fill: true,
                        tension: 0.3,
                        pointRadius: 4,
                        pointHoverRadius: 6
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                interaction: { mode: 'index', intersect: false },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: { color: textColor, usePointStyle: true, padding: 20 }
                    },
                    tooltip: {
                        backgroundColor: 'var(--bg-secondary)',
                        titleColor: 'var(--text-primary)',
                        bodyColor: 'var(--text-secondary)',
                        borderColor: 'var(--border-color)',
                        borderWidth: 1,
                        padding: 12,
                        callbacks: {
                            label: (context) => `${context.dataset.label}: ${this.formatCurrency(context.raw)}`
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { color: gridColor },
                        ticks: { color: textColor }
                    },
                    y: {
                        grid: { color: gridColor },
                        ticks: {
                            color: textColor,
                            callback: (value) => this.formatCurrency(value)
                        }
                    }
                }
            }
        });
    }

    getTrendData(period) {
        const now = new Date();
        let labels = [];
        let incomeData = [];
        let expenseData = [];

        if (period === 'week') {
            // Last 8 weeks
            for (let i = 7; i >= 0; i--) {
                const weekStart = new Date(now);
                weekStart.setDate(now.getDate() - now.getDay() - i * 7);
                weekStart.setHours(0, 0, 0, 0);
                const weekEnd = new Date(weekStart);
                weekEnd.setDate(weekStart.getDate() + 6);
                weekEnd.setHours(23, 59, 59, 999);

                labels.push(`W${this.getWeekNumber(weekStart)}`);
                const weekTransactions = this.transactions.filter(t => {
                    const d = new Date(t.date);
                    return d >= weekStart && d <= weekEnd;
                });
                const { income, expense } = this.calculateTotals(weekTransactions);
                incomeData.push(income);
                expenseData.push(expense);
            }
        } else if (period === 'month') {
            // Last 6 months
            for (let i = 5; i >= 0; i--) {
                const monthStart = new Date(now.getFullYear(), now.getMonth() - i, 1);
                const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0, 23, 59, 59, 999);

                labels.push(monthStart.toLocaleDateString(this.settings.locale, { month: 'short' }));
                const monthTransactions = this.transactions.filter(t => {
                    const d = new Date(t.date);
                    return d >= monthStart && d <= monthEnd;
                });
                const { income, expense } = this.calculateTotals(monthTransactions);
                incomeData.push(income);
                expenseData.push(expense);
            }
        } else {
            // Last 12 months
            for (let i = 11; i >= 0; i--) {
                const monthStart = new Date(now.getFullYear(), now.getMonth() - i, 1);
                const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0, 23, 59, 59, 999);

                labels.push(monthStart.toLocaleDateString(this.settings.locale, { month: 'short', year: '2-digit' }));
                const monthTransactions = this.transactions.filter(t => {
                    const d = new Date(t.date);
                    return d >= monthStart && d <= monthEnd;
                });
                const { income, expense } = this.calculateTotals(monthTransactions);
                incomeData.push(income);
                expenseData.push(expense);
            }
        }

        return { labels, incomeData, expenseData };
    }

    getWeekNumber(date) {
        const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
        const dayNum = d.getUTCDay() || 7;
        d.setUTCDate(d.getUTCDate() + 4 - dayNum);
        const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
        return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    }

    destroyCharts() {
        if (this.charts.category) {
            this.charts.category.destroy();
            this.charts.category = null;
        }
        if (this.charts.trend) {
            this.charts.trend.destroy();
            this.charts.trend = null;
        }
    }

    // ===== Budget =====
    updateBudgetUI() {
        const { expense } = this.calculateTotals(
            this.transactions.filter(t => {
                const periodStart = this.getPeriodStart(this.settings.budget.period);
                return periodStart && new Date(t.date) >= periodStart && t.type === 'expense';
            })
        );

        const budgetAmount = this.settings.budget.amount;
        this.elements.budgetText.textContent = `${this.formatCurrency(expense)} / ${this.formatCurrency(budgetAmount)}`;

        if (budgetAmount > 0) {
            const percentage = Math.min(100, (expense / budgetAmount) * 100);
            this.elements.budgetProgress.style.width = `${percentage}%`;
            this.elements.budgetProgress.classList.remove('warning', 'danger');
            if (percentage >= 90) this.elements.budgetProgress.classList.add('danger');
            else if (percentage >= 70) this.elements.budgetProgress.classList.add('warning');
        } else {
            this.elements.budgetProgress.style.width = '0%';
            this.elements.budgetProgress.classList.remove('warning', 'danger');
        }
    }

    openBudgetModal() {
        this.elements.budgetAmount.value = this.settings.budget.amount || '';
        this.elements.budgetPeriod.value = this.settings.budget.period || 'monthly';
        this.elements.budgetAlerts.checked = this.settings.budget.alerts || false;
        this.elements.budgetModal.showModal();
    }

    handleBudgetSubmit(e) {
        e.preventDefault();
        const amount = parseFloat(this.elements.budgetAmount.value) || 0;
        this.settings.budget = {
            amount,
            period: this.elements.budgetPeriod.value,
            alerts: this.elements.budgetAlerts.checked
        };
        this.saveData();
        this.updateBudgetUI();
        this.closeModal(this.elements.budgetModal);
        this.showToast('Budget settings saved', 'success');
    }

    // ===== Categories =====
    renderCategories() {
        this.renderCategoryList('expense');
        this.renderCategoryList('income');
    }

    renderCategoryList(type) {
        const listEl = type === 'expense' ? this.elements.expenseCategoryList : this.elements.incomeCategoryList;
        const categories = this.categories[type] || [];

        listEl.innerHTML = categories.map(cat => `
            <li class="category-item" data-id="${cat.id}">
                <span class="category-color" style="background: ${cat.color}"></span>
                <span class="category-icon">${this.iconMap[cat.icon] || '📦'}</span>
                <span class="category-name">${this.escapeHtml(cat.name)}${cat.custom ? ' <span style="font-size:0.7rem;color:var(--text-muted)">(custom)</span>' : ''}</span>
                <div class="category-actions">
                    ${cat.custom ? `
                        <button class="action-btn delete" aria-label="Delete category" data-id="${cat.id}" data-type="${type}">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"/>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            </svg>
                        </button>
                    ` : ''}
                </div>
            </li>
        `).join('');

        // Add delete listeners
        listEl.querySelectorAll('.action-btn.delete').forEach(btn => {
            btn.addEventListener('click', () => this.deleteCategory(btn.dataset.id, btn.dataset.type));
        });
    }

    openCategoryModal() {
        this.renderCategories();
        this.elements.categoryModal.showModal();
    }

    switchTab(tab) {
        this.elements.tabBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tab);
            btn.setAttribute('aria-selected', btn.dataset.tab === tab);
        });
        document.querySelectorAll('.tab-panel').forEach(panel => {
            panel.classList.toggle('active', panel.id === `${tab}CategoriesPanel`);
        });
        this.elements.newCategoryType.value = tab;
    }

    handleNewCategory(e) {
        e.preventDefault();
        const name = this.elements.newCategoryName.value.trim();
        const color = this.elements.newCategoryColor.value;
        const icon = this.elements.newCategoryIcon.value;
        const type = this.elements.newCategoryType.value;

        if (!name) {
            this.showToast('Please enter a category name', 'error');
            return;
        }

        // Check for duplicates
        if (this.categories[type].some(c => c.name.toLowerCase() === name.toLowerCase())) {
            this.showToast('Category already exists', 'error');
            return;
        }

        const newCategory = {
            id: `${type}-${Date.now()}`,
            name,
            color,
            icon,
            custom: true
        };

        this.categories[type].push(newCategory);
        this.saveData();
        this.renderCategories();
        this.updateCategorySelects();
        this.updateFilterCategorySelect();
        this.renderCharts();

        this.elements.newCategoryForm.reset();
        this.elements.newCategoryColor.value = '#3b82f6';
        this.showToast('Category added', 'success');
    }

    deleteCategory(id, type) {
        const category = this.categories[type].find(c => c.id === id);
        if (!category) return;

        // Check if category is in use
        const inUse = this.transactions.some(t => t.type === type && t.category === category.name);
        if (inUse) {
            if (!confirm(`This category is used in ${this.transactions.filter(t => t.type === type && t.category === category.name).length} transaction(s). Delete anyway?`)) {
                return;
            }
        }

        this.categories[type] = this.categories[type].filter(c => c.id !== id);
        this.saveData();
        this.renderCategories();
        this.updateCategorySelects();
        this.updateFilterCategorySelect();
        this.renderCharts();
        this.showToast('Category deleted', 'success');
    }

    getCategory(type, name) {
        return this.categories[type].find(c => c.name === name);
    }

    // ===== Settings =====
    openSettingsModal() {
        this.elements.settingsCurrency.value = this.settings.currency;
        this.elements.settingsLocale.value = this.settings.locale;
        this.elements.settingsCompact.checked = this.settings.compact;
        this.elements.settingsAnimations.checked = this.settings.animations;
        this.elements.settingsModal.showModal();
    }

    updateCurrency() {
        this.settings.currency = this.elements.settingsCurrency.value;
        this.saveData();
        this.renderSummary();
        this.renderTransactions();
        this.renderCharts();
        this.updateBudgetUI();
        this.showToast('Currency updated', 'success');
    }

    updateLocale() {
        this.settings.locale = this.elements.settingsLocale.value;
        this.saveData();
        this.renderTransactions();
        this.renderCharts();
        this.showToast('Locale updated', 'success');
    }

    updateCompactMode() {
        this.settings.compact = this.elements.settingsCompact.checked;
        this.saveData();
        document.body.classList.toggle('compact', this.settings.compact);
        this.showToast('Compact mode ' + (this.settings.compact ? 'enabled' : 'disabled'), 'info');
    }

    updateAnimations() {
        this.settings.animations = this.elements.settingsAnimations.checked;
        this.saveData();
        document.body.classList.toggle('no-animations', !this.settings.animations);
    }

    applySettings() {
        document.body.classList.toggle('compact', this.settings.compact);
        document.body.classList.toggle('no-animations', !this.settings.animations);
        this.elements.settingsCompact.checked = this.settings.compact;
        this.elements.settingsAnimations.checked = this.settings.animations;
    }

    // ===== Export/Import =====
    exportData() {
        const data = {
            transactions: this.transactions,
            categories: this.categories,
            settings: this.settings,
            exportedAt: new Date().toISOString()
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        this.downloadFile(blob, `expense-tracker-backup-${this.formatDateForFile(new Date())}.json`);
        this.showToast('Data exported', 'success');
    }

    exportCSV() {
        const headers = ['Date', 'Type', 'Category', 'Description', 'Amount', 'Notes'];
        const rows = this.transactions.map(t => [
            t.date,
            t.type,
            t.category,
            `"${t.description.replace(/"/g, '""')}"`,
            t.amount,
            `"${t.notes.replace(/"/g, '""')}"`
        ]);

        const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        this.downloadFile(blob, `expense-tracker-${this.formatDateForFile(new Date())}.csv`);
        this.showToast('CSV exported', 'success');
    }

    downloadFile(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
    }

    importData(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                if (data.transactions) this.transactions = data.transactions;
                if (data.categories) this.categories = data.categories;
                if (data.settings) this.settings = { ...this.settings, ...data.settings };

                this.saveData();
                this.renderCategories();
                this.updateCategorySelects();
                this.updateFilterCategorySelect();
                this.renderSummary();
                this.renderTransactions();
                this.renderCharts();
                this.updateBudgetUI();
                this.applySettings();
                this.showToast('Data imported successfully', 'success');
            } catch (err) {
                console.error('Import error:', err);
                this.showToast('Invalid file format', 'error');
            }
            event.target.value = '';
        };
        reader.readAsText(file);
    }

    clearAllData() {
        if (!confirm('This will delete ALL transactions, categories, and settings. Are you sure?')) return;
        if (!confirm('This action cannot be undone. Please confirm again.')) return;

        localStorage.removeItem('expense-tracker-data');
        this.transactions = [];
        this.categories.expense = this.defaultExpenseCategories.map((c, i) => ({ ...c, id: `exp-${i}`, custom: false }));
        this.categories.income = this.defaultIncomeCategories.map((c, i) => ({ ...c, id: `inc-${i}`, custom: false }));
        this.settings = {
            currency: 'USD',
            locale: 'en-US',
            budget: { amount: 0, period: 'monthly', alerts: false },
            compact: false,
            animations: true
        };
        this.saveData();
        this.renderCategories();
        this.updateCategorySelects();
        this.updateFilterCategorySelect();
        this.renderSummary();
        this.renderTransactions();
        this.renderCharts();
        this.updateBudgetUI();
        this.applySettings();
        this.closeModal(this.elements.settingsModal);
        this.showToast('All data cleared', 'warning');
    }

    // ===== Utilities =====
    setDefaultDate() {
        this.elements.transDate.value = new Date().toISOString().split('T')[0];
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
    }

    formatCurrency(amount) {
        return new Intl.NumberFormat(this.settings.locale, {
            style: 'currency',
            currency: this.settings.currency,
            minimumFractionDigits: 2
        }).format(amount);
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString(this.settings.locale, {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    }

    formatDateForFile(date) {
        return date.toISOString().split('T')[0];
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    showToast(message, type = 'info') {
        const container = this.getOrCreateToastContainer();
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const icons = {
            success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>',
            error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
            warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
            info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
        };

        toast.innerHTML = `
            <span class="toast-icon">${icons[type]}</span>
            <span class="toast-message">${this.escapeHtml(message)}</span>
            <button class="toast-close" aria-label="Dismiss">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
        `;

        toast.querySelector('.toast-close').addEventListener('click', () => toast.remove());
        container.appendChild(toast);

        setTimeout(() => {
            if (toast.parentNode) toast.remove();
        }, 4000);
    }

    getOrCreateToastContainer() {
        let container = document.querySelector('.toast-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container';
            document.body.appendChild(container);
        }
        return container;
    }

    closeModal(modal) {
        modal.close();
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.expenseTracker = new ExpenseTracker();
});