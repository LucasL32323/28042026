const {By, until , Key } = require ('selenium-webdriver');
const {criarDriver } = require ('./helpers/driver');
const {expect} = require ('chai');

describe ('Teste de Login' , function (){
    let driver;

    before( async () =>{
        driver = await criarDriver();
    });

    after (async () => {
        await driver.quit();
    });

it ('deve exibir o formulário de login' , async () =>{
    await driver.get ('http://localhost:3000/login.html');
    const titulo = await driver.findElement(By.css('h2.mb-4'));
    const texto = await titulo.getText();
    expect(texto).to.include('Entrar na sua conta');
});

it('deve preencher e submeter o formulário com dados válidos', async () => {
    await driver.get('http://localhost:3000/login.html');

    await driver.findElement(By.id('email')).sendKeys('usuario@teste.com)');
    await driver.findElement(By.id('senha')).sendKeys('senha123');
    await driver.findElement(By.css('button[type = "submit"]')).click();

    await driver.sleep(2000);
    const url = await driver.getCurrentUrl();
    expect(url).to.not.include('login.html');

});

it('não deve submeter com campos vazios', async () =>{
    await driver.get('http://localhost:3000/login.html');
    await driver.findElement(By.css('button[type="submit"]')).click();

    const url = await driver.getCurrentUrl();
    expect(url).to.include('login.html');
});
});