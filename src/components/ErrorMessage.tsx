import React from 'react';
import { AlertCircle } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return (
    <div className="error-container">
      <div className="flex-center">
        <AlertCircle className="h-6 w-6" />
        <div>
          <h3 className="font-bold">Error</h3>
          <p>{message}</p>
        </div>
      </div>
    </div>
  );
};