// Game data management using localStorage

const STORAGE_KEY = 'horrorGameData';
const ADMIN_KEY = 'tdh_admin_loggedin';

// Default data
const defaultData = {
  boys: {
    truth: [
      "What's your biggest fear?",
      "Have you ever seen a ghost?",
      "What's the scariest movie you've watched?"
    ],
    dare: [
      "Turn off all lights and stand in darkness for 1 minute",
      "Watch a horror video alone",
      "Go to the bathroom with lights off"
    ]
  },
  girls: {
    truth: [
      "What's the creepiest dream you've had?",
      "Do you believe in supernatural beings?",
      "What's your scariest childhood memory?"
    ],
    dare: [
      "Look in the mirror and say 'Bloody Mary' three times",
      "Sleep with the closet door open tonight",
      "Watch a horror movie alone at midnight"
    ]
  }
};

// Initialize data if not exists
export const initializeGameData = () => {
  const existingData = localStorage.getItem(STORAGE_KEY);
  if (!existingData) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
  }
};

// Get all game data
export const getGameData = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : defaultData;
};

// Save game data
export const saveGameData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

// Get specific section
export const getSection = (category, type) => {
  const data = getGameData();
  return data[category]?.[type] || [];
};

// Add item to section
export const addItem = (category, type, text) => {
  const data = getGameData();
  if (!data[category]) data[category] = { truth: [], dare: [] };
  if (!data[category][type]) data[category][type] = [];
  
  data[category][type].push(text.trim().slice(0, 200));
  saveGameData(data);
  return data;
};

// Update item
export const updateItem = (category, type, index, newText) => {
  const data = getGameData();
  if (data[category]?.[type]?.[index] !== undefined) {
    data[category][type][index] = newText.trim().slice(0, 200);
    saveGameData(data);
  }
  return data;
};

// Delete item
export const deleteItem = (category, type, index) => {
  const data = getGameData();
  if (data[category]?.[type]) {
    data[category][type].splice(index, 1);
    saveGameData(data);
  }
  return data;
};

// Move item up
export const moveItemUp = (category, type, index) => {
  const data = getGameData();
  if (data[category]?.[type] && index > 0) {
    const items = data[category][type];
    [items[index - 1], items[index]] = [items[index], items[index - 1]];
    saveGameData(data);
  }
  return data;
};

// Move item down
export const moveItemDown = (category, type, index) => {
  const data = getGameData();
  if (data[category]?.[type] && index < data[category][type].length - 1) {
    const items = data[category][type];
    [items[index], items[index + 1]] = [items[index + 1], items[index]];
    saveGameData(data);
  }
  return data;
};

// Admin authentication
export const isAdminLoggedIn = () => {
  return localStorage.getItem(ADMIN_KEY) === 'true';
};

export const adminLogin = (password) => {
  if (password === 'admin2.0') {
    localStorage.setItem(ADMIN_KEY, 'true');
    return true;
  }
  return false;
};

export const adminLogout = () => {
  localStorage.removeItem(ADMIN_KEY);
};
