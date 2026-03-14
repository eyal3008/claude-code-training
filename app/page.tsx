export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div>
        <h1 className="text-4xl font-bold">Hello world</h1>
        <ul className="mt-6 list-disc space-y-2 pl-6 text-lg">
          <li>Agentic coding directly in your terminal</li>
          <li>Understands your entire codebase with large context window</li>
          <li>Runs commands, edits files, and creates commits on your behalf</li>
          <li>Integrates with your existing developer workflow</li>
          <li>Supports parallel tool execution for faster results</li>
          <li>Built-in memory for persistent context across sessions</li>
        </ul>
      </div>
    </div>
  );
}
