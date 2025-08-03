import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { LiveChatWidget } from '@/components/live-chat-widget';

interface NewsArticle {
    id: number;
    title: string;
    excerpt: string;
    content: string;
    category: string;
    author: {
        name: string;
        avatar: string;
        title: string;
    };
    publishedAt: string;
    readTime: string;
    image: string;
}

interface Props extends SharedData {
    articles: NewsArticle[];
    [key: string]: unknown;
}

export default function News({ articles = [] }: Props) {
    const { auth } = usePage<SharedData>().props;

    // Mock data for demonstration
    const mockArticles: NewsArticle[] = [
        {
            id: 1,
            title: "Federal Reserve Signals Rate Changes Amid Economic Uncertainty",
            excerpt: "Latest monetary policy decisions could reshape investment strategies for 2024 as inflation concerns persist across key market sectors.",
            content: "Full article content...",
            category: "Economics",
            author: {
                name: "Sarah Lee",
                avatar: "SL",
                title: "Senior Economics Editor"
            },
            publishedAt: "2024-01-15",
            readTime: "5 min read",
            image: "economic-analysis"
        },
        {
            id: 2,
            title: "New Tax Legislation: What Businesses Need to Know",
            excerpt: "Comprehensive breakdown of the latest tax code changes affecting small and medium enterprises across multiple jurisdictions.",
            content: "Full article content...",
            category: "Tax Policy",
            author: {
                name: "Maria Johnson",
                avatar: "MJ",
                title: "Tax Policy Expert"
            },
            publishedAt: "2024-01-14",
            readTime: "8 min read",
            image: "tax-policy"
        },
        {
            id: 3,
            title: "Tech Stocks Rally: AI Investment Opportunities",
            excerpt: "Market analysis reveals promising trends in artificial intelligence sector investments with potential for significant returns.",
            content: "Full article content...",
            category: "Investment",
            author: {
                name: "Robert Wilson",
                avatar: "RW",
                title: "Investment Strategist"
            },
            publishedAt: "2024-01-13",
            readTime: "6 min read",
            image: "tech-investment"
        },
        {
            id: 4,
            title: "Small Business Financial Health Report 2024",
            excerpt: "Annual survey results show mixed signals for small business growth, with regional variations highlighting key market opportunities.",
            content: "Full article content...",
            category: "Business",
            author: {
                name: "John Smith",
                avatar: "JS",
                title: "Chief Financial Analyst"
            },
            publishedAt: "2024-01-12",
            readTime: "10 min read",
            image: "business-report"
        },
        {
            id: 5,
            title: "Cryptocurrency Regulation Updates: Global Perspective",
            excerpt: "International regulatory landscape continues to evolve, creating new compliance challenges and opportunities for digital asset investors.",
            content: "Full article content...",
            category: "Investment",
            author: {
                name: "Sarah Lee",
                avatar: "SL",
                title: "Senior Economics Editor"
            },
            publishedAt: "2024-01-11",
            readTime: "7 min read",
            image: "crypto-regulation"
        },
        {
            id: 6,
            title: "Corporate Tax Optimization Strategies",
            excerpt: "Expert insights on legitimate tax reduction methods for corporations while maintaining compliance with evolving regulations.",
            content: "Full article content...",
            category: "Tax Policy",
            author: {
                name: "Maria Johnson",
                avatar: "MJ",
                title: "Tax Policy Expert"
            },
            publishedAt: "2024-01-10",
            readTime: "12 min read",
            image: "corporate-tax"
        }
    ];

    const displayArticles = articles.length > 0 ? articles : mockArticles;
    const categories = [...new Set(displayArticles.map(article => article.category))];

    const getCategoryColor = (category: string) => {
        const colors: { [key: string]: string } = {
            'Economics': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
            'Tax Policy': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
            'Investment': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
            'Business': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300'
        };
        return colors[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    };

    return (
        <>
            <Head title="News - FinanceMedia Pro">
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
                                    <p className="text-xs text-slate-600 dark:text-slate-400">News Portal</p>
                                </div>
                            </Link>
                            <nav className="hidden md:flex items-center space-x-8">
                                <Link href="/" className="text-slate-700 hover:text-blue-600 font-medium dark:text-slate-300 dark:hover:text-blue-400">Home</Link>
                                <Link href="/education" className="text-slate-700 hover:text-blue-600 font-medium dark:text-slate-300 dark:hover:text-blue-400">Education</Link>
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
                                            Subscribe
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Hero Section */}
                <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                                📰 Financial News & Analysis
                            </h1>
                            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                                Stay informed with the latest developments in tax policy, economic trends, business insights, and investment opportunities.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Category Filter */}
                <section className="bg-white dark:bg-slate-800 py-6 border-b border-slate-200 dark:border-slate-700">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-wrap gap-3">
                            <button className="px-4 py-2 bg-blue-600 text-white rounded-full font-medium">
                                All Articles
                            </button>
                            {categories.map(category => (
                                <button
                                    key={category}
                                    className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600 rounded-full font-medium transition-colors"
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Featured Article */}
                {displayArticles.length > 0 && (
                    <section className="py-12">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden">
                                <div className="lg:flex">
                                    <div className="lg:w-1/2">
                                        <div className="h-64 lg:h-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                                            <div className="text-white text-6xl">📈</div>
                                        </div>
                                    </div>
                                    <div className="lg:w-1/2 p-8">
                                        <div className="flex items-center space-x-2 mb-4">
                                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(displayArticles[0].category)}`}>
                                                {displayArticles[0].category}
                                            </span>
                                            <span className="text-slate-500 dark:text-slate-400">Featured</span>
                                        </div>
                                        <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-4">
                                            {displayArticles[0].title}
                                        </h2>
                                        <p className="text-slate-600 dark:text-slate-300 mb-6">
                                            {displayArticles[0].excerpt}
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                                                    {displayArticles[0].author.avatar}
                                                </div>
                                                <div>
                                                    <p className="font-medium text-slate-900 dark:text-white">{displayArticles[0].author.name}</p>
                                                    <p className="text-sm text-slate-500 dark:text-slate-400">{displayArticles[0].author.title}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm text-slate-500 dark:text-slate-400">{displayArticles[0].publishedAt}</p>
                                                <p className="text-sm text-slate-500 dark:text-slate-400">{displayArticles[0].readTime}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Articles Grid */}
                <section className="py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Latest Articles</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {displayArticles.slice(1).map(article => (
                                <article key={article.id} className="bg-white dark:bg-slate-800 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300">
                                    <div className="h-48 bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-600 dark:to-slate-700 rounded-t-xl flex items-center justify-center">
                                        <div className="text-slate-500 dark:text-slate-400 text-4xl">
                                            {article.category === 'Economics' && '📊'}
                                            {article.category === 'Tax Policy' && '📋'}
                                            {article.category === 'Investment' && '💰'}
                                            {article.category === 'Business' && '🏢'}
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-3">
                                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(article.category)}`}>
                                                {article.category}
                                            </span>
                                            <span className="text-sm text-slate-500 dark:text-slate-400">{article.readTime}</span>
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 line-clamp-2">
                                            {article.title}
                                        </h3>
                                        <p className="text-slate-600 dark:text-slate-300 mb-4 line-clamp-3">
                                            {article.excerpt}
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                                    {article.author.avatar}
                                                </div>
                                                <div>
                                                    <p className="font-medium text-slate-900 dark:text-white text-sm">{article.author.name}</p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">{article.publishedAt}</p>
                                                </div>
                                            </div>
                                            <button className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium">
                                                Read More →
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Newsletter Signup */}
                <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700">
                    <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                        <h2 className="text-3xl font-bold text-white mb-4">
                            📬 Stay Updated
                        </h2>
                        <p className="text-xl text-blue-100 mb-8">
                            Get the latest financial news and analysis delivered to your inbox weekly.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-300 focus:outline-none"
                            />
                            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors font-semibold">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </section>

                {/* Live Chat Widget */}
                <LiveChatWidget />
            </div>
        </>
    );
}