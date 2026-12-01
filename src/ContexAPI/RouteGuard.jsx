import React, { createContext, useEffect, useState } from 'react'

export const routeGuardContext = createContext()

function RouteGuard({ children }) {

    const [role, setRole] = useState("")
    const [authorisedUser, setAuthorisedUser] = useState(false)

    useEffect(() => {
        if (sessionStorage.getItem("token") && sessionStorage.getItem("user")) {

            const User = JSON.parse(sessionStorage.getItem("user"))

            setRole(User.role)
            setAuthorisedUser(true)
        }
    }, [])

    return (
        <>
            <routeGuardContext.Provider value={{ role, setRole, setAuthorisedUser, authorisedUser }}>
                {children}
            </routeGuardContext.Provider>
        </>
    )
}

export default RouteGuard