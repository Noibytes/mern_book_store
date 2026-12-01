import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { FaBook, FaUsers, FaUserTie } from 'react-icons/fa'

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell
} from 'recharts'

const data = [
  {
    name: 'Page A',
    uv: 4000,
    pv: 2400,
  },
  {
    name: 'Page B',
    uv: 3000,
    pv: 1398,
  },
  {
    name: 'Page C',
    uv: 2000,
    pv: 9800,
  },
  {
    name: 'Page D',
    uv: 2780,
    pv: 3908,
  },
  {
    name: 'Page E',
    uv: 1890,
    pv: 4800,
  },
  {
    name: 'Page F',
    uv: 2390,
    pv: 3800,
  },
  {
    name: 'Page G',
    uv: 3490,
    pv: 4300,
  },
]

const pieData = [
  { name: 'Approved Books', value: 60 },
  { name: 'Pending Books', value: 25 },
  { name: 'Sold Books', value: 15 }
]

const COLORS = ['#0088FE', '#FFBB28', '#00C49F']

function AdminDashboard() {
  return (
    <>
      <AdminHeader />

      <div className='md:grid grid-cols-5 gap-2'>
        <div className="col-span-1">
          <AdminSidebar />
        </div>

        <div className="col-span-4 p-10">

          {/* grid card */}
          <div className='md:grid grid-cols-3'>

            {/* card 1 */}
            <div className='md:px-5 my-5 md:my-0'>
              <div className="bg-orange-100 px-4 py-8 flex justify-center items-center text-5xl rounded">
                <FaBook />
                <div className="text-center ms-10 md:ms-5">
                  <h3 className="text-lg">Books</h3>
                  <h3 className="text-2xl">100+</h3>
                </div>
              </div>
            </div>

            {/* card 2 */}
            <div className='md:px-5 my-5 md:my-0'>
              <div className="bg-green-100 px-4 py-8 flex justify-center items-center text-5xl rounded">
                <FaUsers />
                <div className="text-center ms-10 md:ms-5">
                  <h3 className="text-lg">Users</h3>
                  <h3 className="text-2xl">100+</h3>
                </div>
              </div>
            </div>

            {/* card 3 */}
            <div className='md:px-5 my-5 md:my-0'>
              <div className="bg-blue-100 px-4 py-8 flex justify-center items-center text-5xl rounded">
                <FaUserTie />
                <div className="text-center ms-10 md:ms-5">
                  <h3 className="text-lg">Employees</h3>
                  <h3 className="text-2xl">100+</h3>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* grid chart */}
      <div className="md:grid grid-cols-2 px-5">

        {/* Book Purchase Ratio - bar chart */}
        <div>
          <h2 className="text-xl font-bold text-center my-5">
            Book Purchase Ratio
          </h2>

          <ResponsiveContainer width="100%" height={500}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis width="auto" />
              <Tooltip />
              <Legend />
              <Bar dataKey="pv" fill="#8884d8" />
              <Bar dataKey="uv" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Growth Ratio - pie chart */}
        <div>
          <h2 className="text-xl font-bold text-center my-5">
            Book Growth Ratio
          </h2>

          <ResponsiveContainer width="100%" height={500}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
                nameKey="name"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>
    </>
  )
}

export default AdminDashboard