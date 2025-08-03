import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { LiveChatWidget } from '@/components/live-chat-widget';

interface Course {
    id: number;
    title: string;
    description: string;
    category: string;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    duration: string;
    lessons: number;
    price: string;
    instructor: {
        name: string;
        avatar: string;
        title: string;
    };
    rating: number;
    students: number;
    image: string;
}

interface Props extends SharedData {
    courses: Course[];
    [key: string]: unknown;
}

export default function Education({ courses = [] }: Props) {
    const { auth } = usePage<SharedData>().props;

    // Mock data for demonstration
    const mockCourses: Course[] = [
        {
            id: 1,
            title: "Complete Tax Planning for Small Business Owners",
            description: "Master the fundamentals of tax planning, deductions, and compliance strategies specifically designed for small business owners and entrepreneurs.",
            category: "Tax Planning",
            level: "Intermediate",
            duration: "8 hours",
            lessons: 24,
            price: "$199",
            instructor: {
                name: "Maria Johnson",
                avatar: "MJ",
                title: "CPA, Tax Policy Expert"
            },
            rating: 4.9,
            students: 1247,
            image: "tax-planning"
        },
        {
            id: 2,
            title: "Investment Portfolio Management Fundamentals",
            description: "Learn how to build, manage, and optimize investment portfolios with modern portfolio theory, risk management, and asset allocation strategies.",
            category: "Investment",
            level: "Beginner",
            duration: "12 hours",
            lessons: 32,
            price: "$299",
            instructor: {
                name: "Robert Wilson",
                avatar: "RW",
                title: "CFA, Investment Strategist"
            },
            rating: 4.8,
            students: 2156,
            image: "portfolio-management"
        },
        {
            id: 3,
            title: "Advanced Economic Analysis & Forecasting",
            description: "Deep dive into economic indicators, statistical analysis, and forecasting models used by professional economists and market analysts.",
            category: "Economics",
            level: "Advanced",
            duration: "16 hours",
            lessons: 40,
            price: "$399",
            instructor: {
                name: "Sarah Lee",
                avatar: "SL",
                title: "PhD Economics, Senior Editor"
            },
            rating: 4.7,
            students: 843,
            image: "economic-analysis"
        },
        {
            id: 4,
            title: "Business Financial Statement Analysis",
            description: "Comprehensive guide to reading, analyzing, and interpreting financial statements for business valuation and investment decisions.",
            category: "Business Finance",
            level: "Intermediate",
            duration: "10 hours",
            lessons: 28,
            price: "$249",
            instructor: {
                name: "John Smith",
                avatar: "JS",
                title: "CFO, Financial Analyst"
            },
            rating: 4.9,
            students: 1689,
            image: "financial-analysis"
        },
        {
            id: 5,
            title: "Cryptocurrency & Digital Asset Investment",
            description: "Navigate the world of digital assets with comprehensive coverage of blockchain technology, crypto investing, and regulatory considerations.",
            category: "Investment",
            level: "Beginner",
            duration: "6 hours",
            lessons: 18,
            price: "$149",
            instructor: {
                name: "Robert Wilson",
                avatar: "RW",
                title: "CFA, Investment Strategist"
            },
            rating: 4.6,
            students: 3241,
            image: "crypto-investment"
        },
        {
            id: 6,
            title: "International Tax Compliance & Strategy",
            description: "Navigate complex international tax regulations, transfer pricing, and cross-border compliance requirements for multinational businesses.",
            category: "Tax Planning",
            level: "Advanced",
            duration: "14 hours",
            lessons: 35,
            price: "$349",
            instructor: {
                name: "Maria Johnson",
                avatar: "MJ",
                title: "CPA, Tax Policy Expert"
            },
            rating: 4.8,
            students: 567,
            image: "international-tax"
        }
    ];

    const displayCourses = courses.length > 0 ? courses : mockCourses;
    const categories = [...new Set(displayCourses.map(course => course.category))];

    const getLevelColor = (level: string) => {
        const colors = {
            'Beginner': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
            'Intermediate': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
            'Advanced': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
        };
        return colors[level as keyof typeof colors] || 'bg-gray-100 text-gray-800';
    };

    const getCategoryColor = (category: string) => {
        const colors: { [key: string]: string } = {
            'Tax Planning': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
            'Investment': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
            'Economics': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300',
            'Business Finance': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300'
        };
        return colors[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    };

    return (
        <>
            <Head title="Education - FinanceMedia Pro">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600,700" rel="stylesheet" />
            </Head>
            <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
                {/* Header */}
                <header className="bg-white dark:bg-slate-800 shadow-sm border-b border-slate-200 dark:border-slate-700">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center py-4">
                            <Link href="/" className="flex items-center space-x-2">
                                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-lg">📊</span>
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">FinanceMedia Pro</h1>
                                    <p className="text-xs text-slate-600 dark:text-slate-400">Education Hub</p>
                                </div>
                            </Link>
                            <nav className="hidden md:flex items-center space-x-8">
                                <Link href="/" className="text-slate-700 hover:text-blue-600 font-medium dark:text-slate-300 dark:hover:text-blue-400">Home</Link>
                                <Link href="/news" className="text-slate-700 hover:text-blue-600 font-medium dark:text-slate-300 dark:hover:text-blue-400">News</Link>
                                <a href="#contact" className="text-slate-700 hover:text-blue-600 font-medium dark:text-slate-300 dark:hover:text-blue-400">Contact</a>
                            </nav>
                            <div className="flex items-center space-x-4">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route('login')}
                                            className="text-slate-700 hover:text-blue-600 font-medium dark:text-slate-300 dark:hover:text-blue-400"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                                        >
                                            Enroll Now
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Hero Section */}
                <section className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                                🎓 Professional Education Hub
                            </h1>
                            <p className="text-xl text-indigo-100 max-w-3xl mx-auto mb-8">
                                Advance your career with expert-led courses in finance, tax planning, investment strategies, and economic analysis.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg hover:bg-indigo-50 transition-colors font-semibold">
                                    Browse All Courses
                                </button>
                                <button className="border border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-indigo-600 transition-colors font-semibold">
                                    Free Trial
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="py-12 bg-white dark:bg-slate-800">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                            <div>
                                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">50+</div>
                                <div className="text-slate-600 dark:text-slate-300">Expert Courses</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">15k+</div>
                                <div className="text-slate-600 dark:text-slate-300">Students Enrolled</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">4.8★</div>
                                <div className="text-slate-600 dark:text-slate-300">Average Rating</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">95%</div>
                                <div className="text-slate-600 dark:text-slate-300">Completion Rate</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Category Filter */}
                <section className="bg-slate-100 dark:bg-slate-700 py-6">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-wrap gap-3">
                            <button className="px-4 py-2 bg-indigo-600 text-white rounded-full font-medium">
                                All Courses
                            </button>
                            {categories.map(category => (
                                <button
                                    key={category}
                                    className="px-4 py-2 bg-white text-slate-700 hover:bg-slate-50 dark:bg-slate-600 dark:text-slate-300 dark:hover:bg-slate-500 rounded-full font-medium transition-colors"
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Featured Course */}
                {displayCourses.length > 0 && (
                    <section className="py-12">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl text-white overflow-hidden">
                                <div className="lg:flex">
                                    <div className="lg:w-1/2 p-8 lg:p-12">
                                        <div className="flex items-center space-x-2 mb-4">
                                            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                                                Featured Course
                                            </span>
                                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getLevelColor(displayCourses[0].level)}`}>
                                                {displayCourses[0].level}
                                            </span>
                                        </div>
                                        <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                                            {displayCourses[0].title}
                                        </h2>
                                        <p className="text-blue-100 mb-6 text-lg">
                                            {displayCourses[0].description}
                                        </p>
                                        <div className="flex items-center space-x-6 mb-6">
                                            <div className="flex items-center space-x-2">
                                                <span className="text-2xl">⏱️</span>
                                                <span>{displayCourses[0].duration}</span>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <span className="text-2xl">📚</span>
                                                <span>{displayCourses[0].lessons} lessons</span>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <span className="text-2xl">👥</span>
                                                <span>{displayCourses[0].students.toLocaleString()} students</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-4">
                                            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors font-semibold">
                                                Enroll Now - {displayCourses[0].price}
                                            </button>
                                            <button className="border border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition-colors font-semibold">
                                                Preview
                                            </button>
                                        </div>
                                    </div>
                                    <div className="lg:w-1/2 p-8 flex items-center justify-center">
                                        <div className="text-8xl opacity-20">🎯</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Courses Grid */}
                <section className="py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">All Courses</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {displayCourses.map(course => (
                                <div key={course.id} className="bg-white dark:bg-slate-800 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                                    <div className="h-48 bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-600 dark:to-slate-700 flex items-center justify-center">
                                        <div className="text-slate-500 dark:text-slate-400 text-5xl">
                                            {course.category === 'Tax Planning' && '📋'}
                                            {course.category === 'Investment' && '💰'}
                                            {course.category === 'Economics' && '📊'}
                                            {course.category === 'Business Finance' && '🏢'}
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-3">
                                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(course.category)}`}>
                                                {course.category}
                                            </span>
                                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getLevelColor(course.level)}`}>
                                                {course.level}
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 line-clamp-2">
                                            {course.title}
                                        </h3>
                                        <p className="text-slate-600 dark:text-slate-300 mb-4 line-clamp-3">
                                            {course.description}
                                        </p>
                                        <div className="flex items-center space-x-4 mb-4 text-sm text-slate-500 dark:text-slate-400">
                                            <span>⏱️ {course.duration}</span>
                                            <span>📚 {course.lessons} lessons</span>
                                            <span>⭐ {course.rating}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                                    {course.instructor.avatar}
                                                </div>
                                                <div>
                                                    <p className="font-medium text-slate-900 dark:text-white text-sm">{course.instructor.name}</p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">{course.instructor.title}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-2xl font-bold text-slate-900 dark:text-white">{course.price}</p>
                                                <button className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium text-sm">
                                                    Enroll Now →
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Certification Section */}
                <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-700">
                    <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                        <h2 className="text-3xl font-bold text-white mb-4">
                            🏆 Get Certified
                        </h2>
                        <p className="text-xl text-green-100 mb-8">
                            Earn industry-recognized certificates upon course completion. Boost your career with validated expertise.
                        </p>
                        <div className="grid md:grid-cols-3 gap-6 text-white">
                            <div className="bg-white/10 backdrop-blur rounded-lg p-6">
                                <div className="text-3xl mb-3">📜</div>
                                <h3 className="font-semibold mb-2">Professional Certificate</h3>
                                <p className="text-green-100 text-sm">Industry-recognized credentials</p>
                            </div>
                            <div className="bg-white/10 backdrop-blur rounded-lg p-6">
                                <div className="text-3xl mb-3">🎖️</div>
                                <h3 className="font-semibold mb-2">Digital Badge</h3>
                                <p className="text-green-100 text-sm">Shareable on LinkedIn & resume</p>
                            </div>
                            <div className="bg-white/10 backdrop-blur rounded-lg p-6">
                                <div className="text-3xl mb-3">💼</div>
                                <h3 className="font-semibold mb-2">Career Support</h3>
                                <p className="text-green-100 text-sm">Job placement assistance</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Live Chat Widget */}
                <LiveChatWidget />
            </div>
        </>
    );
}