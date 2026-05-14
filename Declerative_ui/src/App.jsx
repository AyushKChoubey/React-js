import "./App.css";
import Form from "./components/Form";
import ImageLoader from "./components/ImageLoader";
import AddToCart from "./components/AddToCart";
import FAQ from "./components/FAQ";
import ThemeToggle from "./components/ThemeToggle";
import Search from "./components/Search";

function App() {
  return (
    <>
      <Form />
      <h3 style={{ textAlign: 'center' }}>Image Loader Demo</h3>
      <ImageLoader src="https://picsum.photos/1200/1200" alt="Demo" />

      <div style={{ textAlign: 'center', marginTop: 20 }}>
        <h3>Add To Cart Demo</h3>
        <AddToCart />
      </div>

      <div style={{ maxWidth: 720, margin: '2rem auto' }}>
        <h3 style={{ textAlign: 'center' }}>FAQ</h3>
        <FAQ
          question="What is declarative UI?"
          answer="Declarative UI describes what the UI should look like for a given state, instead of the step-by-step instructions to change it. React components render declaratively based on state."
        />
        <FAQ
          question="How does this FAQ work?"
          answer="Click the question to toggle the answer. The component uses a single useState boolean to track collapsed/expanded state."
        />

        <div style={{ marginTop: 20, textAlign: 'center' }}>
          <h3>Theme Toggle</h3>
          <ThemeToggle />
        </div>
        
        <div style={{ marginTop: 28 }}>
          <h3 style={{ textAlign: 'center' }}>Search Demo</h3>
          <Search />
        </div>
      </div>
    </>
  );
}

export default App;
