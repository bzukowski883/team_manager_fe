import { useEffect, useState, createContext, useRef } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
export const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [loading, setLoading] = useState(false)
    const [displayName, setDisplayName] = useState(null)
    const refreshTokenRef = useRef(null)
    const accessTokenRef = useRef(null)
    const refreshPromiseRef = useRef(null)

    /**
     * 
     * @param {string} username the display name for the user
     * @param {string} refresh the refresh token
     * @param {string} access the access token
     * @param {bool} auth whether the user is authorized or not
     */
    function setUserData(username, refresh, access, auth = true){

        console.log("RECIEVED TOKEN:", access)
        console.log("PRE ACCESSTOKEN: ", accessTokenRef.current)
        refreshTokenRef.current = refresh
        accessTokenRef.current = access
        setDisplayName(username)
        console.log("POST ACCESSTOKEN: ", accessTokenRef.current)
        setIsAuthenticated(auth)
    }

    function logout(){
        setUserData(null, null, null, false)
    }
    
    useEffect(() => {

        const requestInterceptor = axios.interceptors.request.use(
            (config) => {
                config.headers = config.headers || {};
                console.log("CONFIG RETRY:", config._retry);
                console.log("ACCESS TOKEN: ", accessTokenRef.current)
                if (
                    accessTokenRef.current &&
                    config.url !== "/api/auth/refresh" &&
                    !config._retry
                ) {
                    config.headers.Authorization =
                        `Bearer ${accessTokenRef.current}`;
                }
                return config;
            },
            (error) => Promise.reject(error)
        );

        const responseInterceptor = axios.interceptors.response.use(

            // Success
            (response) => response,

            // Error
            async (error) => {
                try{
                    const originalRequest = error.config;

                    if (!originalRequest) {
                        return Promise.reject(error)
                    }
                    
                    // Access token expired
                    if (
                        error.response?.status === 401 &&
                        !originalRequest._retry &&
                        originalRequest.url !== "/api/auth/refresh"
                    ) 
                    {
                        originalRequest._retry = true;

                        if(!refreshPromiseRef.current){
                            refreshPromiseRef.current = (async () => {

                                if (!refreshTokenRef.current) {
                                    throw new Error("No refresh token available")
                                }
                                const refreshResponse = await axios.post(
                                    "/api/auth/refresh",
                                    {},
                                    {
                                        headers: {
                                            Authorization:
                                                `Bearer ${refreshTokenRef.current}`
                                        }
                                    }
                                );

                                console.log("REFRESH RESPONSE: ", refreshResponse)
                                accessTokenRef.current = 
                                    refreshResponse.data.accesstoken;

                                refreshTokenRef.current = 
                                    refreshResponse.data.refreshtoken;

                                console.log("NEW ACCESS TOKEN!: ", accessTokenRef.current)
                                console.log("NEW REFRESH TOKEN!: ", refreshTokenRef.current)

                                return(refreshResponse.data.accesstoken)
                            })().finally(() => {
                                refreshPromiseRef.current = null
                            })
                        }
                        let accessToken = await refreshPromiseRef.current
                        originalRequest.headers.Authorization =
                            `Bearer ${accessToken}`;

                        return axios(originalRequest);
                    }
                }
                catch (refreshError) {
                    console.log("REFRESH FAILED");
                    console.log(refreshError.response?.data);

                    logout();
                    return Promise.reject(refreshError);
                }
                return Promise.reject(error);
            })

        return () => {

            axios.interceptors.request.eject(
                requestInterceptor
            );

            axios.interceptors.response.eject(
                responseInterceptor
            );
        };
    }, [])


    return (
        <AuthContext.Provider value={{
            isAuthenticated,
            displayName,
            loading,
            setUserData,
            logout
        }}>
        {children}
        </AuthContext.Provider>
    );
}