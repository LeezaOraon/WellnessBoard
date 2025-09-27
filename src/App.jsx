import React, { useState, useContext, createContext, useEffect } from 'react';
import { Heart, Target, User, Calendar, Zap, Brain, Dumbbell, Apple, Moon, ArrowRight, Star, StarOff, RefreshCw, ChevronLeft, Sparkles, Timer, TrendingUp, Award, Sun, Droplets, Wind, Flame, Shield, Coffee, Activity, CheckCircle, Play, Pause, RotateCcw } from 'lucide-react';

// Enhanced Context for state management
const WellnessContext = createContext();

const WellnessProvider = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState(1);
  const [profile, setProfile] = useState({
    age: '',
    gender: '',
    goals: [],
    lifestyle: 'moderate',
    experience: 'beginner'
  });
  const [tips, setTips] = useState([]);
  const [selectedTip, setSelectedTip] = useState(null);
  const [detailedTip, setDetailedTip] = useState(null);
  const [savedTips, setSavedTips] = useState(() => {
    const saved = localStorage.getItem('wellness-saved-tips');
    return saved ? JSON.parse(saved) : [];
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [streakCount, setStreakCount] = useState(() => {
    const streak = localStorage.getItem('wellness-streak');
    return streak ? parseInt(streak) : 0;
  });
  const [completedTips, setCompletedTips] = useState(() => {
    const completed = localStorage.getItem('wellness-completed');
    return completed ? JSON.parse(completed) : [];
  });
  const [theme, setTheme] = useState('light');
  const [timerActive, setTimerActive] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);

  const value = {
    currentScreen, setCurrentScreen, profile, setProfile, tips, setTips,
    selectedTip, setSelectedTip, detailedTip, setDetailedTip,
    savedTips, setSavedTips, isGenerating, setIsGenerating,
    streakCount, setStreakCount, completedTips, setCompletedTips,
    theme, setTheme, timerActive, setTimerActive, timerSeconds, setTimerSeconds
  };

  return (
    <WellnessContext.Provider value={value}>
      {children}
    </WellnessContext.Provider>
  );
};

