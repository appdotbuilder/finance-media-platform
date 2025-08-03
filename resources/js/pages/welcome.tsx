import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { LiveChatWidget } from '@/components/live-chat-widget';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="FinanceMedia Pro - Professional Media Platform">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600,700" rel="stylesheet" />
            </Head>
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
                {/* Header Navigation */}
                <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-slate-200/50 dark:bg-slate-900/80 dark:border-slate-700/50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center py-4">
                            <div className="flex items-center space-x-2">
                                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-lg">📊</span>
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">FinanceMedia Pro</h1>
                                    <p className="text-xs text-slate-600 dark:text-slate-400">Professional Media Platform</p>
                                </div>
                            </div>
                            <nav className="hidden md:flex items-center space-x-8">
                                <a href="#about" className="text-slate-700 hover:text-blue-600 font-medium dark:text-slate-300 dark:hover:text-blue-400">About</a>
                                <a href="#services" className="text-slate-700 hover:text-blue-600 font-medium dark:text-slate-300 dark:hover:text-blue-400">Services</a>
                                <a href="#team" className="text-slate-700 hover:text-blue-600 font-medium dark:text-slate-300 dark:hover:text-blue-400">Team</a>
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
                                            Get Started
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Hero Section */}
                <section className="py-20 lg:py-28">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
                                Professional <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Media Platform</span>
                            </h1>
                            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto">
                                Your trusted source for comprehensive coverage of tax policy, economic analysis, business insights, and investment strategies. 
                                Empowering professionals with expert knowledge and real-time market intelligence.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <a href="#services" className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg">
                                    Explore Our Services 🚀
                                </a>
                                <a href="#contact" className="border border-slate-300 text-slate-700 dark:border-slate-600 dark:text-slate-300 px-8 py-4 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors font-semibold text-lg">
                                    Contact Us 📞
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Company Introduction */}
                <section id="about" className="py-20 bg-white/50 dark:bg-slate-800/50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                                🏢 About FinanceMedia Pro
                            </h2>
                            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
                                Leading the industry in financial media and professional insights since our founding. 
                                We combine cutting-edge technology with expert analysis to deliver unparalleled content.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center p-6 bg-white dark:bg-slate-800 rounded-xl shadow-sm">
                                <div className="text-4xl mb-4">📈</div>
                                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Market Analysis</h3>
                                <p className="text-slate-600 dark:text-slate-300">
                                    Real-time market insights and comprehensive analysis to keep you ahead of the curve.
                                </p>
                            </div>
                            <div className="text-center p-6 bg-white dark:bg-slate-800 rounded-xl shadow-sm">
                                <div className="text-4xl mb-4">💼</div>
                                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Business Intelligence</h3>
                                <p className="text-slate-600 dark:text-slate-300">
                                    Strategic business insights and industry trends to drive informed decision-making.
                                </p>
                            </div>
                            <div className="text-center p-6 bg-white dark:bg-slate-800 rounded-xl shadow-sm">
                                <div className="text-4xl mb-4">🎯</div>
                                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Expert Guidance</h3>
                                <p className="text-slate-600 dark:text-slate-300">
                                    Professional advice from industry veterans and certified financial experts.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Section */}
                <section id="services" className="py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                                🌟 Our Services
                            </h2>
                            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
                                Comprehensive platform solutions designed for finance professionals and businesses.
                            </p>
                        </div>
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
                                <div className="text-3xl mb-4">📰</div>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">News Platform</h3>
                                <p className="text-slate-600 dark:text-slate-300 mb-6">
                                    Dynamic blog-style layout for publishing the latest articles, market updates, and industry news. 
                                    Content is categorized by topic with detailed author information.
                                </p>
                                <ul className="space-y-2 text-slate-600 dark:text-slate-300">
                                    <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Real-time market news</li>
                                    <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Expert commentary</li>
                                    <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Category-based organization</li>
                                </ul>
                            </div>
                            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
                                <div className="text-3xl mb-4">🎓</div>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Education Hub</h3>
                                <p className="text-slate-600 dark:text-slate-300 mb-6">
                                    Structured educational content including courses, tutorials, and learning materials. 
                                    Organized by topic and skill level for progressive learning.
                                </p>
                                <ul className="space-y-2 text-slate-600 dark:text-slate-300">
                                    <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Professional courses</li>
                                    <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Interactive tutorials</li>
                                    <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Certification programs</li>
                                </ul>
                            </div>
                            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
                                <div className="text-3xl mb-4">💬</div>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">AI Live Chat</h3>
                                <p className="text-slate-600 dark:text-slate-300 mb-6">
                                    AI-powered live chat widget for instant user support and interaction. 
                                    Answers frequently asked questions and provides general information 24/7.
                                </p>
                                <ul className="space-y-2 text-slate-600 dark:text-slate-300">
                                    <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> 24/7 AI assistance</li>
                                    <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Instant FAQ responses</li>
                                    <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Smart recommendations</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Team Section */}
                <section id="team" className="py-20 bg-white/50 dark:bg-slate-800/50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                                👥 Our Expert Team
                            </h2>
                            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
                                Meet the financial experts, analysts, and technology professionals behind our platform.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <div className="text-center">
                                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                                    JS
                                </div>
                                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">John Smith</h3>
                                <p className="text-slate-600 dark:text-slate-300 mb-2">Chief Financial Analyst</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">20+ years in financial markets</p>
                            </div>
                            <div className="text-center">
                                <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                                    MJ
                                </div>
                                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Maria Johnson</h3>
                                <p className="text-slate-600 dark:text-slate-300 mb-2">Tax Policy Expert</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Former IRS Senior Analyst</p>
                            </div>
                            <div className="text-center">
                                <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-violet-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                                    RW
                                </div>
                                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Robert Wilson</h3>
                                <p className="text-slate-600 dark:text-slate-300 mb-2">Investment Strategist</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Portfolio management specialist</p>
                            </div>
                            <div className="text-center">
                                <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-red-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                                    SL
                                </div>
                                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Sarah Lee</h3>
                                <p className="text-slate-600 dark:text-slate-300 mb-2">Economics Editor</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">PhD in Economic Policy</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                                📞 Get in Touch
                            </h2>
                            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
                                Ready to elevate your financial knowledge? Contact our team for personalized solutions.
                            </p>
                        </div>
                        <div className="grid lg:grid-cols-2 gap-12">
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Contact Information</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                                            <span className="text-blue-600 dark:text-blue-400">📧</span>
                                        </div>
                                        <div>
                                            <p className="font-medium text-slate-900 dark:text-white">Email</p>
                                            <p className="text-slate-600 dark:text-slate-300">contact@financemediapro.com</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                                            <span className="text-green-600 dark:text-green-400">📱</span>
                                        </div>
                                        <div>
                                            <p className="font-medium text-slate-900 dark:text-white">Phone</p>
                                            <p className="text-slate-600 dark:text-slate-300">+1 (555) 123-4567</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                                            <span className="text-purple-600 dark:text-purple-400">📍</span>
                                        </div>
                                        <div>
                                            <p className="font-medium text-slate-900 dark:text-white">Address</p>
                                            <p className="text-slate-600 dark:text-slate-300">123 Financial District, NY 10004</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg">
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Send us a Message</h3>
                                <form className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                                            placeholder="Your full name"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                                            placeholder="your@email.com"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                            Message
                                        </label>
                                        <textarea
                                            rows={4}
                                            className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
                                            placeholder="Tell us about your needs..."
                                        ></textarea>
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                                    >
                                        Send Message 🚀
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-slate-900 text-white py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid md:grid-cols-4 gap-8">
                            <div>
                                <div className="flex items-center space-x-2 mb-4">
                                    <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center">
                                        <span className="text-white font-bold">📊</span>
                                    </div>
                                    <span className="text-xl font-bold">FinanceMedia Pro</span>
                                </div>
                                <p className="text-slate-400">
                                    Professional media platform for tax, economics, business, and investment insights.
                                </p>
                            </div>
                            <div>
                                <h4 className="text-lg font-semibold mb-4">Platforms</h4>
                                <ul className="space-y-2 text-slate-400">
                                    <li><a href="#" className="hover:text-white transition-colors">📰 News Portal</a></li>
                                    <li><a href="#" className="hover:text-white transition-colors">🎓 Education Hub</a></li>
                                    <li><a href="#" className="hover:text-white transition-colors">💬 Live Chat Support</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="text-lg font-semibold mb-4">Resources</h4>
                                <ul className="space-y-2 text-slate-400">
                                    <li><a href="#" className="hover:text-white transition-colors">Market Analysis</a></li>
                                    <li><a href="#" className="hover:text-white transition-colors">Tax Guides</a></li>
                                    <li><a href="#" className="hover:text-white transition-colors">Investment Tools</a></li>
                                    <li><a href="#" className="hover:text-white transition-colors">Economic Reports</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="text-lg font-semibold mb-4">Connect</h4>
                                <div className="flex space-x-4">
                                    <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors">
                                        📧
                                    </a>
                                    <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors">
                                        💼
                                    </a>
                                    <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors">
                                        🐦
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-400">
                            <p>&copy; 2024 FinanceMedia Pro. All rights reserved. Built with ❤️ for finance professionals.</p>
                        </div>
                    </div>
                </footer>

                {/* Live Chat Widget */}
                <LiveChatWidget />
            </div>
        </>
    );
}