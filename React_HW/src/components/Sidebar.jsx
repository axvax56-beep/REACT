import { Link, useLocation } from "react-router-dom";

import "../css/Sidebar.css";

import {
    FaChartPie,
    FaClipboardList,
    FaHeart,
    FaCog
} from "react-icons/fa";

function Sidebar(){

    return(

        <aside className="sidebar">

            <Link to="/">
                <FaChartPie />
                Dashboard
            </Link>

            <Link to="/board">
                <FaClipboardList />
                게시판
            </Link>

            <Link to="#">
                <FaHeart />
                즐겨찾기
            </Link>

            <Link to="#">
                <FaCog />
                설정
            </Link>

        </aside>

    );

}

export default Sidebar;