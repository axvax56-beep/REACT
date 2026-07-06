import { Link, useNavigate} from "react-router-dom";
import "../css/BoardWrite.css";
import { useState } from "react";

function BoardWrite({boardList, setBoardList}) {

    const navigate = useNavigate()
    const [title, setTitle] = useState("");
    const [writer, setWriter] = useState("");
    const [password, setPassword] = useState("");
    const [msg, setMsg] = useState("");

    return (

        <div className="board_wrap">

            {/* 1. 게시판 제목 영역 */}
            <div className="board_title">
                <h2>자유 게시판 - 게시글 작성</h2>
                <p>자유롭게 게시글을 작성하며 이야기를 나누세요.</p>
            </div>

            {/* form */}
            <form
                onSubmit={(e) => {

                    e.preventDefault();

                     const newBoard = {

                        no: boardList.length + 1,

                        title: title,

                        writer: writer,

                        password: password,

                        msg: msg,

                        date: "2026-07-02",

                        hits: 0

                    };

                    setBoardList([

                        ...boardList,

                        newBoard

                    ]);

                    alert("등록되었습니다");

                    navigate("/")
                    
                }}
            >


                {/* 2. 게시글 작성 영역 */}
                <div className="board_write">

                    {/* 제목 */}
                    <div className="title">

                        <div className="col_label">
                            제목
                        </div>

                        <div className="col_input">
                            <input
                                type="text"
                                placeholder="제목입력"
                                value={title}
                                onChange={(e)=>setTitle(e.target.value)}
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
                                    onChange={(e)=>setWriter(e.target.value)}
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

                {/* 버튼 */}
                <div className="board_btn">

                    <input
                        type="submit"
                        value="등록"
                    />

                    <Link to="/">
                        취소
                    </Link>

                </div>

            </form>

        </div>

    );

}

export default BoardWrite;