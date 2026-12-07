import { useState } from "react";

function StockCounter() {
    const [stock, setStock] = useState(8);

    const handlePurchase = () => {
    setStock(previousStock => {
        if (previousStock > 0) {
            return previousStock - 1;
        }

        return previousStock;
    });
};

    const handleRestock = () => {
        setStock(previousStock => previousStock + 1)
    }

    const handleReset = () => {
        setStock(8)
    }

    return (
        <div>
            <h2>Stock Counter</h2>

            <p>Available Stock: {stock}</p>

            <p>{stock > 0 ? "In Stock" : " Out of Stock"}</p>
            {stock === 0 && <p>Please restock this product!</p>}
            {stock > 0 && stock <= 3 && <p>Low stock - Please reorder!</p>}

            <button
                onClick={handlePurchase}
                disabled={stock === 0}
            >
                Purchase
            </button>

            <button onClick={handleRestock}>Restock</button>

            <button onClick={handleReset}>Reset</button>
        </div>
    );
}

export default StockCounter;