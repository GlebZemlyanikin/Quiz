import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { fetchQuiz, saveQuiz } from '../lib/api';
import { validateQuiz } from '../lib/quizUtils';
import { useQuizEditor } from '../hooks/useQuizEditor';

export default function EditPage() {
    const [quiz, setQuiz] = useState(null);
    const [saving, setSaving] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetchQuiz().then(setQuiz);
    }, []);

    if (!quiz) return <div className="container">Загрузка...</div>;

    const {
        addQuestion,
        removeQuestion,
        updateQuestion,
        addAnswer,
        removeAnswer,
        updateAnswer,
        markCorrect,
    } = useQuizEditor(quiz, setQuiz);

    async function onSave() {
        const error = validateQuiz(quiz);
        if (error) return alert(error);
        setSaving(true);
        try {
            const saved = await saveQuiz(quiz);
            setQuiz(saved);
            alert('Сохранено');
            navigate('/');
        } catch {
            alert('Ошибка сохранения');
        } finally {
            setSaving(false);
        }
    }

    return (
        <div className="container">
            <div className="header">
                <h1>Редактирование теста</h1>
                <div className="row">
                    <Link to="/" className="btn">
                        Назад
                    </Link>
                    <button
                        className="btn primary"
                        onClick={onSave}
                        disabled={saving}
                    >
                        Сохранить
                    </button>
                </div>
            </div>

            <div className="col" style={{ gap: 20 }}>
                {quiz.questions.map((q, qi) => (
                    <div key={qi} className="card">
                        <div
                            className="row"
                            style={{
                                justifyContent: 'space-between',
                                marginBottom: 8,
                            }}
                        >
                            <strong>Вопрос {qi + 1}</strong>
                            <button
                                className="btn"
                                onClick={() => removeQuestion(qi)}
                            >
                                Удалить вопрос
                            </button>
                        </div>
                        <input
                            className="input"
                            placeholder="Текст вопроса"
                            value={q.text}
                            onChange={(e) => updateQuestion(qi, e.target.value)}
                        />

                        <div className="list" style={{ marginTop: 12 }}>
                            {q.answers.map((a, ai) => (
                                <div
                                    key={ai}
                                    className={`answer ${
                                        a.isCorrect ? 'correct' : ''
                                    }`}
                                >
                                    <div className="right" style={{ flex: 1 }}>
                                        <input
                                            className="input"
                                            value={a.text}
                                            onChange={(e) =>
                                                updateAnswer(
                                                    qi,
                                                    ai,
                                                    e.target.value
                                                )
                                            }
                                            placeholder={`Вариант ${ai + 1}`}
                                        />
                                        <label
                                            className="row"
                                            style={{ gap: 6 }}
                                        >
                                            <input
                                                type="radio"
                                                name={`q${qi}`}
                                                checked={a.isCorrect}
                                                onChange={() =>
                                                    markCorrect(qi, ai)
                                                }
                                            />{' '}
                                            Правильный
                                        </label>
                                    </div>
                                    <button
                                        className="btn"
                                        onClick={() => removeAnswer(qi, ai)}
                                    >
                                        Удалить
                                    </button>
                                </div>
                            ))}
                            <button
                                className="btn"
                                onClick={() => addAnswer(qi)}
                            >
                                Добавить вариант ответа
                            </button>
                        </div>
                    </div>
                ))}
                <button className="btn" onClick={addQuestion}>
                    Добавить вопрос
                </button>
            </div>
        </div>
    );
}
