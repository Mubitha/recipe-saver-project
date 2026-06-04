export default function SearchBar({ onSearch }) {
  return (
    <div className="flex justify-center mb-6">
      <input
        type="text"
        placeholder="🔎 Search recipes..."
        className="border border-pink-400 rounded-full px-4 py-2 w-1/2 focus:outline-pink-500"
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}
