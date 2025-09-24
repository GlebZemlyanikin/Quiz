export function createEmptyAnswer() {
    return { text: '', isCorrect: false };
}

export function createEmptyQuestion() {
    return { text: '', answers: [createEmptyAnswer(), createEmptyAnswer()] };
}

export function validateQuiz(quiz) {
    for (const q of quiz.questions) {
        if (!q.text?.trim()) return 'Каждый вопрос должен иметь текст';
        if (!Array.isArray(q.answers) || q.answers.length < 1)
            return 'У вопроса должен быть хотя бы 1 вариант';
        if (!q.answers.some((a) => a.isCorrect))
            return 'Отметьте правильный вариант для каждого вопроса';
        if (q.answers.some((a) => !a.text?.trim()))
            return 'У каждого варианта должен быть текст';
    }
    return null;
}
