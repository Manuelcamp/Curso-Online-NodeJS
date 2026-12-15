1__MVC: Inicializado o projeto e insalado bibliotecas necessárias, comandos usados: 
npm init -y
npm install express express-handlebars mysql2 sequelize nodemon

2__MODEL_CREATE: Criado a pasta Models e inicializado código e configurado junto ao index.js com as credenciais do banco de dados locais

3__CONTROLLER CREATER: Criado o primeiro controller, no caso do model Taks.js, e também as views main e a pasta com a view "Create". Criado as primeiras rotas para home, e também para tasks, com aba geral '/' e de add '/add' ainda não funcional mas já podendo ter as primeiras caras pela url: localhost:3000/tasks/.

4__BETTER_INTERFACE: Feita melhoridas para a interface, focando principalmente no front-end deixando mais agradável. Criado uma rota de post para salvar no banco de dados as tasks, e também formatado no BD, o formato de tasks.

5__DATA_RECOVERY:Dentro desta versão agora é possivel na home /tasks ver as tasks que já foram adicionadas.E também sendo possível remove-las, agora o ultimo botão com icone de "X", se torna dispónivel para clickar e excluir a tarefa relacionada.

6__EDIT_AND_UPDATE: Agora se torna possível editar as tarefas já incluidas, podendo mudar nome, ou descrição e também postado no banco de dados.