import React from 'react';
import { Calendar, Users, BarChart3, Sparkles, NotebookPen } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-white/30 shadow-soft">
      <div className="container mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-2xl blur-xl opacity-30"></div>
              <div className="relative p-3 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl shadow-elegant">
                <NotebookPen className="h-7 w-7 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-elegant font-bold text-neutral-900">
                Work Journal
                <span className="text-primary-600 ml-2">✦</span>
              </h1>
              <p className="text-sm text-neutral-600 font-sans mt-1">
                Elegant construction work tracking
              </p>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex items-center space-x-3 text-neutral-700">
              <div className="p-2 bg-primary-50 rounded-lg">
                <Calendar className="h-5 w-5 text-primary-600" />
              </div>
              <div>
                <span className="text-sm font-medium font-sans">
                  {new Date().toLocaleDateString('ru-RU', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
                <div className="text-xs text-neutral-500">Current date</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 group cursor-pointer">
                <div className="p-2 bg-secondary-50 rounded-lg group-hover:bg-secondary-100 transition-colors">
                  <Users className="h-5 w-5 text-secondary-600" />
                </div>
                <div>
                  <span className="text-sm font-medium text-neutral-700">Team</span>
                  <div className="text-xs text-neutral-500">Manage workers</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 group cursor-pointer">
                <div className="p-2 bg-accent-50 rounded-lg group-hover:bg-accent-100 transition-colors">
                  <BarChart3 className="h-5 w-5 text-accent-600" />
                </div>
                <div>
                  <span className="text-sm font-medium text-neutral-700">Insights</span>
                  <div className="text-xs text-neutral-500">View reports</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 group cursor-pointer">
                <div className="p-2 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg group-hover:from-primary-100 group-hover:to-secondary-100 transition-colors">
                  <Sparkles className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <span className="text-sm font-medium text-neutral-700">Premium</span>
                  <div className="text-xs text-neutral-500">Advanced features</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative element */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-300/50 to-transparent"></div>
    </header>
  );
};

export default Header;