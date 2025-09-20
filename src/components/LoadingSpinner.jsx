import React from 'react'

export default function LoadingSpinner({ size = 'md' }) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  }

  return (
    <div className="flex items-center justify-center">
      <svg
        className={`animate-spin ${sizeClasses[size]}`}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 500 500"
      >
        <style>
          {`.spinner-path { 
            fill: none; 
            stroke: currentColor; 
            stroke-width: 20; 
            stroke-linecap: round; 
            stroke-linejoin: round;
          }`}
        </style>
        <path
          className="spinner-path opacity-25"
          d="M250 100 A150 150 0 0 1 400 250 A150 150 0 0 1 250 400 A150 150 0 0 1 100 250 A150 150 0 0 1 250 100 Z"
        />
        <path
          className="spinner-path opacity-75"
          d="M250 100 A150 150 0 0 1 400 250"
        />
      </svg>
    </div>
  )
}