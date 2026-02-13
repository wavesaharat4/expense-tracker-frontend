import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setStartDate, setEndDate, setCategory, selectFilters } from '../store/expenseSlice';
import { type RootState } from '../store';

const ExpenseFilter: React.FC = () => {
  const dispatch = useDispatch();
  const { startDate, endDate, category } = useSelector((state: RootState) => selectFilters(state));

  const CATEGORIES = ['อาหาร', 'เดินทาง', 'บิล/ค่าบริการ', 'ช้อปปิ้ง', 'อื่นๆ'];
  const hasFilter = startDate || endDate || category !== 'ทั้งหมด';

  const handleReset = () => {
    dispatch(setStartDate(''));
    dispatch(setEndDate(''));
    dispatch(setCategory('ทั้งหมด'));
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg shadow-indigo-100/50 border border-indigo-50 mb-6 transition-all hover:shadow-xl">
      
      {/* Header ส่วนหัว + ปุ่ม Reset */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-gray-800">
          ตัวกรองข้อมูล
        </h2>

        {hasFilter && (
          <button 
            onClick={handleReset}
            className="text-xs font-medium text-red-500 bg-red-50 px-3 py-1.5 rounded-full hover:bg-red-100 transition-colors"
          >
            ล้างค่า
          </button>
        )}
      </div>
      
      <div className="space-y-5">
        
        {/* Dropdown หมวดหมู่ */}
        <div className="relative group">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block ml-1">หมวดหมู่</label>
          <div className="relative">
            <select 
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 outline-none appearance-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all appearance-none cursor-pointer hover:bg-white"
              value={category}
              onChange={e => dispatch(setCategory(e.target.value))}
            >
              <option value="ทั้งหมด">ทั้งหมด</option>
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        {/* ส่วนเลือกวันที่ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* วันเริ่มต้น */}
          <div className="group">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block ml-1">ตั้งแต่วันที่</label>
            <input 
              type="date" 
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all hover:bg-white cursor-pointer"
              value={startDate}
              onChange={e => dispatch(setStartDate(e.target.value))} 
            />
          </div>

          {/* วันสิ้นสุด */}
          <div className="group">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block ml-1">ถึงวันที่</label>
            <input 
              type="date" 
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all hover:bg-white cursor-pointer"
              value={endDate}
              onChange={e => dispatch(setEndDate(e.target.value))} 
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default ExpenseFilter;