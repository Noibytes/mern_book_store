import apiService from "../api/apiservices";

//registerAPI : called by auth component when register button clicked

export const registerAPI = async(userData)=>{
    return await apiService("POST",'/register',userData)
}
//login API : called by auth component when login button clicked

export const loginAPI=async(userData)=>{
    return await apiService("POST",'/login',userData)
}


//googlelogin API : called by auth component when googlelogin button clicked

export const googleLoginAPI=async(userData)=>{
    return await apiService("POST",'google-login',userData)}



// updateuserAPi=called by edit component when update button clicked

    export const updateUserAPI=async(userId,userData)=>{
return await apiService("PUT",`/edit-user/${userId}`,userData)
}


// addBookAPI = called by uploadBook component when upload button clicked

export const addBookAPI = async (bookDetails) => {
    return await apiService("POST", "/books", bookDetails)
}

// homebooksAPI=called by home components when component loaded

export const homeBooksAPI=async()=>{
    return await apiService("GET","/home-books",{})
}

//bookspageAPi - called by books component when  component loaded
export const bookspageAPI=async(searchKey)=>{
    return await apiService("GET",`/all-books?search=${searchKey}`,{})
}
// getUserBooksApi=called by bookstatus coponent when component loaded
export const getUserBooksAPI=async()=>{
    return await apiService("GET", `/user-books`,{})
}


// getUserPurchaseBooksAPI = called by purchaseBook component when component loaded
export const getUserPurchaseBooksAPI = async () => {
  return await apiService("GET", "/bought-books", {})
}


// removeBooksAPI = called by bookstatus component when delete button clicked
export const removeBooksAPI = async (bookId) => {
  return await apiService("DELETE", `/books/${bookId}`, {})
}

// viewBookAPI

export const viewBookAPI = async (id) => {
    return await apiService("GET", `/view-book/${id}`, {})
}

// updateAdminAPI= called by admin settings component when update button clicked

export const updateAdminAPI = async (adminId, adminData) => {
  return await apiService("PUT", `/profile/${adminId}`, adminData)
}
// getAllBooksAPI -called by admin resources components when components loaded
export const getAllBooksAPI = async () => {
  return await apiService("GET", `/books-list`, {})
}
// getAllUsersAPI -called by admin resources components when components loaded
export const getAllUsersAPI = async () => {
  return await apiService("GET", `/users-list`, {})
}


// UpdateStatusAPI -called by admin resources components when approved button clicked
export const updateStatusAPI = async (id) => {
  return await apiService("PUT", `/status/${id}`, {})
}

// buyBookAPI-called by view component when buy button clicked
export const buyBookAPI = async (id)=>{
  return await apiService("PUT",`/books/${id}/buy`,{})
}



// generateBookAPI-called by upload book component when title typed
export const generateBookAPI = async (title)=>{
  return await apiService("POST",`/books-ai`,{title})
}


