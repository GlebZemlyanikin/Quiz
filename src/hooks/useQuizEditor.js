import { createEmptyAnswer, createEmptyQuestion } from '../lib/quizUtils';

export function useQuizEditor(quiz, setQuiz) {
    function addQuestion() {
        setQuiz({
            ...quiz,
            questions: [...quiz.questions, createEmptyQuestion()],
        });
    }

    function removeQuestion(questionIndex) {
        const next = quiz.questions.filter((_, i) => i !== questionIndex);
        if (next.length === 0) return;
        setQuiz({ ...quiz, questions: next });
    }

    function updateQuestion(questionIndex, text) {
        const next = [...quiz.questions];
        next[questionIndex] = { ...next[questionIndex], text };
        setQuiz({ ...quiz, questions: next });
    }

    function addAnswer(questionIndex) {
        const next = [...quiz.questions];
        next[questionIndex] = {
            ...next[questionIndex],
            answers: [...next[questionIndex].answers, createEmptyAnswer()],
        };
        setQuiz({ ...quiz, questions: next });
    }

    function removeAnswer(questionIndex, answerIndex) {
        const next = [...quiz.questions];
        const ans = next[questionIndex].answers.filter(
            (_, i) => i !== answerIndex
        );
        if (ans.length === 0) return;
        next[questionIndex] = { ...next[questionIndex], answers: ans };
        setQuiz({ ...quiz, questions: next });
    }

    function updateAnswer(questionIndex, answerIndex, text) {
        const next = [...quiz.questions];
        const ans = [...next[questionIndex].answers];
        ans[answerIndex] = { ...ans[answerIndex], text };
        next[questionIndex] = { ...next[questionIndex], answers: ans };
        setQuiz({ ...quiz, questions: next });
    }

    function markCorrect(questionIndex, answerIndex) {
        const next = [...quiz.questions];
        next[questionIndex] = {
            ...next[questionIndex],
            answers: next[questionIndex].answers.map((a, i) => ({
                ...a,
                isCorrect: i === answerIndex,
            })),
        };
        setQuiz({ ...quiz, questions: next });
    }

    return {
        addQuestion,
        removeQuestion,
        updateQuestion,
        addAnswer,
        removeAnswer,
        updateAnswer,
        markCorrect,
    };
}
