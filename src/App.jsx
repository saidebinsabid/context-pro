import './App.css'
import AddUser from './components/AddUser'
import Content from './components/Content'
import Header from './components/Header'
import ThemeToggler from './components/ThemeToggler'
import ToogleHeader from './components/ToogleHeader'
import UserList from './components/UserList'

function App() {


  return (
    <>
    
       <div>
         <Header />
        <AddUser />
        <UserList />
       </div>

         {/* <div>
      <ToogleHeader></ToogleHeader>
      <ThemeToggler />
      <Content />
    </div> */}
    </>
  )
}

export default App
