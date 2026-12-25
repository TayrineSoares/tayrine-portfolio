import { useEffect } from "react";

// Sets document.title for the current page. Every page that uses this,
// including Home, sets its own title on mount, so the title changes back
// correctly when navigating between routes.
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
