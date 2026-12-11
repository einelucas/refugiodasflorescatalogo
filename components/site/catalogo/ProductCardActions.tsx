"use client";

import { ShoppingBag } from "@phosphor-icons/react";

type ProductCardActionsProps = {
  onRequest: boolean;
  onBuy: () => void;
  onView: () => void;
};

export function ProductCardActions({
  onRequest,
  onBuy,
  onView,
}: ProductCardActionsProps) {
  return (
    <div className="expand-buttons">
      {!onRequest && (
        <>
          <button
            className="btn-comprar"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onBuy();
            }}
          >
            <ShoppingBag className="btn-comprar-icon" weight="bold" aria-hidden="true" />
            Comprar
          </button>
        </>
      )}
      <button
        className={`btn-ver ${onRequest ? "btn-ver--primary" : ""}`}
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onView();
        }}
      >
        Ver detalhes
      </button>
    </div>
  );
}
