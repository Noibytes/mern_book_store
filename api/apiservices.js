import axiosInstance from "./axiosInstance"

const apiService = async(httpMethod,url,reqBody,reqHeader)=>{
    const reqconfig={
        method:httpMethod,
        url,
        data:reqBody,
        headers:reqHeader
    }
    try{
        const response=await axiosInstance(reqconfig)
        return response
    } catch(err){
        console.log(err)
        return err
    }
}

export default apiService