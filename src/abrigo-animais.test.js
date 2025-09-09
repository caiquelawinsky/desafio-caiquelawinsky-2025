import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'CAIXA,RATO',
      'RATO,BOLA',
      'Lulu'
    );
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA',
      'RATO,NOVELO',
      'Rex,Fofo'
    );
    expect(resultado.lista[0]).toBe('Fofo - abrigo');
    expect(resultado.lista[1]).toBe('Rex - pessoa 1');
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER',
      'Mimi,Fofo,Rex,Bola'
    );
    expect(resultado.lista[0]).toBe('Bola - abrigo');
    expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
    expect(resultado.lista[2]).toBe('Mimi - abrigo');
    expect(resultado.lista[3]).toBe('Rex - abrigo');
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve rejeitar brinquedo inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,ESPADA', // ESPADA não existe
      'BOLA,LASER',
      'Rex'
    );
    expect(resultado.erro).toBe('Brinquedo inválido');
  });

  test('Deve rejeitar brinquedo duplicado', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,RATO', // duplicado
      'BOLA,LASER',
      'Rex'
    );
    expect(resultado.erro).toBe('Brinquedo inválido');
  });

  test('Pessoa 1 não pode adotar mais de 3 animais', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA,LASER,NOVELO,SKATE,CAIXA',
      'SKATE',
      'Rex,Mimi,Fofo,Zero,Bola'
    );
    const adotadosP1 = resultado.lista.filter(l => l.includes('pessoa 1')).length;
    expect(adotadosP1).toBe(3);
  });

  test('Gato deve ir para o abrigo se ambos têm todos os brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,RATO,LASER',
      'LASER,RATO,BOLA',
      'Fofo'
    );
    expect(resultado.lista[0]).toBe('Fofo - abrigo');
  });

  test('Loco deve ir para o abrigo se pessoa 1 não tem SKATE ou RATO', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO', // falta SKATE
      'BOLA,LASER',
      'Loco'
    );
    expect(resultado.lista[0]).toBe('Loco - abrigo');
  });

  test('Saída deve estar em ordem alfabética', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA,LASER,NOVELO,SKATE,CAIXA',
      'RATO,BOLA,LASER,NOVELO,SKATE,CAIXA',
      'Zero,Fofo,Mimi,Rex'
    );
    const listaOrdenada = [...resultado.lista].sort();
    expect(resultado.lista).toEqual(listaOrdenada);
  });

});
