import { Link } from "react-router-dom";

import "../css/BoardTable.css";

function BoardTable({ boardList }) {

    return (

        <table className="board_table">

            <thead>

                <tr>

                    <th>번호</th>

                    <th>제목</th>

                    <th>글쓴이</th>

                    <th>작성일</th>

                    <th>조회수</th>

                </tr>

            </thead>

            <tbody>

                {
                    boardList.map((board) => (

                        <tr key={board.no}>

                            <td>{board.no}</td>

                            <td>

                                <Link to={`/view/${board.no}`}>
                                    {board.title}
                                </Link>

                            </td>

                            <td>{board.writer}</td>

                            <td>{board.date}</td>

                            <td>{board.hits}</td>

                        </tr>

                    ))
                }

            </tbody>

        </table>

    );

}

export default BoardTable;