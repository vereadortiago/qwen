import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'sonner'
import { useState } from 'react'

// Layout components
import AuthLayout from './components/layout/AuthLayout'
import DashboardLayout from './components/layout/DashboardLayout'

// Pages
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Clientes from './pages/Clientes'
import Veiculos from './pages/Veiculos'
import Multas from './pages/Multas'
import CNHSuspensa from './pages/CNHSuspensa'
import CNHCassada from './pages/CNHCassada'
import RenovacaoCNH from './pages/RenovacaoCNH'
import Agendamentos from './pages/Agendamentos'
import Frotas from './pages/Frotas'
import Financeiro from './pages/Financeiro'
import Servicos from './pages/Servicos'
import Planos from './pages/Planos'
import Parceiros from './pages/Parceiros'
import PortalCliente from './pages/PortalCliente'
import Relatorios from './pages/Relatorios'
import ApiIntegracoes from './pages/ApiIntegracoes'
import AIAssessor from './pages/AIAssessor'
import Configuracoes from './pages/Configuracoes'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  return (
    <BrowserRouter>
      <Toaster position="top-right" richColors />
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={
          <AuthLayout>
            <Login onLogin={() => setIsAuthenticated(true)} />
          </AuthLayout>
        } />

        {/* Protected Routes */}
        <Route path="/" element={
          isAuthenticated ? (
            <DashboardLayout />
          ) : (
            <Navigate to="/login" replace />
          )
        }>
          <Route index element={<Dashboard />} />
          <Route path="clientes" element={<Clientes />} />
          <Route path="veiculos" element={<Veiculos />} />
          <Route path="multas" element={<Multas />} />
          <Route path="cnh-suspensa" element={<CNHSuspensa />} />
          <Route path="cnh-cassada" element={<CNHCassada />} />
          <Route path="renovacao-cnh" element={<RenovacaoCNH />} />
          <Route path="agendamentos" element={<Agendamentos />} />
          <Route path="frotas" element={<Frotas />} />
          <Route path="financeiro" element={<Financeiro />} />
          <Route path="servicos" element={<Servicos />} />
          <Route path="planos" element={<Planos />} />
          <Route path="parceiros" element={<Parceiros />} />
          <Route path="portal-cliente" element={<PortalCliente />} />
          <Route path="relatorios" element={<Relatorios />} />
          <Route path="api-integracoes" element={<ApiIntegracoes />} />
          <Route path="ai-assessor" element={<AIAssessor />} />
          <Route path="configuracoes" element={<Configuracoes />} />
        </Route>

        {/* Public Portal do Cliente */}
        <Route path="/portal/*" element={<PortalCliente />} />

        {/* 404 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
