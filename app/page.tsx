export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-10">

      <header className="border-b pb-6 mb-6">
        <h1 className="text-4xl font-bold">Hamza Ismail</h1>
        <p className="text-gray-600">
          hamzaism91@gmail.com | Tampa, FL
        </p>
      </header>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Summary</h2>
        <p className="text-gray-700">
          Business Analytics student at USF with experience in service and payroll operations.
          Interested in data analysis and business intelligence.
        </p>
      </section>

      <section className="mb-6 border-t pt-4">
        <h2 className="text-2xl font-semibold mb-2">Education</h2>
        <p className="font-medium">University of South Florida (USF)</p>
        <p className="text-gray-600">
          Bachelor of Science in Business Analytics (Expected 2026–2027)
        </p>
      </section>

      <section className="mb-6 border-t pt-4">
        <h2 className="text-2xl font-semibold mb-2">Experience</h2>

        <p className="font-medium">Server & Payroll Assistant</p>
        <ul className="list-disc pl-6 text-gray-700 mt-2">
          <li>Assisted with payroll tracking and employee scheduling support</li>
          <li>Provided customer service in a fast-paced environment</li>
          <li>Maintained accurate records and communication between staff and management</li>
        </ul>
      </section>

      <section className="mb-6 border-t pt-4">
        <h2 className="text-2xl font-semibold mb-2">Skills</h2>
        <ul className="list-disc pl-6 text-gray-700">
          <li>SQL</li>
          <li>Python</li>
          <li>Tableau</li>
          <li>GitHub</li>
          <li>Data Analysis</li>
        </ul>
      </section>

      <footer className="border-t pt-4 text-sm text-gray-500">
        Built with Next.js and Tailwind CSS
      </footer>

    </main>
  );
}