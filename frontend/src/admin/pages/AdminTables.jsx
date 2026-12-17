import { useEffect, useState } from "react";

function AdminTables() {
    const [tables, setTables] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("http://localhost:8080/api/tables")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch tables");
                }
                return response.json();
            })
            .then((data) => setTables(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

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
                    <h2>{loading || error ? "—" : tables.length}</h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Active Tables</h3>
                    <h2>{loading || error ? "—" : activeTables}</h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Inactive Tables</h3>
                    <h2>
                        {loading || error ? "—" : tables.length - activeTables}
                    </h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Total Seating Capacity</h3>
                    <h2>{loading || error ? "—" : totalCapacity}</h2>
                </div>

            </div>

            <section className="admin-panel">
                <h2>Café Tables</h2>

                {loading && <p>Loading tables...</p>}
                {error && <p style={{ color: "red" }}>{error}</p>}

                {!loading && !error && (
                    <div className="admin-table-grid">

                        {tables.map((table) => (
                            <div
                                className="admin-table-card"
                                key={table.id}
                            >
                                <div className="admin-table-symbol">
                                    {table.tablenumber}
                                </div>

                                <h3>Table {table.tablenumber}</h3>
                                <p>Capacity: {table.capacity} guests</p>

                                <span className={
                                          table.active
                                              ? "admin-status available"
                                              : "admin-status unavailable"
                                      }>
                  {table.active ? "Active" : "Inactive"}
                </span>

                                <button className="admin-btn" disabled>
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