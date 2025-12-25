# 🎫 Customer Support Ticket Dashboard

A production-ready support ticket management system built with vanilla HTML, CSS, and JavaScript following the MVC (Model-View-Controller) architectural pattern.

## ✨ Features

- ✅ Load and persist ticket data using LocalStorage
- ✅ Display tickets in a professional table format
- ✅ Filter tickets by status (Open, In Progress, Closed)
- ✅ View detailed ticket information in a side panel
- ✅ Update ticket status
- ✅ Add responses to tickets
- ✅ Real-time metric updates (Total, Open, Closed tickets)
- ✅ Color-coded status badges and priority indicators
- ✅ Fully responsive design
- ✅ Data persists across page refreshes

## 🏗️ Architecture: MVC Pattern

### Model (`js/model/ticketModel.js`)
Handles all data operations:
- Load tickets from LocalStorage or `tickets.json`
- Get all or filtered tickets
- Update ticket status
- Add responses to tickets
- Calculate metrics
- Save changes to LocalStorage

### View (`js/view/ticketView.js`)
Handles all UI rendering:
- Render ticket table
- Render ticket details modal
- Update metric displays
- Format dates and text
- Handle DOM element management

### Controller (`js/controller/ticketController.js`)
Handles application logic:
- Coordinate Model and View
- Listen to user interactions
- Trigger data updates
- Refresh displays after changes
- Manage application flow

## 📁 Project Structure

```
support-ticket-dashboard/
├── index.html              # Main HTML file
├── css/
│   └── style.css          # All styling (Flexbox/Grid)
├── js/
│   ├── model/
│   │   └── ticketModel.js # Data layer
│   ├── view/
│   │   └── ticketView.js  # Presentation layer
│   ├── controller/
│   │   └── ticketController.js # Logic layer
│   └── app.js             # Application bootstrap
├── data/
│   └── tickets.json       # Sample ticket data
└── README.md              # This file
```

## 🚀 How to Use

### 1. **Setup**
   - Open `index.html` in a web browser (no server needed!)
   - The app will automatically load sample data from `tickets.json`
   - Data is saved to browser LocalStorage for persistence

### 2. **View Tickets**
   - All tickets display in the table by default
   - Scroll horizontally on smaller screens

### 3. **Filter Tickets**
   - Use the "Filter by Status" dropdown
   - Instantly filters the table
   - Metrics update in real-time

### 4. **View Ticket Details**
   - Click "View" button on any ticket row
   - Side panel opens with full ticket information
   - Shows conversation history with customer

### 5. **Update Status**
   - In the ticket details panel
   - Select new status from dropdown
   - Click "Update Status"
   - Changes persist automatically

### 6. **Add Response**
   - Type your response in the text area
   - Click "Add Response"
   - Response appears immediately in conversation history

## 💾 Data Persistence

- All ticket changes are automatically saved to browser LocalStorage
- Data persists across page refreshes and browser sessions
- First load initializes from `tickets.json`, then uses LocalStorage
- To reset to original data: Clear browser cache/LocalStorage and refresh

## 🎨 Styling Features

- **Modern Gradient Design**: Purple gradient backgrounds
- **Color-Coded Badges**: Status and priority indicators
- **Hover Effects**: Smooth transitions and transforms
- **Responsive Grid**: Metrics adapt to screen size
- **Modal Animation**: Smooth slide-in side panel
- **Professional Typography**: System font stack for clean appearance

## 🔧 Technical Details

### Browser Support
- Modern browsers with ES6 support
- LocalStorage API required
- Fetch API for loading JSON

### No Dependencies
- ✅ No frameworks
- ✅ No libraries
- ✅ No build tools
- ✅ Pure vanilla JavaScript

### Code Quality
- Clear separation of concerns (MVC)
- Comprehensive comments
- Beginner-friendly code
- Production-ready architecture

## 📊 Sample Data

The app comes with 6 sample tickets:
- **TKT-001**: Login issue (High Priority, Open)
- **TKT-002**: Billing discrepancy (High Priority, In Progress)
- **TKT-003**: Dark mode request (Low Priority, Open)
- **TKT-004**: API integration issue (High Priority, In Progress)
- **TKT-005**: Password reset (Medium Priority, Closed)
- **TKT-006**: Data export (Medium Priority, Open)

## 🎓 Learning Value

This project is perfect for learning:
- MVC architectural pattern
- DOM manipulation with vanilla JS
- Event handling and delegation
- LocalStorage API
- JSON data handling
- CSS Flexbox and Grid
- Responsive design
- State management
- Professional code structure

## 🐛 Troubleshooting

### Data not loading?
- Check browser console for errors
- Ensure `tickets.json` path is correct
- Check that LocalStorage isn't disabled

### Styles not applying?
- Verify `css/style.css` path is correct
- Clear browser cache
- Check if CSS file is loaded in DevTools

### Modal not closing?
- Click outside the modal panel
- Click the "✕" or "Close" button
- Check browser console for JavaScript errors

## 📝 Notes for Developers

### Adding New Features
1. Update Model first (add data methods)
2. Update View to display changes
3. Add Controller logic to tie them together

### Modifying Ticket Status Options
Edit the select dropdown in `ticketView.js` `renderTicketDetails()` method

### Changing Color Scheme
Update CSS variables and class colors in `style.css`

## 📞 Support

This is a learning/demo project. For production use, consider:
- Adding backend API integration
- Implementing user authentication
- Adding database persistence
- Creating a proper build system
- Adding comprehensive error handling

---

**Built with ❤️ using vanilla HTML, CSS, and JavaScript**