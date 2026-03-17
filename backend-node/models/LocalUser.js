const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const USERS_FILE = path.join(__dirname, '..', 'users.json');

const getLocalUsers = () => {
  try {
    if (!fs.existsSync(USERS_FILE)) {
      fs.writeFileSync(USERS_FILE, JSON.stringify([]));
      return [];
    }
    const data = fs.readFileSync(USERS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading users file:", error);
    return [];
  }
};

const saveLocalUsers = (users) => {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  } catch (error) {
    console.error("Error saving users file:", error);
  }
};

const LocalUser = {
  findOne: async ({ username }) => {
    const users = getLocalUsers();
    const user = users.find(u => u.username === username);
    if (user) {
      // Mock matchPassword method
      user.matchPassword = async function(enteredPassword) {
        return await bcrypt.compare(enteredPassword, this.password);
      };
    }
    return user;
  },
  findById: async (id) => {
    const users = getLocalUsers();
    const user = users.find(u => u._id === id.toString());
    return user;
  },
  create: async ({ username, password }) => {
    const users = getLocalUsers();
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    const newUser = {
      _id: Date.now().toString(),
      username,
      password: hashedPassword,
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    saveLocalUsers(users);
    return newUser;
  },
  saveProfile: async (id, profileData) => {
    const users = getLocalUsers();
    const index = users.findIndex(u => u._id === id.toString());
    if (index !== -1) {
      users[index] = { ...users[index], ...profileData };
      saveLocalUsers(users);
      return users[index];
    }
    return null;
  }
};

module.exports = LocalUser;
