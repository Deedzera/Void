document.addEventListener('DOMContentLoaded', () => {
  /* ── Catalogue data ──────────────────────────── */
  const ALL_PRODUCTS = [
    {
      id: 'void-executor',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzalhc1GZh_idheHI3pHDzM2rh_7sH-Sph6cZE2-3BgjamLSDaQQl8CXvZT5huQML87pUP1YhCEMBYzGBkbeO3U-8AVzk2nYhKLQhF3iiZ0KnHAjxDV_G7ogW3g9VOJ1dQ41Sb1sMOdYAatH6q0gLPZaYy5tLkqB67eZXBemvQPtepnEVTjbjTgWF6vik05PctU8s7OlYObdINkFE1MqwPbe5A5Hig_EUwTbCgNCdVqAlULVNKaMjGb-i-2JJAK0LjrI7ks3fqJcg',
      imageAlt: 'Void Executor',
      name: 'Void Executor',
      description: 'Motor de execução de alto desempenho com compatibilidade cruzada Win/Android.',
      platforms: ['win', 'android'],
      status: 'undetectable',
      freeLabel: 'Via Link (2h)',
      paidPrice: '€9,99',
      paidLabel: 'Mensal',
      ctaLabel: 'Detalhes',
      ctaIcon: 'arrow_forward',
      href: 'product.html?id=void-executor',
      seal: 'bestseller',
      tags: ['win', 'android'],
      priceNum: 9.99,
      popular: 10,
      updated: 3,
      hasFree: true,
    },
    {
      id: 'void-sentinel',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAar0O53-f5o41EOFMDq-1EAZECuyg_e170URXj0uQyb5Sw7e_OKhUiuXSbkekFJWdwS139zmgz-f0jRwErfFFM0vHm3FMz1c1BshBbYY4sZuXllTFHAYL6HCNWg8JBNsMAZmhAPuAT_Py6fcNfIKZOcujImkRAra8HPX7BN2qhdTc9N1fOCwOyVBHiJkatunVLEhiDZciKq0rOY5dBmOnQBxzD4MbKM8aHacZzcMVoQOsriyynNcQfeLLAGCRryA_acG0_LZmdB9s',
      imageAlt: 'Void Sentinel',
      name: 'Void Sentinel',
      description: 'Sistema avançado de proteção zero-trust com validação instantânea de licenças.',
      platforms: ['win'],
      status: 'operational',
      freeLabel: null,
      paidPrice: '€29,99',
      paidLabel: 'Mensal',
      ctaLabel: 'Detalhes',
      ctaIcon: 'arrow_forward',
      href: 'product.html?id=void-sentinel',
      seal: 'recommended',
      tags: ['win', 'security'],
      priceNum: 29.99,
      popular: 7,
      updated: 5,
      hasFree: false,
    },
    {
      id: 'void-optimizer',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBe4db-5N5wWB66i1XsIl9XeIirLZYybb5McbYhhXI2TZisVOIe9Vkc47PrZIe918tYrQY2DGu5meTN03VLWrmOlDEfyPf25ISEDzQ4P3zEXT9slxY5x6IifA6_vc7D9rwZtA71kFZEs_wyUE7RuFvT3-dhN9tA0DCmWOyG6t-VDpaERlbnQ0d61iV3_BV6uiBfW2HsIRXls3fKcsu_Me2M_3pYJQdGniUxbkZgjgEwQwUXJbm_jlNR5tr-B-8dDRvW9rT8CJvyxWs',
      imageAlt: 'Void Optimizer',
      name: 'Void Optimizer',
      description: 'Ferramenta de sistema de baixo nível para reduzir latência e maximizar hardware.',
      platforms: ['win'],
      status: 'operational',
      freeLabel: 'Via Link (2h)',
      paidPrice: '€14,99',
      paidLabel: 'Mensal',
      ctaLabel: 'Detalhes',
      ctaIcon: 'arrow_forward',
      href: 'product.html?id=void-optimizer',
      seal: null,
      tags: ['win', 'system'],
      priceNum: 14.99,
      popular: 6,
      updated: 1,
      hasFree: true,
    },
    {
      id: 'cyber-link-pro',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvROan6rz_DyN9TdUKgq7y2l6FxDw_LMKz_GMU9_BUtSoA1RJ0ZBD149gyu_Ptc1hkJEkJ7TWwZk-FUsiBqyHOAwDlyuAXOgUsPX2LJyS3qFThapw1gSzdCd7fJ5Tqqw99exZUqog00hNoQdg1RWErsyuVVj5NO6cIVCiJctGImaC1yGv10tmdqhWWLxuYqNGgkk-W2QWoUvaxjA2nmmQ0ph5y3SbA20R8jsz9p7jeag9jLsHcewd7QUqRzIhrVm25Ru6pwpYNF8g',
      imageAlt: 'Cyber-Link Pro',
      name: 'Cyber-Link Pro',
      description: 'Utilitário de rede com otimização de latência, filtragem de pacotes e interface glassmorphic.',
      platforms: ['win'],
      status: 'operational',
      freeLabel: null,
      paidPrice: '€24,99',
      paidLabel: 'Mensal',
      ctaLabel: 'Detalhes',
      ctaIcon: 'arrow_forward',
      href: 'product.html?id=cyber-link-pro',
      seal: null,
      tags: ['win', 'security'],
      priceNum: 24.99,
      popular: 8,
      updated: 2,
      hasFree: false,
    },
    {
      id: 'void-shield',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCulxy9_xzImWMerU2IRCxjsVueR8e8wzpf_veS_viPPpvbyRnXUq4sfJWEsMYqoe6bhLW3L9-7eWUqrGK1g78QSJ5eWprV4B1DuCLmEKY-spNOeGeoT0bpSQUEKJmiBqAecU0bEoQdGFKWUWJDWqE75pZvjiA3jUU_ln995G123DP-PsvPf6gFvtgjzfj-di3v6bqE2YPL5jnTGL_4DZCOcIqBAujLweGMvuvkV8M6kZSpY8_sDQgDLUtP3E8zVlFuUSFVxwytj-k',
      imageAlt: 'Void Shield',
      name: 'Void Shield',
      description: 'Proteção avançada para apps Android. Bloqueio de HWID por Android ID e SoC.',
      platforms: ['android'],
      status: 'undetectable',
      freeLabel: 'Via Link (2h)',
      paidPrice: '€9,99',
      paidLabel: 'Mensal',
      ctaLabel: 'Detalhes',
      ctaIcon: 'arrow_forward',
      href: 'product.html?id=void-shield',
      seal: null,
      tags: ['android', 'security'],
      priceNum: 9.99,
      popular: 5,
      updated: 4,
      hasFree: true,
    },
    {
      id: 'void-core',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKA96tBjBdZIdt7IOE4AzpT2EiN_5u1Uk_LRkUR931iFvMu0qdi0yNl_ZpjL6XtYz5Uc_RfXEakqWjEmhM5DPDhSlPqnVvaK48534YywrjE6ZGOk0mKIVm4R-lVafFKrYHJ-VE4yegL4le8ZP3Q5qHPlU5SHQUI4j8G-Dmviyfo4WSUhr7LzWMWriVL6LelCe1MLqc4UKZRPQvmDjbW5XmdvRbJ1BhKwQa4t4LU1FkeWS8n5H8oRXPZoxuWAsldMpquKdLXU5AeJU',
      imageAlt: 'Void Core SDK',
      name: 'Void Core SDK',
      description: 'Kit de desenvolvimento completo para integrar o sistema Void nos teus próprios projetos.',
      platforms: ['win', 'android'],
      status: 'operational',
      freeLabel: null,
      paidPrice: '€49,99',
      paidLabel: 'Vitalício',
      ctaLabel: 'Detalhes',
      ctaIcon: 'arrow_forward',
      href: 'product.html?id=void-core',
      seal: 'new',
      tags: ['win', 'android', 'system'],
      priceNum: 49.99,
      popular: 4,
      updated: 6,
      hasFree: false,
    },
  ];

  let currentFilter = 'all';
  let currentSort   = 'default';
  let searchQuery   = '';

  function getFiltered() {
    let products = [...ALL_PRODUCTS];

    /* category filter */
    if (currentFilter === 'free') {
      products = products.filter(p => p.hasFree);
    } else if (currentFilter !== 'all') {
      products = products.filter(p => p.tags.includes(currentFilter));
    }

    /* search */
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      products = products.filter(p =>
        p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }

    /* sort */
    if (currentSort === 'popular')   products.sort((a,b) => b.popular - a.popular);
    if (currentSort === 'updated')   products.sort((a,b) => b.updated - a.updated);
    if (currentSort === 'price-asc') products.sort((a,b) => a.priceNum - b.priceNum);
    if (currentSort === 'price-desc')products.sort((a,b) => b.priceNum - a.priceNum);
    if (currentSort === 'name')      products.sort((a,b) => a.name.localeCompare(b.name));

    return products;
  }

  function render() {
    const grid  = document.getElementById('catalogue-grid');
    const count = document.getElementById('result-count');
    if (!grid) return;

    const filtered = getFiltered();
    count.textContent = filtered.length;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="cat-empty">
          <span class="material-symbols-outlined">search_off</span>
          <p>Nenhum produto encontrado para os filtros selecionados.</p>
        </div>`;
      return;
    }

    ProductCard.renderAll('#catalogue-grid', filtered);
  }

  /* Pill filters */
  document.querySelectorAll('.cat-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      render();
    });
  });

  /* Sort */
  document.getElementById('sort-select').addEventListener('change', e => {
    currentSort = e.target.value;
    render();
  });

  /* Search */
  let searchTimeout;
  document.getElementById('search-input').addEventListener('input', e => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      searchQuery = e.target.value.trim();
      render();
    }, 250);
  });

  render();
});
