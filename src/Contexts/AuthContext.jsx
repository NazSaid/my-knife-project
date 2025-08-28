import { useSharedStyle } from "antd/es/input/style";
import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext(null)


function AuthProvider({children}){
    const [auth, setAuth] = useState(true)


    const navigate = useNavigate()

    function setHome(){
        navigate("/login")
        setAuth(true)
    }
    function toHome(){
        navigate("/")
    }

return    <AuthContext.Provider value={{auth, setAuth, setHome, navigate, toHome}}>
    {children}
</AuthContext.Provider>

}



export default AuthProvider