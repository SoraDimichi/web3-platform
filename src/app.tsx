import { QueryProvider, RouterProvider } from "./components/providers"

function App() {
  return (
    <QueryProvider>
      <RouterProvider />
    </QueryProvider>
  )
}

export default App
