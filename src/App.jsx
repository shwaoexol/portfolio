import { BrowserRouter } from "react-router-dom"
import { MusicProvider } from "./audio/MusicContext"
import NavBar from "./components/Navbar/NavBar"
import Banner from "./components/Banner/Banner"
import BottomBanner from "./components/Banner/BottomBanner"
import Contact from "./components/Contact/Contact"
import Projects from "./components/Projects/Projects"
import Skills from "./components/Skills/Skills"
import './scss/main.scss'

function App() {
 

  return (
    <>
      <BrowserRouter>
        <MusicProvider>
          <NavBar />
          <Banner />
          <Skills />
          <Projects />
          <BottomBanner/>
          <Contact />
        </MusicProvider> 
       </BrowserRouter>
    </>
  )
}

export default App
