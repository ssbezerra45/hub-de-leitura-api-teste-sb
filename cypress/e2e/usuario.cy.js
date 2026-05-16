/// <reference types="cypress" />
let token;
beforeEach(() => {
  cy.geraToken("admin@biblioteca.com", "admin123").then((tkn) => {
    token = tkn;
  });
});
describe("GET - Teste de API - Gestão de Usuários", () => {
  it("Deve listar usários com sucesso", () => {
    cy.api({
      method: "GET",
      url: "users",
      headers: { Authorization: token },
    }).should((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("users");
      expect(response.body.users).to.be.an("array");
    });
    it("Deve validar propriedades de um usuario", () => {
      cy.api({
        method: "GET",
        url: "users/1",
        headers: { Authorization: token },
      }).should((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("id");
        expect(response.body).to.have.property("email");
        expect(response.body).to.have.property("name");
      });
    });
    it("Deve listar um usuario com sucesso buscando por ID", () => {
      cy.api({
        method: "GET",
        url: "users/2",
        headers: { Authorization: token },
      }).should((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("id");
        expect(response.body).to.have.property("email");
        expect(response.body).to.have.property("name");
      });
    });
    it("Deve listar usuario com sucesso usando filtro - parametros", () => {
      cy.api({
        method: "GET",
        url: "users",
        headers: { Authorization: token },
        qs: {
          page: 1,
          limit: 20,
          search: "Usuario",
        },
      }).should((response) => {
        expect(response.status).to.eq(200);
      });
    });
  });

  describe("POST - Teste de API - Gestão de Usuários", () => {
    it("Deve cadastrar um usuário com sucesso", () => {
      let email = `sergio${Date.now()}@email.com`;
      cy.api({
        method: "POST",
        url: "users",
        body: {
          name: "Maria Santos",
          email: email,
          password: "senha123",
        },
      }).should((response) => {
        expect(response.status).to.eq(201);
        expect(response.body.message).to.equal("Usuário criado com sucesso.");
      });
    });
    it("Deve validar um usuario cadastrado com email invalido", () => {
      cy.api({
        method: "POST",
        url: "users",
        body: {
          name: "Maria Santos",
          email: "maria10email.com",
          password: "senha123",
        },
        failOnStatusCode: false,
      }).should((response) => {
        expect(response.status).to.eq(400);
        expect(response.body.message).to.equal("Formato de email inválido.");
      });
    });
  });
  describe("PUT - Teste de API - Gestão de Usuários", () => {
    it("Deve atualizar um usuário com sucesso", () => {
      cy.api({
        method: "PUT",
        url: "users/9",
        headers: { Authorization: token },
        body: {
          name: "Samuel da Silva Santos",
          email: "samuca.novo@email.com",
          password: "novaSenha123",
        },
      }).should((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.message).to.equal(
          "Usuário atualizado com sucesso.",
        );
      });
    });
    it("Deve atualizar um usuário com sucesso - De forma dinamica", () => {
      let email = `samuel${Date.now()}@email.com`;
      cy.cadastrarUsuario("Samuel da Silva Santos", email, "novaSenha123").then(
        (userId) => {
          cy.api({
            method: "PUT",
            url: `users/${userId}`,
            headers: { Authorization: token },
            body: {
              name: "Samuel da Silva Santos",
              email: email,
              password: "novaSenha123",
            },
          }).should((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.message).to.equal(
              "Usuário atualizado com sucesso.",
            );
          });
        },
      );
    });
  });
  describe("DELETE - Teste de API - Gestão de Usuários", () => {
    it.skip("Deve deletar um usuário com sucesso", () => {
      cy.api({
        method: "DELETE",
        url: "users/3",
        headers: { Authorization: token },
      }).should((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.message).to.equal("Usuário removido com sucesso.");
      });
    });
    it("Deve deletar um usuário com sucesso - De forma dinamica", () => {
      cy.cadastrarUsuario(
        "Samuel para deletar",
        "email@deletar.com",
        "novaSenha123",
      ).then((userId) => {
        cy.api({
          method: "DELETE",
          url: `users/${userId}`,
          headers: { Authorization: token },
        }).should((response) => {
          expect(response.status).to.eq(200);
          expect(response.body.message).to.equal(
            "Usuário removido com sucesso.",
          );
        });
      });
    });
  });
});
