import client from './http';

export async function fetchQuiz() {
    const { data } = await client.get('/api/quiz');
    return data;
}

export async function saveQuiz(quiz) {
    const { data } = await client.put('/api/quiz', quiz);
    return data;
}
