export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            ICD-10 NLP Coding System
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Automated Medical Coding powered by Natural Language Processing
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="/records"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              View Records
            </a>
            <a
              href="/records/new"
              className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              Create New Record
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold mb-2">NLP-Powered</h3>
            <p className="text-gray-600">
              Advanced natural language processing automatically extracts diagnoses from clinical notes
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold mb-2">High Accuracy</h3>
            <p className="text-gray-600">
              Intelligent matching algorithm provides confidence scores for each ICD-10 code suggestion
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-2">Fast Processing</h3>
            <p className="text-gray-600">
              Process medical records in seconds and streamline your coding workflow
            </p>
          </div>
        </div>

        <div className="mt-16 bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="text-green-500 mt-1">✓</div>
              <div>
                <h4 className="font-semibold">Multi-language Support</h4>
                <p className="text-gray-600">Supports English and Indonesian medical terminology</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-green-500 mt-1">✓</div>
              <div>
                <h4 className="font-semibold">Comprehensive ICD-10 Database</h4>
                <p className="text-gray-600">Complete database with 500+ common codes</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-green-500 mt-1">✓</div>
              <div>
                <h4 className="font-semibold">Validation Workflow</h4>
                <p className="text-gray-600">Manual review and validation by medical coders</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-green-500 mt-1">✓</div>
              <div>
                <h4 className="font-semibold">Complete Audit Trail</h4>
                <p className="text-gray-600">Full logging of all coding decisions</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold mb-4">Getting Started</h2>
          <div className="bg-blue-50 p-6 rounded-lg inline-block text-left">
            <ol className="list-decimal list-inside space-y-2">
              <li>Create a new medical record with clinical notes</li>
              <li>Click "Analyze with NLP" to generate ICD-10 suggestions</li>
              <li>Review AI-generated codes and confidence scores</li>
              <li>Accept, reject, or modify suggested codes</li>
              <li>Validate and finalize coding</li>
            </ol>
          </div>
        </div>

        <footer className="mt-16 text-center text-gray-500">
          <p>ICD-10 NLP Coding System v1.0.0</p>
          <p className="mt-2">Built with Next.js, PostgreSQL, and Advanced NLP</p>
        </footer>
      </div>
    </div>
  );
}
