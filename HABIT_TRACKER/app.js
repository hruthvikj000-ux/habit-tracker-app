/* ════════════════════════════════════════════════════════
   CORE APP LOGIC
════════════════════════════════════════════════════════ */
let habits = [];
let currentView = 'habits';

// Initialize App
function init() {
  const saved = localStorage.getItem('habit_pro_data');
  if (saved) {
    habits = JSON.parse(saved);
  } else {
    // Default sample data
    habits = [
      { id: 1, name: "Morning Meditation", streak: 5, category: "Mind", color: "--blue", completedToday: false },
      { id: 2, name: "Read 20 Pages", streak: 12, category: "Growth", color: "--accent", completedToday: true }
    ];
    saveData();
  }
  renderHabits();
}

// Render Habit Cards
function renderHabits() {
  const container = document.getElementById('habit-list');
  if (!container) return;

  container.innerHTML = habits.map(habit => `
    <div class="habit-card" data-id="${habit.id}">
      <div class="habit-info">
        <span class="category" style="color: var(${habit.color})">${habit.category}</span>
        <h3>${habit.name}</h3>
        <p>Current Streak: ${habit.streak} days</p>
      </div>
      <button class="check-btn ${habit.completedToday ? 'done' : ''}" onclick="toggleHabit(${habit.id})">
        ${habit.completedToday ? '✓' : ''}
      </button>
    </div>
  `).join('');
}

// Toggle Habit Completion
function toggleHabit(id) {
  const index = habits.findIndex(h => h.id === id);
  if (index > -1) {
    habits[index].completedToday = !habits[index].completedToday;
    habits[index].streak += habits[index].completedToday ? 1 : -1;
    saveData();
    renderHabits();
    showToast('success', 'Habit Updated', 'Your progress has been recorded.');
  }
}

function saveData() {
  localStorage.setItem('habit_pro_data', JSON.stringify(habits));
}

/* ════════════════════════════════════════════════════════
   UI HELPERS (Toast Notifications)
════════════════════════════════════════════════════════ */
const TOAST_ICONS = { success: '✅', error: '❌', info: '💡', warn: '⚠️' };

function showToast(type, title, msg) {
  const stack = document.getElementById('toast-stack');
  if (!stack) return;

  const el = document.createElement('div');
  el.className = `toast t-${type}`;
  el.innerHTML = `
    <div class="toast-ico">${TOAST_ICONS[type] || 'ℹ️'}</div>
    <div class="toast-body">
      <div style="font-weight:700;font-size:13px">${title}</div>
      <div class="toast-msg">${msg}</div>
    </div>
  `;
  stack.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

document.addEventListener('DOMContentLoaded', init);