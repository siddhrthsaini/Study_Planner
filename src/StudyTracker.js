import React, { useState, useEffect, useCallback } from "react";
import {
  Calendar,
  Clock,
  Target,
  TrendingUp,
  CheckCircle,
  BookOpen,
  BarChart3,
  Trophy,
  Star,
  Play,
  Pause,
  RotateCcw,
  User,
  LogOut,
  LogIn,
  UserPlus,
} from "lucide-react";

const StudyTracker = () => {
  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [showLogin, setShowLogin] = useState(true);
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("studyTracker_users");
    return savedUsers ? JSON.parse(savedUsers) : {};
  });

  // Study tracking states
  const [currentDay, setCurrentDay] = useState(1);
  const [completedDays, setCompletedDays] = useState(new Set());
  const [dailyProgress, setDailyProgress] = useState({});
  const [selectedPhase, setSelectedPhase] = useState(1);
  const [timerActive, setTimerActive] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [currentSession, setCurrentSession] = useState("");

  // Complete Study plan data structure for 172 days
  const studyPlan = {
    phases: [
      {
        id: 1,
        name: "Foundation Building",
        duration: "49 days",
        startDate: "Aug 13, 2025",
        endDate: "Sep 30, 2025",
        color: "bg-blue-500",
        subjects: [
          "Probability",
          "Linear Algebra",
          "Calculus",
          "Programming Basics",
        ],
        totalDays: 49,
        weeklyTargets: {
          questions: "1400-1800",
          accuracy: "70%+",
          studyHours: "28-56",
        },
      },
      {
        id: 2,
        name: "Core Subjects Deep Dive",
        duration: "61 days",
        startDate: "Oct 1, 2025",
        endDate: "Nov 30, 2025",
        color: "bg-green-500",
        subjects: [
          "Advanced Programming",
          "Database Management",
          "Machine Learning",
        ],
        totalDays: 61,
        weeklyTargets: {
          questions: "1400-1800",
          accuracy: "80%+",
          studyHours: "28-56",
        },
      },
      {
        id: 3,
        name: "AI & Advanced Topics",
        duration: "31 days",
        startDate: "Dec 1, 2025",
        endDate: "Dec 31, 2025",
        color: "bg-purple-500",
        subjects: ["AI Search", "Logic & Reasoning", "Probabilistic AI"],
        totalDays: 31,
        weeklyTargets: {
          questions: "1400-1800",
          accuracy: "85%+",
          studyHours: "28-56",
        },
      },
      {
        id: 4,
        name: "Final Revision & Mock Tests",
        duration: "31 days",
        startDate: "Jan 1, 2026",
        endDate: "Jan 31, 2026",
        color: "bg-red-500",
        subjects: ["Comprehensive Revision", "Mock Tests", "Speed Building"],
        totalDays: 31,
        weeklyTargets: {
          questions: "1400-1800",
          accuracy: "95%+",
          studyHours: "28-56",
        },
      },
    ],

    dailySchedule: {
      // Phase 1: Foundation Building (Days 1-49)
      1: {
        date: "Tuesday, August 13",
        phase: "Foundation Building",
        week: 1,
        focus: "Probability Fundamentals",
        topics: [
          "Counting - Permutations and Combinations",
          "Sample Space, Events, Probability Axioms",
        ],
        schedule: [
          {
            time: "9:00-10:30",
            topic: "Counting - Permutations and Combinations",
          },
          { time: "10:30-10:45", topic: "Break" },
          {
            time: "10:45-12:15",
            topic: "Sample Space, Events, Probability Axioms",
          },
          { time: "12:15-1:00", topic: "Lunch Break" },
          {
            time: "1:00-2:30",
            topic: "Practice Problems - 30 questions on counting",
          },
        ],
        questions: 30,
        studyHours: 4,
        isWeekend: false,
        mockTest: false,
        eveningReview: "30 minutes concept revision",
      },
      2: {
        date: "Wednesday, August 14",
        phase: "Foundation Building",
        week: 1,
        focus: "Probability Fundamentals",
        topics: [
          "Independent Events, Mutually Exclusive Events",
          "Marginal, Conditional, and Joint Probability",
        ],
        schedule: [
          {
            time: "9:00-10:30",
            topic: "Independent Events, Mutually Exclusive Events",
          },
          { time: "10:30-10:45", topic: "Break" },
          {
            time: "10:45-12:15",
            topic: "Marginal, Conditional, and Joint Probability",
          },
          { time: "12:15-1:00", topic: "Lunch Break" },
          { time: "1:00-2:30", topic: "Practice Problems - 35 questions" },
        ],
        questions: 35,
        studyHours: 4,
        isWeekend: false,
        mockTest: false,
        eveningReview: "30 minutes",
      },
      3: {
        date: "Thursday, August 15",
        phase: "Foundation Building",
        week: 1,
        focus: "Probability Fundamentals",
        topics: [
          "Bayes Theorem - Theory and Applications",
          "Conditional Expectation and Variance",
        ],
        schedule: [
          {
            time: "9:00-10:30",
            topic: "Bayes Theorem - Theory and Applications",
          },
          { time: "10:30-10:45", topic: "Break" },
          {
            time: "10:45-12:15",
            topic: "Conditional Expectation and Variance",
          },
          { time: "12:15-1:00", topic: "Lunch Break" },
          {
            time: "1:00-2:30",
            topic: "Practice Problems - 30 Bayes theorem problems",
          },
        ],
        questions: 30,
        studyHours: 4,
        isWeekend: false,
        mockTest: false,
        eveningReview: "30 minutes",
      },
      4: {
        date: "Friday, August 16",
        phase: "Foundation Building",
        week: 1,
        focus: "Probability Fundamentals",
        topics: [
          "Mean, Median, Mode, Standard Deviation",
          "Correlation and Covariance",
        ],
        schedule: [
          {
            time: "9:00-10:30",
            topic: "Mean, Median, Mode, Standard Deviation",
          },
          { time: "10:30-10:45", topic: "Break" },
          { time: "10:45-12:15", topic: "Correlation and Covariance" },
          { time: "12:15-1:00", topic: "Lunch Break" },
          {
            time: "1:00-2:30",
            topic: "Mixed Practice - 40 questions from Week 1 topics",
          },
        ],
        questions: 40,
        studyHours: 4,
        isWeekend: false,
        mockTest: false,
        eveningReview: "30 minutes",
      },
      5: {
        date: "Saturday, August 17",
        phase: "Foundation Building",
        week: 1,
        focus: "Probability Fundamentals",
        topics: [
          "Random Variables",
          "Discrete Distributions",
          "Continuous Distributions",
        ],
        schedule: [
          {
            time: "9:00-10:30",
            topic: "Random Variables - Discrete Random Variables",
          },
          { time: "10:30-10:45", topic: "Break" },
          { time: "10:45-12:15", topic: "Probability Mass Functions" },
          { time: "12:15-1:15", topic: "Lunch Break" },
          { time: "1:15-2:45", topic: "Uniform Distribution" },
          { time: "2:45-3:00", topic: "Break" },
          { time: "3:00-4:30", topic: "Bernoulli Distribution" },
          { time: "4:30-4:45", topic: "Break" },
          { time: "4:45-6:15", topic: "Binomial Distribution" },
          {
            time: "6:15-7:15",
            topic: "Practice - 50 questions on discrete distributions",
          },
        ],
        questions: 50,
        studyHours: 8,
        isWeekend: true,
        mockTest: false,
        eveningReview: "Weekly revision and notes compilation",
      },
      6: {
        date: "Sunday, August 18",
        phase: "Foundation Building",
        week: 1,
        focus: "Probability Fundamentals",
        topics: ["Continuous Random Variables", "Normal Distribution"],
        schedule: [
          { time: "9:00-10:30", topic: "Continuous Random Variables and PDF" },
          { time: "10:30-10:45", topic: "Break" },
          { time: "10:45-12:15", topic: "Uniform Distribution (Continuous)" },
          { time: "12:15-1:15", topic: "Lunch Break" },
          { time: "1:15-2:45", topic: "Exponential Distribution" },
          { time: "2:45-3:00", topic: "Break" },
          { time: "3:00-4:30", topic: "Poisson Distribution" },
          { time: "4:30-4:45", topic: "Break" },
          { time: "4:45-6:15", topic: "Normal Distribution" },
          {
            time: "6:15-7:15",
            topic: "Practice - 45 questions on continuous distributions",
          },
        ],
        questions: 45,
        studyHours: 8,
        isWeekend: true,
        mockTest: true,
        mockTestDetails: "Week 1 comprehensive test - 100 questions (2 hours)",
        eveningReview: "Week 1 comprehensive test",
      },

      // Week 2 (August 19-24, 2025) - Advanced Probability & Basic Linear Algebra
      7: {
        date: "Monday, August 19",
        phase: "Foundation Building",
        week: 2,
        focus: "Advanced Probability & Basic Linear Algebra",
        topics: [
          "Standard Normal Distribution",
          "t-distribution and Chi-squared Distribution",
        ],
        schedule: [
          { time: "9:00-10:30", topic: "Standard Normal Distribution" },
          { time: "10:30-10:45", topic: "Break" },
          {
            time: "10:45-12:15",
            topic: "t-distribution and Chi-squared Distribution",
          },
          { time: "12:15-1:00", topic: "Lunch Break" },
          {
            time: "1:00-2:30",
            topic: "Practice - 35 questions on normal distributions",
          },
        ],
        questions: 35,
        studyHours: 4,
        isWeekend: false,
        mockTest: false,
        eveningReview: "30 minutes",
      },
      8: {
        date: "Tuesday, August 20",
        phase: "Foundation Building",
        week: 2,
        focus: "Advanced Probability & Basic Linear Algebra",
        topics: ["Cumulative Distribution Function", "Central Limit Theorem"],
        schedule: [
          { time: "9:00-10:30", topic: "Cumulative Distribution Function" },
          { time: "10:30-10:45", topic: "Break" },
          { time: "10:45-12:15", topic: "Conditional PDF" },
          { time: "12:15-1:00", topic: "Lunch Break" },
          {
            time: "1:00-2:30",
            topic: "Central Limit Theorem - Theory and Applications",
          },
        ],
        questions: 30,
        studyHours: 4,
        isWeekend: false,
        mockTest: false,
        eveningReview: "30 minutes",
      },
      9: {
        date: "Wednesday, August 21",
        phase: "Foundation Building",
        week: 2,
        focus: "Advanced Probability & Basic Linear Algebra",
        topics: ["Confidence Intervals", "Hypothesis Testing"],
        schedule: [
          { time: "9:00-10:30", topic: "Confidence Intervals" },
          { time: "10:30-10:45", topic: "Break" },
          { time: "10:45-12:15", topic: "z-test and t-test" },
          { time: "12:15-1:00", topic: "Lunch Break" },
          { time: "1:00-2:30", topic: "Chi-squared test" },
        ],
        questions: 35,
        studyHours: 4,
        isWeekend: false,
        mockTest: false,
        eveningReview: "30 minutes",
      },
      10: {
        date: "Thursday, August 22",
        phase: "Foundation Building",
        week: 2,
        focus: "Advanced Probability & Basic Linear Algebra",
        topics: ["Vector Spaces and Subspaces", "Matrix Fundamentals"],
        schedule: [
          { time: "9:00-10:30", topic: "Vector Spaces and Subspaces" },
          { time: "10:30-10:45", topic: "Break" },
          { time: "10:45-12:15", topic: "Linear Dependence and Independence" },
          { time: "12:15-1:00", topic: "Lunch Break" },
          { time: "1:00-2:30", topic: "Matrix Fundamentals" },
        ],
        questions: 25,
        studyHours: 4,
        isWeekend: false,
        mockTest: false,
        eveningReview: "30 minutes",
      },
      11: {
        date: "Friday, August 23",
        phase: "Foundation Building",
        week: 2,
        focus: "Advanced Probability & Basic Linear Algebra",
        topics: ["Matrix Properties", "Special Matrices"],
        schedule: [
          { time: "9:00-10:30", topic: "Projection Matrix, Orthogonal Matrix" },
          { time: "10:30-10:45", topic: "Break" },
          { time: "10:45-12:15", topic: "Idempotent Matrix, Partition Matrix" },
          { time: "12:15-1:00", topic: "Lunch Break" },
          { time: "1:00-2:30", topic: "Matrix Properties Practice" },
        ],
        questions: 30,
        studyHours: 4,
        isWeekend: false,
        mockTest: false,
        eveningReview: "30 minutes",
      },
      12: {
        date: "Saturday, August 24",
        phase: "Foundation Building",
        week: 2,
        focus: "Advanced Probability & Basic Linear Algebra",
        topics: ["Probability Revision", "Linear Equations", "Mock Test"],
        schedule: [
          { time: "9:00-11:00", topic: "Probability Complete Revision" },
          { time: "11:00-11:15", topic: "Break" },
          {
            time: "11:15-1:15",
            topic: "Mock Test 1 - Probability (100 questions)",
          },
          { time: "1:15-2:15", topic: "Lunch Break" },
          {
            time: "2:15-4:15",
            topic: "Quadratic Forms and Systems of Linear Equations",
          },
          { time: "4:15-4:30", topic: "Break" },
          { time: "4:30-6:30", topic: "Gaussian Elimination" },
          {
            time: "6:30-7:30",
            topic: "Practice - 40 linear equations problems",
          },
        ],
        questions: 140,
        studyHours: 8,
        isWeekend: true,
        mockTest: true,
        mockTestDetails: "Mock Test 1 - Probability (100 questions)",
        eveningReview: "Performance analysis",
      },
      13: {
        date: "Sunday, August 25",
        phase: "Foundation Building",
        week: 2,
        focus: "Advanced Probability & Basic Linear Algebra",
        topics: ["Eigenvalues and Eigenvectors", "Determinant, Rank, Nullity"],
        schedule: [
          {
            time: "9:00-12:00",
            topic: "Eigenvalues and Eigenvectors (3 hours)",
          },
          { time: "12:00-1:00", topic: "Lunch Break" },
          { time: "1:00-4:00", topic: "Determinant, Rank, Nullity (3 hours)" },
          { time: "4:00-4:15", topic: "Break" },
          { time: "4:15-6:15", topic: "Practice - 50 eigen problems" },
          { time: "6:15-7:15", topic: "Week 2 concepts review" },
        ],
        questions: 50,
        studyHours: 8,
        isWeekend: true,
        mockTest: false,
        eveningReview: "Week 2 concepts (2 hours)",
      },

      // Continue with more days...
      // Phase 1 continues with more days (14-49)...

      // Phase 2: Core Subjects Deep Dive (October 1 - November 30, 2025) - 61 Days
      50: {
        date: "Tuesday, October 1",
        phase: "Core Subjects Deep Dive",
        week: 8,
        focus: "Programming Deep Dive Begins",
        topics: ["Advanced Python - OOP", "Classes, Objects, Inheritance"],
        schedule: [
          {
            time: "9:00-10:30",
            topic: "Advanced Python - Object Oriented Programming",
          },
          { time: "10:30-10:45", topic: "Break" },
          { time: "10:45-12:15", topic: "Classes, Objects, Inheritance" },
          { time: "12:15-1:00", topic: "Lunch Break" },
          { time: "1:00-2:30", topic: "OOP Implementation - 15 programs" },
        ],
        questions: 15,
        studyHours: 4,
        isWeekend: false,
        mockTest: false,
        eveningReview: "30 minutes",
      },
      80: {
        date: "Thursday, October 31",
        phase: "Core Subjects Deep Dive",
        week: 13,
        focus: "Database Phase Completion",
        topics: ["Database Comprehensive Mock Test"],
        schedule: [
          {
            time: "9:00-12:00",
            topic: "Database Comprehensive Mock Test (100 questions)",
          },
          { time: "12:00-1:00", topic: "Lunch Break" },
          { time: "1:00-2:00", topic: "Test Analysis and Review" },
        ],
        questions: 100,
        studyHours: 4,
        isWeekend: false,
        mockTest: true,
        mockTestDetails: "Database Comprehensive Mock Test (100 questions)",
        eveningReview: "Database phase completion analysis",
      },
      81: {
        date: "Friday, November 1",
        phase: "Core Subjects Deep Dive",
        week: 13,
        focus: "Machine Learning Intensive Block Begins",
        topics: ["ML Mathematics Review", "Linear Algebra for ML"],
        schedule: [
          { time: "9:00-10:30", topic: "ML Mathematics Review" },
          { time: "10:30-10:45", topic: "Break" },
          { time: "10:45-12:15", topic: "Linear Algebra for ML" },
          { time: "12:15-1:00", topic: "Lunch Break" },
          { time: "1:00-2:30", topic: "Math Practice - 25 problems" },
        ],
        questions: 25,
        studyHours: 4,
        isWeekend: false,
        mockTest: false,
        eveningReview: "ML preparation",
      },
      110: {
        date: "Saturday, November 30",
        phase: "Core Subjects Deep Dive",
        week: 16,
        focus: "Phase 2 Completion",
        topics: ["ML Comprehensive Mock Test", "Phase Analysis"],
        schedule: [
          {
            time: "9:00-12:00",
            topic: "Machine Learning Comprehensive Mock Test (120 questions)",
          },
          { time: "12:00-1:00", topic: "Lunch Break" },
          { time: "1:00-3:00", topic: "Test Analysis and Error Review" },
          { time: "3:00-3:15", topic: "Break" },
          { time: "3:15-5:15", topic: "Targeted Practice on Weak Areas" },
          { time: "5:15-5:30", topic: "Break" },
          { time: "5:30-7:30", topic: "ML Implementation Projects Review" },
        ],
        questions: 150,
        studyHours: 8,
        isWeekend: true,
        mockTest: true,
        mockTestDetails:
          "Machine Learning Comprehensive Mock Test (120 questions)",
        eveningReview: "Phase 2 completion analysis",
      },
      // Phase 3: AI & Advanced Topics (December 1-31, 2025) - 31 Days
      111: {
        date: "Sunday, December 1",
        phase: "AI & Advanced Topics",
        week: 17,
        focus: "AI Search Algorithms Deep Dive",
        topics: [
          "AI Search Algorithms",
          "BFS Implementation",
          "DFS Variations",
        ],
        schedule: [
          { time: "9:00-10:30", topic: "AI Search Algorithms Deep Dive" },
          { time: "10:30-10:45", topic: "Break" },
          { time: "10:45-12:15", topic: "Breadth-First Search Implementation" },
          { time: "12:15-1:15", topic: "Lunch Break" },
          { time: "1:15-2:45", topic: "Depth-First Search Variations" },
          { time: "2:45-3:00", topic: "Break" },
          { time: "3:00-4:30", topic: "Uniform Cost Search" },
          { time: "4:30-4:45", topic: "Break" },
          { time: "4:45-6:15", topic: "Iterative Deepening Search" },
          {
            time: "6:15-7:15",
            topic: "Search Algorithm Implementation - 15 coding problems",
          },
        ],
        questions: 15,
        studyHours: 8,
        isWeekend: true,
        mockTest: false,
        eveningReview: "AI Phase 3 launch preparation",
      },
      141: {
        date: "Tuesday, December 31",
        phase: "AI & Advanced Topics",
        week: 20,
        focus: "Phase 3 Completion",
        topics: ["AI Comprehensive Mock Test", "Phase 3 Analysis"],
        schedule: [
          {
            time: "9:00-12:00",
            topic: "AI Comprehensive Mock Test (100 questions)",
          },
          { time: "12:00-1:00", topic: "Lunch Break" },
          {
            time: "1:00-2:00",
            topic: "Test Analysis and Phase 3 Completion Review",
          },
        ],
        questions: 100,
        studyHours: 4,
        isWeekend: false,
        mockTest: true,
        mockTestDetails: "AI Comprehensive Mock Test (100 questions)",
        eveningReview: "Phase 3 completion analysis and Phase 4 preparation",
      },
      // Phase 4: Final Revision & Mock Tests (January 1-31, 2026) - 31 Days
      142: {
        date: "Wednesday, January 1",
        phase: "Final Revision & Mock Tests",
        week: 21,
        focus: "Subject-wise Intensive Revision",
        topics: ["Probability Complete Revision", "High-Yield Formulas"],
        schedule: [
          {
            time: "9:00-10:30",
            topic: "Probability and Statistics Complete Revision",
          },
          { time: "10:30-10:45", topic: "Break" },
          {
            time: "10:45-12:15",
            topic: "High-Yield Formula Review and Memory Techniques",
          },
          { time: "12:15-1:00", topic: "Lunch Break" },
          {
            time: "1:00-2:30",
            topic: "Rapid-Fire Practice - 60 Probability Problems",
          },
        ],
        questions: 60,
        studyHours: 4,
        isWeekend: false,
        mockTest: false,
        eveningReview: "New Year resolution - AIR 1 commitment",
      },
      145: {
        date: "Saturday, January 4",
        phase: "Final Revision & Mock Tests",
        week: 21,
        focus: "Full-Length Mock Test 1",
        topics: ["Complete Syllabus Mock Test", "Performance Analysis"],
        schedule: [
          {
            time: "9:00-11:00",
            topic:
              "Full-Length Mock Test 1 - Complete Syllabus (150 questions)",
          },
          { time: "11:00-11:15", topic: "Break" },
          { time: "11:15-1:15", topic: "Detailed Performance Analysis" },
          { time: "1:15-2:15", topic: "Lunch Break" },
          {
            time: "2:15-4:15",
            topic: "Targeted Practice - Weak Areas (100 problems)",
          },
          { time: "4:15-4:30", topic: "Break" },
          { time: "4:30-6:30", topic: "Programming and Algorithms Revision" },
          {
            time: "6:30-7:30",
            topic: "Additional Practice - 50 Programming Problems",
          },
        ],
        questions: 300,
        studyHours: 8,
        isWeekend: true,
        mockTest: true,
        mockTestDetails:
          "Full-Length Mock Test 1 - Complete Syllabus (150 questions)",
        eveningReview: "Performance tracking and strategy adjustment",
      },
      166: {
        date: "Saturday, January 25",
        phase: "Final Revision & Mock Tests",
        week: 24,
        focus: "Final Mock Test",
        topics: ["Complete Exam Simulation", "Ultimate Performance Analysis"],
        schedule: [
          {
            time: "9:00-12:00",
            topic: "Final Mock Test - Complete Exam Simulation (180 questions)",
          },
          { time: "12:00-12:15", topic: "Break" },
          { time: "12:15-2:15", topic: "Ultimate Performance Analysis" },
          { time: "2:15-3:15", topic: "Lunch Break" },
          { time: "3:15-5:15", topic: "Peak Performance Optimization" },
          { time: "5:15-5:30", topic: "Break" },
          {
            time: "5:30-7:30",
            topic: "Mastery Confirmation Session - 100 problems",
          },
        ],
        questions: 280,
        studyHours: 8,
        isWeekend: true,
        mockTest: true,
        mockTestDetails:
          "Final Mock Test - Complete Exam Simulation (180 questions)",
        eveningReview: "Final mock analysis and readiness confirmation",
      },
      172: {
        date: "Friday, January 31",
        phase: "Final Revision & Mock Tests",
        week: 25,
        focus: "Last-minute Preparation - EXAM DAY PREPARATION",
        topics: ["Final Formula Review", "Positive Mindset Reinforcement"],
        schedule: [
          {
            time: "9:00-10:00",
            topic: "Last-minute Important Formulas Glance",
          },
          { time: "10:00-10:15", topic: "Break" },
          { time: "10:15-11:00", topic: "Positive Mindset Reinforcement" },
        ],
        questions: 0,
        studyHours: 2,
        isWeekend: false,
        mockTest: false,
        eveningReview:
          "Complete rest, relaxation, and exam preparation logistics - READY FOR AIR 1!",
      },
    },

    // Subject-wise daily targets
    subjectTargets: {
      "Probability & Statistics": { min: 40, max: 50 },
      "Linear Algebra": { min: 35, max: 45 },
      Calculus: { min: 25, max: 35 },
      Programming: { min: 15, max: 25 },
      Database: { min: 30, max: 40 },
      "Machine Learning": { min: 35, max: 45 },
      AI: { min: 30, max: 40 },
    },

    // Weekly assessment schedule
    weeklyAssessments: {
      saturday: "Full-length mock test (3 hours)",
      sunday: "Previous week revision + weak area practice",
    },

    // Success metrics by phase
    successMetrics: {
      1: { accuracy: "75%+", description: "solid foundation" },
      2: { accuracy: "85%+", description: "application mastery" },
      3: { accuracy: "90%+", description: "advanced concepts" },
      4: { accuracy: "95%+", description: "AIR 1 performance level" },
    },

    // Total targets - Comprehensive Study Plan
    totalTargets: {
      totalQuestions: 26000,
      totalHours: 1088,
      totalDays: 172,
      phase1Questions: 6500,
      phase2Questions: 8800,
      phase3Questions: 4200,
      phase4Questions: 6500,
      targetRank: "AIR 1",
      examDate: "February 2026",
      dailyQuestionRange: "25-50 questions (varies by topic complexity)",
    },

    // Resource recommendations
    resources: {
      books: {
        probability: "Sheldon Ross",
        linearAlgebra: "Gilbert Strang",
        machineLearning: "Bishop, Murphy",
        ai: "Russell & Norvig",
        programming: "Python for Data Analysis",
      },
      platforms: {
        programming: "LeetCode",
        ml: "Kaggle",
        algorithms: "HackerRank",
        concepts: "GeeksforGeeks",
      },
    },

    // Monthly milestones
    monthlyMilestones: {
      month1: { target: "Foundation complete, 70%+ accuracy" },
      month2: { target: "All subjects covered, 80%+ accuracy" },
      month3: { target: "Advanced topics mastery, 85%+ accuracy" },
      month4: { target: "Mock tests 90%+, AIR 1 level performance" },
    },
  };

  // Comprehensive performance data
  const performanceData = {
    totalDaysCompleted: completedDays.size,
    totalDaysRemaining: 172 - completedDays.size,
    totalQuestionsCompleted: Array.from(completedDays).reduce((sum, day) => {
      return sum + (dailyProgress[day]?.questionsCompleted || 0);
    }, 0),
    averageAccuracy:
      Array.from(completedDays).reduce((sum, day) => {
        return sum + (dailyProgress[day]?.accuracy || 0);
      }, 0) / (completedDays.size || 1),
    currentStreak: calculateStreak(),
    totalStudyHours: Array.from(completedDays).reduce((sum, day) => {
      return sum + (dailyProgress[day]?.hoursStudied || 0);
    }, 0),

    // Phase-wise progress
    phaseProgress: {
      1: { completed: Math.min(currentDay, 49), total: 49 },
      2: { completed: Math.max(0, Math.min(currentDay - 49, 61)), total: 61 },
      3: { completed: Math.max(0, Math.min(currentDay - 110, 31)), total: 31 },
      4: { completed: Math.max(0, Math.min(currentDay - 141, 31)), total: 31 },
    },

    // Weekly targets tracking
    weeklyStats: {
      currentWeek: Math.ceil(currentDay / 7),
      questionsThisWeek: Array.from(completedDays)
        .filter((day) => Math.ceil(day / 7) === Math.ceil(currentDay / 7))
        .reduce(
          (sum, day) => sum + (dailyProgress[day]?.questionsCompleted || 0),
          0
        ),
      hoursThisWeek: Array.from(completedDays)
        .filter((day) => Math.ceil(day / 7) === Math.ceil(currentDay / 7))
        .reduce((sum, day) => sum + (dailyProgress[day]?.hoursStudied || 0), 0),
    },

    // Progress towards total targets
    progressToTarget: {
      questions:
        (Array.from(completedDays).reduce((sum, day) => {
          return sum + (dailyProgress[day]?.questionsCompleted || 0);
        }, 0) /
          26000) *
        100,
      hours:
        (Array.from(completedDays).reduce((sum, day) => {
          return sum + (dailyProgress[day]?.hoursStudied || 0);
        }, 0) /
          1088) *
        100,
      days: (completedDays.size / 172) * 100,
    },

    // Current phase info
    currentPhase: getCurrentPhase(),

    // Mock test tracking
    mockTestsCompleted: Array.from(completedDays).filter(
      (day) => studyPlan.dailySchedule[day]?.mockTest
    ).length,
  };

  function getCurrentPhase() {
    if (currentDay <= 49) return 1;
    if (currentDay <= 110) return 2;
    if (currentDay <= 141) return 3;
    return 4;
  }

  // Authentication functions
  const handleLogin = (username, password) => {
    if (users[username] && users[username].password === password) {
      setCurrentUser(username);
      setIsAuthenticated(true);
      loadUserData(username);
      return true;
    }
    return false;
  };

  const handleSignup = (username, password, targetRank = "Top 10") => {
    if (users[username]) {
      return false; // User already exists
    }

    const newUsers = {
      ...users,
      [username]: {
        password,
        targetRank,
        createdAt: new Date().toISOString(),
        currentDay: 1,
        completedDays: [],
        dailyProgress: {},
        selectedPhase: 1,
      },
    };

    setUsers(newUsers);
    localStorage.setItem("studyTracker_users", JSON.stringify(newUsers));
    setCurrentUser(username);
    setIsAuthenticated(true);
    loadUserData(username);
    return true;
  };

  const handleLogout = () => {
    saveUserData();
    setIsAuthenticated(false);
    setCurrentUser(null);
    setShowLogin(true);
  };

  const loadUserData = (username) => {
    const userData = users[username];
    if (userData) {
      setCurrentDay(userData.currentDay || 1);
      setCompletedDays(new Set(userData.completedDays || []));
      setDailyProgress(userData.dailyProgress || {});
      setSelectedPhase(userData.selectedPhase || 1);
    }
  };

  const saveUserData = useCallback(() => {
    if (currentUser && users[currentUser]) {
      const updatedUsers = {
        ...users,
        [currentUser]: {
          ...users[currentUser],
          currentDay,
          completedDays: Array.from(completedDays),
          dailyProgress,
          selectedPhase,
          lastUpdated: new Date().toISOString(),
        },
      };
      setUsers(updatedUsers);
      localStorage.setItem("studyTracker_users", JSON.stringify(updatedUsers));
    }
  }, [
    currentUser,
    users,
    currentDay,
    completedDays,
    dailyProgress,
    selectedPhase,
  ]);

  // Auto-save user data when state changes
  useEffect(() => {
    if (isAuthenticated && currentUser) {
      saveUserData();
    }
  }, [isAuthenticated, currentUser, saveUserData]);

  function calculateStreak() {
    let streak = 0;
    for (let i = currentDay - 1; i >= 1; i--) {
      if (completedDays.has(i)) streak++;
      else break;
    }
    return streak;
  }

  // Timer functionality
  useEffect(() => {
    let interval = null;
    if (timerActive) {
      interval = setInterval(() => {
        setTimerSeconds((seconds) => seconds + 1);
      }, 1000);
    } else if (!timerActive && timerSeconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timerActive, timerSeconds]);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const markDayComplete = (day, questionsCompleted, accuracy, hoursStudied) => {
    setCompletedDays((prev) => new Set([...prev, day]));
    setDailyProgress((prev) => ({
      ...prev,
      [day]: { questionsCompleted, accuracy, hoursStudied },
    }));
  };

  const getCurrentDayData = () => {
    const dayData = studyPlan.dailySchedule[currentDay];
    if (dayData) {
      return dayData;
    }

    // Generate default data for days not explicitly defined
    const phase = getCurrentPhase();
    const phaseInfo = studyPlan.phases[phase - 1];
    // August 13, 2025 is Wednesday (day 1), so weekends are days where (currentDay + 2) % 7 === 0 or 6
    const dayOfWeek = (currentDay + 2) % 7; // 0=Sunday, 1=Monday, ..., 6=Saturday
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

    return {
      date: `Day ${currentDay}`,
      phase: phaseInfo.name,
      week: Math.ceil(currentDay / 7),
      focus: `${phaseInfo.name} - Week ${Math.ceil(currentDay / 7)}`,
      topics: [`${phaseInfo.subjects[0]} Study Session`],
      schedule: [
        { time: "9:00-10:30", topic: `${phaseInfo.subjects[0]} - Theory` },
        {
          time: "10:45-12:15",
          topic: `${
            phaseInfo.subjects[1] || phaseInfo.subjects[0]
          } - Applications`,
        },
        {
          time: isWeekend ? "1:15-2:45" : "1:00-2:30",
          topic: "Practice Problems",
        },
        ...(isWeekend
          ? [
              { time: "3:00-4:30", topic: "Advanced Topics" },
              { time: "4:45-6:15", topic: "Implementation Practice" },
              { time: "6:15-7:15", topic: "Additional Practice" },
            ]
          : []),
      ],
      questions: isWeekend ? 50 : 30,
      studyHours: isWeekend ? 8 : 4,
      isWeekend: isWeekend,
      mockTest: isWeekend && currentDay % 14 === 0,
      eveningReview: "30 minutes review",
    };
  };

  const currentDayData = getCurrentDayData();

  // Authentication Components
  const LoginForm = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
      e.preventDefault();
      if (handleLogin(username, password)) {
        setError("");
      } else {
        setError("Invalid username or password");
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 w-full max-w-md">
          <div className="text-center mb-6 sm:mb-8">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <BookOpen className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Study Tracker</h1>
            <p className="text-sm sm:text-base text-gray-600 mt-2">Track your journey to Top 10</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="Enter your username"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="Enter your password"
                required
              />
            </div>
            {error && (
              <div className="text-red-500 text-sm text-center">{error}</div>
            )}
            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <LogIn className="w-5 h-5" />
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setShowLogin(false)}
              className="text-blue-500 hover:text-blue-600 text-sm font-medium"
            >
              Don't have an account? Sign up
            </button>
          </div>
        </div>
      </div>
    );
  };

  const SignupForm = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [targetRank, setTargetRank] = useState("Top 10");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
      e.preventDefault();
      if (password !== confirmPassword) {
        setError("Passwords do not match");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters");
        return;
      }
      if (handleSignup(username, password, targetRank)) {
        setError("");
      } else {
        setError("Username already exists");
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 w-full max-w-md">
          <div className="text-center mb-6 sm:mb-8">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <UserPlus className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Create Account</h1>
            <p className="text-sm sm:text-base text-gray-600 mt-2">Start your study journey</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                placeholder="Choose a username"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Target Rank
              </label>
              <select
                value={targetRank}
                onChange={(e) => setTargetRank(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              >
                <option value="Top 10">Top 10</option>
                <option value="Top 50">Top 50</option>
                <option value="Top 100">Top 100</option>
                <option value="Top 500">Top 500</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                placeholder="Create a password"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                placeholder="Confirm your password"
                required
              />
            </div>
            {error && (
              <div className="text-red-500 text-sm text-center">{error}</div>
            )}
            <button
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <UserPlus className="w-5 h-5" />
              Create Account
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setShowLogin(true)}
              className="text-green-500 hover:text-green-600 text-sm font-medium"
            >
              Already have an account? Sign in
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Show authentication forms if not logged in
  if (!isAuthenticated) {
    return showLogin ? <LoginForm /> : <SignupForm />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                <BookOpen className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg sm:text-2xl font-bold text-gray-900">
                  Study Tracker
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 hidden sm:block">
                  Target: {users[currentUser]?.targetRank || "Top 10"} | Journey
                  to Excellence
                </p>
                <p className="text-xs text-gray-600 sm:hidden">
                  {users[currentUser]?.targetRank || "Top 10"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-6">
              <div className="text-right">
                <div className="text-lg sm:text-2xl font-bold text-blue-600">
                  Day {currentDay}/172
                </div>
                <div className="text-xs sm:text-sm text-gray-500">
                  {Math.round((currentDay / 172) * 100)}% Complete
                </div>
              </div>

              <div className="flex items-center gap-1 sm:gap-3">
                <div className="hidden sm:flex items-center gap-2 text-sm text-gray-600">
                  <User className="w-4 h-4" />
                  {currentUser}
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <LogOut className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dashboard */}
      <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-4 sm:space-y-6">
        {/* Performance Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">
                  Days Completed
                </p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {performanceData.totalDaysCompleted}/172
                </p>
                <p className="text-green-600 text-xs font-medium mt-1">
                  {performanceData.progressToTarget.days.toFixed(1)}% Complete
                </p>
              </div>
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-gray-600 text-xs sm:text-sm font-medium">
                  Questions Solved
                </p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 mt-1 truncate">
                  {performanceData.totalQuestionsCompleted.toLocaleString()}
                </p>
                <p className="text-blue-600 text-xs font-medium mt-1">
                  Target: 26,000
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0 ml-2">
                <Target className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-gray-600 text-xs sm:text-sm font-medium">
                  Average Accuracy
                </p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 mt-1 truncate">
                  {performanceData.averageAccuracy.toFixed(1)}%
                </p>
                <p className="text-purple-600 text-xs font-medium mt-1">
                  Target:{" "}
                  {
                    studyPlan.successMetrics[performanceData.currentPhase]
                      ?.accuracy
                  }
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-50 rounded-xl flex items-center justify-center flex-shrink-0 ml-2">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-gray-600 text-xs sm:text-sm font-medium">Study Hours</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 mt-1 truncate">
                  {performanceData.totalStudyHours}
                </p>
                <p className="text-orange-600 text-xs font-medium mt-1">
                  Target: 1,088
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-50 rounded-xl flex items-center justify-center flex-shrink-0 ml-2">
                <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-gray-600 text-xs sm:text-sm font-medium">
                  Current Streak
                </p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 mt-1 truncate">
                  {performanceData.currentStreak}
                </p>
                <p className="text-indigo-600 text-xs font-medium mt-1">
                  Mock Tests: {performanceData.mockTestsCompleted}
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-50 rounded-xl flex items-center justify-center flex-shrink-0 ml-2">
                <Star className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Progress Card */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6 flex items-center gap-2">
            <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
            <span className="truncate">Week {performanceData.weeklyStats.currentWeek} Progress</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-gray-50 p-3 sm:p-4 rounded-xl">
              <p className="text-gray-600 text-xs sm:text-sm font-medium">
                Questions This Week
              </p>
              <p className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
                {performanceData.weeklyStats.questionsThisWeek}
              </p>
              <p className="text-blue-600 text-xs font-medium mt-1">
                Target: 1,400-1,800
              </p>
            </div>
            <div className="bg-gray-50 p-3 sm:p-4 rounded-xl">
              <p className="text-gray-600 text-xs sm:text-sm font-medium">
                Hours This Week
              </p>
              <p className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
                {performanceData.weeklyStats.hoursThisWeek}
              </p>
              <p className="text-blue-600 text-xs font-medium mt-1">
                Target: 28-56
              </p>
            </div>
            <div className="bg-gray-50 p-3 sm:p-4 rounded-xl sm:col-span-2 lg:col-span-1">
              <p className="text-gray-600 text-xs sm:text-sm font-medium">Current Phase</p>
              <p className="text-lg sm:text-xl font-bold text-gray-900 mt-1">
                Phase {performanceData.currentPhase}
              </p>
              <p className="text-blue-600 text-xs font-medium mt-1 truncate">
                {studyPlan.phases[performanceData.currentPhase - 1]?.name}
              </p>
            </div>
          </div>
        </div>

        {/* Phase Progress */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
            <span className="truncate">Phase Progress & Targets</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {studyPlan.phases.map((phase) => {
              const phaseProgress = performanceData.phaseProgress[phase.id];
              const progressPercentage =
                (phaseProgress.completed / phaseProgress.total) * 100;
              const isCurrentPhase = performanceData.currentPhase === phase.id;

              return (
                <div
                  key={phase.id}
                  className={`p-5 rounded-xl cursor-pointer transition-all duration-300 border-2 ${
                    selectedPhase === phase.id
                      ? "border-blue-500 bg-blue-50 transform scale-105"
                      : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-md"
                  } ${
                    isCurrentPhase
                      ? "ring-2 ring-yellow-400 ring-opacity-50"
                      : ""
                  }`}
                  onClick={() => setSelectedPhase(phase.id)}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-lg text-gray-900">
                      {phase.name}
                    </h3>
                    {isCurrentPhase && (
                      <Star className="w-5 h-5 text-yellow-500" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 font-medium mb-1">
                    {phase.duration}
                  </p>
                  <p className="text-xs text-gray-500 mb-4">
                    {phase.startDate} - {phase.endDate}
                  </p>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-gray-600 mb-2">
                      <span className="font-medium">Progress</span>
                      <span className="font-medium">
                        {phaseProgress.completed}/{phaseProgress.total} days
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${progressPercentage}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-center mt-1 text-gray-600 font-medium">
                      {progressPercentage.toFixed(1)}%
                    </p>
                  </div>

                  {/* Weekly Targets */}
                  <div className="mb-4 text-xs bg-gray-50 p-3 rounded-lg">
                    <p className="font-semibold text-gray-700 mb-2">
                      Weekly Targets:
                    </p>
                    <div className="space-y-1 text-gray-600">
                      <p>Questions: {phase.weeklyTargets.questions}</p>
                      <p>Accuracy: {phase.weeklyTargets.accuracy}</p>
                      <p>Hours: {phase.weeklyTargets.studyHours}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {phase.subjects.map((subject, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-lg font-medium"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Today's Schedule */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Current Day Schedule */}
          <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 gap-2">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                <span className="truncate">Day {currentDay} Schedule</span>
              </h2>
              <div className="text-left sm:text-right">
                <div className="text-base sm:text-lg font-semibold text-gray-900 truncate">
                  {currentDayData.date}
                </div>
                <div className="text-xs sm:text-sm text-gray-600 truncate">
                  {currentDayData.phase}
                </div>
                {currentDayData.week && (
                  <div className="text-xs text-gray-500">
                    Week {currentDayData.week}
                  </div>
                )}
              </div>
            </div>

            {/* Focus Area */}
            {currentDayData.focus && (
              <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-200">
                <p className="text-sm text-green-700 font-semibold">
                  Today's Focus:
                </p>
                <p className="text-gray-800 font-medium">
                  {currentDayData.focus}
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-blue-50 rounded-xl">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-xs sm:text-sm text-gray-600">
                    Questions Target
                  </p>
                  <p className="text-lg sm:text-xl font-bold text-gray-900 truncate">
                    {currentDayData.questions}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-purple-50 rounded-xl">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-xs sm:text-sm text-gray-600">
                    Study Hours
                  </p>
                  <p className="text-lg sm:text-xl font-bold text-gray-900 truncate">
                    {currentDayData.studyHours}h
                  </p>
                </div>
              </div>
            </div>

            {/* Mock Test Alert */}
            {currentDayData.mockTest && (
              <div className="mb-6 p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-xl border border-red-200">
                <p className="text-sm text-red-700 font-semibold flex items-center gap-2">
                  <Trophy className="w-4 h-4" />
                  Mock Test Day!
                </p>
                {currentDayData.mockTestDetails && (
                  <p className="text-gray-700 text-sm mt-1">
                    {currentDayData.mockTestDetails}
                  </p>
                )}
              </div>
            )}

            {/* Schedule */}
            <div className="space-y-3">
              {currentDayData.schedule.map((session, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-gray-50 rounded-xl border-l-4 border-blue-500 hover:bg-gray-100 transition-colors"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="font-semibold text-blue-600">
                        {session.time}
                      </p>
                      <p className="text-sm text-gray-700 mt-1">
                        {session.topic}
                      </p>
                    </div>
                    <button
                      className="text-green-600 hover:text-green-700 transition-colors ml-2 p-2 hover:bg-green-50 rounded-lg"
                      onClick={() => setCurrentSession(session.topic)}
                      title="Start this session"
                    >
                      <Play className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Evening Review */}
            {currentDayData.eveningReview && (
              <div className="mt-6 p-4 bg-yellow-50 rounded-xl border border-yellow-200">
                <p className="text-sm text-yellow-700 font-semibold">
                  Evening Review:
                </p>
                <p className="text-gray-700 text-sm mt-1">
                  {currentDayData.eveningReview}
                </p>
              </div>
            )}
          </div>

          {/* Study Timer & Progress */}
          <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6 flex items-center gap-2">
              <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600" />
              <span className="truncate">Study Timer</span>
            </h2>

            <div className="text-center mb-4 sm:mb-6">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold text-gray-900 mb-2">
                {formatTime(timerSeconds)}
              </div>
              <p className="text-sm sm:text-base text-gray-600 truncate px-2">
                {currentSession || "Select a session to start"}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mb-4 sm:mb-6">
              <button
                onClick={() => setTimerActive(!timerActive)}
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                  timerActive
                    ? "bg-red-500 hover:bg-red-600 text-white shadow-lg"
                    : "bg-green-500 hover:bg-green-600 text-white shadow-lg"
                }`}
              >
                {timerActive ? (
                  <Pause className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : (
                  <Play className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
                <span className="text-sm sm:text-base">{timerActive ? "Pause" : "Start"}</span>
              </button>

              <button
                onClick={() => {
                  setTimerActive(false);
                  setTimerSeconds(0);
                }}
                className="px-4 sm:px-6 py-2 sm:py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg"
              >
                <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-sm sm:text-base">Reset</span>
              </button>
            </div>

            {/* Quick Progress Input */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Log Today's Progress
              </h3>

              {/* Subject-wise targets */}
              <div className="bg-gray-50 p-4 rounded-xl mb-4">
                <p className="text-sm text-gray-700 font-medium mb-2">
                  Today's Subject Targets:
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {currentDayData.topics.slice(0, 4).map((topic, idx) => (
                    <div key={idx} className="text-gray-600">
                      • {topic.split(" - ")[0]}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 font-medium mb-1">
                    Questions Completed
                    <span className="text-green-600 ml-1">
                      (Target: {currentDayData.questions})
                    </span>
                  </label>
                  <input
                    type="number"
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all"
                    placeholder={currentDayData.questions.toString()}
                    max={currentDayData.questions * 2}
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 font-medium mb-1">
                    Accuracy %
                    <span className="text-purple-600 ml-1">
                      (Target:{" "}
                      {
                        studyPlan.successMetrics[performanceData.currentPhase]
                          ?.accuracy
                      }
                      )
                    </span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all"
                    placeholder="85"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-700 font-medium mb-1">
                  Hours Studied
                  <span className="text-orange-600 ml-1">
                    (Target: {currentDayData.studyHours}h)
                  </span>
                </label>
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  max="12"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all"
                  placeholder={currentDayData.studyHours.toString()}
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 font-medium mb-1">
                  Notes (Optional)
                </label>
                <textarea
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all"
                  rows="3"
                  placeholder="Key learnings, challenges, or observations..."
                />
              </div>

              <button
                onClick={() =>
                  markDayComplete(
                    currentDay,
                    currentDayData.questions,
                    85,
                    currentDayData.studyHours
                  )
                }
                className="w-full px-4 py-3 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <CheckCircle className="w-5 h-5" />
                Complete Day {currentDay}
              </button>

              {completedDays.has(currentDay) && (
                <div className="text-center text-green-600 text-sm flex items-center justify-center gap-2 bg-green-50 p-3 rounded-xl">
                  <CheckCircle className="w-4 h-4" />
                  Day {currentDay} completed!
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Calendar View */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 gap-3">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 flex items-center gap-2">
              <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600" />
              <span className="truncate">Study Calendar - 172 Days</span>
            </h2>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm">
              <div className="flex items-center gap-1 sm:gap-2">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-600">Completed</span>
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full"></div>
                <span className="text-gray-600">Current</span>
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-400 rounded-full"></div>
                <span className="text-gray-600">Missed</span>
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gray-300 rounded-full"></div>
                <span className="text-gray-600">Upcoming</span>
              </div>
            </div>
          </div>

          {/* Phase indicators */}
          <div className="mb-3 sm:mb-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {studyPlan.phases.map((phase, idx) => {
              const startDay =
                idx === 0
                  ? 1
                  : studyPlan.phases
                      .slice(0, idx)
                      .reduce((sum, p) => sum + p.totalDays, 1);
              const endDay = startDay + phase.totalDays - 1;
              return (
                <div
                  key={phase.id}
                  className={`p-2 rounded text-center ${phase.color} bg-opacity-20 border border-opacity-30`}
                >
                  <div className="font-semibold text-xs truncate">{phase.name}</div>
                  <div className="text-xs opacity-75">
                    Days {startDay}-{endDay}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div
                key={day}
                className="p-1 sm:p-2 font-semibold text-gray-400 text-xs sm:text-sm"
              >
                {day}
              </div>
            ))}

            {/* Empty cells to align August 13, 2025 (Wednesday) properly */}
            {Array.from({ length: 3 }, (_, i) => (
              <div key={`empty-${i}`} className="p-2"></div>
            ))}

            {Array.from({ length: Math.min(49, 172) }, (_, i) => i + 1).map(
              (day) => {
                const dayData =
                  studyPlan.dailySchedule[day] || getCurrentDayData();
                const isWeekend = dayData.isWeekend;
                const isMockTest = dayData.mockTest;

                return (
                  <div
                    key={day}
                    className={`p-2 rounded-lg cursor-pointer transition-all relative border ${
                      day === currentDay
                        ? "bg-blue-500 text-white border-blue-600 ring-2 ring-blue-400 transform scale-105"
                        : completedDays.has(day)
                        ? "bg-green-500 text-white border-green-600 hover:bg-green-600"
                        : day < currentDay
                        ? "bg-red-400 text-white border-red-500 hover:bg-red-500"
                        : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50 hover:border-gray-300"
                    } ${isWeekend ? "ring-1 ring-yellow-400/30" : ""}`}
                    onClick={() => day <= 172 && setCurrentDay(day)}
                    title={`Day ${day}: ${dayData.focus || dayData.phase} - ${
                      dayData.questions
                    } questions`}
                  >
                    <div className="font-semibold text-sm">{day}</div>

                    {/* Icons */}
                    <div className="flex justify-center items-center gap-1 mt-1">
                      {completedDays.has(day) && (
                        <CheckCircle className="w-3 h-3 text-green-200" />
                      )}
                      {day === currentDay && (
                        <Star className="w-3 h-3 text-yellow-300" />
                      )}
                      {isMockTest && (
                        <Trophy className="w-3 h-3 text-orange-300" />
                      )}
                    </div>

                    {/* Question count indicator */}
                    <div className="text-xs opacity-75 mt-1">
                      {dayData.questions}q
                    </div>
                  </div>
                );
              }
            )}
          </div>

          {/* Show more days button */}
          {currentDay > 35 && (
            <div className="mt-4 text-center">
              <button
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm"
                onClick={() => {
                  /* Implement pagination */
                }}
              >
                Show Days {Math.max(1, currentDay - 35)} -{" "}
                {Math.min(172, currentDay + 35)}
              </button>
            </div>
          )}

          {/* Calendar legend */}
          <div className="mt-4 text-xs text-gray-400 text-center">
            <p>
              🏆 = Mock Test Day | Weekend days have yellow border | Numbers
              show question targets
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
          <button
            onClick={() => setCurrentDay(Math.max(1, currentDay - 1))}
            disabled={currentDay === 1}
            className="px-4 sm:px-6 py-2 sm:py-3 bg-white hover:bg-gray-50 disabled:bg-gray-100 disabled:text-gray-400 text-gray-700 border border-gray-300 rounded-xl font-semibold transition-all shadow-sm text-sm sm:text-base"
          >
            Previous Day
          </button>

          <button
            onClick={() => setCurrentDay(Math.min(172, currentDay + 1))}
            disabled={currentDay === 172}
            className="px-4 sm:px-6 py-2 sm:py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-100 disabled:text-gray-400 text-white rounded-xl font-semibold transition-all shadow-lg text-sm sm:text-base"
          >
            Next Day
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudyTracker;
