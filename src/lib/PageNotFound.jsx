export default function PageNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <h1 className="text-7xl font-light text-muted-foreground">404</h1>
        <h2 className="text-2xl font-medium text-foreground">Página não encontrada</h2>
        <button onClick={() => window.location.href = '/'} className="px-4 py-2 border border-border rounded-lg text-foreground hover:bg-card">Voltar ao início</button>
      </div>
    </div>
  );
}