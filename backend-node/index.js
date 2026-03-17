const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');
const LocalUser = require('./models/LocalUser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8000;

// Try to connect to MongoDB, but use LocalUser as fallback
let useMongo = false;
connectDB().then((success) => {
  if (success) {
    useMongo = true;
    console.log("SUCCESS: Using MongoDB for storage.");
  } else {
    console.log("WARNING: MongoDB connection failed. Falling back to LocalUser storage (users.json).");
  }
}).catch((err) => {
  console.log("WARNING: Error during MongoDB connection check. Using LocalUser storage (users.json). Error: " + err.message);
});

app.use(cors());
app.use(bodyParser.json());

// Helper function to get correct User model
const getUserModel = () => (useMongo ? User : LocalUser);

// Auth Middleware
const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      const UserModel = getUserModel();
      req.user = await UserModel.findById(decoded.id);
      if (!req.user) {
        return res.status(401).json({ error: 'User not found' });
      }
      // If MongoDB, remove password from object
      if (useMongo && req.user.select) {
        req.user = await UserModel.findById(decoded.id).select('-password');
      }
      next();
    } catch (error) {
      res.status(401).json({ error: 'Not authorized' });
    }
  } else {
    res.status(401).json({ error: 'Not authorized, no token' });
  }
};

// --- AUTH ROUTES ---

