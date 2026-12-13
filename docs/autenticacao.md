# Autenticação no Delivery
Equipe e8 - versão de 13/12/2026

## 1. Qual a diferença entre hash e criptografia?

Criptografia é reversível: existe uma chave que "destrava" o texto e devolve o original. Hash é de mão única: você passa o dado por uma função e sai um resumo (o `senhaHash`), mas não existe processo que pegue esse resumo e reconstrua a senha. No Delivery, a senha do cliente vira hash bcrypt e o hash fica guardado; a criptografia aparece só no HTTPS do Nginx, que protege os dados na estrada, não no banco.

## 2. Por que a senha não fica guardada como texto, nem criptografada?

Texto puro é o pior cenário: quem lê o `usuarios.json` (ou o banco) vê todas as senhas na hora — e as pessoas reutilizam senha em todo lugar. Criptografada é melhor, mas guarda a chave junto (ou em algum lugar do sistema): quem achar a chave descriptografa tudo de uma vez. Com hash, nem quem tem acesso total ao arquivo consegue recuperar a senha — no máximo consegue testar palpite por palpite, e é para isso que servem o salt e o custo do bcrypt.

## 3. O que o salt resolve?

O salt é um valor aleatório único por senha. Sem ele, duas pessoas com a mesma senha teriam o mesmo hash, e tabelas prontas de hashes comuns ("rainbow tables") quebrariam tudo de uma vez. Com salt, cada hash é diferente mesmo para senhas iguais, então o atacante precisa quebrar um por um. O bcrypt já gera o salt sozinho e o guarda junto com o hash — por isso a comparação é `bcrypt.compare(senhaDigitada, senhaHash)` e não uma busca direta.

## 4. O que vai e o que nunca vai dentro do token?

Vai: `id` do usuário e `perfil` (cliente, cozinha ou admin) — só o necessário para o `autenticar` saber quem é e o `autorizar` decidir o que pode. Nunca vai: senha, senhaHash, e-mail, telefone ou qualquer dado pessoal — o token viaja em texto legível (só assinado, não criptografado), então tudo que entra nele pode ser lido por quem interceptar.

## 5. Por que o login não diz se você errou o e-mail ou a senha?

Porque essa informação ajuda o atacante: se o sistema dissesse "e-mail não existe", ele poderia testar e-mails até achar contas válidas. Com a mesma resposta sempre — "e-mail ou senha inválidos" — o login vira uma caixa-preta: ou entra, ou não entra, sem pistas sobre qual parte falhou. Repare que o código também não compara em tempo diferente para os dois casos: e-mail inexistente e senha errada caem no mesmo `throw`.
