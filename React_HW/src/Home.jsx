import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Home.css";

import BoardList from "./pages/BoardList";
import BoardView from "./pages/BoardView";
import BoardWrite from "./pages/BoardWrite";
import BoardEdit from "./pages/BoardEdit";
import Dashboard from "./pages/Dashboard";

function Home() {

    const [boardList, setBoardList] = useState([]);

    useEffect(() => {

        // LocalStorage에 저장된 데이터가 있으면 사용
        const savedData = localStorage.getItem("boardList");

        if (savedData) {

            setBoardList(JSON.parse(savedData));

        } else {

            // 처음 실행일 때만 json 읽기
            fetch("/boardList.json")
                .then((response) => response.json())
                .then((json) => {

                    setBoardList(json.data);

                });

        }

    }, []);

    // boardList가 변경될 때마다 LocalStorage 저장
    useEffect(() => {

        if (boardList.length > 0) {

            localStorage.setItem(

                "boardList",

                JSON.stringify(boardList)

            );

        }

    }, [boardList]);

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={
                        <Dashboard
                            boardList={boardList}
                        />
                    }
                />

                <Route
                    path="/board"
                    element={
                        <BoardList
                            boardList={boardList}
                        />
                    }
                />

                <Route
                    path="/write"
                    element={
                        <BoardWrite
                            boardList={boardList}
                            setBoardList={setBoardList}
                        />
                    }
                />

                <Route
                    path="/view/:id"
                    element={
                        <BoardView
                            boardList={boardList}
                            setBoardList={setBoardList}
                        />
                    }
                />

                <Route
                    path="/edit/:id"
                    element={
                        <BoardEdit
                            boardList={boardList}
                            setBoardList={setBoardList}
                        />
                    }
                />

            </Routes>

        </BrowserRouter>

    );

}

export default Home;