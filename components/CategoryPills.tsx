import React from 'react';

interface CategoryPillsProps {
  selectedCategory: string;
  onSelect: (category: string) => void;
}

const categories = [
  "All", "Gaming", "Music", "Live", "Technology", "Programming", 
  "Podcasts", "News", "Sports", "Comedy", "Thrillers", "Cooking",
  "Fitness", "Travel", "History", "Science"
];

const CategoryPills: React.FC<CategoryPillsProps> = ({ selectedCategory, onSelect }) => {
  return (
    <div className="flex overflow-x-auto gap-3 pb-4 px-6 pt-4 sticky top-14 bg-[#0f0f0f] z-30 custom-scrollbar border-b border-[#272727]">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat === "All" ? "general" : cat)}
          className={`
            whitespace-nowrap px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200
            ${(selectedCategory === cat || (cat === "All" && selectedCategory === "general"))
              ? "bg-white text-black" 
              : "bg-[#272727] text-white hover:bg-[#3f3f3f]"}
          `}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryPills;