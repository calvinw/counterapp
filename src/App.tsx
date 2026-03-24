import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, RotateCcw } from 'lucide-react';

export default function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const reset = () => setCount(0);

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-4 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-[32px] shadow-sm border border-black/5 w-full max-w-sm text-center"
      >
        <header className="mb-8">
          <h1 className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-2">
            Simple Counter
          </h1>
          <div className="h-px bg-gray-100 w-12 mx-auto" />
        </header>

        <main className="mb-12 relative h-32 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={count}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="text-8xl font-light tracking-tighter text-gray-900 tabular-nums"
            >
              {count}
            </motion.span>
          </AnimatePresence>
        </main>

        <footer className="grid grid-cols-3 gap-4">
          <button
            onClick={decrement}
            className="flex items-center justify-center h-14 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-2xl transition-colors active:scale-95"
            aria-label="Decrement"
          >
            <Minus size={20} />
          </button>
          
          <button
            onClick={reset}
            className="flex items-center justify-center h-14 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-2xl transition-colors active:scale-95"
            aria-label="Reset"
          >
            <RotateCcw size={20} />
          </button>

          <button
            onClick={increment}
            className="flex items-center justify-center h-14 bg-blue-500 hover:bg-blue-600 text-white rounded-2xl transition-colors active:scale-95"
            aria-label="Increment"
          >
            <Plus size={20} />
          </button>
        </footer>

        <div className="mt-8 flex justify-center gap-1">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i}
              className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${
                Math.abs(count) % 5 === i ? 'bg-black' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
