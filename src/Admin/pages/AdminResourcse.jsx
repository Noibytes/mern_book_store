import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { getAllBooksAPI, getAllUsersAPI, updateStatusAPI } from '../../../services/allapis'
import axiosInstance from '../../../api/axiosInstance'

function AdminResourcse() {
  const [allBooks, setAllBooks] = useState([])
  const [allUsers, setAllUsers] = useState([])

  const [currentTab, setCurrentTab] = useState(1)

  const getAllBooks = async () => {
    const result = await getAllBooksAPI()
    if (result.status == 200) {
      setAllBooks(result.data)
    }
  }

  const getAllUsers = async () => {
    const result = await getAllUsersAPI()
    if (result.status == 200) {
      setAllUsers(result.data)
    }
  }

  useEffect(() => {
    if (currentTab == 2) {
      getAllUsers()
    } else {
      getAllBooks()
    }
  }, [currentTab])

  const updateBooks=async(id)=>{
    const result=await updateStatusAPI(id)
    if(result.status==200){
      getAllBooks()
    }
  }

  return (
    <>
      <AdminHeader />

      <div className='md:grid grid-cols-5 gap-2'>

        <div className='col-span-1'>
          <AdminSidebar />
        </div>

        <div className='col-span-4 p-10'>

          <h1 className='text-3xl font-bold text-center mb-10'>All Resources</h1>

          {/* tabs */}

          <div className='flex justify-center items-center my-8 front-mediyum text-lg'>

            <p
              onClick={() => setCurrentTab(1)}
              className={currentTab == 1 ? 'p-4 border-gray-200 border-1 border-t border-r rounded cursor-pointer' : 'p-4 border-gray-200 border-b rounded cursor-pointer'}
            >
              Books
            </p>

            <p
              onClick={() => setCurrentTab(2)}
              className={currentTab == 2 ? 'p-4 border-gray-200 border-1 border-t border-r rounded cursor-pointer' : 'p-4 border-gray-200 border-b rounded cursor-pointer'}
            >
              Users
            </p>

          </div>

          {/* tab contents */}

          {currentTab == 1 &&
            <div className="md:grid grid-cols-4 w-full my-5">

              {/* duplicate according to book */}

              {allBooks.length > 0 ? allBooks.map(books =>

                <div className="shadow rounded p-3 m-4 md:my-0" key={books._id}>

                  <img
                    width={'100%'}
                    height={'300px'}
                    src={books.imageURL}
                    alt="book"
                  />

                  <div className="flex flex-col justify-center items-center mt-4">

                    <h2 className="text-blue-700 font-bold text-xl">{books.author}</h2>

                    <h3 className="text-lg">{books.title}</h3>

                    <p className="font-bold text-red-500">{books.discountPrice}</p>

                    {/* approve btn/ check mark icon */}

                    {books.status != "approved" ?
                      <button onClick={()=>updateBooks(books._id)} className='bg-green-600 text-white p-2 mt-2 w-full'>
                        APPROVE
                      </button> :

                      <img
                        width={'50%'}
                        className='mt-2'
                        src="https://static.vecteezy.com/system/resources/previews/016/774/415/large_2x/green-check-mark-icon-on-transparent-background-free-png.png"
                        alt="check mark icon"
                      />
                    }

                  </div>

                </div>

              ) : <p>No books added yet...!!!</p>}

            </div>
          }

          {currentTab == 2 &&
            <div className="md:grid grid-cols-3 w-full my-5">

              {/* duplicate according to users */}

              {allUsers.length > 0 ? allUsers.map(user =>

                <div className="rounded bg-gray-200 p-2 m-2" key={user._id}>

                  <p className="text-red-500 font-bold text-md">
                    ID : {user._id}
                  </p>

                  <div className="flex mt-3 items-center">

                    <img
                      width={'80px'}
                      height={'80px'}
                      style={{ borderRadius: '50%' }}
                      src={
                        !user.profilepic
                          ? "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png"
                          : user.profilepic.startsWith("https://lh3.googleusercontent.com/")
                            ? user.profilepic
                            : `${axiosInstance.defaults.baseURL.replace(/\/$/, '')}/uploads/${user.profilepic}`
                      }
                      alt="user"
                    />

                    <div className="flex flex-col ml-3 w-full">

                      <h4 className="text-blue-400 font-bold text-md">
                        {user.username}
                      </h4>

                      <p className="text-xs">{user.email}</p>

                    </div>

                  </div>

                </div>

              ) : <p>No users registered!!!</p>}

            </div>
          }

        </div>

      </div>

    </>
  )
}

export default AdminResourcse