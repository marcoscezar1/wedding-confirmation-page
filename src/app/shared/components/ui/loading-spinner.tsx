import { cn } from "../../lib/utils"
import { Heart } from "lucide-react"

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  variant?: 'default' | 'fullscreen' | 'inline'
  message?: string
  showDots?: boolean
  className?: string
}

export function LoadingSpinner({ 
  size = 'md', 
  variant = 'default',
  message = 'Carregando',
  showDots = true,
  className 
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12', 
    lg: 'w-16 h-16',
    xl: 'w-20 h-20'
  }

  const heartSizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-14 h-14', 
    xl: 'w-16 h-16'
  }

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  }

  const LoadingContent = () => (
    <div className="text-center">
      {/* Loading Animation with Heart */}
      <div className={cn("relative mx-auto mb-4", sizeClasses[size])}>
        {/* Outer pulsing ring */}
        <div className="absolute inset-0 border-2 border-green-200 rounded-full animate-ping"></div>
        {/* Spinning ring */}
        <div className="absolute inset-0 border-2 border-transparent border-t-green-500 border-r-green-400 rounded-full animate-spin"></div>
        {/* Heart icon in center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Heart className={cn(
            "text-red-500 animate-pulse",
            heartSizeClasses[size]
          )} />
        </div>
      </div>
      
      {/* Loading text */}
      <div className="space-y-2">
        <h3 className={cn(
          "font-semibold bg-gradient-to-r from-green-700 to-emerald-600 bg-clip-text text-transparent",
          textSizeClasses[size]
        )}>
          {message}
        </h3>
        
        {showDots && (
          <div className="flex items-center justify-center space-x-1">
            <div className="flex space-x-1">
              <div className="w-1 h-1 bg-green-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="w-1 h-1 bg-green-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-1 h-1 bg-green-500 rounded-full animate-bounce"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  )

  if (variant === 'fullscreen') {
    return (
      <main className="z-10 flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 relative">
        <div className={cn("p-8", className)}>
          <LoadingContent />
          
          {/* Floating hearts animation */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <Heart className="absolute top-1/4 left-1/4 w-4 h-4 text-red-300 animate-bounce [animation-delay:0s] opacity-60" />
            <Heart className="absolute top-1/3 right-1/4 w-3 h-3 text-red-400 animate-bounce [animation-delay:1s] opacity-50" />
            <Heart className="absolute bottom-1/3 left-1/3 w-5 h-5 text-red-300 animate-bounce [animation-delay:2s] opacity-40" />
            <Heart className="absolute bottom-1/4 right-1/3 w-3 h-3 text-red-400 animate-bounce [animation-delay:0.5s] opacity-70" />
            <Heart className="absolute top-1/2 left-1/6 w-2 h-2 text-red-500 animate-pulse [animation-delay:1.5s] opacity-30" />
            <Heart className="absolute top-3/4 right-1/6 w-4 h-4 text-red-300 animate-pulse [animation-delay:0.8s] opacity-50" />
          </div>
        </div>
      </main>
    )
  }

  if (variant === 'inline') {
    return (
      <div className={cn("py-4", className)}>
        <LoadingContent />
      </div>
    )
  }

  // Default variant
  return (
    <div className={cn(
      "bg-white/90 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-white/30 shadow-xl",
      className
    )}>
      <LoadingContent />
    </div>
  )
}
