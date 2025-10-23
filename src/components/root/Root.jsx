import React from "react";
import { Outlet } from "react-router";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import SideNav from "../navbar/SideNav";

const Root = () => {
  return (
    <div>
      <Header></Header>
      <div>
        <SideNav></SideNav>
        <Outlet></Outlet>
      </div>

      <Footer></Footer>
    </div>
  );
};

export default Root;
