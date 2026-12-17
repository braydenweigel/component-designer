import { Button } from "./components/button"

function App() {
  return <div className="p-4">
    <div className="flex flex-row gap-4">
      <Button size="xs">Extra Small</Button>
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon-xs">XS</Button>
      <Button size="icon-sm">SM</Button>
      <Button size="icon">X</Button>
      <Button size="icon-lg">LG</Button>
    </div>
  </div>
}

export default App
