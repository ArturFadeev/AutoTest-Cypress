describe('Автотест для покемонов: на покупку нового аватара для своего тренера', function () {

    it('Проверка валидации', function () {
         cy.visit('https://pokemonbattle.ru/');
         cy.get('#k_email').type('USER_LOGIN')
         cy.get('#k_password').type('USER_PASSWORD')
         cy.get('.MuiButton-root').click();
         cy.wait(1000)
         cy.get('.header_card_trainer').click();
         cy.wait(1000)
         cy.get('[data-qa="shop"]').click();
         cy.get('.available > button').first().click();
         cy.get('.payment_form_card_form > :nth-child(2) > .style_1_base_input').type('5538300838605560')
         cy.get(':nth-child(1) > .style_1_base_input').type('1225');
         cy.get('.payment_form_card_form_inputs > :nth-child(2) > .style_1_base_input').type('125')
         cy.get('.payment_form_card_form_input_last > .style_1_base_input').type('haha easy');
         cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();
         cy.get('.style_1_base_input').type('56456');
         cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();
          cy.wait(2000)
         cy.get('.payment_status_top_title').contains('Покупка прошла успешно');
         cy.get('.payment_header_content_logo').should('be.visible');
         cy.get('.payment_header_content_title_h2').should('be.visible');
         cy.get('.style_1_base_link_blue').click();
         cy.get('.header_interactive_button_exit > .interactive_button > .wrapper_img > .interactive_button_img').click();
         cy.get('#k_email').type('Автотесты топ!')
    })
 }) 