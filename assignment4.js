const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Logger Middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.path}`);
    next();
});

// ============ DATA ============
let items = [
    { id: 1, name: "Sindhi Ajrak", price: 499, origin: "Hala" },
    { id: 2, name: "Sindhi Topi", price: 349, origin: "Hyderabad" }
];

let news = [
    { id: 1, title: "Welcome to PITP", content: "Batch-4 started", author: "Admin" },
    { id: 2, title: "Tech Symposium", content: "Event next month", author: "Event Team" }
];

// ============ API ROUTES ============
app.get('/api/items', (req, res) => res.json({ items }));
app.post('/api/items', (req, res) => {
    const { name, price } = req.body;
    if (!name || !price) return res.status(400).json({ error: "Name and price required" });
    const newItem = { id: items.length + 1, name, price, origin: "Sindh" };
    items.push(newItem);
    res.json({ success: true, item: newItem });
});
app.delete('/api/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = items.findIndex(i => i.id === id);
    if (index === -1) return res.status(404).json({ error: "Not found" });
    items.splice(index, 1);
    res.json({ success: true });
});

app.get('/api/news', (req, res) => res.json({ news }));
app.get('/api/news/:id', (req, res) => {
    const post = news.find(n => n.id === parseInt(req.params.id));
    if (!post) return res.status(404).json({ error: "Not found" });
    res.json({ post });
});
app.post('/api/news', (req, res) => {
    const { title, content, author } = req.body;
    if (!title || !content || !author) return res.status(400).json({ error: "All fields required" });
    const newPost = { id: news.length + 1, title, content, author };
    news.push(newPost);
    res.json({ success: true, post: newPost });
});
app.patch('/api/news/:id', (req, res) => {
    const post = news.find(n => n.id === parseInt(req.params.id));
    if (!post) return res.status(404).json({ error: "Not found" });
    if (req.body.title) post.title = req.body.title;
    if (req.body.content) post.content = req.body.content;
    if (req.body.author) post.author = req.body.author;
    res.json({ success: true, message: "PATCH - Only title changed", post });
});
app.put('/api/news/:id', (req, res) => {
    const index = news.findIndex(n => n.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: "Not found" });
    const { title, content, author } = req.body;
    if (!title || !content || !author) return res.status(400).json({ error: "All fields required" });
    news[index] = { ...news[index], title, content, author };
    res.json({ success: true, message: "PUT - Full replacement", post: news[index] });
});
app.delete('/api/news/:id', (req, res) => {
    const index = news.findIndex(n => n.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: "Not found" });
    news.splice(index, 1);
    res.json({ success: true });
});

// 404 for API
app.use('/api/*', (req, res) => res.status(404).json({ error: "404 - API not found" }));

// ============ FRONTEND (ONE LINK) ============
app.get('/', (req, res) => {
    res.send(`
