# 📦 Módulo 9

Módulo iniciado e focado no módulo externo **Sequelize** e suas operações.

## 🗃️ Conteúdo

### `1__INSTALL_SEQUELIZE`
Reutilizamos o projeto final do Módulo 8, com apenas o detalhe de instalarmos o Sequelize e desinstalarmos o driver do MySQL anterior. Comandos utilizados:

```bash
npm install sequelize
npm install mysql2
```

### `2__CREATING_MODEL`
Criamos o primeiro model, o `User`, que já faz a conexão com o banco de dados e, caso a tabela não exista no BD, ele a cria automaticamente.

### `3__PUTTING_DATA`
Criamos uma view com um formulário que permite ao usuário preencher os dados de um usuário: nome, ocupação e se gostaria de receber promoções. Após isso, criamos a rota e os métodos no `index.js`, concluindo mais uma etapa.

### `4__PULL_DATA`
Adicionamos na view `home` a possibilidade de buscar os dados dos usuários no banco de dados e dividi-los em caixas, exibindo apenas o nome por enquanto.

### `5__WHERE`
Criamos a opção de, ao aparecer a lista de usuários, ter disponível o botão **"Ver detalhes"**, que redireciona para uma página com o usuário escolhido e mais informações sobre ele.

### `6__REMOVING_DATA`
Criamos um botão **"Excluir"** dentro da rota `home`, permitindo excluir um usuário com base no `id`.

### `7__UPDATE_FILES`
Criada a opção de atualizar os dados de um determinado usuário. Com isso, é possível alterar o nome, a profissão e se ele deseja ou não receber promoções. Também foi corrigido o bug do `newsLetter`, que não estava sendo enviado ao banco de dados devido a um erro de sintaxe.

Além disso, foi adicionada a relação de usuário com um novo model, o `Address`, que permite cadastrar rua, número e cidade, além de excluir o endereço selecionado.