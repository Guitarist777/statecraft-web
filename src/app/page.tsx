export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <div className="text-center sm:text-left">
          <h1 className="text-4xl sm:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            StateCraft
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Web Application
          </p>
        </div>
        
        <div className="text-center sm:text-left max-w-2xl">
          <p className="text-lg mb-6 text-gray-700 dark:text-gray-200">
            Welcome to your StateCraft web application. This is built with Next.js 15, 
            React 19, TypeScript, and Tailwind CSS.
          </p>
          
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
              Ready to start building? Edit this page at:
            </p>
            <code className="bg-black/[.05] dark:bg-white/[.06] font-mono font-semibold px-2 py-1 rounded text-sm">
              src/app/page.tsx
            </code>
          </div>
        </div>

        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <button className="rounded-lg border border-solid border-gray-300 dark:border-gray-600 transition-colors flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 font-medium text-sm sm:text-base h-10 sm:h-12 px-6">
            Get Started
          </button>
          <button className="rounded-lg border border-solid border-blue-600 bg-blue-600 text-white transition-colors flex items-center justify-center hover:bg-blue-700 font-medium text-sm sm:text-base h-10 sm:h-12 px-6">
            Learn More
          </button>
        </div>
      </main>
      
      <footer className="row-start-3 text-center text-sm text-gray-500 dark:text-gray-400">
        <p>Built with Next.js 15 • React 19 • TypeScript • Tailwind CSS</p>
      </footer>
    </div>
  );
}
