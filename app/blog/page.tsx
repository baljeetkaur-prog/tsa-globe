import { Suspense } from "react";
import BlogPage from "./BlogPage";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading blogs...</div>}>
      <BlogPage />
    </Suspense>
  );
}