import React from 'react';
import { Link } from 'react-router-dom';
import ThreeDGlobe from '../components/ThreeDGlobe';
import { CodeIcon, BotIcon, HomeIcon } from '../constants';

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
    <div className="bg-white/50 backdrop-blur-sm p-6 rounded-xl border border-border transform hover:-translate-y-2 transition-transform duration-300">
        <div className="text-primary mb-4">{icon}</div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
    </div>
);

const LandingPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-light-bg text-gray-900 font-sans">
            <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-light-bg via-transparent to-light-bg"></div>

            <main className="relative z-10">
                {/* Hero Section */}
                <section className="min-h-screen flex flex-col items-center justify-center text-center px-4">
                    <div className="max-w-4xl mx-auto">
                        <ThreeDGlobe />
                        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                            Your AI-Powered <span className="text-primary">Interview</span> Co-Pilot
                        </h1>
                        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.4s' }}>
                            Master data structures, algorithms, and system design with personalized feedback and guidance. Ace your next tech interview with LeetCoach.
                        </p>
                        <div className="flex justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
                            <Link to="/" className="bg-primary text-white font-semibold py-3 px-8 rounded-lg hover:bg-primary-hover transition-colors duration-300">
                                Start Solving
                            </Link>
                            <button className="bg-white text-gray-900 font-semibold py-3 px-8 rounded-lg border border-border hover:bg-gray-100 transition-colors duration-300">
                                Sign Up
                            </button>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="py-20 px-4">
                    <div className="max-w-5xl mx-auto">
                        <h2 className="text-3xl font-bold text-center mb-12">Why LeetCoach?</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            <FeatureCard 
                                icon={<CodeIcon className="w-8 h-8" />}
                                title="Realistic Problem Solving"
                                description="Solve a curated list of problems from real interviews in a LeetCode-like environment."
                            />
                            <FeatureCard 
                                icon={<BotIcon className="w-8 h-8" />}
                                title="Instant AI Assistance"
                                description="Get hints, code explanations, and mock interview practice from our advanced AI assistant."
                            />
                            <FeatureCard 
                                icon={<HomeIcon className="w-8 h-8" />}
                                title="Track Your Progress"
                                description="Visualize your strengths and weaknesses with our interactive dashboard and progress charts."
                            />
                        </div>
                    </div>
                </section>
            </main>
            
            <footer className="text-center py-8 border-t border-border relative z-10">
                <p className="text-gray-600">&copy; {new Date().getFullYear()} LeetCoach. All rights reserved.</p>
            </footer>

            <style>{`
            .bg-grid-pattern {
                background-image: linear-gradient(rgba(109, 40, 217, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(109, 40, 217, 0.05) 1px, transparent 1px);
                background-size: 2rem 2rem;
            }
            `}</style>
        </div>
    );
};

export default LandingPage;