/**
 * AUREA CONCIERGE | Catálogo Orbital de 9 Verticais Prime, Especialistas & Geolocalização
 * Designed by Eng° Produção Alan Gondim
 */

window.AUREA_GEO_ZONES = [
  { id: 'paiva', name: 'Condomínio Reserva do Paiva • Cabo de Santo Agostinho', factor: 1.0, etaBase: 14 },
  { id: 'marina', name: 'Recife Marina / Cabanga Iate Clube • Polo Náutico VIP', factor: 0.92, etaBase: 11 },
  { id: 'bv', name: 'Avenida Boa Viagem / Pier Maurício de Nassau • Recife', factor: 1.12, etaBase: 16 },
  { id: 'alphaville', name: 'Alphaville Pernambuco / Brennand • Zona Oeste', factor: 1.24, etaBase: 22 },
  { id: 'heliporto', name: 'Heliponto Executivo / Aeroporto Internacional • Hangar VIP', factor: 1.05, etaBase: 15 },
  { id: 'carneiros', name: 'Praia dos Carneiros / Tamandaré • Litoral Sul Prime', factor: 1.55, etaBase: 42 }
];

window.AUREA_ORBITAL_SERVICES = [
  {
    id: 'arquitetura',
    labels: {
      'pt-BR': 'Arquitetura 3D',
      'en-US': '3D Architecture',
      'es-ES': 'Arquitectura 3D',
      'fr-FR': 'Architecture 3D',
      'it-IT': 'Architettura 3D',
      'de-DE': '3D-Architektur',
      'zh-CN': '3D建筑设计',
      'ja-JP': '3D建築設計',
      'ar-AE': 'العمارة 3D'
    },
    category: 'Arquitetura, Interiores & BIM 3D',
    title: 'Arquitetura & Gêmeo Digital 3D (Raio-X Predial)',
    desc: 'Projetos autorais de alto padrão e mapeamento 3D interativo com visualização Raio-X das instalações ocultas de água, gás e elétrica antes de qualquer reforma.',
    iconName: 'Compass',
    color: '#D4AF37',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=85',
    packages: [
      {
        id: 'arq-projeto-interiores',
        name: 'Projeto Arquitetônico & Design de Interiores',
        duration: 'Visita Diagnóstica (2h)',
        badge: 'Orçamento Sob Medida',
        includes: ['Estudo preliminar e layout humanizado em 3D', 'Detalhamento completo de marcenaria e luminotécnica', 'Compatibilização de instalações (hidráulica, gás e climatização)', 'Acompanhamento técnico de execução']
      },
      {
        id: 'arq-mapeamento-3d',
        name: 'Mapeamento 3D As-Built & Raio-X Predial',
        duration: 'Levantamento Técnico (3h)',
        badge: 'Tecnologia Exclusiva',
        includes: ['Maquete 3D interativa do imóvel com armários articulados', 'Mapeamento de tubulações de água, esgoto, gás e elétrica', 'Prevenção total contra perfurações acidentais', 'Acesso vitalício via link web e Google Drive']
      },
      {
        id: 'arq-reforma-turnkey',
        name: 'Reforma Residencial "Chave na Mão"',
        duration: 'Visita Executiva (2h)',
        badge: 'Gestão Integral',
        includes: ['Cronograma físico-financeiro integrado no Google Sheets', 'Curadoria de fornecedores e acabamentos nobres', 'Integração automática com pintura fina e limpeza pós-obra', 'Relatórios semanais em vídeo e foto']
      }
    ],
    candidates: [
      {
        name: 'Arq. Mariana Valença',
        role: 'Arquiteta Titular & Especialista BIM 3D',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=85',
        certs: ['CAU Ativo', 'Modelagem BIM 3D & Raio-X', 'Obras Residenciais Prime'],
        skillScore: 99,
        availScore: 98,
        baseKm: 4.1,
        nextSlot: 'Hoje • 14:30',
        calendarId: 'agenda.arquitetura@aureaconcierge.com.br'
      },
      {
        name: 'Arq. Rodrigo Azevedo',
        role: 'Coordenador de Interiores & Luminotécnica',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=85',
        certs: ['CAU Ativo', 'Lighting Design', 'Revit / 3D'],
        skillScore: 95,
        availScore: 91,
        baseKm: 8.9,
        nextSlot: 'Amanhã • 10:00',
        calendarId: 'agenda.interiores@aureaconcierge.com.br'
      }
    ]
  },
  {
    id: 'yachting',
    labels: {
      'pt-BR': 'Yachting & Marina',
      'en-US': 'Yachting & Marina',
      'es-ES': 'Yachting y Marina',
      'fr-FR': 'Yachting & Marina',
      'it-IT': 'Yachting & Marina',
      'de-DE': 'Yachting & Marina',
      'zh-CN': '游艇与码头',
      'ja-JP': 'ヨット・マリーナ',
      'ar-AE': 'اليخوت والمرسى'
    },
    category: 'Náutica & Charters VIP',
    title: 'Yachting, Gestão de Embarcações & Charter Privado',
    desc: 'Gestão completa de iates e lanchas na marina: detalhamento náutico de casco e teca, revisão preventiva de motores, tripulação certificada e roteiros privativos.',
    iconName: 'Anchor',
    color: '#38BDF8',
    image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=1400&q=85',
    packages: [
      {
        id: 'yacht-detail',
        name: 'Detailing Náutico, Polimento & Tratamento de Teca',
        duration: 'Inspeção na Marina (1h30)',
        badge: 'Orçamento Sob Medida',
        includes: ['Polimento técnico de gelcoat e proteção cerâmica marítima', 'Limpeza profunda e selagem de deck em madeira teca', 'Higienização de cabines, estofados náuticos e inox', 'Relatório fotográfico no Google Drive']
      },
      {
        id: 'yacht-gestao',
        name: 'Gestão Mensal de Embarcação & Prontidão',
        duration: 'Vistoria Técnica (2h)',
        badge: 'Plano Customizado',
        includes: ['Check-up semanal de baterias, bombas de porão e motores', 'Abastecimento, provisões de bordo e climatização pré-embarque', 'Controle de manutenção preventiva no Google Sheets', 'Comandante e marinheiros homologados sob demanda']
      },
      {
        id: 'yacht-charter',
        name: 'Charter Privado & Experiência Gastronômica a Bordo',
        duration: 'Briefing VIP (1h)',
        badge: 'Atendimento Exclusivo',
        includes: ['Curadoria de roteiros exclusivos (Carneiros, Noronha, Paiva)', 'Chef e sommelier embarcados', 'Protocolo de sigilo e segurança marítima integral', 'Concierge completo de marina']
      }
    ],
    candidates: [
      {
        name: 'Comte. Felipe Albuquerque',
        role: 'Capitão Mestre & Gestor de Frota Náutica',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=85',
        certs: ['Capitania dos Portos', 'Iates 50 a 95 pés', 'Detailing Náutico'],
        skillScore: 99,
        availScore: 97,
        baseKm: 3.2,
        nextSlot: 'Hoje • 16:00',
        calendarId: 'agenda.yachting@aureaconcierge.com.br'
      },
      {
        name: 'Eng. Lucas Marinho',
        role: 'Engenheiro Naval & Sistemas Propulsores',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=85',
        certs: ['Volvo Penta / MTU / MAN', 'Vistoria Pré-Compra'],
        skillScore: 96,
        availScore: 89,
        baseKm: 9.5,
        nextSlot: 'Amanhã • 09:00',
        calendarId: 'agenda.naval@aureaconcierge.com.br'
      }
    ]
  },
  {
    id: 'housekeeping',
    labels: {
      'pt-BR': 'Housekeeping & Pós-Obra',
      'en-US': 'Turnkey Housekeeping',
      'es-ES': 'Limpieza Post-Obra',
      'fr-FR': 'Gouvernance & Post-Travaux',
      'it-IT': 'Housekeeping & Post-Cantiere',
      'de-DE': 'Bauendreinigung & Pflege',
      'zh-CN': '竣工精保洁管家',
      'ja-JP': '竣工後ハウスキーピング',
      'ar-AE': 'التنظيف الفاخر'
    },
    category: 'Hotelaria & Pós-Obra',
    title: 'Housekeeping & Pós-Obra Pronto para Morar',
    desc: 'Higienização cirúrgica pós-reforma sem agredir mármores importados ou metais nobres, finalizada com sanitização a vapor e assinatura olfativa exclusiva.',
    iconName: 'Sparkles',
    color: '#34D399',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
    packages: [
      {
        id: 'hk-pos-obra',
        name: 'Protocolo Pós-Obra "Chave na Mão"',
        duration: 'Vistoria Técnica (1h)',
        badge: 'Sob Orçamento',
        includes: ['Remoção técnica de respingos de tinta, gesso e silicone', 'Limpeza interna detalhada de marcenaria e trilhos', 'Polimento e proteção de mármores, granitos e metais', 'Aromatização exclusiva (Chá Branco & Figo) pronta para morar']
      },
      {
        id: 'hk-deep-clean',
        name: 'Deep Cleaning & Sanitização Residencial',
        duration: 'Avaliação In Loco (1h)',
        badge: 'Sob Orçamento',
        includes: ['Higienização a vapor de estofados, cortinas e colchões', 'Limpeza de vidros altos, lustres e áreas gourmet', 'Organização padrão hotelaria 5 estrelas', 'Checklist de 85 pontos no Google Drive']
      },
      {
        id: 'hk-pre-evento',
        name: 'Concierge Pré & Pós-Recepção / Eventos',
        duration: 'Briefing & Visita (1h)',
        badge: 'Atendimento VIP',
        includes: ['Preparação impecável do imóvel antes dos convidados', 'Polimento de cristais, prataria e lavabos', 'Restauração completa do ambiente na manhã seguinte', 'Equipe com termo de confidencialidade']
      }
    ],
    candidates: [
      {
        name: 'Beatriz Alencar',
        role: 'Governanta Executiva & Especialista Pós-Obra',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=85',
        certs: ['Hospitalidade 5★', 'Protocolo Zero Risco Mármores', 'Curadoria Olfativa'],
        skillScore: 100,
        availScore: 95,
        baseKm: 4.9,
        nextSlot: 'Hoje • 14:00',
        calendarId: 'agenda.housekeeping@aureaconcierge.com.br'
      }
    ]
  },
  {
    id: 'automotivo',
    labels: {
      'pt-BR': 'Frota & Blindados',
      'en-US': 'Fleet & Armored Care',
      'es-ES': 'Flota y Blindados',
      'fr-FR': 'Flotte & Blindés',
      'it-IT': 'Flotta & Blindati',
      'de-DE': 'Fuhrpark & Gepanzerte',
      'zh-CN': '豪车与防弹车队',
      'ja-JP': '愛車・防弾車両ケア',
      'ar-AE': 'الأسطول والمصفحات'
    },
    category: 'Estética Automotiva In Loco',
    title: 'Estética Automotiva & Gestão de Frota em Condomínio',
    desc: 'Atendimento na garagem do condomínio com unidade móvel autônoma (água e energia próprias), vitrificação cerâmica e manutenção especializada em blindados.',
    iconName: 'Car',
    color: '#FBBF24',
    image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1400&q=85',
    packages: [
      {
        id: 'auto-detail',
        name: 'Detalhamento Técnico & Higienização Interna',
        duration: 'Avaliação na Vaga (40min)',
        badge: 'Orçamento Sob Medida',
        includes: ['Lavagem técnica sem riscos (método dois baldes/vapor)', 'Hidratação de couro nobre com acabamento fosco original', 'Oxi-sanitização do ar-condicionado', 'Proteção de pintura com selante SiO2']
      },
      {
        id: 'auto-frota',
        name: 'Gestão de Frota Familiar (Múltiplos Veículos)',
        duration: 'Inspeção de Frota (1h)',
        badge: 'Plano Customizado',
        includes: ['Atendimento programado na garagem do condomínio', 'Calibragem com nitrogênio e check-up de fluidos/bateria', 'Planilha de controle preventivo no Google Sheets', 'Alerta automático de revisão via WhatsApp']
      },
      {
        id: 'auto-vitrificacao',
        name: 'Vitrificação Cerâmica & Vidros Blindados',
        duration: 'Avaliação de Verniz (45min)',
        badge: 'Sob Orçamento',
        includes: ['Correção técnica de verniz (polimento fino)', 'Coating cerâmico de alta dureza', 'Cristalização hidrófoba de para-brisa e teto panorâmico', 'Certificado digital no Google Drive']
      }
    ],
    candidates: [
      {
        name: 'Rafael Monteiro',
        role: 'Master Detailer & Gestor de Frotas Prime',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=85',
        certs: ['Certificação Gtechniq / CarPro', 'Vidros Blindados', 'Unidade Móvel Autônoma'],
        skillScore: 99,
        availScore: 97,
        baseKm: 2.8,
        nextSlot: 'Hoje • 15:00',
        calendarId: 'agenda.frota@aureaconcierge.com.br'
      }
    ]
  },
  {
    id: 'paisagismo',
    labels: {
      'pt-BR': 'Paisagismo Prime',
      'en-US': 'Prime Landscaping',
      'es-ES': 'Paisajismo Prime',
      'fr-FR': 'Paysagisme Prime',
      'it-IT': 'Paesaggistica Prime',
      'de-DE': 'Landschaftsbau Prime',
      'zh-CN': '高端园林景观',
      'ja-JP': 'プライム造園',
      'ar-AE': 'تنسيق الحدائق'
    },
    category: 'Áreas Externas & Biofilia',
    title: 'Paisagismo & Jardinagem Botânica',
    desc: 'Poda artística com equipamentos silenciosos a bateria, manutenção de jardins verticais e automação de irrigação para residências e coberturas.',
    iconName: 'Trees',
    color: '#10B981',
    image: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1400&q=85',
    packages: [
      {
        id: 'paisagismo-pontual',
        name: 'Manutenção Estética & Poda Fina',
        duration: 'Visita Técnica (1h)',
        badge: 'Sob Orçamento',
        includes: ['Poda de formação e topiaria', 'Adubação foliar orgânica', 'Limpeza e recolhimento 100% ensacado', 'Relatório fotográfico no Google Drive']
      },
      {
        id: 'paisagismo-mensal',
        name: 'Plano de Conservação Mensal (Quinzenal)',
        duration: 'Vistoria Botânica (1h)',
        badge: 'Proposta Personalizada',
        includes: ['Visitas quinzenais programadas no Google Calendar', 'Controle preventivo de pragas sem odor', 'Calibração de irrigação automatizada', 'Suporte prioritário via WhatsApp']
      },
      {
        id: 'paisagismo-revitalizacao',
        name: 'Implantação & Revitalização de Jardim Vertical',
        duration: 'Visita & Projeto (1h30)',
        badge: 'Sob Orçamento',
        includes: ['Substituição e curadoria de espécies nobres', 'Tratamento de substrato e drenagem', 'Check-up de iluminação cênica', 'Garantia botânica assistida']
      }
    ],
    candidates: [
      {
        name: 'Eng. Henrique Vasconcellos',
        role: 'Arquiteto Paisagista & Botânico Sênior',
        avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=85',
        certs: ['CREA Ativo', 'Irrigação Hunter/RainBird', 'Poda Ornamental'],
        skillScore: 98,
        availScore: 94,
        baseKm: 6.1,
        nextSlot: 'Amanhã • 08:30',
        calendarId: 'agenda.paisagismo@aureaconcierge.com.br'
      }
    ]
  },
  {
    id: 'pintura',
    labels: {
      'pt-BR': 'Pintura Fina',
      'en-US': 'Fine Painting',
      'es-ES': 'Pintura Fina',
      'fr-FR': 'Peinture Fine',
      'it-IT': 'Pittura Fine',
      'de-DE': 'Feinmalerei',
      'zh-CN': '无味艺术涂装',
      'ja-JP': '無臭ファイン塗装',
      'ar-AE': 'الطلاء الفاخر'
    },
    category: 'Acabamento Arquitetônico',
    title: 'Pintura Residencial Interna & Externa sem Odor',
    desc: 'Isolamento integral do mobiliário e obras de arte, lixamento com aspiração zero poeira, tintas sem odor e efeitos decorativos contemporâneos.',
    iconName: 'Paintbrush',
    color: '#F59E0B',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    packages: [
      {
        id: 'pintura-refresh',
        name: 'Refresh de Ambientes (Living / Suítes)',
        duration: 'Vistoria Técnica (1h)',
        badge: 'Orçamento Sob Medida',
        includes: ['Proteção integral de móveis, pisos e luminárias', 'Correção de microfissuras e nivelamento fino', 'Aplicação de tinta premium sem odor (secagem rápida)', 'Entrega com limpeza fina do ambiente']
      },
      {
        id: 'pintura-efeitos',
        name: 'Parede Assinatura (Velvet / Cimento / Marmorizado)',
        duration: 'Visita & Amostras (1h)',
        badge: 'Sob Orçamento',
        includes: ['Consultoria de paleta integrada ao projeto luminotécnico', 'Aplicação artesanal de efeito decorativo exclusivo', 'Resina protetora hidro-repelente', 'Amostra física aprovada previamente no local']
      },
      {
        id: 'pintura-fachada',
        name: 'Restauração de Fachada & Muros Externos',
        duration: 'Inspeção Técnica (1h30)',
        badge: 'Proposta Detalhada',
        includes: ['Hidrojateamento controlado e tratamento anti-fungos', 'Selador elastomérico impermeabilizante', 'Pintura externa resistente a maresia e raios UV', 'Cronograma compartilhado no Google Sheets']
      }
    ],
    candidates: [
      {
        name: 'Mestre Carlos Eduardo Lima',
        role: 'Especialista em Acabamento Fino & Texturas',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=85',
        certs: ['Airless Zero Poeira', 'Tintas Sem Odor', 'NR-35 Trabalho em Altura'],
        skillScore: 97,
        availScore: 93,
        baseKm: 7.0,
        nextSlot: 'Amanhã • 09:30',
        calendarId: 'agenda.pintura@aureaconcierge.com.br'
      }
    ]
  },
  {
    id: 'aviation',
    labels: {
      'pt-BR': 'Aviação Executiva',
      'en-US': 'Private Aviation',
      'es-ES': 'Aviación Ejecutiva',
      'fr-FR': 'Aviation Privée',
      'it-IT': 'Aviazione Privata',
      'de-DE': 'Privatluftfahrt',
      'zh-CN': '私人航空管家',
      'ja-JP': 'プライベート航空',
      'ar-AE': 'الطيران الخاص'
    },
    category: 'Mobilidade Aérea VIP',
    title: 'Aviação Executiva, Helicópteros & Detailing Aeronáutico',
    desc: 'Fretamento on-demand de jatos e helicópteros, coordenação de pouso em helipontos privados e higienização técnica de cabines.',
    iconName: 'Plane',
    color: '#A78BFA',
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1400&q=85',
    packages: [
      {
        id: 'av-charter',
        name: 'Fretamento Executivo & Traslado Heliponto',
        duration: 'Briefing de Voo (30min)',
        badge: 'Cotação Imediata',
        includes: ['Aeronaves bimotor e jatos homologados RBAC 135', 'Coordenação de plano de voo e heliponto privado', 'Catering VIP a bordo', 'Sigilo absoluto de passageiros']
      },
      {
        id: 'av-detail',
        name: 'Detailing Aeronáutico & Higienização de Cabine',
        duration: 'Inspeção no Hangar (1h)',
        badge: 'Sob Orçamento',
        includes: ['Produtos certificados para aviação (Boeing/Airbus spec)', 'Hidratação de couro aeronáutico e tratamento de acrílicos', 'Polimento de bordos de ataque', 'Laudo técnico no Google Drive']
      }
    ],
    candidates: [
      {
        name: 'Cmte. Alexandre Siqueira',
        role: 'Coordenador de Operações Aéreas & Charter',
        avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=400&q=85',
        certs: ['Homologação ANAC', 'Operações Heliponto', 'Concierge de Bordo'],
        skillScore: 99,
        availScore: 96,
        baseKm: 7.8,
        nextSlot: 'Sob Demanda • 45min',
        calendarId: 'agenda.aviacao@aureaconcierge.com.br'
      }
    ]
  },
  {
    id: 'gastronomy',
    labels: {
      'pt-BR': 'Chef & Sommelier',
      'en-US': 'Chef & Sommelier',
      'es-ES': 'Chef y Sommelier',
      'fr-FR': 'Chef & Sommelier',
      'it-IT': 'Chef & Sommelier',
      'de-DE': 'Chef & Sommelier',
      'zh-CN': '私人主厨与侍酒师',
      'ja-JP': 'シェフ＆ソムリエ',
      'ar-AE': 'الشيف والساقي'
    },
    category: 'Alta Gastronomia In Loco',
    title: 'Personal Chef, Sommelier & Gestão de Adega Climatizada',
    desc: 'Experiências gastronômicas privadas na residência ou iate, inventário digital de vinhos no Google Sheets e harmonização exclusiva.',
    iconName: 'Wine',
    color: '#FB7185',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85',
    packages: [
      {
        id: 'chef-dinner',
        name: 'Jantar Degustação Privado (Residência ou Iate)',
        duration: 'Curadoria de Menu (1h)',
        badge: 'Menu Sob Medida',
        includes: ['Menu autoral em 5 ou 7 tempos com insumos selecionados', 'Serviço completo de mesa, louças e sommelier', 'Cozinha entregue 100% higienizada após o evento', 'Harmonização personalizada com sua adega']
      },
      {
        id: 'chef-adega',
        name: 'Curadoria, Inventário & Gestão de Adega',
        duration: 'Visita Técnica (1h30)',
        badge: 'Sob Orçamento',
        includes: ['Catalogação digital de rótulos e safras no Google Sheets', 'Controle de temperatura, umidade e janela de consumo', 'Aquisição de rótulos raros sob encomenda', 'Relatório atualizado no Google Drive']
      }
    ],
    candidates: [
      {
        name: 'Chef Gabriel Vasconcelos',
        role: 'Chef Executivo & Sommelier Internacional',
        avatar: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=400&q=85',
        certs: ['Le Cordon Bleu', 'WSET Level 3 Wines', 'Eventos Privados'],
        skillScore: 98,
        availScore: 92,
        baseKm: 4.5,
        nextSlot: 'Hoje • 18:00',
        calendarId: 'agenda.gastronomia@aureaconcierge.com.br'
      }
    ]
  },
  {
    id: 'security',
    labels: {
      'pt-BR': 'Segurança & Domótica',
      'en-US': 'Security & Smart Home',
      'es-ES': 'Seguridad y Domótica',
      'fr-FR': 'Sécurité & Domotique',
      'it-IT': 'Sicurezza & Domotica',
      'de-DE': 'Sicherheit & Smart Home',
      'zh-CN': '安防与全屋智能',
      'ja-JP': 'セキュリティ・スマートホーム',
      'ar-AE': 'الأمن والمنزل الذكي'
    },
    category: 'Proteção & Automação',
    title: 'Segurança Patrimonial, CFTV IA & Automação Residencial',
    desc: 'Controle de acesso biométrico, monitoramento perimetral com inteligência artificial, redes Wi-Fi 7 corporativas e automação de cenas.',
    iconName: 'ShieldCheck',
    color: '#60A5FA',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1400&q=85',
    packages: [
      {
        id: 'sec-auditoria',
        name: 'Auditoria de Segurança & Automação Smart Home',
        duration: 'Vistoria Técnica (2h)',
        badge: 'Orçamento Sob Medida',
        includes: ['Projeto de câmeras com detecção inteligente e biometria', 'Automação de iluminação, cortinas, climatização e áudio', 'Infraestrutura Wi-Fi 7 de alta cobertura sem pontos cegos', 'Termo rigoroso de confidencialidade']
      }
    ],
    candidates: [
      {
        name: 'Eng. Thiago Cavalcanti',
        role: 'Especialista em Segurança Eletrônica & Domótica',
        avatar: 'https://images.unsplash.com/photo-1537511446984-935f663eb1f4?auto=format&fit=crop&w=400&q=85',
        certs: ['CREA / Certificação KNX', 'Criptografia & Redes', 'Protocolo Sigilo'],
        skillScore: 99,
        availScore: 95,
        baseKm: 5.4,
        nextSlot: 'Hoje • 15:30',
        calendarId: 'agenda.seguranca@aureaconcierge.com.br'
      }
    ]
  }
];
