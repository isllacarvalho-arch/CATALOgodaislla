document.addEventListener('DOMContentLoaded', () => {
    // Dados (imagens do Unsplash)
    const products = [
      { name: "Notebook Gamer ASUS TUF", price: 6499.90, image: "https://images.unsplash.com/photo-1610465299990-6c3b4e14e75c?auto=format&fit=crop&w=800&q=80" },
      { name: "Smartphone Samsung Galaxy S24", price: 3999.00, image: "https://images.unsplash.com/photo-1616531770192-6eae8bdb3a52?auto=format&fit=crop&w=800&q=80" },
      { name: "Monitor LG Ultrawide 29''", price: 1299.99, image: "https://images.unsplash.com/photo-1587202372775-98927a742b4a?auto=format&fit=crop&w=800&q=80" },
      { name: "Teclado Mecânico RGB", price: 399.50, image: "https://images.unsplash.com/photo-1610421645760-48e7a31e0c27?auto=format&fit=crop&w=800&q=80" },
      { name: "Mouse Gamer Logitech G Pro", price: 249.90, image: "https://images.unsplash.com/photo-1611212825563-08f7bda7c7a5?auto=format&fit=crop&w=800&q=80" },
      { name: "Fone Bluetooth Sony WH-1000XM5", price: 1899.00, image: "https://images.unsplash.com/photo-1612100255078-d1f5a6d8f46c?auto=format&fit=crop&w=800&q=80" },
      { name: "Câmera Canon EOS R50", price: 4599.99, image: "https://images.unsplash.com/photo-1623776051894-7013f6f2f75c?auto=format&fit=crop&w=800&q=80" },
      { name: "Caixa de Som JBL Charge 5", price: 799.00, image: "https://images.unsplash.com/photo-1613425129229-1a4f58f7c984?auto=format&fit=crop&w=800&q=80" }
    ];
  
    // Elementos
    const productList = document.getElementById('productList');
    const searchInput = document.getElementById('search');
    const sortNameBtn = document.getElementById('sortName');
    const sortNameDescBtn = document.getElementById('sortNameDesc');
    const sortPriceBtn = document.getElementById('sortPrice');
    const sortPriceDescBtn = document.getElementById('sortPriceDesc');
    const gridViewBtn = document.getElementById('gridView');
    const listViewBtn = document.getElementById('listView');
  
    // Estado atual (o que está sendo exibido)
    let currentItems = [...products];
  
    // Formata moeda
    function currency(v) {
      return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }
  
    // Busca linear por nome (retorna novo array)
    function linearSearch(term) {
      if (!term) return [...products];
      const lower = term.trim().toLowerCase();
      const results = [];
      for (let i = 0; i < products.length; i++) {
        if (products[i].name.toLowerCase().includes(lower)) results.push(products[i]);
      }
      return results;
    }
  
    // Bubble Sort por nome (didático)
    function bubbleSortByName(arr, asc = true) {
      const a = arr.slice();
      for (let i = 0; i < a.length; i++) {
        let swapped = false;
        for (let j = 0; j < a.length - 1 - i; j++) {
          const cmp = a[j].name.localeCompare(a[j + 1].name, 'pt-BR', { sensitivity: 'base' });
          if ((asc && cmp > 0) || (!asc && cmp < 0)) {
            [a[j], a[j + 1]] = [a[j + 1], a[j]];
            swapped = true;
          }
        }
        if (!swapped) break;
      }
      return a;
    }
  
    // Renderiza lista de produtos
    function render(list) {
      currentItems = list.slice();
      productList.innerHTML = '';
  
      if (!list || list.length === 0) {
        const no = document.createElement('div');
        no.className = 'no-results';
        no.textContent = 'Nenhum produto encontrado. Tente outro termo.';
        productList.appendChild(no);
        return;
      }
  
      for (const p of list) {
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML = `
          <div class="thumb">
            <img src="${p.image}" alt="${p.name}" loading="lazy">
          </div>
          <h3>${p.name}</h3>
          <p class="desc">Produto de qualidade — características rápidas e relevantes.</p>
          <div class="price">
            <div class="value">${currency(p.price)}</div>
            <div class="badge">Disponível</div>
          </div>
        `;
        productList.appendChild(card);
      }
    }
  
    // Eventos
    searchInput.addEventListener('input', () => {
      const q = searchInput.value;
      const found = linearSearch(q);
      render(found);
    });
  
    sortNameBtn.addEventListener('click', () => {
      const src = currentItems.length ? currentItems : products;
      render(bubbleSortByName(src, true));
    });
  
    sortNameDescBtn.addEventListener('click', () => {
      const src = currentItems.length ? currentItems : products;
      render(bubbleSortByName(src, false));
    });
  
    sortPriceBtn.addEventListener('click', () => {
      const src = currentItems.length ? currentItems.slice() : products.slice();
      src.sort((a, b) => a.price - b.price);
      render(src);
    });
  
    sortPriceDescBtn.addEventListener('click', () => {
      const src = currentItems.length ? currentItems.slice() : products.slice();
      src.sort((a, b) => b.price - a.price);
      render(src);
    });
  
    gridViewBtn.addEventListener('click', () => {
      gridViewBtn.classList.add('active');
      listViewBtn.classList.remove('active');
      productList.className = 'product-grid';
    });
  
    listViewBtn.addEventListener('click', () => {
      listViewBtn.classList.add('active');
      gridViewBtn.classList.remove('active');
      productList.className = 'product-list-view';
    });
  
    // Inicializa exibindo todos
    render(products);
  });
  