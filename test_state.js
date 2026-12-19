let state = {
    products: [{ id: 'p1', currentStock: 10, unitCost: 50 }],
    bills: []
};

function setState(updater) {
    state = updater(state);
}

const updateInventoryStock = (items, type, updateCost = false) => {
    setState(prev => ({
        ...prev,
        products: prev.products.map(p => {
            const item = items.find(it => it.productId === p.id);
            if (item) {
                const qty = item.quantity;
                let newUnitCost = p.unitCost;

                if (type === 'in' && updateCost) {
                    const itemCost = item.unitCost || 0;
                    const currentTotalValue = p.currentStock * p.unitCost;
                    const newTotalValue = qty * itemCost;
                    const newTotalStock = p.currentStock + qty;

                    if (newTotalStock > 0) {
                        newUnitCost = (currentTotalValue + newTotalValue) / newTotalStock;
                    }
                }

                return {
                    ...p,
                    currentStock: type === 'in' ? p.currentStock + qty : p.currentStock - qty,
                    ...(type === 'in' && updateCost ? { unitCost: newUnitCost } : {})
                };
            }
            return p;
        })
    }));
};

const addBill = (bill) => {
    if (bill.items) updateInventoryStock(bill.items, 'in', true);
    setState(prev => ({
        ...prev,
        bills: [...prev.bills, bill]
    }));
};

addBill({
    id: 'b1',
    items: [{ productId: 'p1', quantity: 10, unitCost: 100 }]
});

console.log(JSON.stringify(state, null, 2));
