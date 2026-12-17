import { Button } from "./components/button"
import { ThemeToggle } from "./components/theme-toggle"

function App() {
  return <div className="p-4">
    <ThemeToggle />
    <div className="flex flex-row gap-4 my-4">
      <Button size="xs">Extra Small</Button>
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon-xs">XS</Button>
      <Button size="icon-sm">SM</Button>
      <Button size="icon">X</Button>
      <Button size="icon-lg">LG</Button>
    </div>
    <div className="flex flex-row gap-4">
      <Button variant="default">Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="delete">Delete</Button>
      <Button variant="link">Link</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  </div>
}

export default App
