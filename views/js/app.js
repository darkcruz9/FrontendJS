console.log(`Bienvenido a FRONTEND KOBRAL`);
console.log('DomcontentLoader desde APP js');
const { loginKobral } = await import('./loginFormWorkFlow.js');
loginKobral();