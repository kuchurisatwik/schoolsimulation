import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { ClassSelection } from './pages/ClassSelection'
import { FlashcardsPage } from './pages/FlashcardsPage'
import { Home } from './pages/Home'
import { Learning } from './pages/Learning'
import { NotFound } from './pages/NotFound'
import { ProgressOverview } from './pages/ProgressOverview'
import { SimulationLibrary } from './pages/SimulationLibrary'
import { SubjectHub } from './pages/SubjectHub'
import { SubjectSelection } from './pages/SubjectSelection'
import { TopicSelection } from './pages/TopicSelection'

export function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/classes" element={<ClassSelection />} />
          <Route path="/classes/:classId" element={<SubjectSelection />} />
          <Route path="/classes/:classId/:subjectId" element={<TopicSelection />} />
          <Route path="/subjects" element={<SubjectHub />} />
          <Route path="/subjects/:subjectId" element={<SubjectHub />} />
          <Route path="/learn/:classId/:subjectId/:topicId" element={<Learning />} />
          <Route path="/simulations" element={<SimulationLibrary />} />
          <Route path="/revision" element={<FlashcardsPage />} />
          <Route path="/progress" element={<ProgressOverview />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])
  return null
}
