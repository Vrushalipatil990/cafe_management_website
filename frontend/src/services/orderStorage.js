const STORAGE_KEY = "viorra_orders";

export function getSavedOrders() {
    try {
        const orders = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        return Array.isArray(orders) ? orders : [];
    } catch {
        return [];
    }
}

export function saveOrder(order) {

    if (!order?.id || !order.trackingToken) {
        return false;
    }

    try {
        const orders = getSavedOrders()
            .filter(item => item.id !== order.id);

        orders.unshift({
            id: order.id,
            token: order.trackingToken
        });

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(orders)
        );

        return true;

    } catch {
        return false;
    }
}

export function clearSavedOrders() {
    localStorage.removeItem(STORAGE_KEY);
}