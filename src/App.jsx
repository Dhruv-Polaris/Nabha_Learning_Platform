import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen, Users, Monitor, Home, ChevronRight, Play, CheckCircle,
  Clock, RotateCcw, Star, Award, MessageCircle, Mic, MicOff,
  Download, Upload, Settings, AlertCircle, Trophy, User,
  BarChart3, PlusCircle, Search, Filter, Bell, Volume2, VolumeX,
  Heart, Share2, ThumbsUp, Calendar, FileText, Video, Headphones
} from 'lucide-react';

// Enhanced translations
const translations = {
  en: {
    appTitle: "Nabha Digital Pathshala",
    home: "Home", lessons: "Lessons", digitalSkills: "Digital Skills",
    teacherDashboard: "Teacher Dashboard", profile: "Profile",
    community: "Community", library: "Library", achievements: "Achievements",
    startLesson: "Start Lesson", takeQuiz: "Take Quiz", viewProgress: "View Progress",
    offline: "Offline Mode", online: "Online Mode", syncData: "Sync Data",
    studentName: "Student Name", score: "Score", completed: "Completed",
    pending: "Pending", totalStudents: "Total Students", averageScore: "Average Score",
    lessonsCompleted: "Lessons Completed", backToHome: "Back to Home",
    submit: "Submit", next: "Next", previous: "Previous", finish: "Finish",
    correct: "Correct!", incorrect: "Incorrect", tryAgain: "Try Again",
    congratulations: "Congratulations!", lessonComplete: "Lesson Complete",
    yourScore: "Your Score", mathematics: "Mathematics", science: "Science",
    english: "English", basicComputer: "Basic Computer Skills",
    internetSafety: "Internet Safety", digitalCitizen: "Digital Citizenship",
    voiceMode: "Voice Mode", textMode: "Text Mode", speakQuestion: "Speak Answer",
    listening: "Listening...", aiTutor: "AI Tutor", askQuestion: "Ask a Question",
    badges: "Badges", points: "Points", level: "Level", rank: "Rank",
    downloadContent: "Download for Offline", uploadProgress: "Upload Progress",
    emergency: "Emergency Help", contactTeacher: "Contact Teacher",
    newDiscussion: "New Discussion", reply: "Reply", like: "Like",
    viewAll: "View All", filter: "Filter", search: "Search",
    notifications: "Notifications", settings: "Settings", logout: "Logout",
    welcome: "Welcome", getStarted: "Get Started", continueReading: "Continue Reading",
    todayGoal: "Today's Goal", streak: "Day Streak", practiceMode: "Practice Mode",
    myBadges: "My Badges", allBadges: "All Badges", noBadges: "No Badges Yet"
  }
};

// Lesson data
const enhancedLessonsData = {
  mathematics: {
    title: "Mathematics", icon: "📊", color: "blue",
    lessons: [
      {
        id: 'math_1', title: 'Basic Addition & Subtraction', level: 'Beginner',
        duration: '15 min', content: {
          text: 'Learn basic addition and subtraction with visual examples.',
          video: '/videos/math-basics.mp4', audio: '/audio/math-explanation.mp3'
        },
        quiz: [
          { question: 'What is 5 + 3?', options: ['6', '7', '8', '9'], correct: 2, explanation: '5 + 3 = 8' },
          { question: 'What is 10 - 4?', options: ['5', '6', '7', '8'], correct: 1, explanation: '10 - 4 = 6' },
          { question: 'Solve: 7 + 2', options: ['8', '9', '10', '11'], correct: 1, explanation: '7 + 2 = 9' }
        ]
      },
      {
        id: 'math_2', title: 'Multiplication Tables', level: 'Intermediate',
        duration: '20 min', content: {
          text: 'Master multiplication tables 1-10 with tricks and patterns.',
          video: '/videos/tables.mp4', audio: '/audio/tables-song.mp3'
        },
        quiz: [
          { question: '7 × 8 = ?', options: ['54', '56', '58', '60'], correct: 1, explanation: '7 × 8 = 56' },
          { question: '9 × 6 = ?', options: ['52', '54', '56', '58'], correct: 1, explanation: '9 × 6 = 54' }
        ]
      }
    ]
  },
  science: {
    title: "Science", icon: "🔬", color: "green",
    lessons: [
      {
        id: 'science_1', title: 'Plants Around Us', level: 'Beginner',
        duration: '12 min', content: {
          text: 'Discover different types of plants and their parts.',
          video: '/videos/plants.mp4', audio: '/audio/nature-sounds.mp3'
        },
        quiz: [
          { question: 'Which part of plant makes food?', options: ['Root', 'Stem', 'Leaves', 'Flower'], correct: 2 },
          { question: 'What do plants need to grow?', options: ['Only water', 'Only sunlight', 'Water and sunlight', 'Nothing'], correct: 2 }
        ]
      }
    ]
  },
  digital: {
    title: "Digital Skills", icon: "💻", color: "purple",
    lessons: [
      {
        id: 'digital_1', title: 'Computer Parts & Functions', level: 'Beginner',
        duration: '18 min', content: {
          text: 'Learn about computer components: monitor, CPU, keyboard, mouse.',
          video: '/videos/computer-parts.mp4', audio: '/audio/computer-intro.mp3'
        },
        quiz: [
          { question: 'What is the brain of computer?', options: ['Monitor', 'CPU', 'Keyboard', 'Mouse'], correct: 1 },
          { question: 'Which device is used for typing?', options: ['Monitor', 'CPU', 'Keyboard', 'Mouse'], correct: 2 }
        ]
      }
    ]
  }
};

