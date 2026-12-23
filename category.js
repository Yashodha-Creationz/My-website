
(() => {
  const root = document.getElementById('productGrid');
  const category = document.body.dataset.category;
  const titles = {
    Poshak: ['Laddu Gopal Poshak','Beautiful dresses and festive poshak for your beloved Laddu Gopal.'],
    Shringar: ['Laddu Gopal Shringar','Thoughtful adornments and little details to complete your daily seva.'],
    Jewellery: ['Laddu Gopal Jewellery','Devotional jewellery and delicate ornaments selected with love.'],
    Mukut: ['Laddu Gopal Mukut','Traditional mukut and crowns for your beloved Bal Gopal.'],
    Accessories: ['Laddu Gopal Accessories','Beautiful accessories and essentials for your beloved Laddu Gopal.']
  };
  const [title, description] = titles[category] || [category, 'Explore our devotional collection.'];
  document.title = `${title} | Yashodha's Creationz`;
  document.getElementById('pageTitle').textContent = title;
  document.getElementById('pageDescription').textContent = description;
  const status = document.getElementById('status');
  const rupees = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(Number(n||0));
  function showEmpty(message) {
    root.innerHTML = `<div class="empty"><h2>Our collection is coming soon</h2><p>${message}</p><p>Please visit again as we add new creations with love and devotion.</p><a href="../#contact">Contact us</a></div>`;
  }
  function card(p) {
    const article=document.createElement('article'); article.className='card';
    const photo=document.createElement('div'); photo.className='photo';
    if(p.image_url){const img=document.createElement('img');img.src=p.image_url;img.alt=p.name||title;img.loading='lazy';photo.appendChild(img);}
    const body=document.createElement('div');body.className='body';
    const type=document.createElement('div');type.className='type';type.textContent=category;
    const name=document.createElement('h2');name.textContent=p.name||'Devotional creation';
    const desc=document.createElement('div');desc.className='desc';desc.textContent=p.description||'Made with love and devotion.';
    const price=document.createElement('div');price.className='price';price.textContent=rupees(p.price);
    body.append(type,name,desc,price);article.append(photo,body);return article;
  }
  async function load() {
    if(!window.supabase || !window.SUPABASE_URL || !window.SUPABASE_PUBLISHABLE_KEY) {
      status.textContent='The catalogue is temporarily unavailable. Please try again later.'; return;
    }
    try {
      const client=window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_PUBLISHABLE_KEY);
      const {data,error}=await client.from('products').select('id,name,category,price,description,image_url,stock_quantity').eq('is_published',true).eq('category',category).order('created_at',{ascending:false});
      if(error) throw error;
      status.remove();
      if(!data || data.length===0){showEmpty('There are no published products in this category yet.');return;}
      data.forEach(p=>root.appendChild(card(p)));
    } catch(err) {
      console.error('Could not load public catalogue:',err);
      status.textContent='We are preparing this collection. Please check back soon.';
    }
  }
  load();
})();
