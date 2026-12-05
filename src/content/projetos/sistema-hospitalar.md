---
titulo: "Sistema Hospitalar"
resumo: "Sistema desktop de gestão hospitalar em C# e WPF, com arquitetura MVC, princípios SOLID e banco SQLite via Entity Framework Core."
tecnologias: ["C#", ".NET", "WPF", "Entity Framework Core", "SQLite", "SQL"]
imagem: "/images/projetos/sistema-hospitalar.jpg"
imagemAlt: "Corredor de hospital à noite, iluminado por luzes azuis (foto: Brandon Holmes, Unsplash)"
capa: "/images/projetos/sistema-hospitalar-capa.jpg"
repo: "https://github.com/augustomarim/sistema-hospital"
destaque: true
ordem: 3
data: 2026-05-18
---

## O contexto

Projeto acadêmico em grupo da disciplina de Programação Orientada a Objetos II, na UVV. A proposta era construir um sistema completo de gestão hospitalar aplicando o que a disciplina cobre: herança, interfaces, arquitetura em camadas e persistência em banco de dados.

## O que o sistema faz

- **Pacientes:** cadastro com tipo sanguíneo, e cada paciente novo já ganha uma ficha médica automaticamente.
- **Funcionários:** cadastro de médicos (com CRM e especialidade) e enfermeiros (com COREN e turno), ligados a departamentos.
- **Departamentos:** cadastro com nome e bloco.
- **Consultas:** agendamento entre paciente e médico, e busca de consultas por período.
- **Ficha médica:** tela própria com o histórico de alergias do paciente.

## Arquitetura

O projeto segue o padrão **MVC**, separado em pastas com uma responsabilidade cada:

- **Models:** as entidades e as regras de negócio.
- **Views:** as telas em XAML (WPF).
- **Controllers:** a ponte entre as telas e os dados, com as validações.
- **Data:** o `DbContext` do Entity Framework Core e os repositórios.

Os controllers dependem de uma interface genérica `IRepository<T>`, e não da implementação concreta. Tudo é montado por **injeção de dependência** (`Microsoft.Extensions.DependencyInjection`) na inicialização do app.

Os princípios **SOLID** aparecem no desenho das classes. Cada controller cuida de uma só entidade. `Medico` e `Enfermeiro` estendem `Funcionario` sem modificá-lo. As interfaces são pequenas e focadas, como `IEspecialidade` e `IRepository<T>`.

## Banco de dados

A persistência usa **SQLite** com **Entity Framework Core** no modelo Code First, com migrations. O modelo cobre os principais tipos de relacionamento:

- **1:1:** paciente e ficha médica.
- **1:N:** departamento e funcionários, paciente e consultas, médico e consultas.
- **N:N:** pacientes e médicos, ligados pela consulta.
- **Herança (TPH):** `Pessoa` → `Funcionario` → `Medico` / `Enfermeiro`, numa única tabela com uma coluna discriminadora.

A busca de consultas por período foi feita com **SQL puro** (ADO.NET, com parâmetros), para praticar consultas fora do ORM.

## Regras e validações

- **CPF validado pelo algoritmo oficial**, com o cálculo dos dois dígitos verificadores, e sem aceitar CPFs com todos os dígitos iguais.
- **Sem duplicatas:** CPF, CRM e COREN não podem se repetir.
- **Consultas:** não podem ser marcadas no passado, nem duplicadas para o mesmo médico e paciente no mesmo dia.
- **Máscaras** de CPF e telefone nos formulários, e mensagens de erro claras quando algo não passa na validação.

## Minha parte

Montei a base do projeto: a estrutura da solução, os models e interfaces, o `DbContext` e os repositórios, os controllers, as telas e a janela principal. Os colegas do grupo completaram o sistema e adicionaram a tela de ficha médica.
