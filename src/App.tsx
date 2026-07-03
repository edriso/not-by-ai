import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import AiInInterviews from './pages/AiInInterviews'
import JavaScriptPage from './pages/JavaScriptPage'
import TypeScriptPage from './pages/TypeScriptPage'
import ReactPage from './pages/ReactPage'
import NodePage from './pages/NodePage'
import MongoPage from './pages/MongoPage'
import DatabaseTuning from './pages/DatabaseTuning'
import DesignPatterns from './pages/DesignPatterns'
import Refactoring from './pages/Refactoring'
import SoftwareDesign from './pages/SoftwareDesign'
import BestPractices from './pages/BestPractices'
import InterviewPrep from './pages/InterviewPrep'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="ai-in-interviews" element={<AiInInterviews />} />
          <Route path="javascript" element={<JavaScriptPage />} />
          <Route path="typescript" element={<TypeScriptPage />} />
          <Route path="react" element={<ReactPage />} />
          <Route path="node" element={<NodePage />} />
          <Route path="mongodb" element={<MongoPage />} />
          <Route path="database-tuning" element={<DatabaseTuning />} />
          <Route path="design-patterns" element={<DesignPatterns />} />
          <Route path="refactoring" element={<Refactoring />} />
          <Route path="software-design" element={<SoftwareDesign />} />
          <Route path="best-practices" element={<BestPractices />} />
          <Route path="interview-prep" element={<InterviewPrep />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
