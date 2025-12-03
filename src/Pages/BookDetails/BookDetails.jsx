import React from "react";
import { useLoaderData, useParams } from "react-router";
import { addToStoredDB } from "../../utility/addToDB";

import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { ToastContainer, toast } from 'react-toastify';

const MySwal = withReactContent(Swal);

const BookDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();
  // console.log(data)
  // console.log(typeof id)
  const singleBook = data.find((book) => book.bookId === bookId);
  // console.log(singleBook)
  // console.log(typeof id, data);
  const {
    bookName,
    image,
    author,
    category,
    review,
    tags,
    totalPages,
    publisher,
    yearOfPublishing,
    rating,
  } = singleBook || {};

  const handleMarkAsRead = (id) => {
    // Store with id
    //where to store
    // array or collection
    // if book already exist the show a alert
    // if book not exist then push in the collection or array

    // MySwal.fire({
    //   icon: "error",
    //   title: "Oops...",
    //   text: "You already clicked!",
    //   footer: '<a href="#">Why do I have this issue?</a>',
    // });

    toast("Wow so easy!");
    addToStoredDB(id);
  };

  return (
    <div className="lg:flex gap-4 justify-center items-center">
      <div className="bg-gray-300 lg:max-w-1/2 rounded-lg ">
        <img className="max-h-[600px] p-10 mx-auto" src={image} alt="" />
      </div>
      <ToastContainer />
      <div className="lg:max-w-1/2 sm:mt-3">
        <div>
          <h1 className="text-2xl font-bold">{bookName}</h1>
          <p>By : {author}</p>
        </div>
        <div className="divider"></div>
        <div>{category}</div>
        <div className="divider"></div>
        <div>
          <p>
            <span className="font-bold text-lg">Review: </span>
            {review}
          </p>
        </div>
        <div className="flex">
          <span className="font-bold m-2 text-lg">Tag</span>
          <span className="flex gap-4 text-green-500 font-semibold">
            {tags.map((tag) => (
              <button>{tag}</button>
            ))}
          </span>
        </div>
        <div className="divider"></div>
        <div>
          <p>
            Number of pages :<span className="ml-6">{totalPages}</span>
          </p>
          <p>
            Publisher :<span className="ml-6">{publisher}</span>
          </p>
          <p>
            Year of Publishing :<span className="ml-6">{yearOfPublishing}</span>
          </p>
          <p>
            Rating :<span className="ml-6">{rating}</span>
          </p>
        </div>
        <div className="flex gap-3 mt-2">
          <button
            onClick={() => handleMarkAsRead(id)}
            className="btn btn-active"
          >
            Mark as Read
          </button>
          <button className="btn btn-active bg-blue-400">
            Add To wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
