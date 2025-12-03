import React from 'react';
import Banner from '../../Components/Banner/Banner';
import Books from '../../Pages/Books/Books';
import { useLoaderData } from 'react-router';

const Home = () => {
    const data = useLoaderData();
    // console.log(data)
    return (
        <div>
             <Banner /> 
             <Books data={data}></Books>   
        </div>
    );
};

export default Home;