class AbrigoAnimais {

  obterAnimaisDisponiveis() {
    return {
      'Rex': { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      'Mimi': { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      'Fofo': { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      'Zero': { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      'Bola': { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      'Bebe': { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      'Loco': { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };
  }

  obterBrinquedosValidos() {
    return ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'];
  }

  processarEntradas(brinquedosP1, brinquedosP2, animais) {
    return {
      brinquedosP1: brinquedosP1.split(',').map(item => item.trim()),
      brinquedosP2: brinquedosP2.split(',').map(item => item.trim()),
      listaAnimais: animais.split(',').map(item => item.trim())
    };
  }

  temDuplicatas(array) {
    return new Set(array).size !== array.length;
  }

  validarBrinquedos(brinquedosP1, brinquedosP2) {
    if (this.temDuplicatas(brinquedosP1) || this.temDuplicatas(brinquedosP2)) {
      return 'Brinquedo inválido';
    }

    const brinquedosValidos = this.obterBrinquedosValidos();
    const todosBrinquedos = [...brinquedosP1, ...brinquedosP2];
    
    for (const brinquedo of todosBrinquedos) {
      if (!brinquedosValidos.includes(brinquedo)) {
        return 'Brinquedo inválido';
      }
    }

    return null;
  }

  validarAnimais(listaAnimais) {
    if (this.temDuplicatas(listaAnimais)) {
      return 'Animal inválido';
    }

    const animaisDisponiveis = this.obterAnimaisDisponiveis();
    
    for (const animal of listaAnimais) {
      if (!animaisDisponiveis[animal]) {
        return 'Animal inválido';
      }
    }

    return null;
  }

  podeAdotar(brinquedosPessoa, brinquedosDesejados, tipoAnimal) {
    // Para gatos, só importa ter todos os brinquedos, ordem não importa
    if (tipoAnimal === 'gato') {
      return brinquedosDesejados.every(b => brinquedosPessoa.includes(b));
    }

    let indicePessoa = 0;
    for (const brinquedoDesejado of brinquedosDesejados) {
      let encontrou = false;
      for (let j = indicePessoa; j < brinquedosPessoa.length; j++) {
        if (brinquedosPessoa[j] === brinquedoDesejado) {
          indicePessoa = j + 1;
          encontrou = true;
          break;
        }
      }
      if (!encontrou) return false;
    }
    return true;
  }

  aplicarRegraBasica(nomeAnimal, p1Pode, p2Pode, contadores) {
    if (p1Pode && p2Pode) {
      return 'abrigo';
    }
    
    if (p1Pode && !p2Pode) {
      if (contadores.animaisP1 < 3) {
        contadores.animaisP1++;
        return 'pessoa 1';
      } else {
        return 'abrigo';
      }
    }
    
    if (!p1Pode && p2Pode) {
      if (contadores.animaisP2 < 3) {
        contadores.animaisP2++;
        return 'pessoa 2';
      } else {
        return 'abrigo';
      }
    }
    
    return 'abrigo';
  }

  aplicarRegraGatos(dadosAnimal, p1Pode, p2Pode, brinquedosP1, brinquedosP2, destinoAtual) {
    if (dadosAnimal.tipo !== 'gato') {
      return destinoAtual;
    }

    if (!p1Pode || !p2Pode) {
      return destinoAtual;
    }

    const p1TemTodos = dadosAnimal.brinquedos.every(b => brinquedosP1.includes(b));
    const p2TemTodos = dadosAnimal.brinquedos.every(b => brinquedosP2.includes(b));

    if (p1TemTodos && p2TemTodos) {
      return 'abrigo';
    }

    return destinoAtual;
  }

  aplicarRegraLoco(resultados, brinquedosP1, brinquedosP2) {
    const indiceLoco = resultados.findIndex(r => r.nome === 'Loco');
    
    if (indiceLoco === -1) {
      return;
    }

    const resultadoLoco = resultados[indiceLoco];

    if (resultadoLoco.destino === 'pessoa 1') {
      const outrosAnimaisP1 = resultados.filter(r => 
        r.nome !== 'Loco' && r.destino === 'pessoa 1'
      ).length;

      if (outrosAnimaisP1 === 0) {
        const temSkate = brinquedosP1.includes('SKATE');
        const temRato = brinquedosP1.includes('RATO');
        
        if (!temSkate || !temRato) {
          resultados[indiceLoco].destino = 'abrigo';
        }
      }
    }

    if (resultadoLoco.destino === 'pessoa 2') {
      const outrosAnimaisP2 = resultados.filter(r => 
        r.nome !== 'Loco' && r.destino === 'pessoa 2'
      ).length;

      if (outrosAnimaisP2 === 0) {
        const temSkate = brinquedosP2.includes('SKATE');
        const temRato = brinquedosP2.includes('RATO');
        
        if (!temSkate || !temRato) {
          resultados[indiceLoco].destino = 'abrigo';
        }
      }
    }
  }

  formatarSaida(resultados) {
    resultados.sort((a, b) => a.nome.localeCompare(b.nome));
    return resultados.map(r => `${r.nome} - ${r.destino}`);
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const entradas = this.processarEntradas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais);
    const { brinquedosP1, brinquedosP2, listaAnimais } = entradas;

    const erroBrinquedos = this.validarBrinquedos(brinquedosP1, brinquedosP2);
    if (erroBrinquedos) {
      return { erro: erroBrinquedos };
    }

    const erroAnimais = this.validarAnimais(listaAnimais);
    if (erroAnimais) {
      return { erro: erroAnimais };
    }

    const animaisDisponiveis = this.obterAnimaisDisponiveis();
    const resultados = [];
    const contadores = { animaisP1: 0, animaisP2: 0 };

    for (const nomeAnimal of listaAnimais) {
      const dadosAnimal = animaisDisponiveis[nomeAnimal];
      const p1Pode = this.podeAdotar(brinquedosP1, dadosAnimal.brinquedos, dadosAnimal.tipo);
      const p2Pode = this.podeAdotar(brinquedosP2, dadosAnimal.brinquedos, dadosAnimal.tipo);
      
      let destino = this.aplicarRegraBasica(nomeAnimal, p1Pode, p2Pode, contadores);
      destino = this.aplicarRegraGatos(dadosAnimal, p1Pode, p2Pode, brinquedosP1, brinquedosP2, destino);
      
      resultados.push({ nome: nomeAnimal, destino: destino });
    }

    this.aplicarRegraLoco(resultados, brinquedosP1, brinquedosP2);
    const listaFinal = this.formatarSaida(resultados);
    
    return { lista: listaFinal };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
