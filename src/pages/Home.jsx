import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        const raw = localStorage.getItem('quiz_history');
        if (raw) setHistory(JSON.parse(raw));
    }, []);

    return (
        <div className="container">
            <div className="header">
                <h1>Quiz</h1>
                <div className="row">
                    <Link to="/quiz" className="btn primary">
                        Запустить тест
                    </Link>
                    <Link to="/edit" className="btn">
                        Редактировать тест
                    </Link>
                </div>
            </div>

            <div className="card">
                <h2>История прохождений</h2>
                <div className="list" style={{ marginTop: 12 }}>
                    {history.length === 0 && (
                        <div className="muted">Пока нет прохождений</div>
                    )}
                    {history.map((h, idx) => (
                        <div
                            key={idx}
                            className="row item"
                            style={{ justifyContent: 'space-between' }}
                        >
                            <div className="col">
                                <div>
                                    <strong>
                                        {new Date(h.date).toLocaleString()}
                                    </strong>
                                </div>
                                <div className="muted">
                                    Вопросов: {h.total}, верных: {h.correct}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
