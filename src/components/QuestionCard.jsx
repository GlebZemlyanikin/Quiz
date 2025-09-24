import AnswerItem from './AnswerItem';

export default function QuestionCard({
    question,
    questionIndex,
    total,
    selectedIndex,
    onSelect,
    onPrev,
    onNext,
    isLast,
    canProceed,
    onFinish,
}) {
    return (
        <div className="card">
            <div className="muted" style={{ marginBottom: 8 }}>
                {questionIndex + 1} / {total}
            </div>
            <h2 style={{ marginTop: 0 }}>{question?.text}</h2>
            <div className="list" style={{ marginTop: 12 }}>
                {question?.answers?.map((a, i) => (
                    <AnswerItem
                        key={i}
                        index={i}
                        answer={a}
                        isSelected={selectedIndex === i}
                        onSelect={() => onSelect(i)}
                    />
                ))}
            </div>
            <div
                className="row"
                style={{ marginTop: 16, justifyContent: 'space-between' }}
            >
                <button
                    className="btn"
                    disabled={questionIndex === 0}
                    onClick={onPrev}
                >
                    Предыдущий вопрос
                </button>
                {!isLast ? (
                    <button
                        className="btn primary"
                        disabled={!canProceed}
                        onClick={onNext}
                    >
                        Следующий вопрос
                    </button>
                ) : (
                    <button
                        className="btn primary"
                        disabled={!canProceed}
                        onClick={onFinish}
                    >
                        Завершить
                    </button>
                )}
            </div>
        </div>
    );
}
