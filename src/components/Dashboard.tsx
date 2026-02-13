import React from 'react';
import { useSelector } from 'react-redux';
import { selectFilteredExpenses } from '../store/expenseSlice';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];
const CATEGORIES = ['อาหาร', 'เดินทาง', 'บิล/ค่าบริการ', 'ช้อปปิ้ง', 'อื่นๆ'];

const Dashboard: React.FC = () => {
  const items = useSelector(selectFilteredExpenses);

  const totalAmount = items.reduce((sum, item) => sum + item.amount, 0);

  const chartData = CATEGORIES.map(category => {
    const value = items
      .filter(item => item.category === category)
      .reduce((sum, item) => sum + item.amount, 0);
    return { name: category, value };
  }).filter(item => item.value > 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      
      {/* การ์ดสรุปยอดเงิน */}
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg flex flex-col justify-between">
        <div>
          <h3 className="text-indigo-100 font-medium text-lg">ยอดใช้จ่ายรวม</h3>
          <h2 className="text-4xl font-bold mt-2">฿ {totalAmount.toLocaleString()}</h2>
        </div>
        <div className="mt-4">
          <p className="text-sm opacity-80">จำนวนรายการทั้งหมด</p>
          <p className="text-xl font-semibold">{items.length} รายการ</p>
        </div>
      </div>

      {/* กราฟวงกลม */}
      <div className="bg-white rounded-2xl p-4 shadow-lg flex flex-col items-center justify-center min-h-[250px]">
        <h3 className="text-gray-600 font-semibold mb-2 self-start pl-2">สัดส่วนค่าใช้จ่าย</h3>
        
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {chartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: any) => `฿${Number(value).toLocaleString()}`} />
              <Legend verticalAlign="bottom" height={20} iconType="circle"/>
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex flex-col items-center text-gray-400">
            <p>ไม่มีข้อมูลสำหรับแสดงกราฟ</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;