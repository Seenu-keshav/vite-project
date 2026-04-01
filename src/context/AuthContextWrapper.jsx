import { useState } from "react"

const Authcontext = createContext();
const AuthContextWrapper = ({children}) => {

    const [user, setUser] = useState(null);
    const login = {email, password} => {
      setUser({
        name:"LadduKaju",
        image:"img2.jpg",
        email, password
      })
    }

    const login = () => {

    }
    const logout = () => {

    }

    return (
         <Authcontext.Provider value={{ user, login, logot }}>
          {children}
         </Authcontext.Provider>
    
  )
}

export default AuthContextWrapper