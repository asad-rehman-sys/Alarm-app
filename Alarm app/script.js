// Initialize alarms array from localStorage
let alarms = JSON.parse(localStorage.getItem('alarms')) || [];
let currentSnoozedAlarm = null;
let isAlarmRinging = false;

// Get DOM Elements
const currentTimeEl = document.getElementById('current-time');
const currentDateEl = document.getElementById('current-date');
const alarmTimeInput = document.getElementById('alarm-time');
const alarmLabelInput = document.getElementById('alarm-label');
const alarmSnoozeInput = document.getElementById('alarm-snooze');
const addAlarmBtn = document.getElementById('add-alarm-btn');
const alarmsList = document.getElementById('alarms-list');
const alarmNotification = document.getElementById('alarm-notification');
const notificationOverlay = document.getElementById('notification-overlay');
const snoozeBtn = document.getElementById('snooze-btn');
const dismissBtn = document.getElementById('dismiss-btn');
const alarmSound = document.getElementById('alarm-sound');
const temperatureEl = document.getElementById('temperature');
const weatherDescEl = document.getElementById('weather-desc');
const locationEl = document.getElementById('location');
const refreshWeatherBtn = document.getElementById('refresh-weather');
const alarmLabelDisplay = document.getElementById('alarm-label-display');
const alarmTimeDisplay = document.getElementById('alarm-time-display');

// Initialize the app
window.addEventListener('DOMContentLoaded', () => {
    updateTime();
    renderAlarms();
    fetchWeather();
    setInterval(updateTime, 1000);
    setInterval(checkAlarms, 1000);
});

// Update current time and date
function updateTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    currentTimeEl.textContent = `${hours}:${minutes}:${seconds}`;
    
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    currentDateEl.textContent = now.toLocaleDateString('en-US', options);
}

// Add new alarm
addAlarmBtn.addEventListener('click', () => {
    const time = alarmTimeInput.value;
    const label = alarmLabelInput.value || 'Alarm';
    const snoozeMinutes = parseInt(alarmSnoozeInput.value) || 5;
    
    if (!time) {
        alert('Please select a time for the alarm');
        return;
    }
    
    const alarm = {
        id: Date.now(),
        time: time,
        label: label,
        snoozeMinutes: snoozeMinutes,
        enabled: true,
        createdAt: new Date().toLocaleTimeString()
    };
    
    alarms.push(alarm);
    saveAlarms();
    renderAlarms();
    
    // Clear inputs
    alarmTimeInput.value = '';
    alarmLabelInput.value = '';
    alarmSnoozeInput.value = '5';
    
    showNotification('Alarm added successfully!');
});

// Render alarms list
function renderAlarms() {
    if (alarms.length === 0) {
        alarmsList.innerHTML = '<p class="no-alarms">No alarms set</p>';
        return;
    }
    
    alarmsList.innerHTML = alarms.map((alarm, index) => {
        const [hours, minutes] = alarm.time.split(':');
        const isPast = isPastTime(alarm.time);
        
        return `
            <div class="alarm-item ${isPast ? 'past' : ''}">
                <div class="alarm-item-info">
                    <div class="alarm-item-time">${hours}:${minutes}</div>
                    <div class="alarm-item-label ${alarm.label ? '' : 'no-label'}">
                        ${alarm.label || 'No label'}
                    </div>
                    <div class="alarm-item-status">
                        Snooze: ${alarm.snoozeMinutes} min ${isPast ? '(Past)' : '(Active)'}
                    </div>
                </div>
                <div class="alarm-buttons">
                    <button class="btn-edit" onclick="editAlarm(${alarm.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteAlarm(${alarm.id})">Delete</button>
                </div>
            </div>
        `;
    }).join('');
}

// Check if alarm time has passed today
function isPastTime(timeString) {
    const now = new Date();
    const [alarmHours, alarmMinutes] = timeString.split(':');
    const alarmDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), alarmHours, alarmMinutes, 0);
    return alarmDate < now;
}

// Check for active alarms
function checkAlarms() {
    const now = new Date();
    const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    alarms.forEach(alarm => {
        if (alarm.enabled && alarm.time === currentTime && !isAlarmRinging) {
            triggerAlarm(alarm);
        }
    });
}

// Trigger alarm
function triggerAlarm(alarm) {
    isAlarmRinging = true;
    currentSnoozedAlarm = alarm;
    
    alarmLabelDisplay.textContent = alarm.label;
    alarmTimeDisplay.textContent = alarm.time;
    
    alarmNotification.classList.remove('hidden');
    notificationOverlay.classList.remove('hidden');
    
    // Play alarm sound
    playAlarmSound();
    
    // Vibrate if available
    if (navigator.vibrate) {
        navigator.vibrate([500, 100, 500, 100, 500]);
    }
}

// Play alarm sound
function playAlarmSound() {
    // Create a beeping sound using Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        playBeep(audioContext);
        setInterval(() => {
            if (isAlarmRinging) {
                playBeep(audioContext);
            }
        }, 1000);
    } catch (e) {
        console.log('Audio context not available');
    }
}

// Create beep sound
function playBeep(audioContext) {
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, now);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
    
    oscillator.start(now);
    oscillator.stop(now + 0.5);
}

