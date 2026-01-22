"use client";

import { useState, useEffect } from "react";

interface InventoryItem {
    id: string;
    name: string;
    category: string;
    stock: number;
    unit: string;
    minStock: number;
}

const initialInventory: InventoryItem[] = [
    { id: "1", name: "Albumin Reagent", category: "Reagents", stock: 2, unit: "Kits", minStock: 5 },
    { id: "2", name: "Blood Collection Tubes", category: "Consumables", stock: 150, unit: "Pcs", minStock: 50 },
    { id: "3", name: "Lipase Test Kit", category: "Reagents", stock: 0, unit: "Kits", minStock: 3 },
    { id: "4", name: "Cotton Swabs", category: "Consumables", stock: 500, unit: "Pcs", minStock: 100 },
    { id: "5", name: "Urine Containers", category: "Consumables", stock: 45, unit: "Pcs", minStock: 50 },
];

export default function LabInventoryPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [inventory, setInventory] = useState<InventoryItem[]>([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
    const [formData, setFormData] = useState({
        name: "",
        category: "Reagents",
        stock: 0,
        unit: "Kits",
        minStock: 5,
    });

    useEffect(() => {
        // Load from localStorage or use initial data
        const savedInventory = localStorage.getItem("labInventory");
        if (savedInventory) {
            setInventory(JSON.parse(savedInventory));
        } else {
            setInventory(initialInventory);
            localStorage.setItem("labInventory", JSON.stringify(initialInventory));
        }
    }, []);

    const saveInventory = (newInventory: InventoryItem[]) => {
        setInventory(newInventory);
        localStorage.setItem("labInventory", JSON.stringify(newInventory));
    };

    const getStatus = (stock: number, minStock: number) => {
        if (stock === 0) return "Out of Stock";
        if (stock <= minStock) return "Low Stock";
        return "In Stock";
    };

    const handleAddItem = () => {
        if (!formData.name.trim()) {
            alert("Please enter item name");
            return;
        }

        const newItem: InventoryItem = {
            id: Date.now().toString(),
            name: formData.name,
            category: formData.category,
            stock: formData.stock,
            unit: formData.unit,
            minStock: formData.minStock,
        };

        saveInventory([...inventory, newItem]);
        setShowAddModal(false);
        resetForm();
        alert("Item added successfully!");
    };

    const handleUpdateItem = () => {
        if (!editingItem) return;

        const updated = inventory.map(item =>
            item.id === editingItem.id
                ? { ...editingItem, ...formData }
                : item
        );

        saveInventory(updated);
        setEditingItem(null);
        resetForm();
        alert("Item updated successfully!");
    };

    const handleRestock = (itemId: string) => {
        const quantity = prompt("Enter quantity to add:");
        if (!quantity || isNaN(Number(quantity))) return;

        const updated = inventory.map(item =>
            item.id === itemId
                ? { ...item, stock: item.stock + Number(quantity) }
                : item
        );

        saveInventory(updated);
        alert(`Stock updated! Added ${quantity} units.`);
    };

    const openEditModal = (item: InventoryItem) => {
        setEditingItem(item);
        setFormData({
            name: item.name,
            category: item.category,
            stock: item.stock,
            unit: item.unit,
            minStock: item.minStock,
        });
    };

    const resetForm = () => {
        setFormData({
            name: "",
            category: "Reagents",
            stock: 0,
            unit: "Kits",
            minStock: 5,
        });
    };

    const filteredInventory = inventory.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const categories = [...new Set(inventory.map(i => i.category))];
    const lowStockCount = inventory.filter(i => i.stock > 0 && i.stock <= i.minStock).length;
    const outOfStockCount = inventory.filter(i => i.stock === 0).length;

    return (
        <div className="flex flex-col gap-8 pb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Inventory Management</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg max-w-2xl font-medium">Track reagents, consumables, and lab equipment stocks.</p>
                </div>
                <button 
                    onClick={() => setShowAddModal(true)}
                    className="bg-primary hover:bg-blue-600 text-white px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98] flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">add</span>
                    Add Item
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-[#1a2636] p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Total Categories</p>
                    <p className="text-3xl font-black">{categories.length}</p>
                </div>
                <div className="bg-white dark:bg-[#1a2636] p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Low Stock Items</p>
                    <p className="text-3xl font-black text-orange-500">{lowStockCount}</p>
                </div>
                <div className="bg-white dark:bg-[#1a2636] p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Out of Stock</p>
                    <p className="text-3xl font-black text-red-500">{outOfStockCount}</p>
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
                            {filteredInventory.map(item => {
                                const status = getStatus(item.stock, item.minStock);
                                return (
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
                                            <span className={`inline-flex items-center px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                                                status === 'In Stock' ? 'bg-emerald-50 text-emerald-600' :
                                                status === 'Low Stock' ? 'bg-orange-50 text-orange-600' : 'bg-red-50 text-red-600'
                                            }`}>
                                                {status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex gap-2">
                                                <button 
                                                    onClick={() => handleRestock(item.id)}
                                                    title="Restock" 
                                                    className="size-10 rounded-xl bg-primary/5 text-primary hover:bg-primary hover:text-white flex items-center justify-center transition-all">
                                                    <span className="material-symbols-outlined text-lg">add_box</span>
                                                </button>
                                                <button 
                                                    onClick={() => openEditModal(item)}
                                                    title="Edit" 
                                                    className="size-10 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-text-main transition-all">
                                                    <span className="material-symbols-outlined text-lg">edit</span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add/Edit Modal */}
            {(showAddModal || editingItem) && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-[#1a2636] rounded-[2rem] p-8 max-w-md w-full">
                        <h2 className="text-2xl font-black mb-6">{editingItem ? "Edit Item" : "Add New Item"}</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Item Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl border-transparent focus:ring-2 focus:ring-primary outline-none"
                                    placeholder="e.g., Glucose Test Kit"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Category</label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl border-transparent focus:ring-2 focus:ring-primary outline-none"
                                >
                                    <option>Reagents</option>
                                    <option>Consumables</option>
                                    <option>Equipment</option>
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Stock</label>
                                    <input
                                        type="number"
                                        value={formData.stock}
                                        onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl border-transparent focus:ring-2 focus:ring-primary outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Unit</label>
                                    <select
                                        value={formData.unit}
                                        onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl border-transparent focus:ring-2 focus:ring-primary outline-none"
                                    >
                                        <option>Kits</option>
                                        <option>Pcs</option>
                                        <option>Bottles</option>
                                        <option>Boxes</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Min Stock Alert</label>
                                <input
                                    type="number"
                                    value={formData.minStock}
                                    onChange={(e) => setFormData({ ...formData, minStock: Number(e.target.value) })}
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl border-transparent focus:ring-2 focus:ring-primary outline-none"
                                />
                            </div>
                        </div>
                        <div className="flex gap-4 mt-8">
                            <button
                                onClick={() => {
                                    setShowAddModal(false);
                                    setEditingItem(null);
                                    resetForm();
                                }}
                                className="flex-1 py-3 rounded-xl bg-slate-100 text-slate-600 font-black text-xs uppercase tracking-widest hover:bg-slate-200"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={editingItem ? handleUpdateItem : handleAddItem}
                                className="flex-1 py-3 rounded-xl bg-primary text-white font-black text-xs uppercase tracking-widest hover:bg-blue-600"
                            >
                                {editingItem ? "Update" : "Add"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
