import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { type AppDispatch } from './store';
import { fetchExpenses, type Expense } from './store/expenseSlice';

import ExpenseForm from './components/ExpenseForm';
import ExpenseFilter from './components/ExpenseFilter';
import Dashboard from './components/Dashboard'; // ตรวจสอบ path ให้ถูกต้อง
import ExpenseList from './components/ExpenseList';

const App: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [editingItem, setEditingItem] = useState<Expense | null>(null);

  useEffect(() => {
    dispatch(fetchExpenses());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 pb-20">
      
      {/* --- 1. Header & Navbar --- */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              โปรแกรมบันทึกค่าใช้จ่าย
            </h1>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 mt-8 space-y-8">
        
        {/* --- 2. Top Section: Dashboard Overview --- */}
        {/* ให้ Dashboard แสดงผลเต็มความกว้างด้านบน */}
        <section>
          <Dashboard />
        </section>

        {/* --- 3. Bottom Section: Main Content --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (4/12): Form & Filters (Sticky) */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <ExpenseForm 
              editingItem={editingItem} 
              onCancel={() => setEditingItem(null)}
            />
            
            {/* ย้าย Filter มาไว้ใต้ Form เพื่อให้เป็นโซน "จัดการข้อมูล" */}
            <ExpenseFilter />
          </div>

          {/* Right Column (8/12): List */}
          <div className="lg:col-span-8">
             <ExpenseList onEdit={(item) => setEditingItem(item)} />
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;