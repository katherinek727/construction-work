import React from 'react';
import { Heart, Sparkles, Flower2, Copyright } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-white/30 bg-white/50 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg">
                <Flower2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-elegant font-bold text-neutral-900">
                  Work Journal
                </span>
                <div className="text-xs text-neutral-500 font-sans">Elegant Edition</div>
              </div>
            </div>
            <p className="text-sm text-neutral-600 font-sans leading-relaxed">
              A refined construction work tracking system designed with elegance and precision. 
              Transform your daily work logs into beautiful, organized records.
            </p>
            <div className="flex items-center space-x-2 mt-6">
              <Sparkles className="h-4 w-4 text-primary-500" />
              <span className="text-xs text-neutral-500">Premium experience</span>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-6 font-sans">
              Features
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary-400"></div>
                <span className="text-sm text-neutral-600">Elegant Work Tracking</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="h-1.5 w-1.5 rounded-full bg-secondary-400"></div>
                <span className="text-sm text-neutral-600">Team Management</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="h-1.5 w-1.5 rounded-full bg-accent-400"></div>
                <span className="text-sm text-neutral-600">Visual Reports</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary-300"></div>
                <span className="text-sm text-neutral-600">Custom Templates</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-6 font-sans">
              Design
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <div className="h-3 w-3 rounded-full bg-primary-500"></div>
                  <span className="text-xs text-neutral-500">Primary: Lavender</span>
                </div>
                <div className="h-1 w-full bg-gradient-to-r from-primary-100 to-primary-300 rounded-full"></div>
              </div>
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <div className="h-3 w-3 rounded-full bg-secondary-500"></div>
                  <span className="text-xs text-neutral-500">Secondary: Rose</span>
                </div>
                <div className="h-1 w-full bg-gradient-to-r from-secondary-100 to-secondary-300 rounded-full"></div>
              </div>
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <div className="h-3 w-3 rounded-full bg-accent-500"></div>
                  <span className="text-xs text-neutral-500">Accent: Sky</span>
                </div>
                <div className="h-1 w-full bg-gradient-to-r from-accent-100 to-accent-300 rounded-full"></div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-6 font-sans">
              Crafted With Care
            </h3>
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="h-5 w-5 text-secondary-500" />
              <span className="text-sm text-neutral-600">Designed for precision</span>
            </div>
            <p className="text-xs text-neutral-500 mb-6">
              Every detail carefully considered to create an elegant, intuitive experience 
              for construction professionals who appreciate refined design.
            </p>
            
            <div className="flex items-center justify-between pt-6 border-t border-white/30">
              <div className="flex items-center space-x-2">
                <Copyright className="h-3 w-3 text-neutral-400" />
                <span className="text-xs text-neutral-500">
                  {new Date().getFullYear()} Work Journal
                </span>
              </div>
              <div className="text-xs text-neutral-400">v1.0 • Elegant Edition</div>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/30">
          <div className="flex flex-col lg:flex-row justify-between items-center">
            <p className="text-sm text-neutral-600 text-center lg:text-left">
              Built with React, TypeScript, and Tailwind CSS • Designed with elegance
            </p>
            <div className="flex items-center space-x-4 mt-4 lg:mt-0">
              <div className="text-xs text-neutral-500">Fonts: Playfair Display, Inter</div>
              <div className="h-1 w-1 rounded-full bg-neutral-300"></div>
              <div className="text-xs text-neutral-500">Icons: Lucide React</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative bottom element */}
      <div className="relative h-1">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-300/30 via-secondary-300/30 to-accent-300/30"></div>
      </div>
    </footer>
  );
};

export default Footer;