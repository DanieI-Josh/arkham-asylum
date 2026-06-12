# Arkham Asylum

Sistema web para gerenciamento de pacientes criminosos do Asilo Arkham, desenvolvido com Spring Boot, Spring Security, JWT, JPA e MySQL.

## Sobre o Projeto

O Arkham Asylum é uma aplicação CRUD para cadastro e gerenciamento de pacientes criminosos inspirados no universo Batman. O sistema permite autenticação de usuários, consulta de prontuários, cadastro de novos pacientes, edição, exclusão e visualização detalhada das informações armazenadas.

O projeto foi desenvolvido com foco na aplicação prática dos conceitos de:

* Spring Boot
* Spring Security
* JWT (JSON Web Token)
* Spring Data JPA
* MySQL
* HTML, CSS e JavaScript
* Arquitetura MVC

---

## Funcionalidades

### Autenticação

* Login de usuários
* Geração de token JWT
* Proteção de rotas com Spring Security
* Controle de acesso para usuários autenticados

### Gerenciamento de Pacientes

* Cadastro de pacientes
* Listagem de pacientes
* Consulta individual de prontuários
* Edição de informações
* Exclusão de pacientes
* Pesquisa por nome real ou vulgo

### Informações dos Pacientes

* Nome real
* Vulgo
* Foto
* Idade
* Altura
* Peso
* Origem
* Cela
* Status
* Nível de periculosidade
* Histórico
* Perfil psicológico

### Dashboard

* Quantidade de pacientes internados
* Quantidade de pacientes de alta periculosidade
* Quantidade de fugitivos
* Pesquisa em tempo real
* Visualização por cartões

---

## Tecnologias Utilizadas

### Backend

* Java 17
* Spring Boot 3
* Spring Security
* JWT
* Spring Data JPA
* Maven

### Banco de Dados

* MySQL

### Frontend

* HTML5
* CSS3
* JavaScript

---

## Estrutura do Projeto

src/main/java

* controller
* service
* repository
* model
* security
* dto
* config

src/main/resources

* static

  * css
  * js
  * img
* application.properties

---

## Configuração do Banco de Dados

Criar um banco chamado:

```sql
CREATE DATABASE arkham_asylum;
```

Configurar o arquivo `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/arkham_asylum
spring.datasource.username=root
spring.datasource.password=

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

---

## Como Executar

### 1. Clonar o repositório

```bash
git clone https://github.com/seu-usuario/arkham-asylum.git
```

### 2. Entrar na pasta do projeto

```bash
cd arkham-asylum
```

### 3. Executar a aplicação

Windows:

```bash
.\mvnw.cmd spring-boot:run
```

Linux/Mac:

```bash
./mvnw spring-boot:run
```

---

## Acesso ao Sistema

Após iniciar a aplicação:

```text
http://localhost:8080/login.html
```

---

## Segurança

A aplicação utiliza:

* Spring Security
* JWT (JSON Web Token)
* Autenticação Stateless
* Filtro personalizado para validação de tokens
* Proteção de endpoints da API

---

## Objetivo Acadêmico

Este projeto foi desenvolvido para fins acadêmicos com o objetivo de praticar conceitos de desenvolvimento Full Stack utilizando Java Spring Boot, autenticação JWT, persistência de dados com JPA e integração entre frontend e backend.

---

## Autor

Daniel Josh Santos

Curso: Análise e Desenvolvimento de Sistemas
PUC Goiás
