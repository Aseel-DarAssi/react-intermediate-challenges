import './App.css';
import Challenge01 from "./challenges/Challenge01_TotalPrice";
import Challenge02 from "./challenges/Challenge02_ControlledVsUncontrolled";
import Challenge03 from "./challenges/Challenge03_DebouncedSearch";
import Challenge04 from "./challenges/Challenge04_InfiniteCounter";
import Challenge05 from "./challenges/Challenge05_AppButton";
import Challenge06 from "./challenges/Challenge06_Accordion";
import Challenge07 from "./challenges/Challenge07_MultiStepForm";
import Challenge08 from "./challenges/Challenge08_DynamicFields";
import Challenge09 from "./challenges/Challenge09_PasswordStrength";
import Challenge10 from "./challenges/Challenge10_Toast";
import Challenge11 from "./challenges/Challenge11_CopyClipboard";
import Challenge12 from "./challenges/Challenge12_ThemeToggle";
import Challenge13 from "./challenges/Challenge13_UseEffectDeps";
import Challenge14 from "./challenges/Challenge14_AbortFetch";
import Challenge15 from "./challenges/Challenge15_SkeletonLoader";
import Challenge16 from "./challenges/Challenge16_FilterSortSearch";
import Challenge17 from "./challenges/Challenge17_KeyboardShortcut";
import Challenge18 from "./challenges/Challenge18_OptimisticUI";
import Challenge19 from "./challenges/Challenge19_PaginationURL";
import Challenge20 from "./challenges/Challenge20_useToggle";
import Challenge21 from "./challenges/Challenge21_PortalModal";
import Challenge22 from "./challenges/Challenge22_CompoundTabs";
import Challenge23 from "./challenges/Challenge23_Memoization";
import Challenge24 from "./challenges/Challenge24_DragDrop";
import Challenge25 from "./challenges/Challenge25_FileUploadPreview";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Intermediate React Code Challenges</h1>

      <section><h2>01. Total Price</h2><Challenge01 /></section><hr />
      <section><h2>02. Controlled vs Uncontrolled</h2><Challenge02 /></section><hr />
      <section><h2>03. Debounced Search</h2><Challenge03 /></section><hr />
      <section><h2>04. Infinite Counter</h2><Challenge04 /></section><hr />
      <section><h2>05. Reusable Button</h2><Challenge05 /></section><hr />
      <section><h2>06. Accordion</h2><Challenge06 /></section><hr />
      <section><h2>07. Multi Step Form</h2><Challenge07 /></section><hr />
      <section><h2>08. Dynamic Fields</h2><Challenge08 /></section><hr />
      <section><h2>09. Password Strength</h2><Challenge09 /></section><hr />
      <section><h2>10. Toast</h2><Challenge10 /></section><hr />
      <section><h2>11. Copy to Clipboard</h2><Challenge11 /></section><hr />
      <section><h2>12. Theme Toggle</h2><Challenge12 /></section><hr />
      <section><h2>13. useEffect Dependencies</h2><Challenge13 userId={1} /></section><hr />
      <section><h2>14. Abort Fetch</h2><Challenge14 query="test" /></section><hr />
      <section><h2>15. Skeleton Loader</h2><Challenge15 loading={false} /></section><hr />
      <section><h2>16. Filter + Sort + Search</h2><Challenge16 /></section><hr />
      <section><h2>17. Keyboard Shortcut</h2><Challenge17 /></section><hr />
      <section><h2>18. Optimistic UI</h2><Challenge18 /></section><hr />
      <section><h2>19. Pagination + URL</h2><Challenge19 /></section><hr />
      <section><h2>20. useToggle</h2><Challenge20 /></section><hr />
      <section><h2>21. Portal Modal</h2><Challenge21 /></section><hr />
      <section><h2>22. Compound Tabs</h2><Challenge22 /></section><hr />
      <section><h2>23. Memoization</h2><Challenge23 /></section><hr />
      <section><h2>24. Drag and Drop</h2><Challenge24 /></section><hr />
      <section><h2>25. File Upload Preview</h2><Challenge25 /></section>
    </div>
  );
}
