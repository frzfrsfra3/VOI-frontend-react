// في components/articles/SortDropdown.tsx

'use client';

import { useRouter, useSearchParams } from 'next/navigation';

interface SortDropdownProps {
  selectedSort: string;
}

export default function SortDropdown({ selectedSort }: SortDropdownProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const sortOptions = [
    { value: 'latest', label: 'Latest' },
    { value: 'oldest', label: 'Oldest' },
    { value: 'popular', label: 'Most Popular' },
  ];

  const handleSortChange = (sortValue: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('sort', sortValue);
    params.set('page', '1'); // إعادة تعيين الصفحة
    router.push(`/?${params.toString()}`);
  };

  return (
    <div className="flex-1">
      <label htmlFor="sort" className="block text-sm font-medium text-gray-700 mb-2">
        Sort By
      </label>
      <select
        id="sort"
        value={selectedSort}
        onChange={(e) => handleSortChange(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}