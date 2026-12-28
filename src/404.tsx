import { Button } from "@/components/ui/button"

function NotFound() {
  return (
    <div>
      <h1>404</h1>
      <h3>Looks like you're in the wrong place</h3>
      <h3>why not go back home?</h3>
      <Button asChild>
        <a href="/">Home</a>
      </Button>
    </div>
  )
}

export default NotFound
