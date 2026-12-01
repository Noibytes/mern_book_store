
import axios from 'axios'

const axiosInstance = axios.create({
    // baseURL:"http://localhost:5000",
    baseURL: "https://mern-book-server-1.onrender.com/",
    timeout: 10000,
})

// request interceptors : Handling token by append header
axiosInstance.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem("token")
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => {
        return Promise.reject(error);
    }
)

// response interceptors: handle global/common error
axiosInstance.interceptors.response.use(
    (response) => {
        console.log("response recieved !!!!!!!!!!!!!!!!!!!!")
        return response
    },
    (error) => {
        if (error.response) {
            const status = error.response.status

            if (status == 401) {
                console.log("Unauthorized access, Redirect to login page")
            } else if (status == 404) {
                console.log("API not found")
            } else if (status == 500) {
                console.log("Something went wrong")
            }
        } else if (error.request) {
            console.log("Client error")
            console.log("No response from the server (Network issue)")
        } else {
            console.log("Error :", error.message)
        }

        return Promise.reject(error)
    }
)

export default axiosInstance