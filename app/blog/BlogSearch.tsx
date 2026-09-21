"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiSearch } from "react-icons/fi";

export default function BlogSearch() {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState("");

  const handleSearch = () => {
    if (!searchValue.trim()) return;
 router.push(`/blog?search=${encodeURIComponent(searchValue)}`);
  };

  return (
    <div className="search-input-wrapper">
      <input
        type="text"
        placeholder="Search blogs..."
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSearch();
        }}
      />
      <FiSearch className="search-icon" onClick={handleSearch} />
    </div>
  );
}