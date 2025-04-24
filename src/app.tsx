import {
  QueryProvider,
  RouterProvider,
  Web3Provider,
} from "./components/providers"

function App() {
  return (
    <Web3Provider>
      <QueryProvider>
        <RouterProvider />
      </QueryProvider>
    </Web3Provider>
  )
}

export default App
