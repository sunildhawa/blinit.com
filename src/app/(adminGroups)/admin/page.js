
"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  ShoppingBag, 
  DollarSign, 
  TrendingUp, 
  Package, 
  Clock, 
  CheckCircle,
  MoreVertical
} from 'lucide-react';

const stats = [
  { label: "Total Revenue", value: "$45,285", icon: DollarSign, color: "text-emerald-600", bg: "bg-emerald-50", trend: "+12.5%" },
  { label: "Total Orders", value: "1,245", icon: ShoppingBag, color: "text-[#00A5A4]", bg: "bg-[#E6F6F6]", trend: "+8.2%" },
  { label: "New Customers", value: "348", icon: Users, color: "text-blue-600", bg: "bg-blue-50", trend: "+15.3%" },
  { label: "Active Sessions", value: "12,432", icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-50", trend: "-2.4%" },
];

const recentOrders = [
  { id: "#SW-1085", customer: "Rahul Sharma", product: "iPhone 15 Pro", amount: "$1,199", status: "Delivered", date: "2 mins ago" },
  { id: "#SW-1084", customer: "Sneha Kapoor", product: "Sony Headphones", amount: "$349", status: "Processing", date: "15 mins ago" },
  { id: "#SW-1083", customer: "Amit Patel", product: "MacBook Pro M3", amount: "$1,599", status: "Pending", date: "1 hour ago" },
  { id: "#SW-1082", customer: "Priya Das", product: "Logitech Mouse", amount: "$99", status: "Delivered", date: "3 hours ago" },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#F0F2F5] p-6 lg:p-10 font-['Quicksand']">
      
      {/* Welcome Header */}
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800">Dashboard Overview</h1>
          <p className="text-slate-500 font-medium">Welcome back, Admin! Here's what's happening today.</p>
        </div>
        <button className="bg-[#00A5A4] text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-[#00a5a4]/30 hover:scale-105 transition-transform flex items-center gap-2">
          <Package size={20} /> Generate Report
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-5"
          >
            <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={28} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
              <div className="flex items-center gap-2">
                <h3 className="text-2xl font-black text-slate-800">{stat.value}</h3>
                <span className={`text-xs font-bold ${stat.trend.startsWith('+') ? 'text-emerald-500' : 'text-red-500'}`}>
                  {stat.trend}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex justify-between items-center">
            <h2 className="text-xl font-black text-slate-800">Recent Orders</h2>
            <button className="text-[#00A5A4] font-bold text-sm hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-400 text-xs font-black uppercase">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {recentOrders.map((order, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-[#00A5A4]">{order.id}</td>
                    <td className="px-6 py-4 font-bold text-slate-700">{order.customer}</td>
                    <td className="px-6 py-4 text-slate-500 text-sm">{order.product}</td>
                    <td className="px-6 py-4 font-black text-slate-900">{order.amount}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-600' : 
                        order.status === 'Processing' ? 'bg-blue-100 text-blue-600' : 'bg-amber-100 text-amber-600'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-400 cursor-pointer hover:text-slate-900">
                      <MoreVertical size={18} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sales Activities / Quick Actions */}
        <div className="space-y-8">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <h2 className="text-xl font-black text-slate-800 mb-6">Store Analytics</h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#00A5A4]"></div>
                  <span className="text-sm font-bold text-slate-600">Electronics</span>
                </div>
                <span className="text-sm font-black text-slate-800">65%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-[#00A5A4] h-full w-[65%]"></div>
              </div>
              
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                  <span className="text-sm font-bold text-slate-600">Accessories</span>
                </div>
                <span className="text-sm font-black text-slate-800">35%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-purple-500 h-full w-[35%]"></div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#00A5A4] to-[#008d8c] rounded-3xl p-6 text-white shadow-xl shadow-[#00a5a4]/20">
            <h3 className="text-lg font-black mb-2">Grow Your Sales!</h3>
            <p className="text-white/80 text-sm mb-6 font-medium">Run a marketing campaign to increase your monthly revenue by up to 25%.</p>
            <button className="w-full bg-white text-[#00A5A4] font-black py-3 rounded-2xl text-sm uppercase tracking-widest hover:bg-slate-50 transition-colors">
              Start Campaign
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}