import "../css/Header.css";

import { FaSearch } from "react-icons/fa";
import { FaBell } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Header({ keyword, setKeyword }) {

    const navigate = useNavigate();

    return (

        <header className="header">

            <div className="header_logo">

                <h2>React Board</h2>

            </div>

            <div className="header_search">

                <FaSearch className="search_icon" />

                <input
                    type="text"
                    placeholder="게시글 검색..."
                    value={keyword}
                    onChange={(e) => {

                        setKeyword(e.target.value);

                        // 입력하는 순간 게시판 목록으로 이동
                        navigate("/board");

                    }}
                />

            </div>

            <div className="header_right">

                <FaBell className="header_icon" />

                <FaUserCircle className="header_icon" />

            </div>

        </header>

    );

}

export default Header;