// Student profiles
const studentProfiles = {
  current: {
    id: 'student_1', name: 'Dhruv Tiwari', class: '9th Grade',
    avatar: '👦', points: 1450, level: 5, streak: 10,
    badges: ['first_lesson', 'quiz_master', 'digital_pioneer'],
    completedLessons: 15, totalTime: 420,
    preferences: { language: 'en', voiceMode: false, notifications: true }
  }
};

// Storage Manager
const StorageManager = {
  data: {
    studentProgress: {},
    studentProfile: studentProfiles.current,
    communityPosts: []
  },

  saveProgress: function(lessonId, score, timeSpent, completed = true) {
    this.data.studentProgress[lessonId] = {
      score, completed, timeSpent, timestamp: new Date().toISOString(), synced: false
    };
    const profile = this.getProfile();
    profile.points += Math.floor(score / 10) * 10;
    profile.totalTime += timeSpent;
    this.saveProfile(profile);
  },

  getProgress: function() { return this.data.studentProgress; },
  saveProfile: function(profile) { this.data.studentProfile = { ...profile }; },
  getProfile: function() { return { ...this.data.studentProfile }; }
};

// Main App Component
export default function NabhaDigitalPathshala() {
  const [currentView, setCurrentView] = useState('home');
  const [currentLesson, setCurrentLesson] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [quizMode, setQuizMode] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [score, setScore] = useState(0);
  const [profile, setProfile] = useState(StorageManager.getProfile());
  const [language, setLanguage] = useState('en');
  const [voiceMode, setVoiceMode] = useState(false);
  
  const t = translations[language];
  const isOnline = navigator.onLine;

  // Voice recognition hook
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  
  const startListening = () => setIsListening(true);
  const stopListening = () => setIsListening(false);

  // Text-to-speech
  const speak = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  const startLesson = (category, lesson) => {
    setCurrentLesson({ category, lesson });
    setCurrentView('lesson');
    setQuizMode(false);
  };

  const handleQuizAnswer = (answerIndex) => {
    const newAnswers = [...quizAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setQuizAnswers(newAnswers);

    const currentQ = currentLesson.lesson.quiz[currentQuestion];
    const isCorrect = answerIndex === currentQ.correct;
    speak(isCorrect ? t.correct : t.incorrect);

    setTimeout(() => {
      if (currentQuestion < currentLesson.lesson.quiz.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        let correctAnswers = 0;
        currentLesson.lesson.quiz.forEach((q, index) => {
          if (newAnswers[index] === q.correct) correctAnswers++;
        });
        const finalScore = Math.round((correctAnswers / currentLesson.lesson.quiz.length) * 100);
        setScore(finalScore);
        
        // Save progress
        StorageManager.saveProgress(currentLesson.lesson.id, finalScore, 15, true);
        const updatedProfile = StorageManager.getProfile();
        setProfile(updatedProfile);
        
        setCurrentView('quiz-result');
      }
    }, 1500);
  };

  // Home View Component
  const HomeView = () => (
    <div className="p-4 max-w-6xl mx-auto">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {t.welcome}, {profile.name}! 👋
            </h2>
            <p className="text-gray-600">Ready to continue your learning journey?</p>
          </div>
          <div className="text-right">
            <div className="text-3xl mb-2">{profile.avatar}</div>
            <div className="text-sm text-gray-600">Level {profile.level}</div>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>{profile.points} {t.points}</span>
            <span>{profile.streak} {t.streak}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
              style={{ width: `${Math.min((profile.points % 1000) / 10, 100)}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-sm text-center">
          <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-800">{profile.badges.length}</div>
          <div className="text-sm text-gray-600">{t.badges}</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm text-center">
          <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-800">{profile.completedLessons}</div>
          <div className="text-sm text-gray-600">{t.lessonsCompleted}</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm text-center">
          <Clock className="w-8 h-8 text-blue-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-800">{Math.floor(profile.totalTime / 60)}h</div>
          <div className="text-sm text-gray-600">Study Time</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm text-center">
          <Star className="w-8 h-8 text-purple-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-800">{profile.level}</div>
          <div className="text-sm text-gray-600">{t.level}</div>
        </div>
      </div>

      {/* Main Navigation Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <button
          onClick={() => setCurrentView('lessons')}
          className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-blue-500 transform hover:scale-105"
        >
          <BookOpen className="w-12 h-12 text-blue-500 mb-4 mx-auto" />
          <h3 className="text-xl font-semibold mb-2">{t.lessons}</h3>
          <p className="text-gray-600 text-sm">Interactive lessons in multiple subjects</p>
          <div className="mt-3 text-blue-600 text-sm font-medium">Continue Learning →</div>
        </button>

        <button
          onClick={() => setCurrentView('digital-skills')}
          className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-green-500 transform hover:scale-105"
        >
          <Monitor className="w-12 h-12 text-green-500 mb-4 mx-auto" />
          <h3 className="text-xl font-semibold mb-2">{t.digitalSkills}</h3>
          <p className="text-gray-600 text-sm">Master digital literacy skills</p>
          <div className="mt-3 text-green-600 text-sm font-medium">Start Learning →</div>
        </button>

        <button
          onClick={() => setCurrentView('community')}
          className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-purple-500 transform hover:scale-105"
        >
          <MessageCircle className="w-12 h-12 text-purple-500 mb-4 mx-auto" />
          <h3 className="text-xl font-semibold mb-2">{t.community}</h3>
          <p className="text-gray-600 text-sm">Connect with peers and teachers</p>
          <div className="mt-3 text-purple-600 text-sm font-medium">Join Discussion →</div>
        </button>

        <button
          onClick={() => setCurrentView('teacher-dashboard')}
          className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-red-500 transform hover:scale-105"
        >
          <Users className="w-12 h-12 text-red-500 mb-4 mx-auto" />
          <h3 className="text-xl font-semibold mb-2">{t.teacherDashboard}</h3>
          <p className="text-gray-600 text-sm">Track student progress and analytics</p>
          <div className="mt-3 text-red-600 text-sm font-medium">View Dashboard →</div>
        </button>

        <button
          onClick={() => setCurrentView('ai-tutor')}
          className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-pink-500 transform hover:scale-105"
        >
          <MessageCircle className="w-12 h-12 text-pink-500 mb-4 mx-auto" />
          <h3 className="text-xl font-semibold mb-2">{t.aiTutor}</h3>
          <p className="text-gray-600 text-sm">Get help from AI assistant</p>
          <div className="mt-3 text-pink-600 text-sm font-medium">Ask Question →</div>
        </button>

        <button
          onClick={() => setCurrentView('achievements')}
          className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-yellow-500 transform hover:scale-105"
        >
          <Award className="w-12 h-12 text-yellow-500 mb-4 mx-auto" />
          <h3 className="text-xl font-semibold mb-2">{t.achievements}</h3>
          <p className="text-gray-600 text-sm">View badges and achievements</p>
          <div className="mt-3 text-yellow-600 text-sm font-medium">View Badges →</div>
        </button>
      </div>
    </div>
  );

  // Lessons View Component
  const LessonsView = () => (
    <div className="p-4 max-w-6xl mx-auto">
      <div className="flex items-center mb-6">
        <button
          onClick={() => setCurrentView('home')}
          className="mr-4 p-2 hover:bg-gray-100 rounded-lg"
        >
          <Home className="w-5 h-5" />
        </button>
        <h2 className="text-2xl font-bold">{t.lessons}</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(enhancedLessonsData).map(([key, category]) => 
          category.lessons.map((lesson) => {
            const progress = StorageManager.getProgress();
            const lessonProgress = progress[lesson.id];

            return (
              <div key={lesson.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="h-2 bg-blue-500"></div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-4xl">{category.icon}</div>
                    <div className="text-right">
                      <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
                        {lesson.level}
                      </span>
                      <div className="text-sm text-gray-500 mt-1">{lesson.duration}</div>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{lesson.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{lesson.content.text}</p>
                  {lessonProgress && (
                    <div className="bg-gray-50 p-3 rounded-lg mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Last Score:</span>
                        <span className="text-sm font-semibold">{lessonProgress.score}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${lessonProgress.score}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                  <button
                    onClick={() => startLesson(key, lesson)}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    {lessonProgress ? 'Continue' : 'Start'}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );

  // Lesson View Component
  const LessonView = () => (
    <div className="p-4 max-w-4xl mx-auto">
      <div className="flex items-center mb-6">
        <button
          onClick={() => setCurrentView('lessons')}
          className="mr-4 p-2 hover:bg-gray-100 rounded-lg"
        >
          <Home className="w-5 h-5" />
        </button>
        <div className="flex-1">
          <h2 className="text-2xl font-bold">{currentLesson.lesson.title}</h2>
          <p className="text-gray-600">{enhancedLessonsData[currentLesson.category].title} • {currentLesson.lesson.level} • {currentLesson.lesson.duration}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <p className="text-lg leading-relaxed mb-6">{currentLesson.lesson.content.text}</p>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => setQuizMode(true)}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg flex items-center font-medium"
        >
          <Play className="w-5 h-5 mr-2" />
          {t.takeQuiz}
        </button>
        {voiceMode && (
          <button
            onClick={() => speak(currentLesson.lesson.content.text)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center"
          >
            <Volume2 className="w-5 h-5 mr-2" />
            Read Aloud
          </button>
        )}
      </div>
    </div>
  );

  // Quiz View Component
  const QuizView = () => {
    const currentQ = currentLesson.lesson.quiz[currentQuestion];
    
    return (
      <div className="p-4 max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Quiz Time!</h2>
              <span className="text-sm text-gray-600">
                Question {currentQuestion + 1} of {currentLesson.lesson.quiz.length}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / currentLesson.lesson.quiz.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-6">{currentQ.question}</h3>
            <div className="space-y-3">
              {currentQ.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleQuizAnswer(index)}
                  className="w-full p-4 text-left border border-gray-300 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Quiz Result View Component
  const QuizResultView = () => (
    <div className="p-4 max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-6 text-center">
        <div className="mb-6">
          <div className="text-6xl mb-4">
            {score >= 80 ? '🎉' : score >= 60 ? '😊' : '😔'}
          </div>
          <h2 className="text-2xl font-bold mb-2">{t.congratulations}</h2>
          <p className="text-gray-600">{t.lessonComplete}</p>
        </div>

        <div className="bg-blue-50 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-semibold mb-2">{t.yourScore}</h3>
          <div className="text-4xl font-bold text-blue-600 mb-2">{score}%</div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-blue-500 h-3 rounded-full transition-all duration-1000"
              style={{ width: `${score}%` }}
            ></div>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => {
              setCurrentQuestion(0);
              setQuizAnswers([]);
              setQuizMode(true);
            }}
            className="flex-1 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
          >
            {t.tryAgain}
          </button>
          <button
            onClick={() => setCurrentView('lessons')}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            {t.backToHome}
          </button>
        </div>
      </div>
    </div>
  );

  // Simple View Component
  const SimpleView = ({ title, content }) => (
    <div className="p-4 max-w-4xl mx-auto">
      <div className="flex items-center mb-6">
        <button
          onClick={() => setCurrentView('home')}
          className="mr-4 p-2 hover:bg-gray-100 rounded-lg"
        >
          <Home className="w-5 h-5" />
        </button>
        <h2 className="text-2xl font-bold">{title}</h2>
      </div>
      <div className="bg-white rounded-xl shadow-lg p-6">
        <p className="text-lg text-gray-600">{content}</p>
      </div>
    </div>
  );

  // Header Component
  const Header = () => (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <BookOpen className="w-8 h-8 text-blue-600 mr-3" />
            <h1 className="text-xl font-bold text-gray-900">{t.appTitle}</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <div className={`w-2 h-2 rounded-full mr-2 ${isOnline ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className="text-sm text-gray-600">{isOnline ? t.online : t.offline}</span>
            </div>
            <button
              onClick={() => setVoiceMode(!voiceMode)}
              className={`p-2 rounded-lg ${voiceMode ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}
            >
              {voiceMode ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );

  // Main Render
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        {currentView === 'home' && <HomeView />}
        {currentView === 'lessons' && <LessonsView />}
        {currentView === 'lesson' && currentLesson && !quizMode && <LessonView />}
        {currentView === 'lesson' && currentLesson && quizMode && <QuizView />}
        {currentView === 'quiz-result' && <QuizResultView />}
        {currentView === 'digital-skills' && <SimpleView title={t.digitalSkills} content="Digital skills lessons coming soon!" />}
        {currentView === 'community' && <SimpleView title={t.community} content="Community features coming soon!" />}
        {currentView === 'teacher-dashboard' && <SimpleView title={t.teacherDashboard} content="Teacher dashboard coming soon!" />}
        {currentView === 'ai-tutor' && <SimpleView title={t.aiTutor} content="AI tutor coming soon!" />}
        {currentView === 'achievements' && <SimpleView title={t.achievements} content="Achievements page coming soon!" />}
      </main>
    </div>
  );
}