/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 md:p-8 overflow-hidden">
      {/* Background Glows */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-blue/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-purple/10 blur-[120px] rounded-full"></div>
      </div>

      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 text-center relative"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter italic">
          <span className="neon-text-blue">NEON</span>
          <span className="text-white px-2">X</span>
          <span className="neon-text-pink">BEATS</span>
        </h1>
        <div className="h-1 w-24 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink mx-auto mt-4 rounded-full shadow-[0_0_10px_rgba(0,255,255,0.5)]"></div>
      </motion.header>

      <main className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 items-start relative z-10">
        {/* Game Section */}
        <motion.section 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center"
        >
          <SnakeGame />
        </motion.section>

        {/* Player Section */}
        <motion.section 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="flex justify-center"
        >
          <MusicPlayer />
        </motion.section>
      </main>

      <footer className="mt-12 text-white/20 text-[10px] uppercase tracking-[0.3em] font-mono">
        System Version 2.0.24 • Powered by Neural Synth Engine
      </footer>
    </div>
  );
}
