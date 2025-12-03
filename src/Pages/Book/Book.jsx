import React from "react";
import { Star } from "lucide-react";
import { Link } from "react-router";
import BookDetails from "../BookDetails/BookDetails";

const Book = ({ singleBook }) => {
  // console.log(singleBook);
  // const data = use(bookPromise);
  // console.log(data)

  const { bookName, image, author, category, rating, tags, yearOfPublishing,bookId } =
    singleBook;

  return (
    <Link to={`/bookDetails/${bookId}`}>
      <div className="mt-5 max-w-[300px]">
        <div className="card shadow-md border border-[#13131326] p-3">
          <figure className="p-3 bg-gray-200 w-2/3 mx-auto">
            <img className="h-[166px]" src={image} alt="Books" />
          </figure>

          <div className=" mx-auto">
            <div className="flex gap-5 text-green-500  font-semibold">
              {tags.map((tag) => (
                <button>{tag}</button>
              ))}
            </div>
            <div className="mt-3">
              <h2 className="card-title">
                {bookName}
                <div className="badge badge-secondary">{yearOfPublishing}</div>
              </h2>
              <p>By:{author}</p>
            </div>
            <div className="border-t border-gray-500 border-dashed mt-2"></div>
            <div className="flex justify-between mt-2">
              <p>{category}</p>
              <p className="flex gap-2">
                {rating} <Star size={20} />
              </p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
