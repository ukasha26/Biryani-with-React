"use client";
import { useState } from 'react';
import { initialMenu } from './MenuData';
import MenuItem from '@/components/MenuItem';

export default function BiryaniApp() {
  const [menu, setMenu] = useState(initialMenu);
  const [isFiltered, setIsFiltered] = useState(false);

  // Filter Logic
  const handleFilter = () => {
    if (isFiltered) {
      setMenu(initialMenu); // Reset to all
    } else {
      setMenu(initialMenu.filter(item => !item.isSpicy)); // Only non-spicy
    }
    setIsFiltered(!isFiltered);
  };

  return (
    <main className="max-w-md mx-auto p-6 min-h-screen bg-white shadow-2xl mt-12 rounded-[2.5rem] border border-slate-100">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-black text-orange-600 italic">BIRYANI JOINT</h1>
        <p className="text-slate-400 text-sm">Real-time Data Filtering</p>
      </div>

      {/* Filter Button */}
      <button 
        onClick={handleFilter}
        className={`w-full py-4 rounded-2xl font-black mb-10 transition-all active:scale-95 shadow-lg
          ${isFiltered ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-800'}`}
      >
        {isFiltered ? "SHOW ALL ITEMS" : "SHOW NON-SPICY ONLY 🍃"}
      </button>

      {/* .map() loop with unique key */}
      <div className="pb-10">
        {menu.map((food) => (
          <MenuItem key={food.id} item={food} />
        ))}
      </div>
    </main>
  );
}