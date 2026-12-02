function App() {
  const greeting = import.meta.env.VITE_GREETING ?? 'Hello from Vercel!'

  return (
    <main style={{ fontFamily: 'sans-serif', textAlign: 'center', marginTop: '20vh' }}>
      <h1>{greeting}</h1>
      <p>Deployed by our web dev class</p>
    </main>
  )
}

export default App
