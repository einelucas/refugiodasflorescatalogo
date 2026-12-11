export function CartEmptyState({ onBrowse }: { onBrowse: () => void }) {
  return (
    <div className="cart-empty">
      <div className="cart-empty-icon">🌸</div>
      <p>Seu carrinho está vazio</p>
      <span>Adicione produtos pelo catálogo pra montar seu pedido.</span>
      <button type="button" onClick={onBrowse}>Explorar catálogo</button>
    </div>
  );
}