// Enhanced AI Service with more creative content
const aiService = {
  async generateTips(profile) {
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const creativeTips = {
      'weight-loss': [
        { icon: Apple, title: 'Rainbow Plate Method', category: 'nutrition', difficulty: 'easy', duration: '15 min', color: 'from-green-400 to-blue-500' },
        { icon: Dumbbell, title: 'Metabolic Dance Fusion', category: 'exercise', difficulty: 'medium', duration: '25 min', color: 'from-purple-400 to-pink-500' },
        { icon: Moon, title: 'Circadian Reset Ritual', category: 'sleep', difficulty: 'easy', duration: '30 min', color: 'from-indigo-400 to-purple-500' },
        { icon: Brain, title: 'Mindful Hunger Meditation', category: 'mindfulness', difficulty: 'medium', duration: '10 min', color: 'from-teal-400 to-green-500' },
        { icon: Droplets, title: 'Hydration Gamification', category: 'wellness', difficulty: 'easy', duration: 'All day', color: 'from-blue-400 to-cyan-500' }
      ],
      'muscle-gain': [
        { icon: Dumbbell, title: 'Protein Power Combos', category: 'nutrition', difficulty: 'medium', duration: '20 min', color: 'from-orange-400 to-red-500' },
        { icon: Flame, title: 'Progressive Overload Matrix', category: 'exercise', difficulty: 'hard', duration: '45 min', color: 'from-red-400 to-pink-500' },
        { icon: Moon, title: 'Recovery Sanctuary Setup', category: 'recovery', difficulty: 'easy', duration: '60 min', color: 'from-purple-400 to-indigo-500' },
        { icon: Timer, title: 'Anabolic Window Timing', category: 'nutrition', difficulty: 'medium', duration: '5 min', color: 'from-yellow-400 to-orange-500' },
        { icon: Activity, title: 'Mind-Muscle Connection', category: 'mental', difficulty: 'medium', duration: '15 min', color: 'from-green-400 to-teal-500' }
      ],
      'stress-relief': [
        { icon: Brain, title: 'Zen Garden Visualization', category: 'meditation', difficulty: 'easy', duration: '12 min', color: 'from-green-400 to-blue-500' },
        { icon: Wind, title: 'Breathwork Symphony', category: 'breathing', difficulty: 'medium', duration: '8 min', color: 'from-cyan-400 to-blue-500' },
        { icon: Sun, title: 'Golden Hour Grounding', category: 'nature', difficulty: 'easy', duration: '20 min', color: 'from-yellow-400 to-orange-500' },
        { icon: Heart, title: 'Gratitude Flow Practice', category: 'emotional', difficulty: 'easy', duration: '10 min', color: 'from-pink-400 to-red-500' },
        { icon: Shield, title: 'Digital Detox Sanctuary', category: 'lifestyle', difficulty: 'medium', duration: '2 hours', color: 'from-indigo-400 to-purple-500' }
      ],
      'better-sleep': [
        { icon: Moon, title: 'Sleep Architecture Design', category: 'environment', difficulty: 'medium', duration: '45 min', color: 'from-indigo-400 to-purple-500' },
        { icon: Coffee, title: 'Caffeine Sunset Protocol', category: 'nutrition', difficulty: 'easy', duration: 'All day', color: 'from-amber-400 to-orange-500' },
        { icon: Brain, title: 'Dream Journal Therapy', category: 'mental', difficulty: 'easy', duration: '15 min', color: 'from-purple-400 to-pink-500' },
        { icon: Wind, title: '4-7-8 Sleep Induction', category: 'breathing', difficulty: 'easy', duration: '5 min', color: 'from-blue-400 to-cyan-500' },
        { icon: Sun, title: 'Morning Light Calibration', category: 'routine', difficulty: 'easy', duration: '10 min', color: 'from-yellow-400 to-orange-500' }
      ],
      'energy-boost': [
        { icon: Zap, title: 'Power Pose Energizer', category: 'movement', difficulty: 'easy', duration: '3 min', color: 'from-yellow-400 to-red-500' },
        { icon: Apple, title: 'Adaptogenic Fuel Stack', category: 'nutrition', difficulty: 'medium', duration: '10 min', color: 'from-green-400 to-teal-500' },
        { icon: Sun, title: 'Circadian Rhythm Hack', category: 'lifestyle', difficulty: 'medium', duration: '30 min', color: 'from-orange-400 to-yellow-500' },
        { icon: Activity, title: 'Micro-Movement Bursts', category: 'exercise', difficulty: 'easy', duration: '2 min', color: 'from-pink-400 to-purple-500' },
        { icon: Brain, title: 'Cognitive Energy Loops', category: 'mental', difficulty: 'medium', duration: '15 min', color: 'from-blue-400 to-purple-500' }
      ]
    };

    const selectedGoals = profile.goals.length > 0 ? profile.goals : ['energy-boost'];
    const allTips = selectedGoals.flatMap(goal => creativeTips[goal] || []);
    
    const shuffled = [...allTips].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 5).map((tip, index) => ({
      id: Date.now() + index,
      ...tip,
      description: `Personalized ${tip.title.toLowerCase()} for ${profile.experience} level`,
      trending: Math.random() > 0.7,
      effectiveness: Math.floor(Math.random() * 30) + 70
    }));
  },

  async generateDetailedTip(tip, profile) {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const enhancedDetails = {
      'Rainbow Plate Method': {
        explanation: "Transform your meals into a vibrant spectrum of nutrients. Each color represents different phytonutrients that work synergistically to boost metabolism and reduce cravings.",
        steps: [
          "Divide your plate into 5 color zones: red, orange, green, blue/purple, white",
          "Fill each zone with foods of that color (tomatoes, carrots, spinach, blueberries, cauliflower)",
          "Aim for at least 3-4 colors per meal",
          "Take a photo of your colorful creation for motivation",
          "Track your daily color score and aim to improve weekly"
        ],
        benefits: ["Increased nutrient density", "Natural appetite regulation", "Enhanced metabolism"],
        timeCommitment: "15 minutes meal prep",
        scientificBacking: "Studies show colorful diets increase antioxidant levels by 60%"
      },
      'Metabolic Dance Fusion': {
        explanation: "Combine high-energy dance movements with metabolic conditioning for a fun, effective workout that doesn't feel like exercise.",
        steps: [
          "Start with 5-minute dynamic warm-up dance",
          "Alternate 45-second high-intensity dance with 15-second active recovery",
          "Include moves: burpee-jumps, squat-kicks, plank-waves, jumping jacks",
          "Follow your favorite upbeat playlist",
          "End with 5-minute cooldown stretching dance"
        ],
        benefits: ["Burns 300-400 calories", "Improves coordination", "Boosts mood"],
        timeCommitment: "25 minutes total",
        scientificBacking: "Dance workouts improve adherence rates by 40% vs traditional cardio"
      },
      'Zen Garden Visualization': {
        explanation: "Create a mental sanctuary through guided visualization, activating the parasympathetic nervous system for deep stress relief.",
        steps: [
          "Find a quiet space and sit comfortably",
          "Close eyes and visualize a peaceful Japanese garden",
          "Imagine raking sand patterns, feeling each stroke",
          "Visualize placing stones mindfully, one by one",
          "End by sitting on a virtual bench, observing your creation"
        ],
        benefits: ["Reduces cortisol by 25%", "Improves focus", "Enhances creativity"],
        timeCommitment: "12 minutes guided practice",
        scientificBacking: "Visualization meditation activates the same brain regions as actual experiences"
      }
    };

    const details = enhancedDetails[tip.title] || {
      explanation: `Advanced ${tip.title} protocol designed for your ${profile.experience} experience level.`,
      steps: [
        "Follow evidence-based methodology",
        "Start with foundational movements",
        "Progress gradually based on comfort",
        "Monitor biometric responses",
        "Adjust intensity based on recovery"
      ],
      benefits: ["Improved wellness markers", "Enhanced quality of life", "Sustainable habit formation"],
      timeCommitment: tip.duration,
      scientificBacking: "Backed by peer-reviewed research in wellness optimization"
    };

    return {
      ...tip,
      ...details,
      personalizedNote: `Optimized for ${profile.age}-year-old ${profile.gender} with ${profile.lifestyle} lifestyle and ${profile.experience} experience level.`,
      similarTips: ["Related Practice A", "Complementary Method B", "Advanced Variation C"]
    };
  }
};

