"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  badge?: string;
};

const categories = ["Tümü", "Dondurma", "Kahve", "Soğuk İçecek", "Tatlı", "Yiyecek"];

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState("Tümü");

  useEffect(() => {
    getProducts();
  }, []);

  async function getProducts() {
    const { data } = await supabase
      .from("products")
      .select("*")
      .order("id", { ascending: true });

    const unique = (data || []).filter(
      (item, index, arr) =>
        index === arr.findIndex((p) => p.name === item.name && p.price === item.price)
    );

    setProducts(unique);
  }

  const filtered = useMemo(() => {
    if (category === "Tümü") return products;
    return products.filter((p) => p.category === category);
  }, [products, category]);

  return (
    <main>
      <style>{css}</style>

      <header className="navbar">
        <div className="logo">
          <img src="/logo.jpg" alt="Çamlık logo" />
        </div>

        <nav>
          <a href="#home">ANA SAYFA</a>
          <a href="#menu">MENÜ</a>
          <a href="#story">HİKAYEMİZ</a>
          <a href="#contact">İLETİŞİM</a>
        </nav>

        <a className="callBtn" href="tel:+902663122888">ARA</a>
      </header>

      <section id="home" className="hero">
        <img src="/hero.jpg" alt="Çamlık Dondurmacısı" />

        <div className="heroButtons">
          <a href="#menu">MENÜYÜ GÖR</a>
          <a href="https://wa.me/905462568962" target="_blank">WHATSAPP</a>
        </div>
      </section>

      <section id="menu" className="menu">
        <div className="sectionTitle">
          <span>ÇAMLIK MENÜ</span>
          <h2>Lezzetlerimiz</h2>
          <p>Güncel fiyatlar ve ürünler yönetim panelinden anında değiştirilebilir.</p>
        </div>

        <div className="categories">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={category === c ? "active" : ""}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="menuGrid">
          {filtered.map((p) => (
            <div className="menuCard" key={p.id}>
              <div className="emoji">{emoji(p.category)}</div>

              {p.badge && <div className="badge">{p.badge}</div>}

              <h3>{p.name}</h3>
              <p>{p.description}</p>

              <div className="cardBottom">
                <small>{p.category}</small>
                <strong>{p.price}₺</strong>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="story" className="story">
        <div>
          <span>HİKAYEMİZ</span>
          <h2>1980’den beri Ayvalık’ta geleneksel lezzet</h2>
          <p>
            Çamlık Dondurmacısı, Ayvalık’ın sıcak yaz günlerinde serin ve tatlı
            bir mola arayan misafirler için yıllardır hizmet verir. Geleneksel
            dondurma lezzeti, kahve ve tatlı çeşitleriyle Sefa Çamlık’ta keyifli
            bir kafe deneyimi sunar.
          </p>
        </div>

        <div className="storyCards">
          <div>🍦<b>Taze Dondurma</b></div>
          <div>🌲<b>Çamlık Havası</b></div>
          <div>☕<b>Kafe Keyfi</b></div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div>
          <span>İLETİŞİM</span>
          <h2>Konum & Sipariş</h2>
          <p>Sefa Çamlık Mahallesi, İnönü Cd. No:84, Ayvalık/Balıkesir</p>
          <p>Telefon: (0266) 312 28 88</p>
        </div>

        <div className="contactBtns">
          <a href="tel:+902663122888">📞 Ara</a>
          <a href="https://wa.me/905462568962" target="_blank">💬 WhatsApp</a>
          <a href="https://www.google.com/maps/search/?api=1&query=Sefa+Çamlık+İnönü+Cd+No+84+Ayvalık" target="_blank">📍 Yol Tarifi</a>
        </div>
      </section>
    </main>
  );
}

function emoji(category: string) {
  if (category === "Dondurma") return "🍨";
  if (category === "Kahve") return "☕";
  if (category === "Soğuk İçecek") return "🍋";
  if (category === "Tatlı") return "🍰";
  return "🥪";
}

const css = `
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:#fbf7ef;color:#1d1d1d}
main{font-family:Georgia,'Times New Roman',serif}

.navbar{
  height:78px;
  background:white;
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:0 6%;
  position:sticky;
  top:0;
  z-index:99;
  box-shadow:0 1px 0 rgba(0,0,0,.08);
}

.logo{
  width:230px;
  height:70px;
  overflow:hidden;
  display:flex;
  align-items:flex-start;
}

.logo img{
  width:230px;
  transform:translateY(-4px);
}

.navbar nav{
  display:flex;
  gap:34px;
}

.navbar nav a{
  text-decoration:none;
  color:#18382d;
  font:900 12px Arial;
  letter-spacing:4px;
}

.callBtn{
  text-decoration:none;
  color:#18382d;
  border:1px solid #18382d;
  border-radius:12px;
  padding:13px 28px;
  font:900 13px Arial;
  letter-spacing:3px;
}

.hero{
  position:relative;
  width:100%;
  height:calc(100vh - 78px);
  overflow:hidden;
  background:#102d21;
}

.hero img{
  width:100%;
  height:100%;
  object-fit:cover;
  object-position:center;
  display:block;
}

.heroButtons{
  position:absolute;
  left:50%;
  bottom:58px;
  transform:translateX(-50%);
  display:flex;
  gap:28px;
  z-index:5;
}

.heroButtons a{
  min-width:220px;
  text-align:center;
  text-decoration:none;
  color:#f6d27b;
  border:2px solid #d8af58;
  background:rgba(0,0,0,.20);
  backdrop-filter:blur(2px);
  border-radius:8px;
  padding:17px 28px;
  font:900 14px Arial;
  letter-spacing:2px;
}

.menu{
  padding:85px 6%;
}

.sectionTitle{
  text-align:center;
  max-width:780px;
  margin:0 auto 36px;
}

.sectionTitle span,.story span,.contact span{
  font:900 12px Arial;
  letter-spacing:4px;
  color:#d76f62;
}

.sectionTitle h2,.story h2,.contact h2{
  font-size:50px;
  font-weight:400;
  margin:14px 0;
}

.sectionTitle p,.story p,.contact p{
  font:400 15px Arial;
  color:#666;
  line-height:1.8;
}

.categories{
  display:flex;
  justify-content:center;
  gap:12px;
  flex-wrap:wrap;
  margin-bottom:38px;
}

.categories button{
  border:1px solid #ddd;
  background:white;
  border-radius:999px;
  padding:13px 20px;
  font:900 12px Arial;
  cursor:pointer;
}

.categories .active{
  background:#1f513c;
  color:white;
}

.menuGrid{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:24px;
}

.menuCard{
  background:white;
  padding:26px;
  position:relative;
  border:1px solid rgba(0,0,0,.06);
  box-shadow:0 16px 38px rgba(0,0,0,.08);
  transition:.25s;
}

.menuCard:hover{
  transform:translateY(-6px);
}

.emoji{
  font-size:48px;
}

.badge{
  position:absolute;
  top:20px;
  right:20px;
  background:#f5e3d9;
  color:#bd5b4f;
  border-radius:999px;
  padding:7px 11px;
  font:900 11px Arial;
}

.menuCard h3{
  font-size:25px;
  font-weight:400;
  margin:20px 0 10px;
}

.menuCard p{
  font:400 14px Arial;
  color:#777;
  min-height:48px;
  line-height:1.6;
}

.cardBottom{
  border-top:1px solid #eee;
  padding-top:16px;
  display:flex;
  justify-content:space-between;
  align-items:center;
}

.cardBottom small{
  font:400 12px Arial;
  color:#777;
}

.cardBottom strong{
  font-size:25px;
  color:#1f513c;
}

.story{
  margin:20px 6% 75px;
  background:white;
  padding:60px;
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:42px;
  align-items:center;
}

.storyCards{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:14px;
}

.storyCards div{
  background:#fbf7ef;
  padding:30px;
  text-align:center;
  font-size:42px;
}

.storyCards b{
  display:block;
  margin-top:14px;
  font:900 13px Arial;
}

.contact{
  margin:0 6% 80px;
  background:#1f513c;
  color:white;
  padding:55px;
  display:flex;
  justify-content:space-between;
  gap:30px;
}

.contact h2,.contact p{
  color:white;
}

.contactBtns{
  display:flex;
  gap:12px;
  flex-wrap:wrap;
  align-items:center;
}

.contactBtns a{
  background:white;
  color:#1f513c;
  padding:15px 20px;
  border-radius:8px;
  text-decoration:none;
  font:900 13px Arial;
}

@media(max-width:1000px){
  .navbar nav{display:none}
  .menuGrid{grid-template-columns:repeat(2,1fr)}
  .story{grid-template-columns:1fr}
  .contact{flex-direction:column}
}

@media(max-width:600px){
  .logo{width:170px}
  .logo img{width:170px}
  .callBtn{padding:10px 16px}
  .hero{height:70vh}
  .heroButtons{
    bottom:25px;
    flex-direction:column;
    gap:12px;
  }
  .heroButtons a{
    min-width:190px;
    padding:13px 18px;
  }
  .menu{padding:55px 4%}
  .menuGrid{grid-template-columns:1fr}
  .story,.contact{
    margin-left:4%;
    margin-right:4%;
    padding:30px;
  }
  .storyCards{grid-template-columns:1fr}
  .sectionTitle h2,.story h2,.contact h2{
    font-size:36px;
  }
}
`;