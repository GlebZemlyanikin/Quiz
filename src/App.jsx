import { Navigate, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import QuizPage from './pages/QuizPage';
import EditPage from './pages/EditPage';

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/edit" element={<EditPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}
