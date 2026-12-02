import { useState } from 'react'
import './App.css'
import facade from './components/util/handleHttpErrors'
import { Navigate } from 'react-router';

function App() {
const [loggedIn, setLoggedIn] = useState(facade.loggedIn());

const login = (email, password) => {
  facade.login(email, password)
  .then(setLoggedIn(true))
}

const logout = () => {
  logout.then(loggedIn(false))
};

} 



export default App
