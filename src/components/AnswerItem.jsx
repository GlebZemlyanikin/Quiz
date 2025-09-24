export default function AnswerItem({ index, answer, isSelected, onSelect }) {
    return (
        <button
            className={`answer ${isSelected ? 'correct' : ''}`}
            onClick={onSelect}
        >
            <div className="right">
                <div
                    style={{
                        width: 26,
                        height: 26,
                        border: '1px solid #000',
                        borderRadius: 999,
                        display: 'grid',
                        placeItems: 'center',
                        backgroundColor: 'dodgerblue',
                        color: '#fff',
                    }}
                >
                    {index + 1}
                </div>
                <div>{answer.text}</div>
            </div>
            {isSelected && <span className="chip">Выбрано</span>}
        </button>
    );
}
