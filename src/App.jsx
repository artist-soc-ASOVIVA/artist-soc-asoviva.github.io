import { Navigate, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import TopPage from './pages/TopPage'
import EventListPage from './pages/EventListPage'
import GoodsEventPage from './pages/GoodsEventPage'
import GoodsTopPage from './pages/GoodsTopPage'
import FeaturesPage from './pages/FeaturesPage'
import SpecialPage from './pages/SpecialPage'
import CreatorListPage from './pages/CreatorListPage'
import CreatorDetailPage from './pages/CreatorDetailPage'
import GamePage from './pages/GamePage'
import NewsPage from './pages/NewsPage'

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<TopPage />} />
        <Route path="/events" element={<EventListPage />} />
        <Route path="/goods" element={<GoodsTopPage />} />
        <Route path="/goods/:event" element={<GoodsEventPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/special" element={<SpecialPage />} />
        <Route path="/creators" element={<CreatorListPage />} />
        <Route path="/creators/:id" element={<CreatorDetailPage />} />
        <Route path="/games/:game" element={<GamePage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  )
}
