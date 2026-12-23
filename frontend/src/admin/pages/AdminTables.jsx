import { useEffect, useState, useRef } from "react";
import { adminFetch } from "../../services/adminApi";
function AdminTables() {
    const [tables, setTables] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [busy, setBusy] = useState(false);
    const lock = useRef(false);
    function load() {
        setLoading(true);
        setError("");
        adminFetch("http://localhost:8080/api/tables")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch tables");
                }
                return response.json();
            })
            .then((data) => setTables(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }
    useEffect(() => { load(); }, []);

    async function toggle(table) {
        if (lock.current) return;
        if (!window.confirm(`${table.active ? "Deactivate" : "Activate"} table ${table.tableNumber ?? table.tablenumber}? Existing reservations will not be cancelled.`)) return;
        lock.current = true; setBusy(true); setError("");
        try {
            const response = await adminFetch(`http://localhost:8080/api/tables/${table.id}/active`, {method:"PATCH", headers:{"Content-Type":"application/json"}, body:JSON.stringify({active:!table.active})});
            const data = await response.json().catch(() => null);
            if (!response.ok || !data?.id) throw new Error(data?.message || "Table update failed; refresh before retrying.");
            setTables(old => old.map(t => t.id === table.id ? data : t));
        } catch (e) { setError(e.message); }
        finally { lock.current = false; setBusy(false); }
    }

    const activeTables = tables.filter(
        (table) => table.active
    ).length;

    const totalCapacity = tables.reduce(
        (total, table) => total + table.capacity, 0
    );

    return (
        <div className="admin-tables">

            <h1>Table Management</h1>
            <p>Manage café tables, seating capacity and availability.</p>

            <div className="admin-stats">

                <div className="admin-stat-card">
                    <h3>Total Tables</h3>
                    <h2>{loading ? "—" : tables.length}</h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Active Tables</h3>
                    <h2>{loading ? "—" : activeTables}</h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Inactive Tables</h3>
                    <h2>
                        {loading ? "—" : tables.length - activeTables}
                    </h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Total Seating Capacity</h3>
                    <h2>{loading ? "—" : totalCapacity}</h2>
                </div>

            </div>

            <section className="admin-panel">
                <div className="admin-panel-header"><h2>Café Tables</h2><button className="admin-btn" disabled={busy || loading} onClick={load}>Refresh</button></div>

                {loading && <p>Loading tables...</p>}
                {error && <p style={{ color: "red" }}>{error}</p>}

                {!loading && (
                    <div className="admin-table-grid">

                        {tables.map((table) => (
                            <div
                                className="admin-table-card"
                                key={table.id}
                            >
                                <div className="admin-table-symbol">
                                    {(table.tableNumber ?? table.tablenumber)}
                                </div>

                                <h3>Table {(table.tableNumber ?? table.tablenumber)}</h3>
                                <p>Capacity: {table.capacity} guests</p>

                                <span className={
                                          table.active
                                              ? "admin-status available"
                                              : "admin-status unavailable"
                                      }>
                  {table.active ? "Active" : "Inactive"}
                </span>

                                <button className="admin-btn" disabled={busy} onClick={() => toggle(table)}>
                                    {table.active ? "Deactivate" : "Activate"}
                                </button>

                            </div>
                        ))}

                        {tables.length === 0 && (
                            <p>No tables found.</p>
                        )}

                    </div>
                )}

            </section>
        </div>
    );
}

export default AdminTables;