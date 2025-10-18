import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, AlertCircle } from 'lucide-react';

const FileUpload = ({ onFileUpload, loading, error }) => {
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      onFileUpload(file);
    }
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv']
    },
    multiple: false,
    disabled: loading
  });

  return (
    <div className="space-y-4">
      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200
          ${isDragActive 
            ? 'border-primary-400 bg-primary-50' 
            : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
          }
          ${loading ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <input {...getInputProps()} />
        
        <div className="space-y-4">
          {loading ? (
            <div className="flex flex-col items-center space-y-2">
              <div className="loading-spinner"></div>
              <p className="text-gray-600">Processing your file...</p>
            </div>
          ) : (
            <>
              <div className="flex justify-center">
                {isDragActive ? (
                  <Upload className="h-12 w-12 text-primary-500 animate-bounce" />
                ) : (
                  <FileText className="h-12 w-12 text-gray-400" />
                )}
              </div>
              
              <div>
                <p className="text-lg font-medium text-gray-900">
                  {isDragActive ? 'Drop your CSV file here' : 'Upload CSV File'}
                </p>
                <p className="text-gray-600 mt-1">
                  Drag and drop your sensor data file, or click to browse
                </p>
              </div>
              
              <div className="text-sm text-gray-500">
                Supported format: CSV files only
              </div>
            </>
          )}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 animate-slide-up">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-medium text-red-800">Upload Error</h3>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Upload Button (Alternative) */}
      {!loading && (
        <div className="text-center">
          <button
            onClick={() => document.querySelector('input[type="file"]').click()}
            className="btn-primary inline-flex items-center space-x-2"
          >
            <Upload className="h-4 w-4" />
            <span>Choose File</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default FileUpload;