// Enhanced Profile Screen with more options
const ProfileScreen = () => {
  const { profile, setProfile, setCurrentScreen, setTips, setIsGenerating } = useContext(WellnessContext);
  
  const goals = [
    { id: 'weight-loss', label: 'Weight Loss', icon: Target, gradient: 'from-green-400 to-blue-500' },
    { id: 'muscle-gain', label: 'Muscle Gain', icon: Dumbbell, gradient: 'from-orange-400 to-red-500' },
    { id: 'stress-relief', label: 'Stress Relief', icon: Brain, gradient: 'from-purple-400 to-pink-500' },
    { id: 'better-sleep', label: 'Better Sleep', icon: Moon, gradient: 'from-indigo-400 to-purple-500' },
    { id: 'energy-boost', label: 'Energy Boost', icon: Zap, gradient: 'from-yellow-400 to-red-500' }
  ];

  const lifestyles = [
    { id: 'sedentary', label: 'Sedentary', desc: 'Mostly desk work' },
    { id: 'moderate', label: 'Moderate', desc: 'Some activity' },
    { id: 'active', label: 'Active', desc: 'Regular exercise' }
  ];

  const experiences = [
    { id: 'beginner', label: 'Beginner', desc: 'New to wellness' },
    { id: 'intermediate', label: 'Intermediate', desc: 'Some experience' },
    { id: 'advanced', label: 'Advanced', desc: 'Very experienced' }
  ];

  const toggleGoal = (goalId) => {
    setProfile(prev => ({
      ...prev,
      goals: prev.goals.includes(goalId) 
        ? prev.goals.filter(g => g !== goalId)
        : [...prev.goals, goalId]
    }));
  };

  const handleSubmit = async () => {
    if (!profile.age || !profile.gender || profile.goals.length === 0) {
      alert('Please complete your profile to get personalized recommendations.');
      return;
    }
    
    setIsGenerating(true);
    setCurrentScreen(2);
    
    try {
      const generatedTips = await aiService.generateTips(profile);
      setTips(generatedTips);
    } catch (error) {
      console.error('Error generating tips:', error);
    }
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-r from-pink-300 to-violet-300 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-1/3 -right-8 w-32 h-32 bg-gradient-to-r from-blue-300 to-cyan-300 rounded-full opacity-20 animate-bounce" style={{animationDuration: '3s'}}></div>
        <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-gradient-to-r from-green-300 to-emerald-300 rounded-full opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="max-w-md mx-auto relative z-10">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8">
          <div className="text-center mb-10">
            <div className="bg-gradient-to-r from-violet-100 to-fuchsia-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Sparkles className="w-10 h-10 text-violet-600" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent mb-3">
              Welcome to Your Wellness Journey
            </h1>
            <p className="text-gray-600">Let's create your personalized wellness blueprint</p>
          </div>

          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Age</label>
                <input
                  type="number"
                  value={profile.age}
                  onChange={(e) => setProfile(prev => ({...prev, age: e.target.value}))}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-300 bg-white/70"
                  placeholder="25"
                  min="1" max="120"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Gender</label>
                <div className="space-y-2">
                  {['Male', 'Female', 'Other'].map((gender) => (
                    <button
                      key={gender}
                      onClick={() => setProfile(prev => ({...prev, gender}))}
                      className={`w-full py-2 px-3 rounded-xl border-2 transition-all duration-300 text-sm ${
                        profile.gender === gender
                          ? 'border-violet-500 bg-violet-50 text-violet-700 shadow-md'
                          : 'border-gray-200 hover:border-gray-300 bg-white/50'
                      }`}
                    >
                      {gender}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-4">Lifestyle Level</label>
              <div className="grid grid-cols-3 gap-2">
                {lifestyles.map((lifestyle) => (
                  <button
                    key={lifestyle.id}
                    onClick={() => setProfile(prev => ({...prev, lifestyle: lifestyle.id}))}
                    className={`p-3 rounded-xl border-2 transition-all duration-300 ${
                      profile.lifestyle === lifestyle.id
                        ? 'border-violet-500 bg-violet-50 text-violet-700'
                        : 'border-gray-200 hover:border-gray-300 bg-white/50'
                    }`}
                  >
                    <div className="text-xs font-semibold">{lifestyle.label}</div>
                    <div className="text-xs opacity-70">{lifestyle.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-4">Experience Level</label>
              <div className="grid grid-cols-3 gap-2">
                {experiences.map((exp) => (
                  <button
                    key={exp.id}
                    onClick={() => setProfile(prev => ({...prev, experience: exp.id}))}
                    className={`p-3 rounded-xl border-2 transition-all duration-300 ${
                      profile.experience === exp.id
                        ? 'border-violet-500 bg-violet-50 text-violet-700'
                        : 'border-gray-200 hover:border-gray-300 bg-white/50'
                    }`}
                  >
                    <div className="text-xs font-semibold">{exp.label}</div>
                    <div className="text-xs opacity-70">{exp.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-4">Wellness Goals</label>
              <div className="grid grid-cols-2 gap-3">
                {goals.map((goal) => {
                  const Icon = goal.icon;
                  const isSelected = profile.goals.includes(goal.id);
                  return (
                    <button
                      key={goal.id}
                      onClick={() => toggleGoal(goal.id)}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
                        isSelected
                          ? 'border-violet-500 bg-gradient-to-r ' + goal.gradient + ' text-white shadow-lg'
                          : 'border-gray-200 hover:border-gray-300 bg-white/50'
                      }`}
                    >
                      <Icon className={`w-6 h-6 mx-auto mb-2 ${isSelected ? 'text-white' : 'text-gray-600'}`} />
                      <div className={`text-sm font-semibold ${isSelected ? 'text-white' : 'text-gray-700'}`}>
                        {goal.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:shadow-2xl hover:scale-105 transition-all duration-300 transform"
            >
              <Sparkles className="w-5 h-5" />
              Generate My Wellness Plan
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Enhanced Tips Screen with animations and better visuals
const TipsScreen = () => {
  const { 
    tips, setTips, setCurrentScreen, setSelectedTip, profile, isGenerating, setIsGenerating,
    streakCount, completedTips, setCompletedTips
  } = useContext(WellnessContext);

  const regenerateTips = async () => {
    setIsGenerating(true);
    try {
      const newTips = await aiService.generateTips(profile);
      setTips(newTips);
    } catch (error) {
      console.error('Error regenerating tips:', error);
    }
    setIsGenerating(false);
  };

  const selectTip = (tip) => {
    setSelectedTip(tip);
    setCurrentScreen(3);
  };

  const markComplete = (tipId) => {
    const newCompleted = [...completedTips, { id: tipId, date: new Date().toISOString() }];
    setCompletedTips(newCompleted);
    localStorage.setItem('wellness-completed', JSON.stringify(newCompleted));
  };

  if (isGenerating) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-4 h-4 bg-violet-400 rounded-full animate-ping opacity-20"></div>
          <div className="absolute top-40 right-20 w-6 h-6 bg-fuchsia-400 rounded-full animate-pulse opacity-30"></div>
          <div className="absolute bottom-32 left-1/3 w-5 h-5 bg-purple-400 rounded-full animate-bounce opacity-25"></div>
        </div>
        
        <div className="text-center z-10">
          <div className="relative">
            <div className="animate-spin rounded-full h-24 w-24 border-4 border-violet-200 border-t-violet-600 mx-auto mb-6"></div>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400 opacity-20 animate-pulse"></div>
          </div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent mb-4">
            Crafting Your Perfect Wellness Plan
          </h2>
          <p className="text-gray-600 mb-4">AI is analyzing your profile and preferences...</p>
          <div className="flex justify-center space-x-1">
            <div className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
            <div className="w-2 h-2 bg-fuchsia-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header with stats */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent mb-4">
            Your Personal Wellness Board
          </h1>
          
          <div className="flex justify-center items-center gap-6 mb-6">
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl px-4 py-2 shadow-lg border border-white/20">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-orange-500" />
                <span className="font-bold text-gray-700">{streakCount} Day Streak</span>
              </div>
            </div>
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl px-4 py-2 shadow-lg border border-white/20">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-500" />
                <span className="font-bold text-gray-700">{completedTips.length} Completed</span>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center gap-4">
            <button
              onClick={regenerateTips}
              disabled={isGenerating}
              className="flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20 transform hover:scale-105"
            >
              <RefreshCw className={`w-5 h-5 text-violet-600 ${isGenerating ? 'animate-spin' : ''}`} />
              <span className="font-semibold text-gray-700">New Recommendations</span>
            </button>
            
            <button
              onClick={() => setCurrentScreen(4)}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <Star className="w-5 h-5" />
              <span className="font-semibold">Saved Tips</span>
            </button>
          </div>
        </div>

        {/* Tips Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tips.map((tip, index) => {
            const Icon = tip.icon;
            const isCompleted = completedTips.some(c => c.id === tip.id);
            return (
              <div
                key={tip.id}
                onClick={() => selectTip(tip)}
                className="group bg-white/80 backdrop-blur-lg rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer border border-white/20 overflow-hidden transform hover:scale-105"
                style={{animationDelay: `${index * 100}ms`}}
              >
                {/* Card Header with gradient */}
                <div className={`bg-gradient-to-r ${tip.color} p-6 text-white relative overflow-hidden`}>
                  {tip.trending && (
                    <div className="absolute top-3 right-3">
                      <TrendingUp className="w-4 h-4 text-white/80" />
                    </div>
                  )}
                  
                  <div className="flex items-center gap-4 mb-3">
                    <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg leading-tight">{tip.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs bg-white/20 px-2 py-1 rounded-full">{tip.difficulty}</span>
                        <span className="text-xs opacity-80">• {tip.duration}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Effectiveness bar */}
                  <div className="mb-2">
                    <div className="flex justify-between text-xs mb-1">
                      <span>Effectiveness</span>
                      <span>{tip.effectiveness}%</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-1.5">
                      <div 
                        className="bg-white rounded-full h-1.5 transition-all duration-1000"
                        style={{width: `${tip.effectiveness}%`}}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <p className="text-gray-600 mb-4 leading-relaxed">{tip.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold text-violet-600 bg-violet-100 px-3 py-1 rounded-full">
                      {tip.category}
                    </span>
                    <div className="flex items-center gap-2">
                      <Timer className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-500">{tip.duration}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        markComplete(tip.id);
                      }}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                        isCompleted
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <CheckCircle className="w-4 h-4" />
                      {isCompleted ? 'Completed' : 'Mark Done'}
                    </button>
                    
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-violet-600 transition-colors duration-300" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Enhanced Detailed Tip Screen with timer and interactive elements
const DetailedTipScreen = () => {
  const { 
    selectedTip, detailedTip, setDetailedTip, setCurrentScreen, profile, 
    savedTips, setSavedTips, timerActive, setTimerActive, timerSeconds, setTimerSeconds
  } = useContext(WellnessContext);
  
  const [isLoading, setIsLoading] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  // Timer effect
  useEffect(() => {
    let interval = null;
    if (timerActive && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds(timerSeconds - 1);
      }, 1000);
    } else if (timerSeconds === 0 && timerActive) {
      setTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [timerActive, timerSeconds, setTimerSeconds, setTimerActive]);

  useEffect(() => {
    if (selectedTip && !detailedTip) {
      loadDetailedTip();
    }
    
    if (selectedTip) {
      setIsSaved(savedTips.some(tip => tip.id === selectedTip.id));
    }
  }, [selectedTip, detailedTip, savedTips]);

  const loadDetailedTip = async () => {
    setIsLoading(true);
    try {
      const detailed = await aiService.generateDetailedTip(selectedTip, profile);
      setDetailedTip(detailed);
    } catch (error) {
      console.error('Error loading detailed tip:', error);
    }
    setIsLoading(false);
  };

  const toggleSave = () => {
    if (isSaved) {
      const newSaved = savedTips.filter(tip => tip.id !== selectedTip.id);
      setSavedTips(newSaved);
      localStorage.setItem('wellness-saved-tips', JSON.stringify(newSaved));
    } else {
      const newSaved = [...savedTips, detailedTip || selectedTip];
      setSavedTips(newSaved);
      localStorage.setItem('wellness-saved-tips', JSON.stringify(newSaved));
    }
    setIsSaved(!isSaved);
  };

  const startTimer = () => {
    const minutes = parseInt(selectedTip.duration) || 10;
    setTimerSeconds(minutes * 60);
    setTimerActive(true);
  };

  const resetTimer = () => {
    setTimerActive(false);
    setTimerSeconds(0);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-20 w-20 border-4 border-violet-200 border-t-violet-600 mx-auto mb-6"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Brain className="w-8 h-8 text-violet-600 animate-pulse" />
            </div>
          </div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Generating detailed guidance...</h2>
          <p className="text-gray-500">Personalizing based on your profile</p>
        </div>
      </div>
    );
  }

  const tip = detailedTip || selectedTip;
  const Icon = tip.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/20">
          {/* Header */}
          <div className={`bg-gradient-to-r ${tip.color} p-8 text-white relative overflow-hidden`}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
            
            <div className="flex items-center justify-between mb-6 relative z-10">
              <button
                onClick={() => setCurrentScreen(2)}
                className="flex items-center gap-2 text-white/80 hover:text-white transition-colors bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl"
              >
                <ChevronLeft className="w-5 h-5" />
                Back to Board
              </button>
              
              <div className="flex gap-3">
                <button
                  onClick={toggleSave}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                    isSaved 
                      ? 'bg-yellow-400 text-yellow-900 shadow-lg' 
                      : 'bg-white/20 hover:bg-white/30 text-white'
                  }`}
                >
                  {isSaved ? <Star className="w-5 h-5 fill-current" /> : <StarOff className="w-5 h-5" />}
                  {isSaved ? 'Saved' : 'Save'}
                </button>
                
                {/* Timer Controls */}
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl">
                  {timerSeconds > 0 && (
                    <span className="font-mono text-lg font-bold">{formatTime(timerSeconds)}</span>
                  )}
                  <button
                    onClick={timerActive ? () => setTimerActive(false) : timerActive === false && timerSeconds > 0 ? () => setTimerActive(true) : startTimer}
                    className="hover:scale-110 transition-transform"
                  >
                    {timerActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </button>
                  {timerSeconds > 0 && (
                    <button onClick={resetTimer} className="hover:scale-110 transition-transform">
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-6 relative z-10">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
                <Icon className="w-10 h-10" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">{tip.title}</h1>
                <div className="flex items-center gap-4 text-white/90">
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm">{tip.category}</span>
                  <span className="flex items-center gap-1">
                    <Timer className="w-4 h-4" />
                    {tip.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Target className="w-4 h-4" />
                    {tip.difficulty}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 space-y-8">
            {/* Explanation */}
            {detailedTip?.explanation && (
              <div className="bg-gradient-to-r from-violet-50 to-fuchsia-50 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Brain className="w-6 h-6 text-violet-600" />
                  Why This Works
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">{detailedTip.explanation}</p>
                
                {detailedTip.scientificBacking && (
                  <div className="bg-white/50 rounded-xl p-4 border-l-4 border-violet-500">
                    <p className="text-sm text-gray-600 italic">💡 {detailedTip.scientificBacking}</p>
                  </div>
                )}
              </div>
            )}

            {/* Interactive Step-by-Step Guide */}
            {detailedTip?.steps && (
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  Interactive Step-by-Step Guide
                </h2>
                <div className="space-y-4">
                  {detailedTip.steps.map((step, index) => (
                    <div 
                      key={index} 
                      className={`flex gap-4 p-4 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${
                        activeStep === index 
                          ? 'border-violet-500 bg-violet-50 shadow-lg transform scale-105' 
                          : 'border-gray-200 hover:border-gray-300 bg-white/50'
                      }`}
                      onClick={() => setActiveStep(activeStep === index ? -1 : index)}
                    >
                      <div className={`rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                        activeStep === index 
                          ? 'bg-violet-500 text-white scale-110' 
                          : 'bg-violet-100 text-violet-600'
                      }`}>
                        <span className="text-sm font-bold">{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <p className={`transition-all duration-300 ${
                          activeStep === index ? 'text-gray-900 font-medium' : 'text-gray-700'
                        }`}>
                          {step}
                        </p>
                        {activeStep === index && (
                          <div className="mt-3 animate-fadeIn">
                            <div className="flex gap-2">
                              <button className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-sm hover:bg-green-200 transition-colors">
                                ✓ Mark Complete
                              </button>
                              <button className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm hover:bg-blue-200 transition-colors">
                                💡 Get Tips
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Benefits Grid */}
            {detailedTip?.benefits && (
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                  Expected Benefits
                </h2>
                <div className="grid md:grid-cols-3 gap-4">
                  {detailedTip.benefits.map((benefit, index) => (
                    <div key={index} className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="font-semibold text-green-800">{benefit}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Personalized Note */}
            {detailedTip?.personalizedNote && (
              <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-2xl p-6 border border-amber-200">
                <h3 className="font-bold text-amber-900 mb-3 flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Personalized for You
                </h3>
                <p className="text-amber-800 leading-relaxed">{detailedTip.personalizedNote}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6">
              <button
                onClick={() => setCurrentScreen(2)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105"
              >
                More Recommendations
              </button>
              <button
                onClick={toggleSave}
                className={`flex-1 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                  isSaved
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-white shadow-lg'
                    : 'bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white hover:shadow-2xl'
                }`}
              >
                {isSaved ? 'Saved ✓' : 'Save This Tip'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Enhanced Saved Tips Screen
const SavedTipsScreen = () => {
  const { savedTips, setSavedTips, setCurrentScreen, setSelectedTip, setDetailedTip } = useContext(WellnessContext);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const removeSavedTip = (tipId) => {
    const newSaved = savedTips.filter(tip => tip.id !== tipId);
    setSavedTips(newSaved);
    localStorage.setItem('wellness-saved-tips', JSON.stringify(newSaved));
  };

  const viewTip = (tip) => {
    setSelectedTip(tip);
    setDetailedTip(tip);
    setCurrentScreen(3);
  };

  const categories = ['all', ...new Set(savedTips.map(tip => tip.category))];
  
  const filteredTips = savedTips.filter(tip => {
    const matchesFilter = filter === 'all' || tip.category === filter;
    const matchesSearch = tip.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent mb-2">
              Your Wellness Collection
            </h1>
            <p className="text-gray-600 flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" />
              {savedTips.length} tips saved for your journey
            </p>
          </div>
          
          <button
            onClick={() => setCurrentScreen(2)}
            className="flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20 transform hover:scale-105"
          >
            <ChevronLeft className="w-5 h-5 text-violet-600" />
            <span className="font-semibold text-gray-700">Back to Board</span>
          </button>
        </div>

        {savedTips.length === 0 ? (
          <div className="text-center py-20">
            <div className="bg-gradient-to-r from-violet-100 to-fuchsia-100 rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-6 animate-pulse">
              <Star className="w-12 h-12 text-violet-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Start Your Collection</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Save your favorite wellness tips to create a personalized collection you can access anytime.
            </p>
            <button
              onClick={() => setCurrentScreen(2)}
              className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white px-8 py-4 rounded-2xl font-bold hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              Explore Wellness Tips
            </button>
          </div>
        ) : (
          <>
            {/* Filter and Search */}
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/20 mb-8">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Search your saved tips..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-300"
                  />
                </div>
                <div className="flex gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setFilter(category)}
                      className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                        filter === category
                          ? 'bg-violet-500 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Tips Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredTips.map((tip) => {
                const Icon = tip.icon;
                return (
                  <div key={tip.id} className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20 overflow-hidden group hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                    <div className={`bg-gradient-to-r ${tip.color} p-6 text-white`}>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="bg-white/20 rounded-xl p-2">
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">{tip.title}</h3>
                          <span className="text-xs bg-white/20 px-2 py-1 rounded-full">{tip.category}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {tip.explanation ? tip.explanation.substring(0, 120) + '...' : tip.description}
                      </p>
                      
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => viewTip(tip)}
                          className="flex-1 bg-violet-100 text-violet-700 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-violet-200 transition-all duration-300"
                        >
                          View Details
                        </button>
                        <button
                          onClick={() => removeSavedTip(tip.id)}
                          className="text-gray-400 hover:text-red-500 p-2 rounded-xl hover:bg-red-50 transition-all duration-300"
                        >
                          <StarOff className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  return (
    <WellnessProvider>
      <WellnessApp />
    </WellnessProvider>
  );
};

const WellnessApp = () => {
  const { currentScreen } = useContext(WellnessContext);

  const renderScreen = () => {
    switch (currentScreen) {
      case 1:
        return <ProfileScreen />;
      case 2:
        return <TipsScreen />;
      case 3:
        return <DetailedTipScreen />;
      case 4:
        return <SavedTipsScreen />;
      default:
        return <ProfileScreen />;
    }
  };

  return (
    <div className="font-sans min-h-screen">
      {renderScreen()}
    </div>
  );
};

export default App;