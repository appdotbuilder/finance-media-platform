import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function Dashboard() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard - FinanceMedia Pro" />
            <div className="flex h-full flex-1 flex-col gap-6 rounded-xl p-6 overflow-x-auto">
                {/* Welcome Section */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-xl p-8">
                    <h1 className="text-3xl font-bold mb-2">📊 Welcome to FinanceMedia Pro</h1>
                    <p className="text-blue-100 text-lg">
                        Your comprehensive platform for financial insights, education, and professional growth.
                    </p>
                </div>

                {/* Quick Access Cards */}
                <div className="grid md:grid-cols-3 gap-6">
                    <Link 
                        href="/news" 
                        className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300 border border-slate-200 dark:border-slate-700"
                    >
                        <div className="flex items-center space-x-4 mb-4">
                            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">📰</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">News Portal</h3>
                                <p className="text-slate-600 dark:text-slate-300">Latest financial news</p>
                            </div>
                        </div>
                        <p className="text-slate-600 dark:text-slate-300 mb-4">
                            Stay updated with real-time market news, economic analysis, and expert commentary.
                        </p>
                        <div className="flex items-center text-blue-600 dark:text-blue-400 font-medium">
                            Read Articles <span className="ml-2">→</span>
                        </div>
                    </Link>

                    <Link 
                        href="/education" 
                        className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300 border border-slate-200 dark:border-slate-700"
                    >
                        <div className="flex items-center space-x-4 mb-4">
                            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">🎓</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Education Hub</h3>
                                <p className="text-slate-600 dark:text-slate-300">Professional courses</p>
                            </div>
                        </div>
                        <p className="text-slate-600 dark:text-slate-300 mb-4">
                            Advance your skills with expert-led courses in finance, tax, and investment strategies.
                        </p>
                        <div className="flex items-center text-green-600 dark:text-green-400 font-medium">
                            Browse Courses <span className="ml-2">→</span>
                        </div>
                    </Link>

                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                        <div className="flex items-center space-x-4 mb-4">
                            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">💬</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">AI Support</h3>
                                <p className="text-slate-600 dark:text-slate-300">24/7 assistance</p>
                            </div>
                        </div>
                        <p className="text-slate-600 dark:text-slate-300 mb-4">
                            Get instant help with our AI-powered chat assistant for questions and guidance.
                        </p>
                        <div className="flex items-center text-purple-600 dark:text-purple-400 font-medium">
                            Chat Available <span className="ml-2">💬</span>
                        </div>
                    </div>
                </div>

                {/* Platform Statistics */}
                <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">📈 Platform Overview</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">500+</div>
                            <div className="text-slate-600 dark:text-slate-300">News Articles</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">50+</div>
                            <div className="text-slate-600 dark:text-slate-300">Expert Courses</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">15k+</div>
                            <div className="text-slate-600 dark:text-slate-300">Active Users</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">24/7</div>
                            <div className="text-slate-600 dark:text-slate-300">AI Support</div>
                        </div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">📊 Latest Market Updates</h3>
                        <div className="space-y-4">
                            <div className="flex items-start space-x-3">
                                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                                <div>
                                    <p className="font-medium text-slate-900 dark:text-white">Fed Signals Rate Changes</p>
                                    <p className="text-sm text-slate-600 dark:text-slate-300">Economic policy update - 2 hours ago</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                                <div>
                                    <p className="font-medium text-slate-900 dark:text-white">Tech Stocks Rally</p>
                                    <p className="text-sm text-slate-600 dark:text-slate-300">Investment opportunity - 4 hours ago</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                                <div>
                                    <p className="font-medium text-slate-900 dark:text-white">New Tax Legislation</p>
                                    <p className="text-sm text-slate-600 dark:text-slate-300">Policy update - 6 hours ago</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">🎯 Recommended for You</h3>
                        <div className="space-y-4">
                            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                <h4 className="font-medium text-slate-900 dark:text-white mb-1">Tax Planning Course</h4>
                                <p className="text-sm text-slate-600 dark:text-slate-300">Complete guide for small business owners</p>
                                <div className="mt-2">
                                    <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 px-2 py-1 rounded">Intermediate</span>
                                </div>
                            </div>
                            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                <h4 className="font-medium text-slate-900 dark:text-white mb-1">Investment Portfolio Management</h4>
                                <p className="text-sm text-slate-600 dark:text-slate-300">Build and optimize your investment strategy</p>
                                <div className="mt-2">
                                    <span className="text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-300 px-2 py-1 rounded">Beginner</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">🚀 Quick Actions</h3>
                    <div className="flex flex-wrap gap-3">
                        <Link 
                            href="/news" 
                            className="bg-white dark:bg-slate-800 px-4 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors font-medium"
                        >
                            📰 Read Latest News
                        </Link>
                        <Link 
                            href="/education" 
                            className="bg-white dark:bg-slate-800 px-4 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors font-medium"
                        >
                            🎓 Browse Courses
                        </Link>
                        <Link 
                            href="/" 
                            className="bg-white dark:bg-slate-800 px-4 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors font-medium"
                        >
                            🏠 Back to Home
                        </Link>
                        <button className="bg-white dark:bg-slate-800 px-4 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors font-medium">
                            💬 Open AI Chat
                        </button>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}