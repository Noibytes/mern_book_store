
import React, { useEffect, useState } from 'react'

import { FaPlus } from "react-icons/fa";
import { toast, ToastContainer } from 'react-toastify';
import { addBookAPI } from '../../../services/allapis';
import useDebounce from '../../Hooks/UseDebounce';
import { generateBookAPI } from '../../../services/allapis';

function UploadBooksStatus() {

  const [bookDetails, setBookDetails] = useState({
    title: "",
    author: "",
    pages: "",
    imageURL: "",
    price: "",
    discountPrice: "",
    abstract: "",
    publisher: "",
    isbn: "",
    language: "",
    category: "",
    uploadImages: []
  })

  console.log(bookDetails)

  const [preview, setPreview] = useState('')
  const [previewList, setPreviewList] = useState([])

  const debounceTitle=useDebounce(bookDetails.title,1000)


  useEffect(()=>{
    if(debounceTitle){
      console.log('gemini api call')
      generateBookAbstract()
    }
  },[debounceTitle])


  
  // generate Book abstarct
const generateBookAbstract=async()=>{
  const result =await generateBookAPI(debounceTitle)
  console.log(result);
  setBookDetails({ ...bookDetails, abstract: result.data.content})
}

  // imageupload
  const handleImageUpload = (e) => {

    const imgFile = e.target.files[0]

    if (imgFile && previewList.length < 3) {

      const uploadImageArray = [...bookDetails.uploadImages]

      uploadImageArray.push(imgFile)

      setBookDetails({
        ...bookDetails,
        uploadImages: uploadImageArray
      })

      const url = URL.createObjectURL(imgFile)

      setPreview(url)

      setPreviewList([...previewList, url])
    }

    e.target.value = ''
  }


  // resetform
  const handleReset = () => {

    setBookDetails({
      title: "",
      author: "",
      pages: "",
      imageURL: "",
      price: "",
      discountPrice: "",
      abstract: "",
      publisher: "",
      isbn: "",
      language: "",
      category: "",
      uploadImages: []
    })

    setPreview("")
    setPreviewList([])
  }


  // uploadBook
  const handleAddBook = async () => {

    const {
      title,
      author,
      pages,
      imageURL,
      price,
      discountPrice,
      abstract,
      publisher,
      isbn,
      language,
      category,
      uploadImages
    } = bookDetails


    if (
      !title ||
      !author ||
      !pages ||
      !imageURL ||
      !price ||
      !discountPrice ||
      !abstract ||
      !publisher ||
      !isbn ||
      !language ||
      !category ||
      uploadImages.length === 0
    ) {

      toast.info("please fill missing fields")

    } else {

      // api call
      const reqBody = new FormData()

      for (let key in bookDetails) {

        if (key !== "uploadImages") {

          if (key === "discountPrice") {
            reqBody.append("discountPrice", bookDetails[key])
          } else {
            reqBody.append(key, bookDetails[key])
          }

        } else {

          bookDetails.uploadImages.forEach(imgFile => {

            reqBody.append("uploadImages", imgFile)

          })

        }
      }

      try {

        const result = await addBookAPI(reqBody)

        console.log(result)

        if (result.status === 201) {

          toast.success('book uploaded')

          handleReset()

        } else {

          toast.error("Something went wrong")

        }

      } catch (error) {

        console.log(error)

        toast.error(error.response?.data?.message || "Book upload failed")

      }

    }

  }








  return (
    <>
      <div className='p-10 my-20 mx-5 bg-gray-200'>

        <h1 className='text-center text-3xl font-medium'>Upload Book Details</h1>

        <div className="md:grid grid-cols-2 mt-10 w-full">

          <div className='mb-3'>
            <input type="text" placeholder='Book Title' className='w-full p-2 rounded bg-white'
              value={bookDetails.title} onChange={e => setBookDetails({ ...bookDetails, title: e.target.value })} />
          </div>

          <div className='mb-3'>
            <input type="text" placeholder='Author' className='w-full p-2 rounded bg-white'
              value={bookDetails.author} onChange={e => setBookDetails({ ...bookDetails, author: e.target.value })} />
          </div>

          <div className='mb-3'>
            <input type="text" placeholder='Book Cover Image URL' className='w-full p-2 rounded bg-white'
              value={bookDetails.imageURL} onChange={e => setBookDetails({ ...bookDetails, imageURL: e.target.value })} />
          </div>

          <div className='mb-3'>
            <input type="text" placeholder='Total Pages' className='w-full p-2 rounded bg-white'
              value={bookDetails.pages} onChange={e => setBookDetails({ ...bookDetails, pages: e.target.value })} />
          </div>

          <div className='mb-3'>
            <input type="text" placeholder='Original Price' className='w-full p-2 rounded bg-white'
              value={bookDetails.price} onChange={e => setBookDetails({ ...bookDetails, price: e.target.value })} />
          </div>

          <div className='mb-3'>
            <input type="text" placeholder='Discount Price' className='w-full p-2 rounded bg-white'
              value={bookDetails.discountPrice} onChange={e => setBookDetails({ ...bookDetails, discountPrice: e.target.value })} />
          </div>

          <div className='mb-3'>
            <textarea placeholder='Abstract' rows={5} className='w-full p-2 rounded bg-white'
              value={bookDetails.abstract} onChange={e => setBookDetails({ ...bookDetails, abstract: e.target.value })} />
          </div>

          <div className='mb-3'>
            <input type="text" placeholder='Publisher' className='w-full p-2 rounded bg-white'
              value={bookDetails.publisher} onChange={e => setBookDetails({ ...bookDetails, publisher: e.target.value })} />
          </div>

          <div className='mb-3'>
            <input type="text" placeholder='ISBN' className='w-full p-2 rounded bg-white'
              value={bookDetails.isbn} onChange={e => setBookDetails({ ...bookDetails, isbn: e.target.value })} />
          </div>

          <div className='mb-3'>
            <input type="text" placeholder='Language' className='w-full p-2 rounded bg-white'
              value={bookDetails.language} onChange={e => setBookDetails({ ...bookDetails, language: e.target.value })} />
          </div>

          <div className='mb-3'>
            <input type="text" placeholder='Category' className='w-full p-2 rounded bg-white'
              value={bookDetails.category} onChange={e => setBookDetails({ ...bookDetails, category: e.target.value })} />
          </div>

          {/* upload book image */}
          <div className='mb-3 flex justify-center items-center mt-10'>

            <label htmlFor='bookImages'>

              <input type='file' id='bookImages' hidden onChange={e => handleImageUpload(e)} />

              <img
                width={'200px'}
                height={'200px'}
                src={preview ? preview : "https://static.vecteezy.com/system/resources/previews/021/344/211/non_2x/file-upload-icon-for-your-website-mobile-presentation-and-logo-design-free-vector.jpg"}
                alt="book file not found"
              />

            </label>

          </div>

          {/* display uploaded images */}

          {preview &&
            <div className='flex justify-center items-center'>

              {previewList.map((imageURL, index) => {
                return (
                  <img src={imageURL} alt="book image not found" key={`${imageURL}-${index}`} width={'70px'} height={'70px'} className='mx-2' />
                )
              })}

              {
                previewList.length < 3 &&
                <label htmlFor='bookupload'>

                  <input type='file' id='bookupload' hidden onChange={e => handleImageUpload(e)} />

                  <FaPlus className="text-3xl ms-2" />

                </label>
              }

            </div>
          }

        </div>

        {/* reset & add button */}
        <div className="flex md:justify-end justify-center w-full p-3 mt-8">

          <button className="bg-gray-600 text-white py-2 px-3 rounded hover:text-gray-600 hover:bg-white" onClick={handleReset}>
            RESET
          </button>

          <button className="bg-blue-600 text-white py-2 px-3 rounded ms-5 hover:text-blue-600 hover:bg-white" onClick={handleAddBook}>
            ADD BOOK DETAILS
          </button>

        </div>

        {/* toaster */}

        <ToastContainer position='top-right' autoClose={300} theme='colored' />

      </div>
    </>
  )
}

export default UploadBooksStatus
