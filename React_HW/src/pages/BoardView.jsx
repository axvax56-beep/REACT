import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect } from 'react'

import "../css/BoardView.css";


function BoardView({boardList, setBoardList}) {
    
    const {id} = useParams()
    const navigate = useNavigate();
    const board = boardList.find(
    (item) => item.no == id
    );

    useEffect(() => {

    if (!board) return;

    const updateList = boardList.map((item) => {

        if (item.no == id) {

            return {

                ...item,

                hits: item.hits + 1

            };

        }

        return item;

    });

    setBoardList(updateList);

}, []);
    return (

        <div className="board_wrap">

            <div className="board_title">
                <h2>자유 게시판</h2>
                <p>자유롭게 게시글을 작성하며 이야기를 나누세요.</p>
            </div>

            <div className="board_view">

                <div className="title">
                    {board.title}
                </div>

                <div className="info">

                    <dl>
                        <dt>번호</dt>
                        <dd>{board.no}</dd>
                    </dl>

                    <dl>
                        <dt>글쓴이</dt>
                        <dd>{board.writer}</dd>
                    </dl>

                    <dl>
                        <dt>작성일</dt>
                        <dd>{board.date}</dd>
                    </dl>

                    <dl>
                        <dt>조회수</dt>
                        <dd>{board.hits}</dd>
                    </dl>

                </div>

                <div className="content">
                    {board.msg}
                </div>

            </div>

            <div className="board_btn">

                <Link to="/">
                    목록
                </Link>

                <Link to={`/edit/${board.no}`}>
                    수정
                </Link>

                <button onClick={() => {

                    const check = window.confirm("정말 삭제하시겠습니까?");

                    if (!check) {
                        return;
                    }

                    const deleteList = boardList.filter(
                        (item) => item.no != id
                    );

                    setBoardList(deleteList);

                    alert("삭제되었습니다.");

                    navigate("/");

                    }}
                >
                    삭제
                </button>
            </div>

        </div>

    );

}

export default BoardView;