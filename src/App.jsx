import { BrowserRouter, Routes, Route, Link, useParams } from "react-router"
import { Users } from "./Componant/Users"
import { Home } from "./Componant/Home"
import { About } from "./Componant/About"
import { Products } from "./Componant/Products"
import { Phone } from "./Componant/Phone"
import { Television } from "./Componant/Television"

function App() {

  const ContactUs = () =>  {
    const { id } = useParams()
    console.log(id)
  }

  const PageNotFound = () => {
    return <h2>404: Not Found !!</h2>
  }

  return (
    <BrowserRouter>
    <h1>React Router Example</h1>

    <nav>
      <Link to='/' >Home</Link> | 
      <Link to='/about' >About</Link> | 
      <Link to='/user-list' >User List</Link> | 
      <Link to='/contact-us/10' >Contact Us</Link> | 
      <Link to="/products">Products</Link>
    </nav>


      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/user-list" element={<Users />} />
        <Route path="/contact-us/:id" element={<ContactUs />} />
        <Route path="*" element={<PageNotFound />} />
        <Route path="/products" element={<Products />}>
          <Route path="phone" element={<Phone />}/>
          <Route path="television" element={<Television />}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
