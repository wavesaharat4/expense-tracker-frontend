import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { type AppDispatch } from "../store";
import {
  selectFilteredExpenses,
  deleteExpense,
  selectStatus,
  fetchExpenses,
  type Expense,
} from "../store/expenseSlice";

interface Props {
  onEdit: (item: Expense) => void;
}

const ITEMS_PER_PAGE = 10;

const ExpenseList: React.FC<Props> = ({ onEdit }) => {
  const dispatch = useDispatch<AppDispatch>();
  const allItems = useSelector(selectFilteredExpenses);
  const status = useSelector(selectStatus);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // โหลดข้อมูล 
  useEffect(() => {
    dispatch(fetchExpenses());
  }, [dispatch]);

  // รีเซ็ตหน้าเมื่อข้อมูลเปลี่ยน
  useEffect(() => {
    setCurrentPage(1);
  }, [allItems.length]);

  const totalPages = Math.ceil(allItems.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = allItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  const confirmDelete = () => {
    if (deleteId) {
      dispatch(deleteExpense(deleteId));
      setDeleteId(null); // ปิด Modal หลังจากลบเสร็จ
    }
  };

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  if (status === "loading") {
    return (
      <div className="text-center p-10 text-gray-500">กำลังโหลดข้อมูล...</div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">รายการย้อนหลัง</h2>
        <span className="text-sm text-gray-500">
          ทั้งหมด {allItems.length} รายการ
        </span>
      </div>

      {allItems.length === 0 ? (
        <p className="text-gray-400 text-center py-10">ไม่มีข้อมูล</p>
      ) : (
        <>
          <div className="space-y-3 min-h-[300px]">
            {currentItems.map((item) => (
              <div
                key={item._id}
                className="flex justify-between items-center rounded-xl px-3 py-2 hover:bg-indigo-50/60 transition"
              >
                <div>
                  <p className="font-semibold text-gray-800">{item.title}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(item.date).toLocaleDateString("th-TH")} •{" "}
                    <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-[10px]">
                      {item.category}
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-red-500 mr-2">
                    - ฿{item.amount.toLocaleString()}
                  </span>

                  <button
                    onClick={() => onEdit(item)}
                    className="text-indigo-500 hover:text-indigo-700 text-sm font-medium px-2 py-1 rounded-lg hover:bg-indigo-100 transition"
                  >
                    แก้ไข
                  </button>

                  <button
                    onClick={() => item._id && setDeleteId(item._id)}
                    className="text-rose-400 hover:text-rose-600 text-sm font-medium px-2 py-1 rounded-lg hover:bg-rose-100 transition"
                  >
                    ลบ
                  </button>
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-6 pt-4 border-t border-gray-100">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className={`p-2 rounded-full border ${currentPage === 1 ? "text-gray-300 border-gray-200" : "text-gray-600 border-gray-300 hover:bg-gray-100"}`}
              >
                ก่อนหน้า
              </button>
              <span className="text-sm font-medium text-gray-600">
                หน้า {currentPage} จาก {totalPages}
              </span>
              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`p-2 rounded-full border ${currentPage === totalPages ? "text-gray-300 border-gray-200" : "text-gray-600 border-gray-300 hover:bg-gray-100"}`}
              >
                ถัดไป
              </button>
            </div>
          )}
          
          {deleteId && (
        <div className="fixed inset-0 z-[99] flex items-center justify-center p-4 bg-slate-900/50  transition-opacity">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm transform transition-all scale-100">
            <div className="flex flex-col items-center text-center">
              <h3 className="text-lg font-bold text-slate-800">ยืนยันการลบ?</h3>
              <p className="text-sm text-slate-500 mt-2 mb-6">
                คุณแน่ใจหรือไม่ที่จะลบรายการนี้? <br/> ข้อมูลจะไม่สามารถกู้คืนกลับมาได้
              </p>
              
              <div className="flex gap-3 w-full">
                <button 
                  onClick={() => setDeleteId(null)}
                  className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 font-semibold rounded-xl hover:bg-slate-200 transition"
                >
                  ยกเลิก
                </button>
                <button 
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-2.5 bg-red-500 text-white font-semibold rounded-xl hover:bg-red-600 shadow-lg shadow-red-500/30 transition"
                >
                  ลบรายการ
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
        </>
      )}
    </div>
  );
};

export default ExpenseList;
