/**
 * Script de Interatividade - Portfólio Acadêmico Grupo Ferrero®
 * Curso: Sistemas para Internet (2º Período)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Atualiza o ano automaticamente no rodapé
  const anoSpan = document.getElementById('anoAtual');
  if (anoSpan) {
    anoSpan.textContent = new Date().getFullYear();
  }

  // 2. Efeito de sombra na barra de navegação ao rolar e destaque de link ativo
  const navbar = document.querySelector('.navbar-ferrero');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const sections = document.querySelectorAll('main section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Destaca o item de menu correspondente à seção visível
    let currentSectionId = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // Fecha o menu hambúrguer automaticamente no mobile ao clicar em um link
  const menuCollapse = document.getElementById('menuPrincipal');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (menuCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(menuCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });
  });

  // 3. Dados e Modal Interativo para Detalhes dos Produtos
  const catalogoProdutos = {
    rocher: {
      titulo: 'Ferrero Rocher® — Especialidade em Praliné',
      lancamento: '1982 (Itália)',
      categoria: 'Confeitaria Fina & Presentes',
      descricao:
        'Criado para democratizar a experiência da alta confeitaria italiana, combina textura crocante e cremosa em camadas distintas, finalizado com a icônica embalagem dourada.',
      diferenciais: [
        'Avelã inteira selecionada e torrada no ponto ideal',
        'Camada externa de chocolate ao leite com pedaços de avelã',
        'Referência mundial em embalagens para datas comemorativas'
      ]
    },
    nutella: {
      titulo: 'Nutella® — O Creme de Avelã Original',
      lancamento: '1964 (Alba, Itália)',
      categoria: 'Cremes Doces & Café da Manhã',
      descricao:
        'Nascida da evolução da Pasta Gianduja criada por Pietro Ferrero, Nutella® tornou-se sinônimo global de creme de avelã com cacau.',
      diferenciais: [
        'Receita padronizada com 7 ingredientes essenciais',
        'Sem adição de corantes ou conservantes artificiais',
        'Pote icônico com design amplamente reconhecido'
      ]
    },
    kinder: {
      titulo: 'Kinder® — Linha Dedicada à Família',
      lancamento: '1968 (Itália e Alemanha)',
      categoria: 'Chocolates Infantis & Familiares',
      descricao:
        'Desenvolvida sob o conceito de porções equilibradas para crianças e momentos compartilhados entre pais e filhos.',
      diferenciais: [
        'Maior proporção de leite na composição do recheio',
        'Porções embaladas individualmente para controle de consumo',
        'Inclui clássicos como Kinder Ovo®, Kinder Bueno® e Kinder Chocolate®'
      ]
    },
    tictac: {
      titulo: 'Tic Tac® — Pastilhas Refrescantes',
      lancamento: '1969 (Itália)',
      categoria: 'Confeitaria & Refrescância',
      descricao:
        'Pastilhas produzidas por meio de um processo exclusivo de camadas que proporciona liberação gradual de sabor e frescor.',
      diferenciais: [
        'Embalagem flip-top portátil e funcional',
        'Mais de 100 camadas finas aplicadas em cada pastilha',
        'Variedade de sabores frutados e mentolados'
      ]
    }
  };

  const modalElement = document.getElementById('produtoModal');
  const produtoModal = new bootstrap.Modal(modalElement);
  const modalTitle = document.getElementById('produtoModalLabel');
  const modalBody = document.getElementById('produtoModalBody');

  document.querySelectorAll('.btn-detalhe-produto').forEach((botao) => {
    botao.addEventListener('click', () => {
      const chave = botao.getAttribute('data-produto');
      const info = catalogoProdutos[chave];

      if (info) {
        modalTitle.textContent = info.titulo;
        modalBody.innerHTML = `
          <div class="mb-3">
            <span class="badge bg-ferrero-red me-2">${info.categoria}</span>
            <span class="badge bg-secondary">Lançamento: ${info.lancamento}</span>
          </div>
          <p class="text-muted">${info.descricao}</p>
          <h4 class="h6 fw-bold text-brown mt-3">Destaques do Produto:</h4>
          <ul class="small text-muted mb-0">
            ${info.diferenciais.map((item) => `<li class="mb-1">${item}</li>`).join('')}
          </ul>
        `;
        produtoModal.show();
      }
    });
  });

  // 4. Filtro Interativo da Seção Portfólio
  const filterButtons = document.querySelectorAll('.btn-filter');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filtro = btn.getAttribute('data-filter');

      portfolioItems.forEach((item) => {
        const categoria = item.getAttribute('data-category');
        if (filtro === 'todos' || categoria === filtro) {
          item.classList.remove('hidden-item');
        } else {
          item.classList.add('hidden-item');
        }
      });
    });
  });

  // 5. Validação Visual e Simulação de Envio do Formulário de Contato
  const formContato = document.getElementById('formContato');
  const feedbackContato = document.getElementById('feedbackContato');

  if (formContato) {
    formContato.addEventListener('submit', (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!formContato.checkValidity()) {
        formContato.classList.add('was-validated');
        feedbackContato.classList.add('d-none');
        return;
      }

      // Exibe confirmação visual sem enviar dados externos
      formContato.classList.remove('was-validated');
      feedbackContato.classList.remove('d-none');
      formContato.reset();
    });
  }
});
