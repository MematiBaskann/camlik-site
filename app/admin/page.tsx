"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  badge?: string;
};

const categories = ["Dondurma", "Kahve", "Soğuk İçecek", "Tatlı", "Yiyecek"];

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [logged, setLogged] = useState(false);
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "Dondurma",
    description: "",
    badge: "",
  });

  useEffect(() => {
    getProducts();
  }, []);

  async function getProducts() {
    const { data } = await supabase.from("products").select("*").order("id");
    setProducts(data || []);
  }

  function login() {
    if (user === "admin" && pass === "mehmet123S?") setLogged(true);
    else alert("Hatalı giriş");
  }

  async function saveProduct() {
    if (!form.name || !form.price) return alert("Ürün adı ve fiyat gerekli");

    if (editingId) {
      await supabase
        .from("products")
        .update({
          name: form.name,
          price: Number(form.price),
          category: form.category,
          description: form.description,
          badge: form.badge || null,
        })
        .eq("id", editingId);
    } else {
      await supabase.from("products").insert({
        name: form.name,
        price: Number(form.price),
        category: form.category,
        description: form.description,
        badge: form.badge || null,
      });
    }

    setForm({ name: "", price: "", category: "Dondurma", description: "", badge: "" });
    setEditingId(null);
    getProducts();
  }

  function edit(p: Product) {
    setEditingId(p.id);
    setForm({
      name: p.name,
      price: String(p.price),
      category: p.category,
      description: p.description,
      badge: p.badge || "",
    });
  }

  async function remove(id: number) {
    if (!confirm("Silinsin mi?")) return;
    await supabase.from("products").delete().eq("id", id);
    getProducts();
  }

  return (
    <main>
      <style>{css}</style>

      {!logged ? (
        <section className="login">
          <h1>Çamlık Admin</h1>
          <input placeholder="Kullanıcı adı" value={user} onChange={(e) => setUser(e.target.value)} />
          <input placeholder="Şifre" type="password" value={pass} onChange={(e) => setPass(e.target.value)} />
          <button onClick={login}>Giriş Yap</button>
          <a href="/">Siteye Dön</a>
        </section>
      ) : (
        <section className="panel">
          <div className="top">
            <div>
              <h1>Yönetim Paneli</h1>
              <p>Menü ürünlerini ve fiyatlarını buradan düzenle.</p>
            </div>
            <a href="/">Siteye Dön</a>
          </div>

          <div className="form">
            <input placeholder="Ürün adı" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input placeholder="Fiyat" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
            <input placeholder="Rozet: Popüler / Yeni" value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })} />
            <textarea placeholder="Açıklama" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <button onClick={saveProduct}>{editingId ? "Kaydet" : "Ürün Ekle"}</button>
          </div>

          <div className="list">
            {products.map((p) => (
              <div className="item" key={p.id}>
                <div>
                  <b>{p.name} — {p.price}₺</b>
                  <p>{p.category} • {p.description}</p>
                </div>
                <div>
                  <button onClick={() => edit(p)}>Düzenle</button>
                  <button className="danger" onClick={() => remove(p.id)}>Sil</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

const css = `
body{margin:0;background:#f6efe3;font-family:Arial,sans-serif}.login{max-width:420px;margin:80px auto;background:white;padding:30px;border-radius:24px;box-shadow:0 20px 50px #0001}.login h1{color:#184734}.login input,.form input,.form select,.form textarea{width:100%;padding:14px;border:1px solid #ddd;border-radius:14px;margin-bottom:12px}.login button,.form button{width:100%;background:#184734;color:white;border:0;border-radius:14px;padding:15px;font-weight:800;cursor:pointer}.login a{display:block;text-align:center;margin-top:15px;color:#184734}.panel{padding:30px}.top{display:flex;justify-content:space-between;align-items:center}.top h1{color:#184734;margin:0}.top p{color:#666}.top a{background:#184734;color:white;text-decoration:none;padding:13px 18px;border-radius:14px;font-weight:800}.form{background:white;padding:24px;border-radius:24px;box-shadow:0 15px 40px #0001;margin:25px 0}.form{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.form textarea{grid-column:1/4;min-height:70px}.list{background:white;border-radius:24px;padding:20px;box-shadow:0 15px 40px #0001}.item{display:flex;justify-content:space-between;gap:20px;border-bottom:1px solid #eee;padding:16px 0}.item:last-child{border-bottom:0}.item b{color:#184734}.item p{color:#666}.item button{border:0;background:#facc15;padding:10px 14px;border-radius:12px;font-weight:800;cursor:pointer;margin-left:8px}.item .danger{background:#dc2626;color:white}@media(max-width:800px){.form{grid-template-columns:1fr}.form textarea{grid-column:auto}.item,.top{flex-direction:column;align-items:flex-start}}
`;