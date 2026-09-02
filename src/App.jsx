import Header from "./components/layout/Header"
import Home from "./pages/Home"
import About from "./pages/About"
import Experience from "./pages/Experience"
import Projetos from "./pages/Projetos"

import Sidebar from "./components/layout/Sidebar"

function App() {

  return (
    <div>
      <Header />
      <Home />
      <About />
      <Experience />
      <Projetos />
      <Sidebar />
    </div>
  )
}

export default App
