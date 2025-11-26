import React from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { HOSPITAL_BAG_CHECKLIST } from '../constants';
import type { ChecklistItem } from '../types';

const Checklist: React.FC = () => {
    const initialItems: ChecklistItem[] = HOSPITAL_BAG_CHECKLIST.map(item => ({ ...item, checked: false }));
    const [items, setItems] = useLocalStorage<ChecklistItem[]>('checklistItems', initialItems);

    const toggleItem = (id: number) => {
        setItems(items.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
    };
    
    const checkedCount = items.filter(item => item.checked).length;
    const totalCount = items.length;
    const progress = totalCount > 0 ? (checkedCount / totalCount) * 100 : 0;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-teal-300">Hospital Bag Checklist</h1>
            <p className="text-gray-300">A handy checklist of essential items to pack for your hospital stay.</p>
            
            <div className="bg-slate-800 p-4 rounded-xl shadow-md border border-slate-700">
                <div className="mb-4">
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-teal-400">Packing Progress</span>
                        <span className="text-sm font-medium text-teal-400">{checkedCount} / {totalCount} items</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2.5">
                        <div className="bg-pink-600 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
                    </div>
                </div>

                <ul className="space-y-3">
                    {items.map(item => (
                        <li key={item.id} onClick={() => toggleItem(item.id)} className="flex items-center p-3 bg-slate-700/50 rounded-lg cursor-pointer hover:bg-slate-700 transition-colors">
                            <div className="h-5 w-5 rounded border-2 border-gray-400 flex-shrink-0 flex items-center justify-center">
                               {item.checked && <div className="w-3 h-3 bg-teal-400 rounded-sm"></div>}
                            </div>
                            <span className={`ml-3 text-gray-300 ${item.checked ? 'line-through text-gray-500' : ''}`}>
                                {item.text}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default Checklist;