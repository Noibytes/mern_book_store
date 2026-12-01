import React, { useEffect, useState } from 'react'
import { getUserBooksAPI } from '../../../services/allapis'
import { removeBooksAPI } from '../../../services/allapis'

function BookStatus() {
  const[uploadBooks,setUploadBooks]=useState([])

  const getUserUploadBooks = async () => {
    const result = await getUserBooksAPI()

    if (result.status == 200) {
      setUploadBooks(result.data)
    }
  }
const removeBooks=async(id)=>{
  const result=await removeBooksAPI(id)
  if(result.status==200){
     getUserUploadBooks()
  }
}


  useEffect(() => {
    getUserUploadBooks()
  }, [])

  console.log(uploadBooks);

  return (
    <>
      <div className='p-10 my-15 shadow rounded'>
        {/* duplicate uploaded books */}

        {uploadBooks.length>0?
          uploadBooks.map(books=>(
            <div className="p-5 rounded mt-4 bg-gray-100" key={books._id}>
              <div className="md:grid items-center grid-cols-[3fr_1fr]">

                <div className="px-4">
                  <h1 className='text-2xl'>{books.title}</h1>
                  <h2 className='text-xl'>{books.author}</h2>
                  <h3 className='text-lg text-blue-500'>$ {books?.discountPrice}</h3>

                  <p className='text-justify mt-5'>
                    <span className='font-semibold'>Abstract</span>
                    {books.abstract}
                  </p>

                  {/* statusimages */}

                  <div className='flex mt-3'>
                    { books.status=="pending"?<img width={'120px'} height={'120px'} src="https://png.pngtree.com/png-clipart/20230918/original/pngtree-pending-review-stamp-check-picture-image_13053786.png" alt="pending" />
:
                   books.status=="approved"? <img width={'120px'} height={'120px'} src="https://static.vecteezy.com/system/resources/previews/024/382/871/non_2x/approved-sign-symbol-icon-label-stamp-green-round-design-transparent-background-free-png.png" alt="approved" />
:
                    <img width={'120px'} height={'120px'} src="https://www.pngmart.com/files/7/Sold-PNG-Transparent.png" alt="sold" />}
                  </div>

                </div>

                <div className="px-4 mt-4 md:mt-0">
                  <img src={books.imageURL} alt="No image" className='w-full' />

                  <div className='mt-4 flex justify-end'>
                    <button onClick={()=>removeBooks(books._id)}    className='bg-red-600 text-white p-2 rounded'>Delete</button>
                  </div>

                </div>

              </div>
            </div>
          ))
          :
          <p>Nothing to display you didnt add any books yet....</p>
        }

      </div>
    </>
  )
}

export default BookStatus