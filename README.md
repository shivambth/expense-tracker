# Expense Tracker

A comprehensive personal finance tracking application built with vanilla JavaScript. Track income and expenses, visualize spending patterns with interactive charts, manage budgets, and export data for analysis.

![Expense Tracker Screenshot](screenshot.png)

## Features

### Core Functionality
- **Transaction Management**: Add, edit, and delete income/expense transactions
- **Categories**: Pre-defined categories for income and expenses with custom category creation
- **Rich Details**: Description, notes, date, and amount for each transaction
- **Filtering & Search**: Filter by type (income/expense), category, and time period
- **Pagination**: Navigate through large transaction lists efficiently

### Visual Analytics
- **Category Breakdown Chart**: Doughnut chart showing expense distribution by category
- **Trend Chart**: Line chart comparing income vs expenses over time (week/month/year views)
- **Interactive Charts**: Hover for detailed values, responsive design
- **Real-time Updates**: Charts update instantly as transactions are added/modified

### Budget Management
- **Flexible Budgeting**: Set monthly, weekly, or yearly budgets
- **Visual Progress**: Progress bar with color-coded warnings (green/yellow/red)
- **Budget Alerts**: Optional notifications when approaching limits

### Data Management
- **Local Persistence**: All data stored in localStorage (no server required)
- **Export Options**: 
  - Full JSON backup (transactions, categories, settings)
  - CSV export for spreadsheet analysis
- **Import Data**: Restore from JSON backup files
- **Data Reset**: Clear all data with confirmation

### Customization
- **Categories**: Add custom categories with custom colors and icons
- **Settings**: Currency (USD, EUR, GBP, JPY, INR), locale, compact mode, animations
- **Dark/Light Theme**: System-aware theme with manual toggle
- **Responsive Design**: Works on desktop, tablet, and mobile

### Accessibility
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- High contrast colors in both themes
- Focus indicators

## Project Structure

```
expense-tracker/
├── index.html      # Main HTML structure
├── styles.css      # Complete styling with CSS variables
├── script.js       # Application logic (ExpenseTracker class)
├── README.md       # This file
└── LICENSE         # MIT License
```

## Tech Stack

- **HTML5**: Semantic markup, dialog elements for modals
- **CSS3**: Custom properties (variables), Grid/Flexbox, animations
- **Vanilla JavaScript (ES6+)**: Class-based architecture, Chart.js integration
- **Chart.js**: Canvas-based charts for data visualization
- **localStorage**: Client-side data persistence
- **No build step required**: Runs directly in browser

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No installation required

### Running Locally
1. Clone or download this repository
2. Open `index.html` in your browser
3. Start tracking your expenses!

### Using a Local Server (Recommended)
```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve .

# PHP
php -S localhost:8000
```
Then open `http://localhost:8000`

## Usage Guide

### Adding Transactions
1. Click "Add Expense" or "Add Income" tab
2. Enter amount
3. Select category
4. Choose date
5. Add description (optional)
6. Add notes (optional)
7. Click "Add Expense/Income"

### Editing Transactions
- Click the ✏️ edit icon on any transaction row
- Form will populate with existing data
- Modify and click "Update Transaction"
- Click "Cancel" to discard changes

### Filtering Transactions
- Use dropdowns to filter by type, category, and time period
- Click "Clear" to reset all filters
- Pagination appears automatically for large lists

### Managing Categories
1. Click "Categories" button in header
2. Switch between Expense/Income tabs
3. Click "Add Category" to create custom categories
4. Choose name, color, and emoji icon
5. Custom categories show a delete button

### Budget Settings
1. Click "Budget" button in header
2. Set budget amount
3. Choose period (weekly/monthly/yearly)
4. Enable alerts if desired
5. Progress bar on dashboard updates automatically

### Settings
1. Click "Settings" button
2. Adjust currency, locale, compact mode, animations
3. Export data as JSON or CSV
4. Import from JSON backup
5. Clear all data (with confirmations)

### Keyboard Shortcuts
| Shortcut | Action |
|----------|--------|
| `Ctrl/Cmd + N` | Focus amount input for new transaction |
| `Escape` | Close open modals |

## Data Storage

All data is stored in your browser's localStorage under the key `expense-tracker-data`:
- Transactions array
- Categories (expense & income)
- Settings (currency, locale, budget, UI preferences)
- Theme preference (separate key: `expense-tracker-theme`)

Data persists between browser sessions and is never sent to any server.

## Customization

### Adding Default Categories
Edit the `defaultExpenseCategories` and `defaultIncomeCategories` arrays in `script.js`:

```javascript
this.defaultExpenseCategories = [
    { name: 'Food & Dining', color: '#ef4444', icon: 'utensils' },
    // Add more...
];
```

### Changing Chart Colors
Modify the color values in category definitions or Chart.js dataset configurations.

### Adding Currencies
Add currency codes to the currency select in `index.html` and they'll work automatically with Intl.NumberFormat.

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+
- Requires: localStorage, Chart.js (loaded via CDN), Intl API

## Performance

- Efficient DOM updates (only re-renders changed elements)
- Chart.js destroys/recreates charts on theme change
- Pagination limits DOM nodes for large datasets
- Debounced filter applications
- localStorage reads/writes only on data changes

## Security

- No external API calls (except Chart.js CDN)
- No authentication required
- All data stays in your browser
- No tracking or analytics

## Known Limitations

- Single-user, single-browser storage
- No cloud sync
- No recurring transactions
- No multi-currency support per transaction
- Charts require Chart.js CDN (offline use needs local copy)

## Future Enhancements

- [ ] Recurring transactions
- [ ] Multi-account support
- [ ] Receipt photo attachments
- [ ] Advanced reports (PDF export)
- [ ] Data visualization improvements
- [ ] PWA support for offline use
- [ ] Cloud sync option

## License

MIT License - see LICENSE file for details.

## Credits

- [Chart.js](https://www.chartjs.org/) for beautiful charts
- [Inter Font](https://rsms.me/inter/) for typography
- Emoji icons from system fonts

---

Built as part of a student developer portfolio project.