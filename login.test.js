const {By, until} = require ('selenium-webdriver');
const {criarDriver} = require ('./helpers/driver');
const {expect} = require ('chai');

describe ('Teste de Login' , function ()
{
    let driver;

    before (async () => {
        driver = await criarDriver();
    });

it ('deve fazer login com credenciais válidas', async () => {
    await driver.get ('http://localhost:3000/login');

    await driver.findElement(By.id('email')).sendKeys('usuario@teste.com');
    await driver.findElement(By.id('senha')).sendKeys('senha123');
    await driver.findElement(By.css('button[type="submit"]')).click();

    await driver.wait(until.urlContains('/dashboard'), 5000);
    const url = await driver.getCurrentUrl();
    expect(url).to.include('/dashboard');
});

it('deve exibir erro com credenciais inválidas' , async () => {
    await driver.get('http://localhost:3000/login');
    await driver.findElement(By.id('email')).sendKeys('errado@teste.com');
    await driver.findElement(By.id('senha')).sendKeys('senherrada');
    await driver.findElement(By.css('button[type="submit]"')).click();
    const erro = await driver.wait (
        until.elementsLocated(By.css('.mensagem-erro')), 5000
);
const textoErro = await erro.getText();
expect(textoErro).to.include('inválido');
});

}

);