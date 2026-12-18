const STORAGE_KEY = 'ironlog_user_data';

// Default data structure
const defaultData = {
  userProfile: {
    name: "Atharva",
    memberSince: "2025",
    stats: {
      totalVolume: 18450,
      workouts: 142,
      streak: 14
    },
    bodyweightHistory: [
      { date: "2026-12-10", weight: 83.0 },
      { date: "2026-12-11", weight: 82.9 },
      { date: "2026-12-12", weight: 82.8 },
      { date: "2026-12-13", weight: 82.7 },
      { date: "2026-12-14", weight: 82.6 },
      { date: "2026-12-15", weight: 82.5 },
      { date: "2026-12-16", weight: 82.4 }
    ]
  },
  progressData: {
    "1RMs": {
      squat: 192.5,
      bench: 132.5,
      deadlift: 235.0
    },
    trend: [120, 100, 75, 90, 60, 40, 25, 15, 10]
  },
  workoutHistory: [
    { date: "2026-12-17", name: "Heavy Squat & Bench", volume: 18450 }
  ]
};

/**
 * Load data from localStorage, or return defaults if none exists
 */
function loadData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Merge stored data with defaults to preserve structure
      return {
        userProfile: { ...defaultData.userProfile, ...parsed.userProfile },
        progressData: { ...defaultData.progressData, ...parsed.progressData },
        workoutHistory: parsed.workoutHistory || defaultData.workoutHistory
      };
    }
  } catch (e) {
    console.warn("Failed to load IronLog data from localStorage", e);
  }
  return defaultData;
}

/**
 * Save data to localStorage
 */
function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (e) {
    console.error("Failed to save IronLog data to localStorage", e);
    return false;
  }
}

/**
 * IronLog Store - persistent user data
 */
const IronLogStore = loadData();

// Export helper functions for updating data

/**
 * Add a new workout to the history and update stats
 * @param {Object} workout - { date, name, volume }
 */
IronLogStore.addWorkout = function(workout) {
  const today = new Date().toISOString().split('T')[0];
  const date = workout.date || today;
  const name = workout.name || 'Workout';
  const volume = workout.volume || 0;

  // Add to workout history (newest first)
  const history = [ { date, name, volume }, ...this.workoutHistory ].slice(0, 50); // Keep last 50

  // Update stats
  const newTotalVolume = this.userProfile.stats.totalVolume + volume;
  const newWorkoutCount = this.userProfile.stats.workouts + 1;
  
  // Update streak - simple logic: if today is consecutive, increment; otherwise reset
  const lastWorkoutDate = this.userProfile.stats.lastWorkoutDate 
    ? new Date(this.userProfile.stats.lastWorkoutDate) 
    : null;
  
  let newStreak = this.userProfile.stats.streak;
  if (lastWorkoutDate) {
    const diffTime = Math.abs(date - lastWorkoutDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays <= 1) {
      newStreak += 1;
    } else {
      newStreak = 1; // Reset streak if gap too large
    }
  }

  // Save updated data
  this.workoutHistory = history;
  this.userProfile.stats = {
    totalVolume: newTotalVolume,
    workouts: newWorkoutCount,
    streak: newStreak,
    lastWorkoutDate: date
  };
  
  saveData(this);
  return this;
};

/**
 * Update bodyweight and add to history
 * @param {number} weightKg - weight in kilograms
 * @param {string} date - optional date in YYYY-MM-DD format
 */
IronLogStore.updateBodyweight = function(weightKg, date) {
  const today = date || new Date().toISOString().split('T')[0];
  
  // Add to bodyweight history (newest first, keep last 30 entries)
  const history = [{ date, weight: weightKg }, ...this.userProfile.bodyweightHistory]
    .slice(0, 30)
    .filter((entry, index, self) => index === self.findIndex(e => e.date === entry.date));

  this.userProfile.bodyweightHistory = history;
  
  // Update total volume based on recent activity (simple approach: add proportion)
  saveData(this);
  return this;
};

/**
 * Update a 1RM value
 * @param {string} lift - 'squat', 'bench', or 'deadlift'
 * @param {number} new1RM - new 1RM in kg
 */
IronLogStore.update1RM = function(lift, new1RM) {
  if (lift && new1RM > 0) {
    this.progressData["1RMs"][lift] = new1RM;
    saveData(this);
  }
  return this;
};

/**
 * Record a new PR for a lift
 * @param {string} lift - 'squat', 'bench', or 'deadlift'
 * @param {number} new1RM - new 1RM in kg
 * @param {string} prType - 'personal' or 'streetlifting'
 */
IronLogStore.recordPR = function(lift, new1RM, prType = 'personal') {
  this.update1RM(lift, new1RM);
  
  // Add to workout history as a PR event
  const prWorkout = {
    date: new Date().toISOString().split('T')[0],
    name: `${lift.charAt(0).toUpperCase() + lift.slice(1)} PR`,
    volume: new1RM
  };
  
  this.addWorkout(prWorkout);
  return this;
};

/**
 * Get formatted bodyweight trend SVG data (for compatibility with existing HTML)
 * @returns {Object} - contains points for the polyline
 */
IronLogStore.getBodyweightTrendPoints = function() {
  return this.userProfile.bodyweightHistory.map((entry, i) => {
    const x = 20 + (i * 32.3); // Spread across 343px width
    const y = 50 - (entry.weight * 0.8); // Scale weight to fit
    return { x, y, weight: entry.weight, date: entry.date };
  });
};

// Export for use by other modules
if (typeof module !== 'undefined') {
  module.exports = IronLogStore;
}

// Make available globally for inline scripts in HTML
window.IronLogStore = IronLogStore;

// Initialize: save the initial load so we have a baseline
saveData(IronLogStore);