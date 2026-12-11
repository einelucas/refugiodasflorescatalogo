export function CatalogEmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">🌸</div>
      <p>Não encontramos esse arranjo</p>
      <span>Tente outra palavra ou escolha uma das categorias ali em cima</span>
      <button type="button" onClick={onReset}>Ver todas as peças</button>
    </div>
  );
}
