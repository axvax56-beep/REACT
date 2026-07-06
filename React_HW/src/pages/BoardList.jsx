import { Link } from "react-router-dom";
import { useState } from "react";

import "../css/BoardList.css";
import BoardTable from "../components/BoardTable";

function BoardList({ boardList }) {

    const [keyword, setKeyword] = useState("");

    const filterList = boardList.filter((board) => {

        const search = keyword.toLowerCase();

        return (

            board.title.toLowerCase().includes(search) ||

            board.writer.toLowerCase().includes(search) ||

            board.msg.toLowerCase().includes(search)

        );

    });

    return (

        <div className="board_wrap">

            <div className="board_title">

                <h2>자유게시판</h2>

                <p>

                    자유롭게 게시글을 작성하며 이야기를 나누세요.

                    [ 총 게시글 수 : {filterList.length} ]

                </p>

            </div>

            <div className="board_search">

                <input

                    type="text"

                    placeholder="제목, 작성자, 내용 검색"

                    value={keyword}

                    onChange={(e) => setKeyword(e.target.value)}

                />

            </div>

            <div className="board_list_wrap">

                {

                    filterList.length > 0 ?

                    (

                        <BoardTable

                            boardList={filterList}

                        />

                    )

                    :

                    (

                        <div className="search_empty">

                            검색 결과가 없습니다.

                        </div>

                    )

                }

            </div>

            <div className="board_btn">

                <Link to="/write">

                    글쓰기

                </Link>

            </div>

        </div>

    );

}

export default BoardList;