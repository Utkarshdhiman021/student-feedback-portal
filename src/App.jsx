import Button from "./components/ui/Button";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center gap-4 bg-slate-100">
      <Button>Primary</Button>

      <Button variant="secondary">
        Secondary
      </Button>

      <Button variant="success">
        Success
      </Button>

      <Button variant="danger">
        Delete
      </Button>

      <Button variant="outline">
        Outline
      </Button>
    </div>
  );
}

export default App;