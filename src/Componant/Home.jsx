import { useNavigate } from "react-router-dom"


export const Home = () => {
  const navigate = useNavigate()

  const goTo = () => {
    navigate('/user-list')
  }
  return (
    <>
      <div>Home</div>
      <button onClick={goTo}>Go To User</button>
    </>
    
  )
}
