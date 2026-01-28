# 🌸 Daily Journal App

A calming and user-friendly journaling application built with React + TypeScript. Write and save your daily thoughts, track your mood, and reflect on your memories.

## Features

✨ **Core Features:**
- ✍️ Write daily journal entries with title and content
- 😊 Track your mood (Happy, Calm, Thoughtful, Sad, Peaceful)
- 📅 Date picker to write entries for any day
- 📖 Read view to browse all your past entries
- 💾 Automatic save to browser storage (LocalStorage)
- 🗑️ Delete entries you no longer want
- 🔍 Quick access to recent entries in sidebar

🎨 **Design Features:**
- 🌈 Calming gradient color scheme
- 📱 Fully responsive design (mobile, tablet, desktop)
- ✨ Smooth animations and transitions
- 🎯 Intuitive user interface
- 💫 Beautiful timeline view of all entries

## Installation & Setup

### Prerequisites
- Node.js v14+ and npm installed

### Getting Started

1. **Navigate to the project:**
   ```bash
   cd journaling-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open in browser:**
   - App will automatically open at `http://localhost:3000`

## How to Use

### Writing an Entry

1. Click the **✏️ Write** tab (or it opens by default)
2. Select a date using the date picker
3. Choose your mood from the emoji buttons (😊 😌 🤔 😢 🕊️)
4. Add a title for your entry
5. Write your thoughts and feelings in the text area
6. Click **💾 Save Entry**
7. Success! Your entry is saved to your browser

### Reading Past Entries

1. Click the **📖 Read** tab
2. View all your entries in a beautiful timeline format
3. Entries are sorted by most recent first
4. You can also click on entries in the sidebar to view them

### Managing Entries

- **View specific date:** Click on an entry in the sidebar, or use the date picker
- **Delete entry:** Click the **🗑️ Delete** button (only appears when editing an existing entry)
- **Switch dates:** Change the date picker to write entries for different days

## File Structure

```
src/
├── JournalApp.tsx         # Main journal component
├── JournalApp.css         # Journal styling
├── App.tsx                # App wrapper
├── App.css                # App styles
├── index.tsx              # React entry point
├── index.css              # Global styles
└── package.json
```

## Data Storage

The app stores all entries in your browser's **LocalStorage**. This means:
- ✅ Data persists between sessions
- ✅ Works completely offline
- ✅ No server needed
- ⚠️ Clearing browser data will delete entries
- ⚠️ Data is only stored on this device/browser

### Backup Your Data
To save your journal entries:
1. Open browser DevTools (F12)
2. Go to Console
3. Run: `copy(localStorage.getItem('journalEntries'))`
4. Paste into a text file to backup

## Moods

Each entry has an associated mood:

| Emoji | Mood | Description |
|-------|------|-------------|
| 😊 | Happy | Cheerful, joyful, excited |
| 😌 | Calm | Peaceful, relaxed, serene |
| 🤔 | Thoughtful | Reflective, contemplative, pondering |
| 😢 | Sad | Sad, disappointed, melancholic |
| 🕊️ | Peaceful | Zen, tranquil, harmonious |

## Tips for Journaling

📝 **Writing Tips:**
- Write freely without judgment
- Be honest about your feelings
- Include specific details and memories
- Reflect on your day's events
- Express gratitude or lessons learned
- Set intentions for the next day

🧘 **Mental Health:**
- Journaling can reduce stress and anxiety
- Writing helps process emotions
- Regular reflection improves self-awareness
- A safe space to express yourself

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **CSS3** - Styling with gradients and animations
- **LocalStorage API** - Data persistence
- **Responsive Design** - Mobile-first approach

## Keyboard Shortcuts

While typing in the textarea:
- `Tab` - Move to next field
- `Shift+Tab` - Move to previous field

## Browser Compatibility

✅ Works on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Future Enhancements

Possible features to add:
- [ ] Export entries to PDF
- [ ] Search functionality
- [ ] Tags and categories
- [ ] Word count and reading time
- [ ] Cloud backup with authentication
- [ ] Dark mode theme
- [ ] Mood statistics and charts
- [ ] Reminders to journal
- [ ] Calendar view
- [ ] Import/export as JSON

## Troubleshooting

**Q: My entries disappeared!**
A: Check if you cleared browser data. Try the backup steps above if you have one. Consider using cloud backup in future.

**Q: Can I use this on multiple devices?**
A: Currently, data is only stored locally on each device. Consider cloud integration for cross-device sync.

**Q: Is my data private?**
A: Yes! All data stays on your device. No servers, no cloud, no tracking.

**Q: Can I share entries?**
A: Currently, entries are private. Future versions could add share features.

## Development

### Build for Production
```bash
npm run build
```

### Run Tests
```bash
npm test
```

### Start Development Server
```bash
npm start
```

## License

This project is open source and available for personal use.

---

**Happy Journaling! 📝✨**

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
