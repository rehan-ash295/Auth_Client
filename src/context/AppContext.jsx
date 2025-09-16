import axios from "axios";
import { useEffect } from "react";
import { createContext, useState } from "react";
import { toast } from "react-toastify";


const Context = createContext();


const Appcontext = (props) => {
    axios.defaults.withCredentials=true;
    const [isLoggedin, setloggedin] = useState(false);
    const [userDataNew, setuserData] = useState(false)
    const backendUrl = import.meta.env.VITE_BACKEND_URL


    useEffect(() => {
        const isUserAuth = async() => {
            try {
                const {data} = await axios.get(backendUrl + "/api/auth/is-auth");
                if (data.success) {
                    setloggedin(true)
                    getUserData()

                }

            } catch (error) {

                console.error("Auth check failed:");


            }

        }

        isUserAuth();

    }, [])

    const getUserData = async () => {
        try {

            const { data } = await axios.get(backendUrl + "/api/user/data");
            data.success ? setuserData(data.userData) : toast.error(data.message)

        } catch (error) {
            toast.error(error.message)

        }
    }


    const value = {
        backendUrl,
        isLoggedin, setloggedin,
        userDataNew, setuserData,
        getUserData

    }
    return (
        <Context.Provider value={value}>
            {props.children}

        </Context.Provider>

    )



}

export default Appcontext
export { Context };