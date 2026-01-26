import FragmentLayout from "./components/FragmentLayout.jsx";
import CombinedFragment from "./components/CombinedFragment.jsx";
import Section from "./components/Section.jsx";
import ProductList from "./components/ProductList.jsx";

function App() {
  return (
    <>
      <h1>React Lab 02</h1>

      {/* Lab 2.1 */}
      <FragmentLayout />
      <CombinedFragment />

      <hr />

      {/* Lab 2.2 */}
      <Section title="Our Products">
        <ProductList />
      </Section>
    </>
  );
}

export default App;
