import React, { useState } from 'react';

interface ChatMessage {
    id: number;
    text: string;
    isUser: boolean;
    timestamp: Date;
}

export function LiveChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            id: 1,
            text: "👋 Hello! I'm your AI assistant. I can help you with questions about our financial services, tax information, investment guidance, and platform features. How can I assist you today?",
            isUser: false,
            timestamp: new Date()
        }
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const predefinedResponses: { [key: string]: string } = {
        'tax': "📋 Our tax services include comprehensive tax planning, compliance assistance, and optimization strategies. We cover individual, business, and international tax matters. Would you like to know more about a specific area?",
        'investment': "💰 We offer investment guidance including portfolio management, market analysis, risk assessment, and strategic planning. Our experts can help with stocks, bonds, crypto, and alternative investments.",
        'economics': "📊 Our economic analysis covers market trends, policy impacts, inflation tracking, and forecasting. We provide both macroeconomic and microeconomic insights for better decision-making.",
        'business': "🏢 Our business services include financial planning, cash flow analysis, business valuation, and growth strategies. We work with startups, SMEs, and large corporations.",
        'courses': "🎓 Our education platform offers professional courses in finance, tax planning, investment strategies, and economic analysis. All courses are taught by industry experts with certification available.",
        'pricing': "💸 We offer flexible pricing plans including individual subscriptions, corporate packages, and educational discounts. Contact our team for a personalized quote based on your needs.",
        'support': "🆘 Our support team is available 24/7 through this chat, email at support@financemediapro.com, or phone at +1 (555) 123-4567. Premium subscribers get priority support.",
        'news': "📰 Our news platform provides real-time financial updates, market analysis, policy changes, and expert commentary. All articles are written by certified professionals and updated throughout the day."
    };

    const getAIResponse = (message: string): string => {
        const lowerMessage = message.toLowerCase();
        
        // Check for specific keywords
        for (const [keyword, response] of Object.entries(predefinedResponses)) {
            if (lowerMessage.includes(keyword)) {
                return response;
            }
        }

        // Common greeting responses
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
            return "👋 Hello! Welcome to FinanceMedia Pro. I'm here to help you with any questions about our services, courses, or platform features. What would you like to know?";
        }

        if (lowerMessage.includes('help')) {
            return "🤝 I'm here to help! I can provide information about:\n\n• Tax planning and compliance\n• Investment strategies\n• Economic analysis\n• Business financial services\n• Educational courses\n• Platform features\n\nWhat specific topic interests you?";
        }

        if (lowerMessage.includes('contact')) {
            return "📞 You can reach us through:\n\n• Email: contact@financemediapro.com\n• Phone: +1 (555) 123-4567\n• Address: 123 Financial District, NY 10004\n\nOr continue chatting with me for immediate assistance!";
        }

        // Default response
        return "🤔 That's an interesting question! While I can help with information about our financial services, tax guidance, investment strategies, and educational content, I might need you to be more specific. Could you tell me more about what you're looking for?";
    };

    const handleSendMessage = () => {
        if (!inputMessage.trim()) return;

        const userMessage: ChatMessage = {
            id: messages.length + 1,
            text: inputMessage,
            isUser: true,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInputMessage('');
        setIsTyping(true);

        // Simulate AI response delay
        setTimeout(() => {
            const aiResponse: ChatMessage = {
                id: messages.length + 2,
                text: getAIResponse(inputMessage),
                isUser: false,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, aiResponse]);
            setIsTyping(false);
        }, 1000 + Math.random() * 1000); // 1-2 second delay
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const quickActions = [
        { text: "Tax Services", action: () => setInputMessage("Tell me about your tax services") },
        { text: "Investment Help", action: () => setInputMessage("I need investment guidance") },
        { text: "Course Info", action: () => setInputMessage("What courses do you offer?") },
        { text: "Contact Info", action: () => setInputMessage("How can I contact you?") }
    ];

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* Chat Window */}
            {isOpen && (
                <div className="mb-4 w-80 bg-white dark:bg-slate-800 rounded-lg shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                                    <span className="text-lg">🤖</span>
                                </div>
                                <div>
                                    <h3 className="font-semibold">AI Assistant</h3>
                                    <p className="text-sm text-blue-100">Online • Ready to help</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-white hover:text-blue-200 transition-colors"
                            >
                                ✕
                            </button>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="h-80 overflow-y-auto p-4 space-y-4">
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-xs px-4 py-2 rounded-lg ${
                                        message.isUser
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white'
                                    }`}
                                >
                                    <p className="text-sm whitespace-pre-line">{message.text}</p>
                                    <p className={`text-xs mt-1 ${message.isUser ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>
                                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                </div>
                            </div>
                        ))}

                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="bg-slate-100 dark:bg-slate-700 px-4 py-2 rounded-lg">
                                    <div className="flex space-x-1">
                                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Quick Actions */}
                    {messages.length <= 1 && (
                        <div className="px-4 pb-2">
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Quick actions:</p>
                            <div className="grid grid-cols-2 gap-2">
                                {quickActions.map((action, index) => (
                                    <button
                                        key={index}
                                        onClick={action.action}
                                        className="text-xs px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-md hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                                    >
                                        {action.text}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Input */}
                    <div className="p-4 border-t border-slate-200 dark:border-slate-700">
                        <div className="flex space-x-2">
                            <input
                                type="text"
                                value={inputMessage}
                                onChange={(e) => setInputMessage(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Type your message..."
                                className="flex-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white text-sm"
                                disabled={isTyping}
                            />
                            <button
                                onClick={handleSendMessage}
                                disabled={!inputMessage.trim() || isTyping}
                                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                <span className="text-sm">📤</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Chat Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center space-x-2"
            >
                <span className="text-2xl">💬</span>
                <span className="hidden sm:block font-medium">AI Chat Support</span>
            </button>
        </div>
    );
}