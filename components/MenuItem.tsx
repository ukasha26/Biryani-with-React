interface ItemProps {
  item: { id: number; name: string; price: number; isSpicy: boolean };
}

export default function MenuItem({ item }: ItemProps) {
  return (
    <div className={`p-5 rounded-2xl border-2 mb-4 flex justify-between items-center transition-all duration-300 shadow-sm
      ${item.isSpicy ? 'bg-red-50 border-red-100' : 'bg-emerald-50 border-emerald-100'}`}>
      
      <div>
        <h3 className="text-xl font-bold text-slate-800">
          {item.name} {item.isSpicy && "🔥"}
        </h3>
        <p className="text-slate-500 font-bold">Rs. {item.price}</p>
      </div>

      {/* Ternary Operator for Badge */}
      <div className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase
        ${item.isSpicy ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'}`}>
        {item.isSpicy ? 'Spicy' : 'Mild'}
      </div>
    </div>
  );
}