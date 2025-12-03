import React, { Suspense, useEffect, useState } from 'react';
import Book from '../book/Book';


const Books = ({data}) => {

    const [allBooks, setAllBooks] = useState([]);
    // useEffect(() => {
    //     fetch("booksData.json")
    //     .then(res => res.json())
    //     .then(data =>{
    //     // console.log(data)
    //     setAllBooks(data)
    // })
    // },[])
    
    // const bookPromise = fetch('./booksData.json').then(res=>res.json());

    return (
        <div>
           <h1 className='text-3xl text-center p-6'>Books</h1>
            <Suspense fallback={
            <div className='flex justify-center items-center'>
                <span className="loading loading-spinner loading-xl"></span>
            </div>}>
                {/* <Book bookPromise={bookPromise}></Book> */}
                <div className='grid grid-cols-2 lg:grid-cols-3 gap-2'>
                    {
                    data.map((singleBook) =><Book key={singleBook.bookId} singleBook={singleBook}></Book>)
                }
                </div>
            </Suspense>
        </div>
    );
};

export default Books;