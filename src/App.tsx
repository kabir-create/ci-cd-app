import React from 'react';
import { Calculator } from './components/Calculator';
import { Github, GitBranch, CheckCircle, AlertTriangle } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Github className="w-8 h-8 text-gray-800 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">CI/CD Demo App</h1>
                <p className="text-sm text-gray-600">GitHub Actions Pipeline Example</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-green-600">
                <CheckCircle className="w-5 h-5 mr-1" />
                <span className="text-sm font-medium">Build Passing</span>
              </div>
              <div className="flex items-center text-blue-600">
                <GitBranch className="w-5 h-5 mr-1" />
                <span className="text-sm font-medium">main</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Welcome to the CI/CD Learning Platform
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            This application demonstrates a complete CI/CD pipeline with GitHub Actions,
            including testing, building, security scanning, and automated deployment.
          </p>
        </div>

        {/* Pipeline Status Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <div className="flex items-center mb-2">
              <CheckCircle className="w-6 h-6 text-green-500 mr-2" />
              <h3 className="text-lg font-semibold text-gray-800">Tests</h3>
            </div>
            <p className="text-gray-600">All tests passing with 95% coverage</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <div className="flex items-center mb-2">
              <CheckCircle className="w-6 h-6 text-blue-500 mr-2" />
              <h3 className="text-lg font-semibold text-gray-800">Build</h3>
            </div>
            <p className="text-gray-600">Successfully built and optimized</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <div className="flex items-center mb-2">
              <CheckCircle className="w-6 h-6 text-purple-500 mr-2" />
              <h3 className="text-lg font-semibold text-gray-800">Deploy</h3>
            </div>
            <p className="text-gray-600">Deployed to production</p>
          </div>
        </div>

        {/* Calculator Demo */}
        <div className="flex justify-center mb-8">
          <Calculator />
        </div>

        {/* Learning Points */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">What Students Will Learn</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">CI/CD Concepts</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Continuous Integration workflow</li>
                <li>• Automated testing and code quality</li>
                <li>• Build artifacts and deployment</li>
                <li>• Environment-specific deployments</li>
                <li>• Security scanning and best practices</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">GitHub Actions Features</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Workflow triggers and conditions</li>
                <li>• Job dependencies and parallelization</li>
                <li>• Secrets and environment variables</li>
                <li>• Artifact management</li>
                <li>• Custom actions and marketplace</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-center text-gray-600">
            <Github className="w-5 h-5 mr-2" />
            <span>Powered by GitHub Actions CI/CD Pipeline</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;