<!DOCTYPE html>
<html>
<head>
    <title>Waleed | PITP Assignment 4</title>
    <style>
        *{margin:0;padding:0;box-sizing:border-box;}
        body{font-family:Arial;background:linear-gradient(135deg,#1a1a2e,#16213e);min-height:100vh;color:white;padding:20px;}
        .container{max-width:1100px;margin:0 auto;}
        h1{text-align:center;margin-bottom:10px;}
        .sub{text-align:center;margin-bottom:30px;opacity:0.8;}
        .status{background:rgba(255,255,255,0.1);padding:15px;border-radius:10px;text-align:center;margin-bottom:30px;}
        .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(400px,1fr));gap:20px;}
        .card{background:rgba(255,255,255,0.1);border-radius:15px;padding:20px;}
        .card h2{margin-bottom:15px;border-left:3px solid #a855f7;padding-left:10px;}
        button{background:#8b5cf6;border:none;color:white;padding:8px 16px;border-radius:8px;cursor:pointer;margin:5px;}
        button:hover{background:#6d28d9;}
        input,textarea{width:100%;padding:8px;margin:8px 0;border-radius:8px;border:none;background:rgba(255,255,255,0.1);color:white;}
        .response{background:rgba(0,0,0,0.5);border-radius:10px;padding:10px;margin-top:15px;font-size:12px;overflow-x:auto;}
        .response pre{color:#4ade80;white-space:pre-wrap;}
        .footer{text-align:center;padding:20px;margin-top:30px;border-top:1px solid rgba(255,255,255,0.1);}
        .patch-box{background:rgba(245,158,11,0.2);padding:10px;border-radius:10px;margin:15px 0;}
        @media(max-width:768px){.grid{grid-template-columns:1fr;}}
    </style>
</head>
<body>
<div class="container">
    <h1>🧣 PITP ASSIGNMENT #4</h1>
    <p class="sub">Waleed | UMS Tando Muhammad Khan | Batch-4 Phase 2</p>
    <div class="status">✅ ONE LINK | Backend + Frontend Together | http://localhost:3000</div>

    <div class="grid">
        <!-- Q1 -->
        <div class="card">
            <h2>🧣 Q1: Ajrak & Topi Shop</h2>
            <button onclick="getItems()">GET All Items</button>
            <button onclick="getItemById()">GET Item ID 1</button>
            <div style="margin:15px 0">
                <input type="text" id="itemName" placeholder="Item Name" value="Black Ajrak">
                <input type="number" id="itemPrice" placeholder="Price" value="599">
                <button onclick="addItem()">POST - Add Item</button>
            </div>
            <div>
                <input type="number" id="deleteId" placeholder="Item ID to Delete">
                <button onclick="deleteItem()">DELETE - Remove Item</button>
            </div>
            <div id="itemsRes" class="response"><pre>Click a button...</pre></div>
        </div>

        <!-- Q2 -->
        <div class="card">
            <h2>📰 Q2: Campus News</h2>
            <button onclick="getNews()">GET All News</button>
            <button onclick="getNewsById()">GET News ID 1</button>
            <div style="margin:15px 0">
                <input type="text" id="newsTitle" placeholder="Title" value="New Event">
                <textarea id="newsContent" placeholder="Content" rows="2">Exciting news from UMS!</textarea>
                <input type="text" id="newsAuthor" placeholder="Author" value="Waleed">
                <button onclick="createNews()">POST - Create News</button>
            </div>

            <div class="patch-box">
                <strong>✏️ Ali's Case (PATCH)</strong><br>
                <small>"Welcom to PITP" → "Welcome to PITP"</small>
                <input type="number" id="patchId" placeholder="News ID" value="1">
                <input type="text" id="patchTitle" placeholder="Correct Title" value="Welcome to PITP">
                <button onclick="fixTitle()">PATCH - Fix Title Only</button>
            </div>

            <div>
                <input type="number" id="deleteNewsId" placeholder="News ID to Delete">
                <button onclick="deleteNews()">DELETE - Remove News</button>
            </div>
            <div id="newsRes" class="response"><pre>Click a button...</pre></div>
        </div>
    </div>

    <div class="card">
        <h2>🔍 Test 404 Error</h2>
        <button onclick="test404()">Try /biryani (Wrong Route)</button>
        <div id="errorRes" class="response" style="margin-top:15px"></div>
    </div>

    <div class="footer">
        <p><strong>PUT vs PATCH:</strong> PATCH is best for Ali because it updates ONLY the title. PUT requires sending everything.</p>
        <p>🔗 GitHub: <a href="#" id="github" style="color:#a855f7">github.com/waleed</a> | LinkedIn: <a href="#" id="linkedin" style="color:#a855f7">linkedin.com/in/waleed</a></p>
    </div>
</div>

<script>
const API = 'http://localhost:3000/api';
async function getItems(){ const r=await fetch(API+'/items'); const d=await r.json(); document.getElementById('itemsRes').innerHTML='<pre>'+JSON.stringify(d,null,2)+'</pre>'; }
async function getItemById(){ const r=await fetch(API+'/items/1'); const d=await r.json(); document.getElementById('itemsRes').innerHTML='<pre>'+JSON.stringify(d,null,2)+'</pre>'; }
async function addItem(){ const item={name:document.getElementById('itemName').value,price:parseInt(document.getElementById('itemPrice').value)}; const r=await fetch(API+'/items',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(item)}); const d=await r.json(); document.getElementById('itemsRes').innerHTML='<pre>'+JSON.stringify(d,null,2)+'</pre>'; getItems(); }
async function deleteItem(){ const id=document.getElementById('deleteId').value; if(!id)return; const r=await fetch(API+'/items/'+id,{method:'DELETE'}); const d=await r.json(); document.getElementById('itemsRes').innerHTML='<pre>'+JSON.stringify(d,null,2)+'</pre>'; getItems(); }
async function getNews(){ const r=await fetch(API+'/news'); const d=await r.json(); document.getElementById('newsRes').innerHTML='<pre>'+JSON.stringify(d,null,2)+'</pre>'; }
async function getNewsById(){ const r=await fetch(API+'/news/1'); const d=await r.json(); document.getElementById('newsRes').innerHTML='<pre>'+JSON.stringify(d,null,2)+'</pre>'; }
async function createNews(){ const news={title:document.getElementById('newsTitle').value,content:document.getElementById('newsContent').value,author:document.getElementById('newsAuthor').value}; const r=await fetch(API+'/news',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(news)}); const d=await r.json(); document.getElementById('newsRes').innerHTML='<pre>'+JSON.stringify(d,null,2)+'</pre>'; getNews(); }
async function fixTitle(){ const id=document.getElementById('patchId').value; const title=document.getElementById('patchTitle').value; const r=await fetch(API+'/news/'+id,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({title})}); const d=await r.json(); document.getElementById('newsRes').innerHTML='<pre>'+JSON.stringify(d,null,2)+'</pre><p style="color:#10b981">✅ Only title changed using PATCH!</p>'; getNews(); }
async function deleteNews(){ const id=document.getElementById('deleteNewsId').value; if(!id)return; const r=await fetch(API+'/news/'+id,{method:'DELETE'}); const d=await r.json(); document.getElementById('newsRes').innerHTML='<pre>'+JSON.stringify(d,null,2)+'</pre>'; getNews(); }
async function test404(){ const r=await fetch('http://localhost:3000/biryani'); const d=await r.json(); document.getElementById('errorRes').innerHTML='<pre>'+JSON.stringify(d,null,2)+'</pre>'; }
getItems(); getNews();
</script>
</body>
</html>
    `);
});

// Final 404
app.use((req, res) => res.status(404).json({ error: "404 - Page Not Found" }));

app.listen(PORT, () => console.log(`\n✅ ONE LINK: http://localhost:${PORT}\n`));