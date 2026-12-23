import { useEffect, useState, useRef } from "react";
import { adminFetch } from "../../services/adminApi";
const API = "http://localhost:8080/api/products";
const blank = {name:"",description:"",price:"",category:"",imageUrl:"",available:true};
async function request(url, options) {
    const response = await adminFetch(url, options);
    const data = await response.json().catch(() => null);
    if (!response.ok) throw new Error(data?.message || `Request failed (${response.status})`);
    return data;
}
export default function AdminProducts() {
    const [products,setProducts] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState("");
    const [form,setForm] = useState(null);
    const [editing,setEditing] = useState(null);
    const [busy,setBusy] = useState(false);
    const lock = useRef(false);
    async function load() {
        setLoading(true); setError("");
        try { setProducts(await request(API)); }
        catch(e) { setError(e.message); }
        finally { setLoading(false); }
    }
    useEffect(() => { load(); }, []);
    function open(p) {
        setEditing(p?.id ?? null);
        setForm(p ? {name:p.name,description:p.description,price:p.price,category:p.category,imageUrl:p.imageUrl ?? "",available:p.available} : {...blank});
        setError("");
    }
    async function mutate(url,method,body,close=false) {
        if(lock.current) return;
        lock.current=true; setBusy(true); setError("");
        try {
            const saved = await request(url,{method,headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
            if(!saved?.id) throw new Error("Unexpected server response; refresh before retrying.");
            setProducts(old => old.some(p=>p.id===saved.id) ? old.map(p=>p.id===saved.id?saved:p) : [...old,saved]);
            if(close) setForm(null);
        } catch(e) {setError(e.message);}
        finally {lock.current=false;setBusy(false);}
    }
    function save(e) {
        e.preventDefault();
        const body={...form,name:form.name.trim(),description:form.description.trim(),category:form.category.trim(),imageUrl:form.imageUrl.trim(),price:Number(form.price)};
        if(!body.name||!body.description||!body.category||!Number.isFinite(body.price)||body.price<=0) {setError("Enter valid product details and a positive price.");return;}
        mutate(editing===null?API:`${API}/${editing}`,editing===null?"POST":"PUT",body,true);
    }
    return <div className="admin-products">
        <h1>Product Management</h1><p>Manage your café menu, prices and availability.</p>
        <section className="admin-panel" style={{marginTop:25}}>
            <div className="admin-panel-header"><h2>All Products ({products.length})</h2><div className="admin-filters"><button className="admin-btn" disabled={busy||loading} onClick={load}>Refresh</button><button className="admin-btn" disabled={busy||loading} onClick={()=>open(null)}>+ Add Product</button></div></div>
            {error&&<p role="alert" style={{color:"#a52b2b"}}>{error}</p>}
            {form&&<form onSubmit={save} style={{display:"grid",gap:12,maxWidth:520,margin:"20px 0"}}>
                <h3>{editing===null?"Add Product":"Edit Product"}</h3>
                {[["name","Product name",true],["description","Description",true],["category","Category",true],["imageUrl","Image URL or /images/ path",false]].map(([key,label,required])=><label key={key} style={{display:"grid",gap:5}}>{label}{key==="description"?<textarea className="admin-select" required maxLength={1500} disabled={busy} value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}/>:<input className="admin-select" required={required} disabled={busy} value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}/>}</label>)}
                <label>Price (₹) <input className="admin-select" type="number" min="0.01" max="99999999.99" step="0.01" required disabled={busy} value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/></label>
                <label><input type="checkbox" checked={form.available} disabled={busy} onChange={e=>setForm({...form,available:e.target.checked})}/> Available</label>
                <div className="admin-filters"><button className="admin-btn" disabled={busy} type="submit">{busy?"Saving...":"Save Product"}</button><button className="admin-btn" type="button" disabled={busy} onClick={()=>setForm(null)}>Cancel</button></div>
            </form>}
            {loading?<p>Loading products...</p>:<table className="admin-table"><thead><tr>{["ID","Image","Product Name","Category","Price","Availability","Actions"].map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>
                {products.map(p=><tr key={p.id}><td>{p.id}</td><td>{p.imageUrl?<img className="admin-product-image" src={p.imageUrl} alt={p.name}/>:"—"}</td><td>{p.name}</td><td>{p.category}</td><td>₹{Number(p.price).toFixed(2)}</td><td><span className={`admin-status ${p.available?"available":"unavailable"}`}>{p.available?"Available":"Unavailable"}</span></td><td><div className="admin-filters"><button className="admin-btn" disabled={busy||!!form} onClick={()=>open(p)}>Edit</button><button className="admin-btn" disabled={busy||!!form} onClick={()=>mutate(`${API}/${p.id}/availability`,"PATCH",{available:!p.available})}>{p.available?"Make unavailable":"Make available"}</button></div></td></tr>)}
                {!products.length&&<tr><td colSpan={7}>No products found.</td></tr>}
            </tbody></table>}
        </section>
    </div>;
}
