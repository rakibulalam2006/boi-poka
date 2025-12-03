import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../Pages/Root/Root';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import Home from './Home/Home';
import About from '../Pages/About/About';
import BookDetails from '../Pages/BookDetails/BookDetails';
import ReadList from '../Pages/ReadList/ReadList';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement:<ErrorPage />,
    children: [
      {
        index:true,
        loader:()=>fetch('booksData.json'),
        Component:Home
      },
      {
        path:"/",
        Component:Home
      },
      {
        path:'about',
        Component:About
      },
      {
        path:'readList',
        loader:()=>fetch('booksData.json'),
        Component:ReadList
      },
      {
        path:'/bookDetails/:id',
        loader:()=>fetch('./booksData.json'),
        Component:BookDetails
      }
    ]
  },
]);