"use client";

import { useState } from "react";

const inventory = [
    { id: "1", name: "Albumin Reagent", category: "Reagents", stock: "2", unit: "Kits", status: "Low Stock" },
    { id: "2", name: "Blood Collection Tubes", category: "Consumables", stock: "150", unit: "Pcs", status: "In Stock" },
    { id: "3", name: "Lipase Test Kit", category: "Reagents", stock: "1", unit: "Kits", status: "Out of Stock" },
    { id: "4", name: "Cotton Swabs", category: "Consumables", stock: "500", unit: "Pcs", status: "In Stock" },
    { id: "5", name: "Urine Containers", category: "Consumables", stock: "45", unit: "Pcs", status: "Low Stock" },
];

export default function LabInventoryPage() {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredInventory = inventory.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex flex-col gap-8 pb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Inventory Management</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg max-w-2xl font-medium">Track reagents, consumables, and lab equipment stocks.</p>
                </div>
                <button className="bg-primary hover:bg-blue-600 text-white px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98] flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">add</span>
                    Add Item
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-[#1a2636] p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Total Categories</p>
                    <p className="text-3xl font-black">12</p>
                </div>
                <div className="bg-white dark:bg-[#1a2636] p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Low Stock Items</p>
                    <p className="text-3xl font-black text-orange-500">3</p>
                </div>
                <div className="bg-white dark:bg-[#1a2636] p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Out of Stock</p>
                    <p className="text-3xl font-black text-red-500">1</p>
                </div>
            </div>

            <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center sm:flex-row flex-col gap-4">
                    <div className="relative w-full sm:w-80 group">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
                        <input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full h-12 pl-12 pr-4 bg-slate-50 dark:bg-slate-900 border-transparent rounded-2xl text-xs font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all"
                            placeholder="Search inventory..."
                        />
                    </div>
                    <button className="flex items-center gap-2 text-primary font-black uppercase text-[10px] tracking-widest hover:underline">
                        <span className="material-symbols-outlined text-sm">history</span>
                        Stock History
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-50 dark:border-slate-800 text-[10px] uppercase font-black text-slate-400 tracking-widest">
                                <th className="px-8 py-6">Item Name</th>
                                <th className="px-8 py-6">Category</th>
                                <th className="px-8 py-6">In Stock</th>
                                <th className="px-8 py-6">Status</th>
                                <th className="px-8 py-6">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                            {filteredInventory.map(item => (
                                <tr key={item.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                    <td className="px-8 py-6">
                                        <p className="text-sm font-black text-text-main dark:text-white">{item.name}</p>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="px-3 py-1 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-[10px] font-bold text-slate-400">
                                            {item.category}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <p className="text-sm font-black text-text-main dark:text-white">{item.stock} <span className="text-xs text-slate-400 font-bold">{item.unit}</span></p>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className={`inline-flex items-center px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${item.status === 'In Stock' ? 'bg-emerald-50 text-emerald-600' :
                                                item.status === 'Low Stock' ? 'bg-orange-50 text-orange-600' : 'bg-red-50 text-red-600'
                                            }`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex gap-2">
                                            <button title="Restock" className="size-10 rounded-xl bg-primary/5 text-primary hover:bg-primary hover:text-white flex items-center justify-center transition-all">
                                                <span className="material-symbols-outlined text-lg">add_box</span>
                                            </button>
                                            <button title="Edit" className="size-10 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-text-main transition-all">
                                                <span className="material-symbols-outlined text-lg">edit</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
