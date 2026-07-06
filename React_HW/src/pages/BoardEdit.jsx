import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

function BoardEdit({boardList, setBoardList}) {

    const { id } = useParams();

    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [writer, setWriter] = useState("");
    const [password, setPassword] = useState("");
    const [msg, setMsg] = useState("");

    const board = boardList.find(
        (item) => item.no == id
    );

    useEffect(() => {

    if (board) {

        setTitle(board.title);
        setWriter(board.writer);
        setPassword(board.password);
        setMsg(board.msg);

        }

    }, [board]);

    if (!board) {
    return <h2>로딩중...</h2>;
    }

    return (

        <div className="board_wrap">

            {/* 제목 */}
            <div className="board_title">
                <h2>자유 게시판 - 게시글 수정</h2>
                <p>자유롭게 게시글을 작성하며 이야기를 나누세요.</p>
            </div>

            <div className="board_write_wrap">

                <form
                    onSubmit={(e) => {

                        e.preventDefault();

                        const updateList = boardList.map((item) => {

                            if (item.no == id) {

                                return {

                                    ...item,

                                    title: title,
                                    writer: writer,
                                    password: password,
                                    msg: msg

                                };

                            }

                            return item;

                        });

                        setBoardList(updateList);

                        alert("수정되었습니다.");

                        navigate(`/view/${id}`);

                    }}
                >

                    <div className="board_write">

                        {/* 제목 */}
                        <div className="title">

                            <div className="col_label">
                                제목
                            </div>

                            <div className="col_input">
                                <input
                                    type="text"
                                    placeholder="제목 입력"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                />
                            </div>

                        </div>

                        {/* 글쓴이 / 비밀번호 */}
                        <div className="info">

                            <div className="writer">

                                <div className="col_label">
                                    글쓴이
                                </div>

                                <div className="col_input">
                                    <input
                                        type="text"
                                        placeholder="글쓴이 입력"
                                        value={writer}
                                        onChange={(e) => setWriter(e.target.value)}
                                    />
                                </div>

                            </div>

                            <div className="password">

                                <div className="col_label">
                                    비밀번호
                                </div>

                                <div className="col_input">
                                    <input
                                        type="password"
                                        placeholder="비밀번호 입력"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>

                            </div>

                        </div>

                        {/* 내용 */}
                        <div className="content">

                            <textarea
                                placeholder="내용 입력"
                                value={msg}
                                onChange={(e) => setMsg(e.target.value)}
                            ></textarea>

                        </div>

                    </div>

                    <div className="btn_wrap">

                        <input
                            type="submit"
                            value="수정완료"
                        />

                        <Link to={`/view/${id}`}>
                            취소
                        </Link>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default BoardEdit;