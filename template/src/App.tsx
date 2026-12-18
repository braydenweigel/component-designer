import { Button } from "./components/button"
import { Card } from "./components/card"
import { Input } from "./components/input"
import { ThemeToggle } from "./components/theme-toggle"

function App() {
  return <div className="p-4">
    <ThemeToggle />
    <Card className="my-4 w-fit">
      <p className="pb-1">Button Sizes</p>
      <div className="flex flex-row flex-wrap gap-4 mb-4">
        <Button size="xs">Extra Small</Button>
        <Button size="sm">Small</Button>
        <Button size="default">Default</Button>
        <Button size="lg">Large</Button>
        <Button size="icon-xs">XS</Button>
        <Button size="icon-sm">SM</Button>
        <Button size="icon">X</Button>
        <Button size="icon-lg">LG</Button>
      </div>
      <p className="pb-1">Button Variants</p>
      <div className="flex flex-row flex-wrap gap-4">
        <Button variant="default">Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="delete">Delete</Button>
        <Button variant="link">Link</Button>
        <Button variant="ghost">Ghost</Button>
      </div>
    </Card>
    <Card className="flex flex-row gap-2">
      <Input placeholder="Default Input"/>
      <Input variant="secondary" placeholder="Secondary Input"/>
    </Card>
  </div>
}

export default App
