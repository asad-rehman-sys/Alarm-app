# 🕐 Alarm App with Weather Feature

A modern, full-featured alarm application built with vanilla JavaScript, HTML, and CSS.

## ✨ Features

### Core Alarm Functionality
- ⏰ **Set Multiple Alarms** - Create multiple alarms with custom times and labels
- 🔊 **Sound Notifications** - Audio alerts with beeping sounds
- 📱 **Vibration Support** - Device vibration on supported browsers
- 🔄 **Snooze Function** - Snooze alarms for custom durations (1-60 minutes)
- 🔌 **Persistent Storage** - Alarms saved in browser localStorage
- ✏️ **Edit Alarms** - Modify existing alarms before they trigger
- 🗑️ **Delete Alarms** - Remove alarms you no longer need

### Weather Integration
- 🌤️ **Real-time Weather** - Live weather updates with temperature and conditions
- 📍 **Geolocation** - Automatic location detection
- 🔄 **Weather Refresh** - Manual weather update button
- 🌍 **Multiple Weather APIs** - Using Open-Meteo and Nominatim (no API key required)
- 📊 **Weather Indicators** - Visual weather descriptions with emojis

### User Experience
- ⏱️ **Live Clock** - Current time and date display
- 🎨 **Modern UI** - Beautiful gradient design with smooth animations
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile devices
- 🎯 **Clean Interface** - Intuitive and easy-to-use layout
- 🚀 **Smooth Animations** - Polished transitions and effects

## 🚀 How to Use

### Setting an Alarm
1. Open `index.html` in your web browser
2. Scroll to the "Set Alarm" section
3. Click on the time input field and select your desired time
4. (Optional) Enter an alarm label to describe the alarm
5. (Optional) Set snooze duration (default: 5 minutes)
6. Click "Add Alarm" button

### Managing Alarms
- **View Alarms**: All active alarms appear in the "Active Alarms" section
- **Edit**: Click the "Edit" button to modify an alarm
- **Delete**: Click the "Delete" button to remove an alarm
- **Snooze**: When an alarm goes off, click "Snooze" to delay it
- **Dismiss**: Click "Dismiss" to stop and remove the alarm

### Weather Feature
- Weather information displays automatically at the top
- Temperature shows in Celsius
- Click the 🔄 refresh button to update weather manually
- App requests location permission for accurate weather

## 📋 Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- Location permission (optional, for accurate weather)
- Internet connection (for weather data)

## 📦 File Structure

```
Alarm app/
├── index.html      # Main HTML structure
├── style.css       # Styling and layout
├── script.js       # JavaScript logic and functionality
└── README.md       # This file
```

## 🎯 Browser Compatibility

- ✅ Chrome/Chromium (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)
- ⚠️ IE11 and older (Not supported)

## 💾 Data Storage

All alarms are saved in your browser's localStorage. This means:
- Alarms persist after closing the browser
- Data is stored locally on your device
- Clearing browser data will delete alarms
- Different browsers store different alarms

## 🌐 APIs Used

1. **Open-Meteo** - Weather data (free, no API key needed)
   - Endpoint: `https://api.open-meteo.com/v1/forecast`

2. **IP API** - Location by IP (free, no API key needed)
   - Endpoint: `https://ipapi.co/json/`

3. **Nominatim (OpenStreetMap)** - Reverse geocoding (free, no API key needed)
   - Endpoint: `https://nominatim.openstreetmap.org/reverse`

## 🔊 Sound Features

- Uses Web Audio API to generate beeping sounds
- Fallback option if audio context is unavailable
- Safe volume levels to prevent hearing damage

## 📱 Mobile Features

- Responsive design adapts to all screen sizes
- Touch-friendly buttons and inputs
- Vibration support on mobile devices
- Full-screen optimized layout

## 🛠️ Technical Details

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Flexbox, Grid, Animations, Gradients
- **JavaScript ES6+** - Async/await, Fetch API, LocalStorage
- **Web APIs** - Geolocation, Vibration, Web Audio API

### Key Functions
- `updateTime()` - Updates clock display every second
- `checkAlarms()` - Checks if any alarm time has been reached
- `triggerAlarm()` - Handles alarm notification display
- `fetchWeather()` - Retrieves weather information
- `saveAlarms()` - Persists alarms to localStorage
- `playBeep()` - Generates alarm sound

## 🐛 Troubleshooting

### Alarms not persisting
- Check if localStorage is enabled in browser settings
- Clear browser cache and try again
- Make sure you're not in private/incognito mode

### Weather not updating
- Check your internet connection
- Ensure geolocation permission is granted
- Try manually refreshing weather with the 🔄 button
- Check browser console for API errors

### Sound not playing
- Verify browser hasn't muted audio
- Check browser permissions for audio
- Try different browser if issue persists
- Some browsers require user interaction before audio plays

### Alarm not triggering
- Ensure tab is not closed or in background for too long
- Check if browser time is synchronized correctly
- Verify the alarm time is set correctly
- Check browser console for JavaScript errors

## 📝 Tips & Tricks

1. **Multiple Alarms**: Set multiple alarms for backup
2. **Descriptive Labels**: Use meaningful labels like "Morning Run" or "Meeting"
3. **Check Weather**: Review weather before setting morning alarms
4. **Snooze Duration**: Set different snooze times for different alarms
5. **Browser Tab**: Keep the app tab open when alarms are set
6. **System Time**: Ensure your device time is accurate

## 🔐 Privacy

- No data is sent to any external server (except for weather APIs)
- Alarms are stored locally in your browser
- Location is only used for weather information
- No tracking or analytics

## 📄 License

Free to use and modify for personal use.

## 🎉 Enjoy!

Your new alarm app is ready! Set your alarms and never miss an important moment.

For the best experience:
- Keep the browser tab visible on your device
- Adjust your device volume for alarm notifications
- Grant location permission for accurate weather

---

**Version**: 1.0
**Last Updated**: 2026-07-27
