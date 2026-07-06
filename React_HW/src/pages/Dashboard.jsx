import {
    FaClipboardList,
    FaEye,
    FaUsers,
    FaCalendarAlt
} from "react-icons/fa";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Card from "../components/Card";
import BoardTable from "../components/BoardTable";
import Section from "../components/Section";

import "../css/Dashboard.css";

function Dashboard({
    boardList,
    keyword,
    setKeyword
}) {

    const recentList = [...boardList]
        .sort((a, b) => b.no - a.no)
        .slice(0, 5);

    const popularList = [...boardList]
        .sort((a, b) => b.hits - a.hits)
        .slice(0, 5);

    return (

        <div className="dashboard">

            <Header
                keyword={keyword}
                setKeyword={setKeyword}
            />

            <div className="dashboard_body">

                <Sidebar />

                <main className="dashboard_main">

                    <div className="dashboard_title">

                        <h2>대시보드</h2>

                        <p>게시판 현황을 한눈에 확인하세요.</p>

                    </div>

                    <div className="card_wrap">

                        <Card
                            title="전체 게시글"
                            value={boardList.length}
                            icon={<FaClipboardList />}
                            color="#6C63FF"
                        />

                        <Card
                            title="총 조회수"
                            value={
                                boardList.reduce(
                                    (sum, board) => sum + board.hits,
                                    0
                                )
                            }
                            icon={<FaEye />}
                            color="#3B82F6"
                        />

                        <Card
                            title="작성자 수"
                            value={
                                new Set(
                                    boardList.map(board => board.writer)
                                ).size
                            }
                            icon={<FaUsers />}
                            color="#F59E0B"
                        />

                        <Card
                            title="오늘"
                            value={new Date().toLocaleDateString()}
                            icon={<FaCalendarAlt />}
                            color="#22C55E"
                        />

                    </div>

                    <div className="board_section">

                        <Section title="최근 게시글">

                            <BoardTable
                                boardList={recentList}
                            />

                        </Section>

                        <Section title="인기 게시글">

                            <BoardTable
                                boardList={popularList}
                            />

                        </Section>

                    </div>

                    <Section title="카테고리">

                        <ul className="category_list">

                            <li>
                                <span className="purple"></span>
                                <span>전체</span>
                                <strong>{boardList.length}</strong>
                            </li>

                            <li>
                                <span className="red"></span>
                                <span>공지</span>
                                <strong>1</strong>
                            </li>

                            <li>
                                <span className="green"></span>
                                <span>질문</span>
                                <strong>1</strong>
                            </li>

                            <li>
                                <span className="orange"></span>
                                <span>자유</span>
                                <strong>2</strong>
                            </li>

                        </ul>

                    </Section>

                </main>

            </div>

        </div>

    );

}

export default Dashboard;