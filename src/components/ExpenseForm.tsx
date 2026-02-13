import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { type AppDispatch } from "../store";
import { addExpense, updateExpense, type Expense } from "../store/expenseSlice";

interface Props {
  editingItem: Expense | null;
  onCancel: () => void;
}

const ExpenseForm: React.FC<Props> = ({ editingItem, onCancel }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
    date: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    if (editingItem) {
      setForm({
        title: editingItem.title,
        amount: String(editingItem.amount),
        category: editingItem.category,
        date: new Date(editingItem.date).toISOString().split("T")[0],
      });
    } else {
      setForm({
        title: "",
        amount: "",
        category: "Food",
        date: new Date().toISOString().split("T")[0],
      });
    }
  }, [editingItem]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.title || !form.amount) {
      setError("กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    setError("");

    if (editingItem) {
      dispatch(
        updateExpense({
          _id: editingItem._id,
          ...form,
          amount: Number(form.amount),
        }),
      );
      onCancel();
    } else {
      dispatch(
        addExpense({
          ...form,
          amount: Number(form.amount),
        }),
      );
    }
    setForm({
      title: "",
      amount: "",
      category: "อาหาร",
      date: new Date().toISOString().split("T")[0],
    });
  };
 
  return (
    <div
      className={`relative overflow-hidden p-6 rounded-2xl shadow-xl shadow-slate-200/50 border transition-all duration-300
      ${editingItem ? "bg-white border-orange-200 ring-4 ring-orange-50" : "bg-white border-white"}
    `}
    >
      {/* Header ของ Form */}
      <div className="flex items-center justify-between mb-6">
        <h2
          className={`text-lg font-bold flex items-center gap-2 ${editingItem ? "text-orange-600" : "text-slate-800"}`}
        >
          {editingItem ? (
            <>
              <h2 className="text-xl font-bold text-gray-800">แก้ไขรายการ</h2>
            </>
          ) : (
            <>
              <h2 className="text-xl font-bold text-gray-800">บันทึกรายจ่าย</h2>
            </>
          )}
        </h2>
        {editingItem && (
          <span className="text-xs font-semibold bg-orange-100 text-orange-600 px-2 py-1 rounded-md">
            โหมดแก้ไข
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Title Input */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1">
            ชื่อรายการ
          </label>
          <input
            type="text"
            placeholder="เช่น ค่ากาแฟ, ค่ารถไฟฟ้า..."
            className={"w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium placeholder:text-slate-400"}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Amount Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1">
              จำนวนเงิน
            </label>
            <input
              type="number"
              min="0"
              placeholder="0.00"
              className={"w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium placeholder:text-slate-400"}
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
            />
          </div>

          {/* Category Select */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1">
              หมวดหมู่
            </label>
            <select
              className={"w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 outline-none appearance-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium placeholder:text-slate-400 transition-all hover:bg-white cursor-pointer"}
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              {['อาหาร', 'เดินทาง', 'บิล/ค่าบริการ', 'ช้อปปิ้ง', 'อื่นๆ'].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Date Input */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1">
            วันที่ใช้จ่าย
          </label>
          <input
            type="date"
            className={"w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium placeholder:text-slate-400 transition-all hover:bg-white cursor-pointer"}
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
        </div>

        {/* Buttons */}
        <div className="pt-2 flex gap-3">
          <button
            type="submit"
            className={`flex-1 py-3.5 rounded-xl font-bold text-white shadow-lg transition-all transform active:scale-[0.98] 
            ${
              editingItem
                ? "bg-gradient-to-r from-orange-500 to-red-500 shadow-orange-500/30 hover:shadow-orange-500/40"
                : "bg-gradient-to-r from-indigo-600 to-violet-600 shadow-indigo-500/30 hover:shadow-indigo-500/40"
            }`}
          >
            {editingItem ? "บันทึกการแก้ไข" : "เพิ่มรายการใหม่"}
          </button>

          {editingItem && (
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-3.5 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              ยกเลิก
            </button>
          )}
        </div>
        {error && (
          <div className="text-red-500 text-sm bg-red-50 p-2 rounded-lg">
            {error}
          </div>
        )}
      </form>
    </div>
  );
};

export default ExpenseForm;
