import { useContext } from "react"
import Footer from "./layout/Footer"
import Header from "./layout/Header"
import Main from "./layout/Main"
import Login from "./pages/login"
import { AuthContext } from "./Contexts/AuthContext"


function App() {

  const {setHome, toHome} = useContext(AuthContext)
 window.addEventListener("keydown", function(e) {
  if (e.ctrlKey && e.key === "a") {
    e.preventDefault();
    setHome()
  }
  else{
    
  }

});


  return (
    <>
      {
        // localStorage.getItem('token') ? [] : <Login/>
      }

      <Header/>,<Main/>, <Footer/>

    </>
  )
}

export default App
