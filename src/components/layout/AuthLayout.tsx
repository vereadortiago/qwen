import { Button } from '../ui/button'
import { Shield, Scale, Gavel } from 'lucide-react'

interface AuthLayoutProps {
  children: React.ReactNode
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-prime-blue-900 flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-prime-blue-900 via-prime-blue-800 to-prime-blue-900" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-prime-gold-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-prime-gold-500/10 rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-prime-gold-500 rounded-lg flex items-center justify-center">
              <Scale className="w-7 h-7 text-prime-blue-900" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">PRIME</h1>
              <p className="text-prime-gold-500 text-sm">ASSESSORIA DE TRÂNSITO</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 space-y-6">
          <h2 className="text-4xl font-bold text-white leading-tight">
            Excelência em Defesa<br />
            <span className="text-prime-gold-500">Jurídica de Trânsito</span>
          </h2>
          <p className="text-prime-blue-200 text-lg max-w-md">
            Sistema especializado em gestão de multas, CNH suspensa, 
            cassada e assessoria completa para motoristas e empresas.
          </p>
          
          <div className="grid grid-cols-3 gap-4 pt-8">
            <div className="text-center p-4 bg-white/5 rounded-lg backdrop-blur-sm">
              <Shield className="w-8 h-8 text-prime-gold-500 mx-auto mb-2" />
              <p className="text-white text-sm font-medium">Segurança</p>
            </div>
            <div className="text-center p-4 bg-white/5 rounded-lg backdrop-blur-sm">
              <Scale className="w-8 h-8 text-prime-gold-500 mx-auto mb-2" />
              <p className="text-white text-sm font-medium">Justiça</p>
            </div>
            <div className="text-center p-4 bg-white/5 rounded-lg backdrop-blur-sm">
              <Gavel className="w-8 h-8 text-prime-gold-500 mx-auto mb-2" />
              <p className="text-white text-sm font-medium">Expertise</p>
            </div>
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-prime-blue-300 text-sm">
            © 2024 Prime Assessoria. Todos os direitos reservados.
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  )
}
