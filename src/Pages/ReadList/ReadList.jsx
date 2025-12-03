import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoredBook } from "../../utility/addToDB";
import Book from "../book/Book";
import { MapPin, StickyNote, Users } from "lucide-react";

const ReadList = () => {
  const data = useLoaderData();
  // console.log(data);
  const [readList, setReadList] = useState([]);

  const [sort, setSort] = useState("");// sorted

  useEffect(() => {
    const storedBookData = getStoredBook();
    // console.log(storedBookData)
    const ConverTedStoredBooks = storedBookData.map((id) => parseInt(id));
    // console.log(ConverTedStoredBooks)
    const myReadList = data.filter((book) =>
      ConverTedStoredBooks.includes(book.bookId)
    );
    // console.log(myReadList)
    setReadList (myReadList)
  },[data]);

  const handleSort = (type) => {
    setSort(type);
    if(type === "Pages"){
      const sortByPage = [...readList].sort((a,b) => a.totalPages - b.totalPages) ;
      setReadList(sortByPage)
      console.log(sortByPage)
    }
    if(type === "Rating") {
      const sortedByRating = [...readList].sort((a,b) =>a.rating - b.rating);
      setReadList(sortedByRating); 
    }

  };
  return (
    <div>
      <details className="dropdown">
        <summary className="btn m-1">Sort by : {sort?sort:""}</summary>
        <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
          <li>
            <a onClick={() =>handleSort("Pages")}>Pages</a>
          </li>
          <li>
            <a onClick={() =>handleSort("Rating")}>Rating</a>
          </li>
        </ul>
      </details>
      <Tabs>
        <TabList>
          <Tab>Read Book List</Tab>
          <Tab>My Wish List</Tab>
        </TabList>
        <TabPanel>
          <h2>Book i read {readList.length}</h2>
          {readList.map((b) => (
            <div className="mt-6 ">
              <div className="card flex-col  lg:flex-row card-side bg-base-100 border border-gray-300 shadow-sm">
                <figure className="max-w-56 max-h-56 bg-gray-200 p-10 my-auto lg:ml-2 rounded-lg mx-auto">
                  <img
                    className="max-w-32 max-h-40"
                    src={b.image}
                    alt="Movie"
                  />
                </figure>
                <div className="card-body">
                  <h2 className="card-title">{b.bookName}</h2>
                  <p>By : {b.author}</p>
                  <div>
                    {/* <span className="flex gap-4 text-green-500 font-semibold">
                      {b.tags.map((tag) => (
                        <button>{tag}</button>
                      ))}
                    </span> */}
                    <div className="flex">
                      <h3 className="font-semibold">Tag</h3>
                      <span className=" text-green-500 lg:ml-10 font-semibold flex gap-2">
                        {b.tags.map((tag) => (
                          <button># {tag}</button>
                        ))}
                      </span>
                      <span className="flex gap-3 lg:ml-10 text-gray-600">
                        <MapPin /> Year of Publishing : {b.yearOfPublishing}
                      </span>
                    </div>
                    <div className="flex gap-5 text-gray-600 mt-5">
                      <span className="flex">
                        <Users /> <span> Publisher : {b.publisher}</span>
                      </span>
                      <span className="flex">
                        <StickyNote />
                        <span>Page : {b.totalPages}</span>
                      </span>
                    </div>
                    <div className="divider"></div>
                  </div>
                  <div className="card-actions">
                    <button className="btn bg-[#328EFF20] rounded-full text-[#328EFF]">
                      Category : {b.category}
                    </button>
                    <button className="btn bg-[#FFAC3320] rounded-full text-[#FFAC33]">
                      Rating : {b.rating}
                    </button>
                    <button className="btn bg-[#23BE0A] rounded-full">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </TabPanel>
        <TabPanel>
          <h2>My wish list</h2>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ReadList;
