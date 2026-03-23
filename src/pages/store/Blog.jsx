import React from 'react';

const Blog = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100 flex items-center justify-center px-6">
      <div className="text-center max-w-2xl relative z-10">
        {/* Subtle animated glow blob */}
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute -left-40 -top-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute -right-40 -bottom-40 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
        </div>

        <h1 className="text-2xl sm:text-8xl md:text-9xl font-black tracking-tight mb-6">
          <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Indulgence Blog
          </span>
        </h1>

        <div className="inline-block mb-10">
          <span className="px-5 py-2 bg-emerald-950/40 text-emerald-400 text-lg sm:text-xl font-semibold rounded-full border border-emerald-800/50 backdrop-blur-sm animate-float">
            Coming Soon
          </span>
        </div>

        <p className="text-xl sm:text-2xl text-slate-400 mb-12 leading-relaxed">
          {/* Something <span className="text-slate-200 font-medium">seriously good</span> is on the way.<br /> */}
          Anticipate the best gists and beauty tips.
        </p>

        {/* Simple pulsing dots */}
        <div className="flex justify-center gap-4 mb-14">
          <div className="w-3 h-3 bg-slate-600 rounded-full animate-pulse"></div>
          <div className="w-3 h-3 bg-slate-600 rounded-full animate-pulse delay-300"></div>
          <div className="w-3 h-3 bg-slate-600 rounded-full animate-pulse delay-600"></div>
        </div>

        {/* <div className="space-y-6">
          <p className="text-lg text-slate-300">
            Want to know the moment we go live?
          </p>

          <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-lg rounded-full transition-all duration-300 shadow-lg shadow-blue-900/30 hover:shadow-blue-700/50 hover:-translate-y-1">
            Notify Me →
          </button>
        </div> */}

      </div>
    </div>
  );
};

export default Blog;