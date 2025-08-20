import React from 'react';
import Dashboard from '../components/Dashboard/Dashboard';

const Home = () => {
    return (
        <div>
            <h1 className=" my-4 text-3xl  font-medium">Welcome, <span className="font-bold tracking-tighter">Forsyth</span></h1>
            <Dashboard/>
        </div>
    );
};

export default Home;