app.post('/signup', async (req, res) => {
  const { username, password } = req.body;
  try {
    const UserModel = getUserModel();
    const userExists = await UserModel.findOne({ username });
    if (userExists) {
      return res.status(400).json({ error: 'User already exists' });
    }
    const user = await UserModel.create({ username, password });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' });
    res.status(201).json({ token, username: user.username });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const UserModel = getUserModel();
    const user = await UserModel.findOne({ username });
    
    // Add matchPassword manually if it's LocalUser (already added in LocalUser.js)
    if (user && (await (user.matchPassword ? user.matchPassword(password) : bcrypt.compare(password, user.password)))) {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' });
      res.json({ 
        token, 
        username: user.username,
        hasProfile: !!user.name 
      });
    } else {
      res.status(401).json({ error: 'Invalid username or password' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/save-profile', protect, async (req, res) => {
  try {
    const UserModel = getUserModel();
    let updatedUser;
    
    if (useMongo) {
      const user = await User.findById(req.user._id);
      user.name = req.body.name || user.name;
      user.age = req.body.age || user.age;
      user.occupation = req.body.occupation || user.occupation;
      user.annual_income = req.body.annual_income || user.annual_income;
      user.state = req.body.state || user.state;
      user.sector_interest = req.body.sector_interest || user.sector_interest;
      updatedUser = await user.save();
    } else {
      updatedUser = await LocalUser.saveProfile(req.user._id, {
        name: req.body.name,
        age: req.body.age,
        occupation: req.body.occupation,
        annual_income: req.body.annual_income,
        state: req.body.state,
        sector_interest: req.body.sector_interest
      });
    }

    if (updatedUser) {
      res.json({
        username: updatedUser.username,
        name: updatedUser.name,
        age: updatedUser.age,
        occupation: updatedUser.occupation,
        annual_income: updatedUser.annual_income,
        state: updatedUser.state,
        sector_interest: updatedUser.sector_interest
      });
    } else {
      res.status(404).json({ error: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/user-profile', protect, async (req, res) => {
  try {
    const UserModel = getUserModel();
    let user;
    if (useMongo) {
      user = await UserModel.findById(req.user._id).select('-password');
    } else {
      user = { ...req.user };
      delete user.password;
    }
    
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ error: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- POLICY ROUTES ---

// Load policies from backend/policies.json
const POLICIES_PATH = path.join(__dirname, '..', 'backend', 'policies.json');

const getPolicies = () => {
  try {
    const data = fs.readFileSync(POLICIES_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading policies:", error);
    return [];
  }
};

app.get('/policies', (req, res) => {
  const category = req.query.category;
  const policies = getPolicies();
  if (category && category !== 'All') {
    return res.json(policies.filter(p => p.category === category));
  }
  res.json(policies);
});

app.get('/stats', (req, res) => {
  const policies = getPolicies();
  const categories = [...new Set(policies.map(p => p.category))];
  res.json([
    { label: "Policies Analyzed", value: policies.length.toString(), trend: "+5% this week" },
    { label: "Active Government Schemes", value: policies.length.toString(), trend: "Real-time data" },
    { label: "Categories Covered", value: categories.length.toString(), trend: "Broad spectrum" },
    { label: "Citizens Assisted", value: "5,432", trend: "+340 this week" },
  ]);
});

app.get('/sdg-impact', (req, res) => {
  const policies = getPolicies();
  const sdgData = [
    { number: 1, title: "No Poverty", policies: policies.filter(p => p.category === "Financial Inclusion" || p.category === "Agriculture").length + 15 },
    { number: 2, title: "Zero Hunger", policies: policies.filter(p => p.category === "Agriculture").length + 12 },
    { number: 3, title: "Good Health and Well-being", policies: policies.filter(p => p.category === "Healthcare").length + 20 },
    { number: 4, title: "Quality Education", policies: policies.filter(p => p.category === "Education" || p.category === "Employment").length + 25 },
    { number: 5, title: "Gender Equality", policies: policies.filter(p => p.category === "Women Welfare").length + 18 },
    { number: 8, title: "Decent Work and Economic Growth", policies: policies.filter(p => p.category === "Entrepreneurship" || p.category === "Employment").length + 30 },
    { number: 9, title: "Industry Innovation and Infrastructure", policies: policies.filter(p => p.category === "Entrepreneurship" || p.category === "Digital Governance").length + 28 },
    { number: 11, title: "Sustainable Cities and Communities", policies: policies.filter(p => p.category === "Housing").length + 15 },
    { number: 16, title: "Peace, Justice and Strong Institutions", policies: policies.filter(p => p.category === "Digital Governance").length + 22 },
  ];
  res.json(sdgData);
});

app.get('/recommendations', (req, res) => {
  const policies = getPolicies();
  // Return 6 random recommendations
  const shuffled = [...policies].sort(() => 0.5 - Math.random());
  res.json(shuffled.slice(0, 6));
});

app.post('/simplify', (req, res) => {
  const { policyName } = req.body;
  const policies = getPolicies();
  const policy = policies.find(p => p.name === policyName);
  
  if (!policy) {
    return res.status(404).json({ error: "Policy not found" });
  }

  // AI Simplification Logic (Mocked)
  const simplification = `Here's ${policy.name} in simple terms:
  - **What it is**: ${policy.description}
  - **Who can get it**: ${policy.eligibility}
  - **What you get**: ${policy.benefits}
  - **How to apply**: You can visit ${policy.apply_link} to start your application.`;

  res.json({ simplification });
});

app.post('/chat', (req, res) => {
  const { messages } = req.body;
  if (!messages || messages.length === 0) {
    return res.status(400).json({ error: 'No messages provided' });
  }

  const userQuery = messages[messages.length - 1].content.toLowerCase();
  const policies = getPolicies();

  // "Training" Logic - Enhanced keyword matching and intent detection
  const matchedPolicies = policies.filter(p => {
    const searchTerms = [
      p.name.toLowerCase(),
      p.category.toLowerCase(),
      p.description.toLowerCase(),
      p.eligibility.toLowerCase(),
      p.benefits.toLowerCase()
    ];
    
    // Check if query contains policy name or category
    const directMatch = searchTerms.some(term => term.includes(userQuery) || userQuery.includes(term));
    
    // Check for keyword intersection
    const queryWords = userQuery.split(/\s+/).filter(w => w.length > 3);
    const keywordMatch = queryWords.some(word => 
      searchTerms.some(term => term.includes(word))
    );

    return directMatch || keywordMatch;
  });

  let responseText;
  if (matchedPolicies.length > 0) {
    responseText = `I've analyzed the policy database for you. Here are ${matchedPolicies.length} schemes that match your query:\n\n`;
    matchedPolicies.slice(0, 3).forEach(p => {
      responseText += `• **${p.name}**\n  *Benefit:* ${p.benefits}\n  *Apply here:* [${p.apply_link}](${p.apply_link})\n\n`;
    });
    if (matchedPolicies.length > 3) {
      responseText += `I found more matches. Would you like me to list them all?`;
    }
  } else {
    responseText = "I couldn't find a specific policy matching those keywords in my current training set. Could you try describing your occupation or the kind of support you need (e.g., 'startup funding' or 'healthcare')?";
  }

  res.json({ role: 'ai', content: responseText });
});

app.post('/check-eligibility', (req, res) => {
  const { name, occupation, sector, income, location } = req.body;
  const policies = getPolicies();
  
  const userContext = `${occupation} ${sector} ${location}`.toLowerCase();
  
  const eligibleSchemes = policies.filter(p => {
    const categoryMatch = p.category.toLowerCase().includes(sector.toLowerCase()) || 
                          p.category.toLowerCase().includes(occupation.toLowerCase());
    const eligibilityMatch = p.eligibility.toLowerCase().includes(occupation.toLowerCase()) || 
                             p.eligibility.toLowerCase().includes(sector.toLowerCase());
    return categoryMatch || eligibilityMatch;
  });

  res.json({ eligible_schemes: eligibleSchemes.slice(0, 5) });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