// Snooze alarm
snoozeBtn.addEventListener('click', () => {
    if (currentSnoozedAlarm) {
        const snoozeMinutes = currentSnoozedAlarm.snoozeMinutes;
        const now = new Date();
        now.setMinutes(now.getMinutes() + snoozeMinutes);
        
        currentSnoozedAlarm.time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        
        dismissAlarmPopup();
        saveAlarms();
        showNotification(`Alarm snoozed for ${snoozeMinutes} minutes`);
    }
});

// Dismiss alarm
dismissBtn.addEventListener('click', () => {
    dismissAlarmPopup();
});

function dismissAlarmPopup() {
    isAlarmRinging = false;
    alarmNotification.classList.add('hidden');
    notificationOverlay.classList.add('hidden');
    
    if (currentSnoozedAlarm && alarms.find(a => a.id === currentSnoozedAlarm.id)) {
        // Remove completed alarm
        alarms = alarms.filter(a => a.id !== currentSnoozedAlarm.id);
        saveAlarms();
        renderAlarms();
    }
    
    currentSnoozedAlarm = null;
}

// Delete alarm
function deleteAlarm(id) {
    if (confirm('Are you sure you want to delete this alarm?')) {
        alarms = alarms.filter(alarm => alarm.id !== id);
        saveAlarms();
        renderAlarms();
        showNotification('Alarm deleted');
    }
}

// Edit alarm
function editAlarm(id) {
    const alarm = alarms.find(a => a.id === id);
    if (alarm) {
        alarmTimeInput.value = alarm.time;
        alarmLabelInput.value = alarm.label;
        alarmSnoozeInput.value = alarm.snoozeMinutes;
        
        deleteAlarm(id);
        
        // Scroll to input
        document.querySelector('.input-section').scrollIntoView({ behavior: 'smooth' });
    }
}

// Save alarms to localStorage
function saveAlarms() {
    localStorage.setItem('alarms', JSON.stringify(alarms));
}

// Fetch weather data
async function fetchWeather() {
    try {
        // Try to get user's location
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const { latitude, longitude } = position.coords;
                    await getWeatherByCoords(latitude, longitude);
                },
                () => {
                    // Fallback to IP-based location
                    getWeatherByIP();
                }
            );
        } else {
            getWeatherByIP();
        }
    } catch (error) {
        console.error('Weather fetch error:', error);
        setWeatherError();
    }
}

// Get weather by coordinates
async function getWeatherByCoords(lat, lon) {
    try {
        // Using Open-Meteo API (free, no API key needed)
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,relative_humidity_2m&timezone=auto`);
        const data = await response.json();
        
        if (data.current) {
            const temp = Math.round(data.current.temperature_2m);
            const weatherCode = data.current.weather_code;
            const description = getWeatherDescription(weatherCode);
            
            temperatureEl.textContent = `${temp}°C`;
            weatherDescEl.textContent = description;
            
            // Get city name from reverse geocoding
            getLocationName(lat, lon);
        }
    } catch (error) {
        console.error('Coords weather error:', error);
        getWeatherByIP();
    }
}

// Get weather by IP
async function getWeatherByIP() {
    try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        
        if (data && data.latitude && data.longitude) {
            await getWeatherByCoords(data.latitude, data.longitude);
        } else {
            setWeatherError();
        }
    } catch (error) {
        console.error('IP weather error:', error);
        setWeatherError();
    }
}

// Get location name
async function getLocationName(lat, lon) {
    try {
        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
        const data = await response.json();
        
        if (data.address) {
            const city = data.address.city || data.address.town || data.address.county || 'Unknown';
            locationEl.textContent = city;
        }
    } catch (error) {
        console.error('Location error:', error);
        locationEl.textContent = 'Location unavailable';
    }
}

// Get weather description from WMO code
function getWeatherDescription(code) {
    const descriptions = {
        0: '☀️ Clear',
        1: '🌤️ Mostly Clear',
        2: '⛅ Partly Cloudy',
        3: '☁️ Overcast',
        45: '🌫️ Foggy',
        48: '🌫️ Foggy',
        51: '🌧️ Drizzle',
        53: '🌧️ Drizzle',
        55: '🌧️ Drizzle',
        61: '🌧️ Rainy',
        63: '🌧️ Rainy',
        65: '🌧️ Rainy',
        71: '❄️ Snowy',
        73: '❄️ Snowy',
        75: '❄️ Snowy',
        77: '❄️ Snowy',
        80: '⛈️ Showers',
        81: '⛈️ Showers',
        82: '⛈️ Showers',
        85: '❄️ Snow Showers',
        86: '❄️ Snow Showers',
        95: '⛈️ Thunderstorm',
        96: '⛈️ Thunderstorm',
        99: '⛈️ Thunderstorm'
    };
    
    return descriptions[code] || '🌡️ Unknown';
}

// Set weather error
function setWeatherError() {
    temperatureEl.textContent = '--°C';
    weatherDescEl.textContent = 'Error';
    locationEl.textContent = 'Unable to fetch';
}

// Refresh weather
refreshWeatherBtn.addEventListener('click', () => {
    refreshWeatherBtn.style.animation = 'none';
    setTimeout(() => {
        refreshWeatherBtn.style.animation = '';
    }, 10);
    
    fetchWeather();
});

// Show notification (small toast)
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #667eea;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 2000;
        animation: slideInRight 0.3s ease;
        font-size: 14px;
    `;
    
    document.body.appendChild(notification);
    notification.textContent = message;
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Prevent form submission on Enter
alarmLabelInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addAlarmBtn.click();
    }
});

// Initialize on load
console.log('Alarm app initialized');
