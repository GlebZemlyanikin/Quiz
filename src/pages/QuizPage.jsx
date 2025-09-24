import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchQuiz } from '../lib/api';
import QuestionCard from '../components/QuestionCard';

export default function QuizPage() {
    const [quiz, setQuiz] = useState(null);
    const [error, setError] = useState(null);
    const [idx, setIdx] = useState(0);
    const [answers, setAnswers] = useState({});
    const [done, setDone] = useState(false);
    const savedRef = useRef(false);

    useEffect(() => {
        fetchQuiz()
            .then((q) => {
                try {
                    if (
                        !q ||
                        !Array.isArray(q.questions) ||
                        q.questions.length === 0
                    ) {
                        setError('Тест пуст или повреждён');
                        return;
                    }
                    setQuiz(q);
                } catch (_) {
                    setError('Не удалось обработать тест');
                }
            })
            .catch(() => setError('Не удалось загрузить тест'));
    }, []);

    const current = useMemo(() => quiz?.questions?.[idx], [quiz, idx]);

    function computeScore(qz, userAnswers) {
        return qz.questions.reduce((acc, q, i) => {
            const selected = userAnswers[i];
            const correctId = q.answers.findIndex((a) => a.isCorrect);
            return acc + (selected === correctId ? 1 : 0);
        }, 0);
    }

    useEffect(() => {
        if (!done || !quiz) return;
        if (savedRef.current) return;
        const total = quiz.questions.length;
        const correct = computeScore(quiz, answers);
        const entry = { date: Date.now(), total, correct, version: quiz.__v };
        const raw = localStorage.getItem('quiz_history');
        const list = raw ? JSON.parse(raw) : [];
        const last = list[0];
        if (
            !last ||
            last.date !== entry.date ||
            last.total !== entry.total ||
            last.correct !== entry.correct
        ) {
            list.unshift(entry);
            localStorage.setItem(
                'quiz_history',
                JSON.stringify(list.slice(0, 100))
            );
        }
        savedRef.current = true;
    }, [done, quiz, answers]);

    if (error) return <div className="container">{error}</div>;
    if (!quiz) return <div className="container">Загрузка...</div>;

    if (done) {
        const total = quiz.questions.length;
        const correct = computeScore(quiz, answers);
        return (
            <div className="container">
                <div className="card">
                    <h2>Результат</h2>
                    <p>
                        Верных ответов: {correct} из {total}
                    </p>
                    <div className="row" style={{ marginTop: 12 }}>
                        <Link to="/" className="btn">
                            На главную
                        </Link>
                        <button
                            className="btn primary"
                            onClick={() => {
                                setIdx(0);
                                setAnswers({});
                                setDone(false);
                                savedRef.current = false;
                            }}
                        >
                            Пройти еще раз
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const selected = answers[idx];

    return (
        <div className="container">
            <QuestionCard
                question={current}
                questionIndex={idx}
                total={quiz.questions.length}
                selectedIndex={selected}
                onSelect={(i) => setAnswers({ ...answers, [idx]: i })}
                onPrev={() => setIdx((i) => i - 1)}
                onNext={() => setIdx((i) => i + 1)}
                isLast={idx >= quiz.questions.length - 1}
                canProceed={selected !== undefined}
                onFinish={() => setDone(true)}
            />
        </div>
    );
}
